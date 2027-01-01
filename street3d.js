var Mu=0,wc=1,Su=2;var is=1,bu=2,Gs=3,Gi=0,Kt=1,yt=2,yi=0,ks=1,Mi=2,Ac=3,Rc=4,Eu=5;var ss=100,Tu=101,wu=102,Au=103,Ru=104,Cu=200,Iu=201,Pu=202,Lu=203,Cc=204,Ic=205,Du=206,Uu=207,Nu=208,Fu=209,Bu=210,Ou=211,zu=212,Hu=213,Gu=214,Ka=0,Qa=1,ja=2,Ts=3,eo=4,to=5,no=6,io=7,Pc=0,ku=1,Vu=2,ii=0,Gr=1,kr=2,Vr=3,Wr=4,Xr=5,qr=6,rs=7,uc="attached",Wu="detached",Lc=300,Si=301,ki=302,Yr=303,Zr=304,Pi=1e3,$n=1001,so=1002,Nt=1003,Lo=1004;var Dc=1005;var Jt=1006,Xu=1007;var bi=1008;var pn=1009,Uc=1010,Nc=1011,Vs=1012,Do=1013,Mn=1014,ln=1015,kt=1016,Uo=1017,No=1018,as=1020,Fc=35902,Bc=35899,Oc=1021,zc=1022,Cn=1023,Qn=1026,si=1027,Fo=1028,Bo=1029,Vi=1030,Oo=1031;var zo=1033,Jr=33776,$r=33777,Kr=33778,Qr=33779,Ho=35840,Go=35841,ko=35842,Vo=35843,Wo=36196,Xo=37492,qo=37496,Yo=37488,Zo=37489,jr=37490,Jo=37491,$o=37808,Ko=37809,Qo=37810,jo=37811,el=37812,tl=37813,nl=37814,il=37815,sl=37816,rl=37817,al=37818,ol=37819,ll=37820,cl=37821,hl=36492,ul=36494,fl=36495,dl=36283,pl=36284,ea=36285,ml=36286;var hr=2300,ro=2301,Ja=2302,fc=2303,dc=2400,pc=2401,mc=2402;var qu=3200,ta=3201;var gl=0,Yu=1,Ei="",rn="srgb",ur="srgb-linear",fr="linear",Et="srgb";var $a=7680;var Zu=519,Ju=512,$u=513,Ku=514,Hc=515,Qu=516,ju=517,Gc=518,kc=519,ef=35044;var Vc="300 es",wn=2e3,ws=2001;function ud(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var fd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(fd.Float16Array=Float16Array);function dd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function dr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function tf(){let i=dr("canvas");return i.style.display="block",i}var Rh={},As=null;function Wc(...i){let e="THREE."+i.shift();As?As("log",e,...i):console.log(e,...i)}function nf(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function je(...i){i=nf(i);let e="THREE."+i.shift();if(As)As("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function tt(...i){i=nf(i);let e="THREE."+i.shift();if(As)As("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function An(...i){let e=i.join(" ");e in Rh||(Rh[e]=!0,je(...i))}function sf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var rf={[Ka]:Ka,[ja]:no,[eo]:eo,[Ts]:to,[Qa]:Qa,[no]:ja,[io]:io,[to]:Ts},jn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Nl=Math.PI/180,pr=180/Math.PI;function os(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(nn[i&255]+nn[i>>8&255]+nn[i>>16&255]+nn[i>>24&255]+"-"+nn[e&255]+nn[e>>8&255]+"-"+nn[e>>16&15|64]+nn[e>>24&255]+"-"+nn[t&63|128]+nn[t>>8&255]+"-"+nn[t>>16&255]+nn[t>>24&255]+nn[n&255]+nn[n>>8&255]+nn[n>>16&255]+nn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function pd(i,e){return(i%e+e)%e}function Fl(i,e,t){return(1-t)*i+t*e}function xl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Xc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function md(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function gd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Te=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Rn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||l!==f||c!==d||h!==g){let m=l*f+c*d+h*g+u*_;m<0&&(f=-f,d=-d,g=-g,_=-_,m=-m);let p=1-o;if(m<.9995){let v=Math.acos(m),T=Math.sin(v);p=Math.sin(p*v)/T,o=Math.sin(o*v)/T,l=l*p+f*o,c=c*p+d*o,h=h*p+g*o,u=u*p+_*o}else{l=l*p+f*o,c=c*p+d*o,h=h*p+g*o,u=u*p+_*o;let v=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=v,c*=v,h*=v,u*=v}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return e[t]=o*g+h*u+l*d-c*f,e[t+1]=l*g+h*f+c*u-o*d,e[t+2]=c*g+h*d+o*f-l*u,e[t+3]=h*g-o*u-l*f-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:je("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ch.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ch.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Bl.copy(this).projectOnVector(e),this.sub(Bl)}reflect(e){return this.sub(Bl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bl=new O,Ch=new Rn,ot=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],_=s[0],m=s[3],p=s[6],v=s[1],T=s[4],M=s[7],I=s[2],S=s[5],x=s[8];return r[0]=a*_+o*v+l*I,r[3]=a*m+o*T+l*S,r[6]=a*p+o*M+l*x,r[1]=c*_+h*v+u*I,r[4]=c*m+h*T+u*S,r[7]=c*p+h*M+u*x,r[2]=f*_+d*v+g*I,r[5]=f*m+d*T+g*S,r[8]=f*p+d*M+g*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=t*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=f*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=d*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return An("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ol.makeScale(e,t)),this}rotate(e){return An("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ol.makeRotation(-e)),this}translate(e,t){return An("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ol.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ol=new ot,Ih=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xd(){let i={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Et&&(s.r=mi(s.r),s.g=mi(s.g),s.b=mi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Et&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?fr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ur]:{primaries:e,whitePoint:n,transfer:fr,toXYZ:Ih,fromXYZ:Ph,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:rn},outputColorSpaceConfig:{drawingBufferColorSpace:rn}},[rn]:{primaries:e,whitePoint:n,transfer:Et,toXYZ:Ih,fromXYZ:Ph,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:rn}}}),i}var mt=xd();function mi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var hs,ao=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{hs===void 0&&(hs=dr("canvas")),hs.width=e.width,hs.height=e.height;let s=hs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=hs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=dr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=mi(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(mi(t[n]/255)*255):t[n]=mi(t[n]);return{data:t,width:e.width,height:e.height}}else return je("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},_d=0,Rs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=os(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zl(s[a].image)):r.push(zl(s[a]))}else r=zl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(je("Texture: Unable to serialize Texture."),{})}var vd=0,Hl=new O,un=class i extends jn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=$n,s=$n,r=Jt,a=bi,o=Cn,l=pn,c=i.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=os(),this.name="",this.source=new Rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Hl).x}get height(){return this.source.getSize(Hl).y}get depth(){return this.source.getSize(Hl).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){je(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pi:e.x=e.x-Math.floor(e.x);break;case $n:e.x=e.x<0?0:1;break;case so:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pi:e.y=e.y-Math.floor(e.y);break;case $n:e.y=e.y<0?0:1;break;case so:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=Lc;un.DEFAULT_ANISOTROPY=1;var St=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ft(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,M=(d+1)/2,I=(p+1)/2,S=(h+f)/4,x=(u+_)/4,E=(g+m)/4;return T>M&&T>I?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=S/n,r=x/n):M>I?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=E/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=x/r,s=E/r),this.set(n,s,r,t),this}let v=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(u-_)/v,this.z=(f-h)/v,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oo=class extends jn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Jt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new un({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Jt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends oo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mr=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lo=class extends un{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Nt,this.minFilter=Nt,this.wrapR=$n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var at=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,f,d,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,_,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,d,g,_,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/us.setFromMatrixColumn(e,0).length(),r=1/us.setFromMatrixColumn(e,1).length(),a=1/us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=d+g*c,t[5]=f-_*c,t[9]=-o*l,t[2]=_-f*c,t[6]=g+d*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f+_*o,t[4]=g*o-d,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-g,t[6]=_+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,d=l*u,g=c*h,_=c*u;t[0]=f-_*o,t[4]=-a*u,t[8]=g+d*o,t[1]=d+g*o,t[5]=a*h,t[9]=_-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,d=a*u,g=o*h,_=o*u;t[0]=l*h,t[4]=g*c-d,t[8]=f*c+_,t[1]=l*u,t[5]=_*c+f,t[9]=d*c-g,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=_-f*u,t[8]=g*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=d*u+g,t[10]=f-_*u}else if(e.order==="XZY"){let f=a*l,d=a*c,g=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+_,t[5]=a*h,t[9]=d*u-g,t[2]=g*u-d,t[6]=o*h,t[10]=_*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yd,e,Md)}lookAt(e,t,n){let s=this.elements;return gn.subVectors(e,t),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),Ai.crossVectors(n,gn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),Ai.crossVectors(n,gn)),Ai.normalize(),ga.crossVectors(gn,Ai),s[0]=Ai.x,s[4]=ga.x,s[8]=gn.x,s[1]=Ai.y,s[5]=ga.y,s[9]=gn.y,s[2]=Ai.z,s[6]=ga.z,s[10]=gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],_=n[6],m=n[10],p=n[14],v=n[3],T=n[7],M=n[11],I=n[15],S=s[0],x=s[4],E=s[8],w=s[12],b=s[1],C=s[5],N=s[9],P=s[13],F=s[2],V=s[6],$=s[10],k=s[14],D=s[3],G=s[7],ee=s[11],q=s[15];return r[0]=a*S+o*b+l*F+c*D,r[4]=a*x+o*C+l*V+c*G,r[8]=a*E+o*N+l*$+c*ee,r[12]=a*w+o*P+l*k+c*q,r[1]=h*S+u*b+f*F+d*D,r[5]=h*x+u*C+f*V+d*G,r[9]=h*E+u*N+f*$+d*ee,r[13]=h*w+u*P+f*k+d*q,r[2]=g*S+_*b+m*F+p*D,r[6]=g*x+_*C+m*V+p*G,r[10]=g*E+_*N+m*$+p*ee,r[14]=g*w+_*P+m*k+p*q,r[3]=v*S+T*b+M*F+I*D,r[7]=v*x+T*C+M*V+I*G,r[11]=v*E+T*N+M*$+I*ee,r[15]=v*w+T*P+M*k+I*q,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],d=e[14],g=e[3],_=e[7],m=e[11],p=e[15],v=l*d-c*f,T=o*d-c*u,M=o*f-l*u,I=a*d-c*h,S=a*f-l*h,x=a*u-o*h;return t*(_*v-m*T+p*M)-n*(g*v-m*I+p*S)+s*(g*T-_*I+p*x)-r*(g*M-_*S+m*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],d=e[11],g=e[12],_=e[13],m=e[14],p=e[15],v=t*o-n*a,T=t*l-s*a,M=t*c-r*a,I=n*l-s*o,S=n*c-r*o,x=s*c-r*l,E=h*_-u*g,w=h*m-f*g,b=h*p-d*g,C=u*m-f*_,N=u*p-d*_,P=f*p-d*m,F=v*P-T*N+M*C+I*b-S*w+x*E;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/F;return e[0]=(o*P-l*N+c*C)*V,e[1]=(s*N-n*P-r*C)*V,e[2]=(_*x-m*S+p*I)*V,e[3]=(f*S-u*x-d*I)*V,e[4]=(l*b-a*P-c*w)*V,e[5]=(t*P-s*b+r*w)*V,e[6]=(m*M-g*x-p*T)*V,e[7]=(h*x-f*M+d*T)*V,e[8]=(a*N-o*b+c*E)*V,e[9]=(n*b-t*N-r*E)*V,e[10]=(g*S-_*M+p*v)*V,e[11]=(u*M-h*S-d*v)*V,e[12]=(o*w-a*C-l*E)*V,e[13]=(t*C-n*w+s*E)*V,e[14]=(_*T-g*I-m*v)*V,e[15]=(h*I-u*T+f*v)*V,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,_=a*h,m=a*u,p=o*u,v=l*c,T=l*h,M=l*u,I=n.x,S=n.y,x=n.z;return s[0]=(1-(_+p))*I,s[1]=(d+M)*I,s[2]=(g-T)*I,s[3]=0,s[4]=(d-M)*S,s[5]=(1-(f+p))*S,s[6]=(m+v)*S,s[7]=0,s[8]=(g+T)*x,s[9]=(m-v)*x,s[10]=(1-(f+_))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=us.set(s[0],s[1],s[2]).length(),o=us.set(s[4],s[5],s[6]).length(),l=us.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);let c=1/a,h=1/o,u=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=u,Un.elements[9]*=u,Un.elements[10]*=u,t.setFromRotationMatrix(Un),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=wn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),d=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===wn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===ws)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=wn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),d=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===wn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===ws)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},us=new O,Un=new at,yd=new O(0,0,0),Md=new O(1,1,1),Ai=new O,ga=new O,gn=new O,Lh=new at,Dh=new Rn,zn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:je("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Lh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Lh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Cs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Sd=0,Uh=new O,fs=new Rn,hi=new at,xa=new O,Qs=new O,bd=new O,Ed=new Rn,Nh=new O(1,0,0),Fh=new O(0,1,0),Bh=new O(0,0,1),Oh={type:"added"},Td={type:"removed"},ds={type:"childadded",child:null},Gl={type:"childremoved",child:null},kl=!0,Vl=!0,Tt=class i extends jn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sd++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new zn,n=new Rn,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new ot}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=kl,this.matrixWorldAutoUpdate=Vl,this.matrixWorldNeedsUpdate=!1,this.layers=new Cs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.multiply(fs),this}rotateOnWorldAxis(e,t){return fs.setFromAxisAngle(e,t),this.quaternion.premultiply(fs),this}rotateX(e){return this.rotateOnAxis(Nh,e)}rotateY(e){return this.rotateOnAxis(Fh,e)}rotateZ(e){return this.rotateOnAxis(Bh,e)}translateOnAxis(e,t){return Uh.copy(e).applyQuaternion(this.quaternion),this.position.add(Uh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Nh,e)}translateY(e){return this.translateOnAxis(Fh,e)}translateZ(e){return this.translateOnAxis(Bh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(hi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xa.copy(e):xa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?hi.lookAt(Qs,xa,this.up):hi.lookAt(xa,Qs,this.up),this.quaternion.setFromRotationMatrix(hi),s&&(hi.extractRotation(s.matrixWorld),fs.setFromRotationMatrix(hi),this.quaternion.premultiply(fs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(tt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Oh),ds.child=e,this.dispatchEvent(ds),ds.child=null):tt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Td),Gl.child=e,this.dispatchEvent(Gl),Gl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),hi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),hi.multiply(e.parent.matrixWorld)),e.applyMatrix4(hi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Oh),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,e,bd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,Ed,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){An('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),kl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){An('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vl=e}};Tt.DEFAULT_UP=new O(0,1,0);var dt=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},wd={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let m=t.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wd)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new dt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},af={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},Zi={h:0,s:0,l:0};function Wl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=n,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=mt.workingColorSpace){if(e=pd(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Wl(a,r,e+1/3),this.g=Wl(a,r,e),this.b=Wl(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=rn){function n(r){r!==void 0&&parseFloat(r)<1&&je("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:je("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);je("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=rn){let n=af[e.toLowerCase()];return n!==void 0?this.setHex(n,t):je("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mi(e.r),this.g=mi(e.g),this.b=mi(e.b),this}copyLinearToSRGB(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=rn){return mt.workingToColorSpace(sn.copy(this),e),Math.round(ft(sn.r*255,0,255))*65536+Math.round(ft(sn.g*255,0,255))*256+Math.round(ft(sn.b*255,0,255))}getHexString(e=rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(sn.copy(this),t);let n=sn.r,s=sn.g,r=sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(sn.copy(this),t),e.r=sn.r,e.g=sn.g,e.b=sn.b,e}getStyle(e=rn){mt.workingToColorSpace(sn.copy(this),e);let t=sn.r,n=sn.g,s=sn.b;return e!==rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Nn),this.setHSL(Nn.h+e,Nn.s+t,Nn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Nn),e.getHSL(Zi),Nn.s===0&&(Nn.h=Zi.h),Zi.s===0&&(Zi.h=Nn.h);let n=Fl(Nn.h,Zi.h,t),s=Fl(Nn.s,Zi.s,t),r=Fl(Nn.l,Zi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},sn=new qe;qe.NAMES=af;var gr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new qe(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ji=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fn=new O,ui=new O,Xl=new O,fi=new O,ps=new O,ms=new O,zh=new O,ql=new O,Yl=new O,Zl=new O,Jl=new St,$l=new St,Kl=new St,xr=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Fn.subVectors(e,t),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Fn.subVectors(s,t),ui.subVectors(n,t),Xl.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(ui),l=Fn.dot(Xl),c=ui.dot(ui),h=ui.dot(Xl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,fi)===null?!1:fi.x>=0&&fi.y>=0&&fi.x+fi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fi.x),l.addScaledVector(a,fi.y),l.addScaledVector(o,fi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Jl.setScalar(0),$l.setScalar(0),Kl.setScalar(0),Jl.fromBufferAttribute(e,t),$l.fromBufferAttribute(e,n),Kl.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Jl,r.x),a.addScaledVector($l,r.y),a.addScaledVector(Kl,r.z),a}static isFrontFacing(e,t,n,s){return Fn.subVectors(n,t),ui.subVectors(e,t),Fn.cross(ui).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),ui.subVectors(this.a,this.b),Fn.cross(ui).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;ps.subVectors(s,n),ms.subVectors(r,n),ql.subVectors(e,n);let l=ps.dot(ql),c=ms.dot(ql);if(l<=0&&c<=0)return t.copy(n);Yl.subVectors(e,s);let h=ps.dot(Yl),u=ms.dot(Yl);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(ps,a);Zl.subVectors(e,r);let d=ps.dot(Zl),g=ms.dot(Zl);if(g>=0&&d<=g)return t.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),t.copy(n).addScaledVector(ms,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return zh.subVectors(r,s),o=(u-h)/(u-h+(d-g)),t.copy(s).addScaledVector(zh,o);let p=1/(m+_+f);return a=_*p,o=f*p,t.copy(n).addScaledVector(ps,a).addScaledVector(ms,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},_n=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Bn):Bn.fromBufferAttribute(r,a),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),_a.copy(n.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(js),va.subVectors(this.max,js),gs.subVectors(e.a,js),xs.subVectors(e.b,js),_s.subVectors(e.c,js),!Ql(Ad,gs,xs,_s,va)))return!1;Ri.subVectors(xs,gs),Ci.subVectors(_s,xs),Ji.subVectors(gs,_s);let t=[0,-Ri.z,Ri.y,0,-Ci.z,Ci.y,0,-Ji.z,Ji.y,Ri.z,0,-Ri.x,Ci.z,0,-Ci.x,Ji.z,0,-Ji.x,-Ri.y,Ri.x,0,-Ci.y,Ci.x,0,-Ji.y,Ji.x,0];return Ql(t,gs,xs,_s,va)?(ya.crossVectors(Ri,Ci),t=[ya.x,ya.y,ya.z],Ql(t,gs,xs,_s,va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(di),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},di=[new O,new O,new O,new O,new O,new O,new O,new O],Bn=new O,_a=new _n,gs=new O,xs=new O,_s=new O,Ri=new O,Ci=new O,Ji=new O,js=new O,va=new O,ya=new O,$i=new O,Ad=[1,0,0,0,1,0,0,0,1];function Ql(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$i.fromArray(i,r);let o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=e.dot($i),c=t.dot($i),h=n.dot($i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ht=new O,Ma=new Te,Rd=0,At=class extends jn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ef,this.updateRanges=[],this.gpuType=ln,this.version=0,this._normalizationScale=e!==void 0?Xc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ma.fromBufferAttribute(this,t),Ma.applyMatrix3(e),this.setXY(t,Ma.x,Ma.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):md(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):gd(e,this.array)}};var Ps=class extends At{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ls=class extends At{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends At{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cd=new _n,er=new O,jl=new O,dn=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Cd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;er.subVectors(e,this.center);let t=er.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(er,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(jl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(er.copy(e.center).add(jl)),this.expandByPoint(er.copy(e.center).sub(jl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Id=0,Tn=new at,ec=new Tt,vs=new O,xn=new _n,tr=new _n,Zn=new O,Sa=new O,ba=new O,gt=class i extends jn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Id++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ud(e)?Ls:Ps)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return ec.lookAt(e),ec.updateMatrix(),this.applyMatrix4(ec.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ke(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&je("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Sa.addVectors(this.boundingBox.min,xn.min),ba.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Sa),this.boundingBox.expandByPoint(ba)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){tt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(xn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];tr.setFromBufferAttribute(o),this.morphTargetsRelative?(Sa.addVectors(xn.min,tr.min),ba.addVectors(xn.max,tr.max),xn.expandByPoint(Sa),xn.expandByPoint(ba)):(xn.expandByPoint(tr.min),xn.expandByPoint(tr.max))}xn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Zn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Zn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Zn.fromBufferAttribute(o,c),l&&(vs.fromBufferAttribute(e,c),Zn.add(vs)),s=Math.max(s,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&tt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new At(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let w=0;w<n.count;w++)o[w]=new O,l[w]=new O;let h=new O,u=new O,f=new O,d=new Te,g=new Te,_=new Te,m=new O,p=new O;function v(w,b,C){c[w]=c[b]=c[C]=1,h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),f.fromBufferAttribute(n,C),d.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),_.fromBufferAttribute(r,C),u.sub(h),f.sub(h),g.sub(d),_.sub(d);let N=1/(g.x*_.y-_.x*g.y);isFinite(N)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(f,-g.y).multiplyScalar(N),p.copy(f).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(N),o[w].add(m),o[b].add(m),o[C].add(m),l[w].add(p),l[b].add(p),l[C].add(p))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let w=0,b=T.length;w<b;++w){let C=T[w],N=C.start,P=C.count;for(let F=N,V=Math.min(e.count,N+P);F<V;F+=3)v(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let M=new O,I=new O,S=new O,x=new O;function E(w){S.fromBufferAttribute(s,w),x.copy(S);let b=o[w];M.copy(b),M.sub(S.multiplyScalar(S.dot(b))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),I.crossVectors(x,b);let N=I.dot(l[w])<0?-1:1;a.setXYZW(w,M.x,M.y,M.z,N)}for(let w=0,b=n.count;w<b;++w)c[w]&&E(w);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,c=new O,h=new O,u=new O;if(e)for(let f=0,d=e.count;f<d;f+=3){let g=e.getX(f+0),_=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zn.fromBufferAttribute(e,t),Zn.normalize(),e.setXYZ(t,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new At(f,h,u)}if(this.index===null)return je("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=e(f,n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var tc=new O,Pd=new O,Ld=new ot,On=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=tc.subVectors(n,t).cross(Pd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(tc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ld.getNormalMatrix(e),s=this.coplanarPoint(tc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Dd=0,ei=class extends jn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=os(),this.name="",this.type="Material",this.blending=ks,this.side=Gi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Ic,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ts,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$a,this.stencilZFail=$a,this.stencilZPass=$a,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){je(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){je(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new On().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Te().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Te().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var pi=new O,nc=new O,Ea=new O,Ta=new O,Li=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,pi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=pi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(pi.copy(this.origin).addScaledVector(this.direction,t),pi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){nc.copy(e).add(t).multiplyScalar(.5),Ea.copy(t).sub(e).normalize(),Ta.copy(this.origin).sub(nc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Ea),o=Ta.dot(this.direction),l=-Ta.dot(Ea),c=Ta.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let _=1/h;u*=_,f*=_,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nc).addScaledVector(Ea,f),d}intersectSphere(e,t){if(e.radius<0)return null;pi.subVectors(e.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,pi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,d=e.z-a.z,g=t.x-a.x,_=t.y-a.y,m=t.z-a.z,p=n.x-a.x,v=n.y-a.y,T=n.z-a.z,M=Math.abs(l),I=Math.abs(c),S=Math.abs(h),x,E,w,b,C,N,P,F,V,$,k,D;if(M>=I&&M>=S?(w=l,N=u,V=g,D=p,l>=0?(x=c,E=h,b=f,C=d,P=_,F=m,$=v,k=T):(x=h,E=c,b=d,C=f,P=m,F=_,$=T,k=v)):I>=S?(w=c,N=f,V=_,D=v,c>=0?(x=h,E=l,b=d,C=u,P=m,F=g,$=T,k=p):(x=l,E=h,b=u,C=d,P=g,F=m,$=p,k=T)):(w=h,N=d,V=m,D=T,h>=0?(x=l,E=c,b=u,C=f,P=g,F=_,$=p,k=v):(x=c,E=l,b=f,C=u,P=_,F=g,$=v,k=p)),w===0)return null;let G=x/w,ee=E/w,q=1/w,te=b-G*N,xe=C-ee*N,Z=P-G*V,he=F-ee*V,de=$-G*D,ye=k-ee*D,pe=de*he-ye*Z,H=te*ye-xe*de,J=Z*xe-he*te;if(s){if(pe<0||H<0||J<0)return null}else if((pe<0||H<0||J<0)&&(pe>0||H>0||J>0))return null;let Q=pe+H+J;if(Q===0)return null;let ue=q*(pe*N+H*V+J*D);return(Q>0?ue<0:ue>0)?null:this.at(ue/Q,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},an=class extends ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Hh=new at,Ki=new Li,wa=new dn,Gh=new O,Aa=new O,Ra=new O,Ca=new O,kh=new O,Vh=new O,Wh=new O,Ia=new Te,Pa=new Te,La=new Te,ic=new St,Da=new St,Xh=new O,Ua=new O,We=class extends Tt{constructor(e=new gt,t=new an){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Da.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(ic.fromBufferAttribute(a[c],t),o?Da.addScaledVector(ic,u):Da.addScaledVector(ic.sub(n),u))}n.add(Da)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(r),Ki.copy(e.ray).recast(e.near),!(wa.containsPoint(Ki.origin)===!1&&(Ki.intersectSphere(wa,Gh)===null||Ki.origin.distanceToSquared(Gh)>(e.far-e.near)**2))&&(Hh.copy(r).invert(),Ki.copy(e.ray).applyMatrix4(Hh),!(n.boundingBox!==null&&Ki.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ki)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),T=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,I=T;M<I;M+=3){let S=o.getX(M),x=o.getX(M+1),E=o.getX(M+2);s=Na(this,p,e,n,c,h,u,S,x,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let v=o.getX(m),T=o.getX(m+1),M=o.getX(m+2);s=Na(this,a,e,n,c,h,u,v,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){let m=f[g],p=a[m.materialIndex],v=Math.max(m.start,d.start),T=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let M=v,I=T;M<I;M+=3){let S=M,x=M+1,E=M+2;s=Na(this,p,e,n,c,h,u,S,x,E),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let m=g,p=_;m<p;m+=3){let v=m,T=m+1,M=m+2;s=Na(this,a,e,n,c,h,u,v,T,M),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Ud(i,e,t,n,s,r,a,o){let l;if(e.side===Kt?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Gi,o),l===null)return null;Ua.copy(o),Ua.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Ua);return c<t.near||c>t.far?null:{distance:c,point:Ua.clone(),object:i}}function Na(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Aa),i.getVertexAttribute("position",l,Ra),i.getVertexAttribute("position",c,Ca);let h=Ud(i,e,t,n,Aa,Ra,Ca,Xh);if(h){let u=new O;xr.getBarycoord(Xh,Aa,Ra,Ca,u),s&&(i.getVertexAttribute("uv",o,Ia),i.getVertexAttribute("uv",l,Pa),i.getVertexAttribute("uv",c,La),h.uv=new Te().addScaledVector(Ia,u.x).addScaledVector(Pa,u.y).addScaledVector(La,u.z)),r&&(i.getVertexAttribute("uv1",o,Ia),i.getVertexAttribute("uv1",l,Pa),i.getVertexAttribute("uv1",c,La),h.uv1=new Te().addScaledVector(Ia,u.x).addScaledVector(Pa,u.y).addScaledVector(La,u.z)),a&&(i.getVertexAttribute("normal",o,kh),i.getVertexAttribute("normal",l,Vh),i.getVertexAttribute("normal",c,Wh),h.normal=new O().addScaledVector(kh,u.x).addScaledVector(Vh,u.y).addScaledVector(Wh,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new O,materialIndex:0};xr.getNormal(Aa,Ra,Ca,f.normal),h.face=f,h.barycoord=u}return h}var nr=new St,qh=new St,Yh=new St,Zh=new St,ir=new St,Fa=new O,sc=new dn,Jh=new at,rc=new Li,_r=class extends We{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=uc,this.bindMatrix=new at,this.bindMatrixInverse=new at,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new _n),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingBox.expandByPoint(Fa)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new dn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Fa),this.boundingSphere.expandByPoint(Fa)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sc.copy(this.boundingSphere),sc.applyMatrix4(s),e.ray.intersectsSphere(sc)!==!1&&(Jh.copy(s).invert(),rc.copy(e.ray).applyMatrix4(Jh),!(this.boundingBox!==null&&rc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,rc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(ir.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,ir),n.x=ir.x,n.y=ir.y,n.z=ir.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new St,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===uc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wu?this.bindMatrixInverse.copy(this.bindMatrix).invert():je("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;qh.fromBufferAttribute(s.attributes.skinIndex,e),Yh.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(nr.copy(t),t.set(0,0,0,0)):(nr.set(t.x,t.y,t.z,1),t.set(0,0,0)),nr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let a=Yh.getComponent(r);if(a!==0){let o=qh.getComponent(r);Zh.copy(nr).applyMatrix4(n.boneInverses[o]).applyMatrix4(n.bones[o].matrixWorld),t.addScaledVector(Zh,a)}}return t.isVector4&&(t.w=nr.w),t.applyMatrix4(this.bindMatrixInverse)}},Ds=class extends Tt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Di=class extends un{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Nt,h=Nt,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$h=new at,Nd=new at,vr=class i{constructor(e=[],t=[]){this.uuid=os(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){je("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new at)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new at;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:Nd;$h.multiplyMatrices(o,t[r]),$h.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Di(t,e,e,Cn,ln);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],a=t[r];a===void 0&&(je("Skeleton: No bone found with UUID:",r),a=new Ds),this.bones.push(a),this.boneInverses.push(new at().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=n[s];e.boneInverses.push(o.toArray())}return e}},ti=class extends At{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ys=new at,Kh=new at,Ba=[],Qh=new _n,Fd=new at,sr=new We,rr=new dn,gi=class extends We{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Fd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new _n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ys),Qh.copy(e.boundingBox).applyMatrix4(ys),this.boundingBox.union(Qh)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new dn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ys),rr.copy(e.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(rr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(sr.geometry=this.geometry,sr.material=this.material,sr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rr.copy(this.boundingSphere),rr.applyMatrix4(n),e.ray.intersectsSphere(rr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),Kh.multiplyMatrices(n,ys),sr.matrixWorld=Kh,sr.raycast(e,Ba);for(let a=0,o=Ba.length;a<o;a++){let l=Ba[a];l.instanceId=r,l.object=this,t.push(l)}Ba.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Di(new Float32Array(s*this.count),s,this.count,Fo,ln));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Qi=new dn,Bd=new Te(.5,.5),Oa=new O,Ui=class{constructor(e=new On,t=new On,n=new On,s=new On,r=new On,a=new On){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],g=r[8],_=r[9],m=r[10],p=r[11],v=r[12],T=r[13],M=r[14],I=r[15];if(s[0].setComponents(c-a,d-h,p-g,I-v).normalize(),s[1].setComponents(c+a,d+h,p+g,I+v).normalize(),s[2].setComponents(c+o,d+u,p+_,I+T).normalize(),s[3].setComponents(c-o,d-u,p-_,I-T).normalize(),n)s[4].setComponents(l,f,m,M).normalize(),s[5].setComponents(c-l,d-f,p-m,I-M).normalize();else if(s[4].setComponents(c-l,d-f,p-m,I-M).normalize(),t===wn)s[5].setComponents(c+l,d+f,p+m,I+M).normalize();else if(t===ws)s[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){Qi.center.set(0,0,0);let t=Bd.distanceTo(e.center);return Qi.radius=.7071067811865476+t,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Oa.x=s.normal.x>0?e.max.x:e.min.x,Oa.y=s.normal.y>0?e.max.y:e.min.y,Oa.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},jh=new at,co=class i{constructor(){this.coordinateSystem=wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];jh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ui),n[s].setFromProjectionMatrix(jh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ui),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var xi=class extends ei{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ho=new O,uo=new O,eu=new at,ar=new Li,za=new dn,ac=new O,tu=new O,es=class extends Tt{constructor(e=new gt,t=new xi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ho.fromBufferAttribute(t,s-1),uo.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ho.distanceTo(uo);e.setAttribute("lineDistance",new Ke(n,1))}else je("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),za.copy(n.boundingSphere),za.applyMatrix4(s),za.radius+=r,e.ray.intersectsSphere(za)===!1)return;eu.copy(s).invert(),ar.copy(e.ray).applyMatrix4(eu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let _=d,m=g-1;_<m;_+=c){let p=h.getX(_),v=h.getX(_+1),T=Ha(this,e,ar,l,p,v,_);T&&t.push(T)}if(this.isLineLoop){let _=h.getX(g-1),m=h.getX(d),p=Ha(this,e,ar,l,_,m,g-1);p&&t.push(p)}}else{let d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=d,m=g-1;_<m;_+=c){let p=Ha(this,e,ar,l,_,_+1,_);p&&t.push(p)}if(this.isLineLoop){let _=Ha(this,e,ar,l,g-1,d,g-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ha(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(ho.fromBufferAttribute(o,s),uo.fromBufferAttribute(o,r),t.distanceSqToSegment(ho,uo,ac,tu)>n)return;ac.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ac);if(!(c<e.near||c>e.far))return{distance:c,point:tu.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var nu=new O,iu=new O,yr=class extends es{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)nu.fromBufferAttribute(t,s),iu.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nu.distanceTo(iu);e.setAttribute("lineDistance",new Ke(n,1))}else je("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fo=class extends ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},su=new at,gc=new Li,Ga=new dn,ka=new O,Mr=class extends Tt{constructor(e=new gt,t=new fo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ga.copy(n.boundingSphere),Ga.applyMatrix4(s),Ga.radius+=r,e.ray.intersectsSphere(Ga)===!1)return;su.copy(s).invert(),gc.copy(e.ray).applyMatrix4(su);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,_=d;g<_;g++){let m=c.getX(g);ka.fromBufferAttribute(u,m),ru(ka,m,l,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,_=d;g<_;g++)ka.fromBufferAttribute(u,g),ru(ka,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ru(i,e,t,n,s,r,a){let o=gc.distanceSqToPoint(i);if(o<t){let l=new O;gc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Sr=class extends un{constructor(e=[],t=Si,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},br=class extends un{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Hn=class extends un{constructor(e,t,n=Mn,s,r,a,o=Nt,l=Nt,c,h=Qn,u=1){if(h!==Qn&&h!==si)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Er=class extends Hn{constructor(e,t=Mn,n=Si,s,r,a=Nt,o=Nt,l,c=Qn){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Tr=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ht=class i extends gt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,s,a,2),g("x","z","y",1,-1,e,n,-t,s,a,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function g(_,m,p,v,T,M,I,S,x,E,w){let b=M/x,C=I/E,N=M/2,P=I/2,F=S/2,V=x+1,$=E+1,k=0,D=0,G=new O;for(let ee=0;ee<$;ee++){let q=ee*C-P;for(let te=0;te<V;te++){let xe=te*b-N;G[_]=xe*v,G[m]=q*T,G[p]=F,c.push(G.x,G.y,G.z),G[_]=0,G[m]=0,G[p]=S>0?1:-1,h.push(G.x,G.y,G.z),u.push(te/x),u.push(1-ee/E),k+=1}}for(let ee=0;ee<E;ee++)for(let q=0;q<x;q++){let te=f+q+V*ee,xe=f+q+V*(ee+1),Z=f+(q+1)+V*(ee+1),he=f+(q+1)+V*ee;l.push(te,xe,he),l.push(xe,Z,he),D+=6}o.addGroup(d,D,w),d+=D,f+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},xt=class i extends gt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,d=2*u+f,g=n*2+r,_=s+1,m=new O,p=new O;for(let v=0;v<=g;v++){let T=0,M=0,I=0,S=0;if(v<=n){let w=v/n,b=w*Math.PI/2;M=-h-e*Math.cos(b),I=e*Math.sin(b),S=-e*Math.cos(b),T=w*u}else if(v<=n+r){let w=(v-n)/r;M=-h+w*t,I=e,S=0,T=u+w*f}else{let w=(v-n-r)/n,b=w*Math.PI/2;M=h+e*Math.sin(b),I=e*Math.cos(b),S=e*Math.sin(b),T=u+f+w*u}let x=Math.max(0,Math.min(1,T/d)),E=0;v===0?E=-.5/s:v===g&&(E=.5/s);for(let w=0;w<=s;w++){let b=w/s,C=b*Math.PI*2,N=Math.sin(C),P=Math.cos(C);p.x=-I*P,p.y=M,p.z=I*N,o.push(p.x,p.y,p.z),m.set(-I*P,S,I*N),m.normalize(),l.push(m.x,m.y,m.z),c.push(b+E,x)}if(v>0){let w=(v-1)*_;for(let b=0;b<s;b++){let C=w+b,N=w+b+1,P=v*_+b,F=v*_+b+1;a.push(C,N,P),a.push(N,F,P)}}}this.setIndex(a),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Us=class i extends gt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new O,h=new Te;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*s;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(o,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},st=class i extends gt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,_=[],m=n/2,p=0;v(),a===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function v(){let M=new O,I=new O,S=0,x=(t-e)/n;for(let E=0;E<=r;E++){let w=[],b=E/r,C=b*(t-e)+e;for(let N=0;N<=s;N++){let P=N/s,F=P*l+o,V=Math.sin(F),$=Math.cos(F);I.x=C*V,I.y=-b*n+m,I.z=C*$,u.push(I.x,I.y,I.z),M.set(V,x,$).normalize(),f.push(M.x,M.y,M.z),d.push(P,1-b),w.push(g++)}_.push(w)}for(let E=0;E<s;E++)for(let w=0;w<r;w++){let b=_[w][E],C=_[w+1][E],N=_[w+1][E+1],P=_[w][E+1];(e>0||w!==0)&&(h.push(b,C,P),S+=3),(t>0||w!==r-1)&&(h.push(C,N,P),S+=3)}c.addGroup(p,S,0),p+=S}function T(M){let I=g,S=new Te,x=new O,E=0,w=M===!0?e:t,b=M===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*b,0),f.push(0,b,0),d.push(.5,.5),g++;let C=g;for(let N=0;N<=s;N++){let F=N/s*l+o,V=Math.cos(F),$=Math.sin(F);x.x=w*$,x.y=m*b,x.z=w*V,u.push(x.x,x.y,x.z),f.push(0,b,0),S.x=V*.5+.5,S.y=$*.5*b+.5,d.push(S.x,S.y),g++}for(let N=0;N<s;N++){let P=I+N,F=C+N;M===!0?h.push(F,F+1,P):h.push(F+1,F,P),E+=3}c.addGroup(p,E,M===!0?1:2),p+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},on=class i extends st{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},po=class i extends gt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let T=new O,M=new O,I=new O;for(let S=0;S<t.length;S+=3)d(t[S+0],T),d(t[S+1],M),d(t[S+2],I),l(T,M,I,v)}function l(v,T,M,I){let S=I+1,x=[];for(let E=0;E<=S;E++){x[E]=[];let w=v.clone().lerp(M,E/S),b=T.clone().lerp(M,E/S),C=S-E;for(let N=0;N<=C;N++)N===0&&E===S?x[E][N]=w:x[E][N]=w.clone().lerp(b,N/C)}for(let E=0;E<S;E++)for(let w=0;w<2*(S-E)-1;w++){let b=Math.floor(w/2);w%2===0?(f(x[E][b+1]),f(x[E+1][b]),f(x[E][b])):(f(x[E][b+1]),f(x[E+1][b+1]),f(x[E+1][b]))}}function c(v){let T=new O;for(let M=0;M<r.length;M+=3)T.x=r[M+0],T.y=r[M+1],T.z=r[M+2],T.normalize().multiplyScalar(v),r[M+0]=T.x,r[M+1]=T.y,r[M+2]=T.z}function h(){let v=new O;for(let T=0;T<r.length;T+=3){v.x=r[T+0],v.y=r[T+1],v.z=r[T+2];let M=m(v)/2/Math.PI+.5,I=p(v)/Math.PI+.5;a.push(M,1-I)}g(),u()}function u(){for(let v=0;v<a.length;v+=6){let T=a[v+0],M=a[v+2],I=a[v+4],S=Math.max(T,M,I),x=Math.min(T,M,I);S>.9&&x<.1&&(T<.2&&(a[v+0]+=1),M<.2&&(a[v+2]+=1),I<.2&&(a[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function d(v,T){let M=v*3;T.x=e[M+0],T.y=e[M+1],T.z=e[M+2]}function g(){let v=new O,T=new O,M=new O,I=new O,S=new Te,x=new Te,E=new Te;for(let w=0,b=0;w<r.length;w+=9,b+=6){v.set(r[w+0],r[w+1],r[w+2]),T.set(r[w+3],r[w+4],r[w+5]),M.set(r[w+6],r[w+7],r[w+8]),S.set(a[b+0],a[b+1]),x.set(a[b+2],a[b+3]),E.set(a[b+4],a[b+5]),I.copy(v).add(T).add(M).divideScalar(3);let C=m(I);_(S,b+0,v,C),_(x,b+2,T,C),_(E,b+4,M,C)}}function _(v,T,M,I){I<0&&v.x===1&&(a[T]=v.x-1),M.x===0&&M.z===0&&(a[T]=I/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var fn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){je("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new Te:new O);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],a=[],o=new O,l=new at;for(let d=0;d<=e;d++){let g=d/e;s[d]=this.getTangentAt(g,new O)}r[0]=new O,a[0]=new O;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ft(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(ft(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Ns=class extends fn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new Te){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},mo=class extends Ns{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function qc(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var au=new O,ou=new O,oc=new qc,lc=new qc,cc=new qc,Gn=class extends fn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ou.subVectors(s[0],s[1]).add(s[0]),c=ou);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(au.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=au),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),d),_=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),oc.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,_,m),lc.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,_,m),cc.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(oc.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),lc.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),cc.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(oc.calc(l),lc.calc(l),cc.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function lu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,l=i*o;return(2*t-2*n+r+a)*l+(-3*t+3*n-2*r-a)*o+r*i+t}function Od(i,e){let t=1-i;return t*t*e}function zd(i,e){return 2*(1-i)*i*e}function Hd(i,e){return i*i*e}function lr(i,e,t,n){return Od(i,e)+zd(i,t)+Hd(i,n)}function Gd(i,e){let t=1-i;return t*t*t*e}function kd(i,e){let t=1-i;return 3*t*t*i*e}function Vd(i,e){return 3*(1-i)*i*i*e}function Wd(i,e){return i*i*i*e}function cr(i,e,t,n,s){return Gd(i,e)+kd(i,t)+Vd(i,n)+Wd(i,s)}var wr=class extends fn{constructor(e=new Te,t=new Te,n=new Te,s=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cr(e,s.x,r.x,a.x,o.x),cr(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},go=class extends fn{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(cr(e,s.x,r.x,a.x,o.x),cr(e,s.y,r.y,a.y,o.y),cr(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ar=class extends fn{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xo=class extends fn{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rr=class extends fn{constructor(e=new Te,t=new Te,n=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Te){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(lr(e,s.x,r.x,a.x),lr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cr=class extends fn{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(lr(e,s.x,r.x,a.x),lr(e,s.y,r.y,a.y),lr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ir=class extends fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(lu(o,l.x,c.x,h.x,u.x),lu(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Te().fromArray(s))}return this}},_o=Object.freeze({__proto__:null,ArcCurve:mo,CatmullRomCurve3:Gn,CubicBezierCurve:wr,CubicBezierCurve3:go,EllipseCurve:Ns,LineCurve:Ar,LineCurve3:xo,QuadraticBezierCurve:Rr,QuadraticBezierCurve3:Cr,SplineCurve:Ir}),vo=class extends fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _o[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new _o[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Pr=class extends vo{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ar(this.currentPoint.clone(),new Te(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Rr(this.currentPoint.clone(),new Te(e,t),new Te(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new wr(this.currentPoint.clone(),new Te(e,t),new Te(n,s),new Te(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ir(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new Ns(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},$t=class extends Pr{constructor(e){super(e),this.uuid=os(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Pr().fromJSON(s))}return this}};function Xd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=of(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=$d(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let f=t;f<s;f+=t){let d=i[f],g=i[f+1];d<o&&(o=d),g<l&&(l=g),d>h&&(h=d),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Lr(r,a,t,o,l,c,0),a}function of(i,e,t,n,s){let r;if(s===op(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=cu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=cu(a/n|0,i[a],i[a+1],r);return r&&Fs(r,r.next)&&(Ur(r),r=r.next),r}function ts(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Fs(t,t.next)||Ut(t.prev,t,t.next)===0)){if(Ur(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Lr(i,e,t,n,s,r,a){if(!i)return;!a&&r&&tp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Yd(i,n,s,r):qd(i)){e.push(l.i,i.i,c.i),Ur(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Zd(ts(i),e),Lr(i,e,t,n,s,r,2)):a===2&&Jd(i,e,t,n,s,r):Lr(ts(i),e,t,n,s,r,1);break}}}function qd(i){let e=i.prev,t=i,n=i.next;if(Ut(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),g=n.next;for(;g!==e;){if(g.x>=h&&g.x<=f&&g.y>=u&&g.y<=d&&or(s,o,r,l,a,c,g.x,g.y)&&Ut(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Yd(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Ut(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),g=Math.min(h,u,f),_=Math.max(o,l,c),m=Math.max(h,u,f),p=xc(d,g,e,t,n),v=xc(_,m,e,t,n),T=i.prevZ,M=i.nextZ;for(;T&&T.z>=p&&M&&M.z<=v;){if(T.x>=d&&T.x<=_&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&or(o,h,l,u,c,f,T.x,T.y)&&Ut(T.prev,T,T.next)>=0||(T=T.prevZ,M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&or(o,h,l,u,c,f,M.x,M.y)&&Ut(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;T&&T.z>=p;){if(T.x>=d&&T.x<=_&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&or(o,h,l,u,c,f,T.x,T.y)&&Ut(T.prev,T,T.next)>=0)return!1;T=T.prevZ}for(;M&&M.z<=v;){if(M.x>=d&&M.x<=_&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&or(o,h,l,u,c,f,M.x,M.y)&&Ut(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Zd(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Fs(n,s)&&cf(n,t,t.next,s)&&Dr(n,s)&&Dr(s,n)&&(e.push(n.i,t.i,s.i),Ur(t),Ur(t.next),t=i=s),t=t.next}while(t!==i);return ts(t)}function Jd(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&sp(a,o)){let l=hf(a,o);a=ts(a,a.next),l=ts(l,l.next),Lr(a,e,t,n,s,r,0),Lr(l,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function $d(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,l=r<a-1?e[r+1]*n:i.length,c=of(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(ip(c))}s.sort(Kd);for(let r=0;r<s.length;r++)t=Qd(s[r],t);return t}function Kd(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Qd(i,e){let t=jd(i,e);if(!t)return e;let n=hf(t,i);return ts(n,n.next),ts(t,t.next)}function jd(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Fs(i,t))return t;do{if(Fs(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>r&&(r=u,a=t.x<t.next.x?t:t.next,u===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;t=a;do{if(n>=t.x&&t.x>=l&&n!==t.x&&lf(s<c?n:r,s,l,c,s<c?r:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Dr(t,i)&&(u<h||u===h&&(t.x>a.x||t.x===a.x&&ep(a,t)))&&(a=t,h=u)}t=t.next}while(t!==o);return a}function ep(i,e){return Ut(i.prev,i,e.prev)<0&&Ut(e.next,i,i.next)<0}function tp(i,e,t,n){let s=i;do s.z===0&&(s.z=xc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,np(s)}function np(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,!!a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function xc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function ip(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function lf(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function or(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&lf(i,e,t,n,s,r,a,o)}function sp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!rp(i,e)&&(Dr(i,e)&&Dr(e,i)&&ap(i,e)&&(Ut(i.prev,i,e.prev)||Ut(i,e.prev,e))||Fs(i,e)&&Ut(i.prev,i,i.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Fs(i,e){return i.x===e.x&&i.y===e.y}function cf(i,e,t,n){let s=Wa(Ut(i,e,t)),r=Wa(Ut(i,e,n)),a=Wa(Ut(t,n,i)),o=Wa(Ut(t,n,e));return!!(s!==r&&a!==o||s===0&&Va(i,t,e)||r===0&&Va(i,n,e)||a===0&&Va(t,i,n)||o===0&&Va(t,e,n))}function Va(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Wa(i){return i>0?1:i<0?-1:0}function rp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&cf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Dr(i,e){return Ut(i.prev,i,i.next)<0?Ut(i,e,i.next)>=0&&Ut(i,i.prev,e)>=0:Ut(i,e,i.prev)<0||Ut(i,i.next,e)<0}function ap(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function hf(i,e){let t=_c(i.i,i.x,i.y),n=_c(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function cu(i,e,t,n){let s=_c(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ur(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function _c(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function op(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var vc=class{static triangulate(e,t,n=2){return Xd(e,t,n)}},Kn=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];hu(e),uu(n,e);let a=e.length;t.forEach(hu);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,uu(n,t[l]);let o=vc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function hu(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function uu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var kn=class i extends gt{constructor(e=new $t([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){let c=e[o];a(c)}this.setAttribute("position",new Ke(s,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:d-.1,_=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,v=t.UVGenerator!==void 0?t.UVGenerator:lp,T,M=!1,I,S,x,E;if(p){T=p.getSpacedPoints(h),M=!0,f=!1;let z=p.isCatmullRomCurve3?p.closed:!1;I=p.computeFrenetFrames(h,z),S=new O,x=new O,E=new O}f||(m=0,d=0,g=0,_=0);let w=o.extractPoints(c),b=w.shape,C=w.holes;!Kn.isClockWise(b)&&(b=b.reverse());for(let z=0,ie=C.length;z<ie;z++){let re=C[z];Kn.isClockWise(re)&&(C[z]=re.reverse())}function P(z){let re=10000000000000001e-36,me=z[0];for(let be=1;be<=z.length;be++){let De=be%z.length,U=z[De],W=U.x-me.x,Y=U.y-me.y,we=W*W+Y*Y,L=Math.max(Math.abs(U.x),Math.abs(U.y),Math.abs(me.x),Math.abs(me.y)),fe=re*L*L;if(we<=fe){z.splice(De,1),be--;continue}me=U}}P(b),C.forEach(P);let F=C.length,V=b;for(let z=0;z<F;z++){let ie=C[z];b=b.concat(ie)}function $(z,ie,re){return ie||tt("ExtrudeGeometry: vec does not exist"),z.clone().addScaledVector(ie,re)}let k=b.length;function D(z,ie,re){let me,be,De,U=z.x-ie.x,W=z.y-ie.y,Y=re.x-z.x,we=re.y-z.y,L=U*U+W*W,fe=U*we-W*Y;if(Math.abs(fe)>Number.EPSILON){let Me=Math.sqrt(L),se=Math.sqrt(Y*Y+we*we),K=ie.x-W/Me,Re=ie.y+U/Me,Le=re.x-we/se,Ce=re.y+Y/se,R=((Le-K)*we-(Ce-Re)*Y)/(U*we-W*Y);me=K+U*R-z.x,be=Re+W*R-z.y;let y=me*me+be*be;if(y<=2)return new Te(me,be);De=Math.sqrt(y/2)}else{let Me=!1;U>Number.EPSILON?Y>Number.EPSILON&&(Me=!0):U<-Number.EPSILON?Y<-Number.EPSILON&&(Me=!0):Math.sign(W)===Math.sign(we)&&(Me=!0),Me?(me=-W,be=U,De=Math.sqrt(L)):(me=U,be=W,De=Math.sqrt(L/2))}return new Te(me/De,be/De)}let G=[];for(let z=0,ie=V.length,re=ie-1,me=z+1;z<ie;z++,re++,me++)re===ie&&(re=0),me===ie&&(me=0),G[z]=D(V[z],V[re],V[me]);let ee=[],q,te=G.concat();for(let z=0,ie=F;z<ie;z++){let re=C[z];q=[];for(let me=0,be=re.length,De=be-1,U=me+1;me<be;me++,De++,U++)De===be&&(De=0),U===be&&(U=0),q[me]=D(re[me],re[De],re[U]);ee.push(q),te=te.concat(q)}let xe;if(m===0)xe=Kn.triangulateShape(V,C);else{let z=[],ie=[];for(let re=0;re<m;re++){let me=re/m,be=d*Math.cos(me*Math.PI/2),De=g*Math.sin(me*Math.PI/2)+_;for(let U=0,W=V.length;U<W;U++){let Y=$(V[U],G[U],De);H(Y.x,Y.y,-be),me===0&&z.push(Y)}for(let U=0,W=F;U<W;U++){let Y=C[U];q=ee[U];let we=[];for(let L=0,fe=Y.length;L<fe;L++){let Me=$(Y[L],q[L],De);H(Me.x,Me.y,-be),me===0&&we.push(Me)}me===0&&ie.push(we)}}xe=Kn.triangulateShape(z,ie)}let Z=xe.length,he=g+_;for(let z=0;z<k;z++){let ie=f?$(b[z],te[z],he):b[z];M?(x.copy(I.normals[0]).multiplyScalar(ie.x),S.copy(I.binormals[0]).multiplyScalar(ie.y),E.copy(T[0]).add(x).add(S),H(E.x,E.y,E.z)):H(ie.x,ie.y,0)}for(let z=1;z<=h;z++)for(let ie=0;ie<k;ie++){let re=f?$(b[ie],te[ie],he):b[ie];M?(x.copy(I.normals[z]).multiplyScalar(re.x),S.copy(I.binormals[z]).multiplyScalar(re.y),E.copy(T[z]).add(x).add(S),H(E.x,E.y,E.z)):H(re.x,re.y,u/h*z)}for(let z=m-1;z>=0;z--){let ie=z/m,re=d*Math.cos(ie*Math.PI/2),me=g*Math.sin(ie*Math.PI/2)+_;for(let be=0,De=V.length;be<De;be++){let U=$(V[be],G[be],me);H(U.x,U.y,u+re)}for(let be=0,De=C.length;be<De;be++){let U=C[be];q=ee[be];for(let W=0,Y=U.length;W<Y;W++){let we=$(U[W],q[W],me);M?H(we.x,we.y+T[h-1].y,T[h-1].x+re):H(we.x,we.y,u+re)}}}de(),ye();function de(){let z=s.length/3;if(f){let ie=0,re=k*ie;for(let me=0;me<Z;me++){let be=xe[me];J(be[2]+re,be[1]+re,be[0]+re)}ie=h+m*2,re=k*ie;for(let me=0;me<Z;me++){let be=xe[me];J(be[0]+re,be[1]+re,be[2]+re)}}else{for(let ie=0;ie<Z;ie++){let re=xe[ie];J(re[2],re[1],re[0])}for(let ie=0;ie<Z;ie++){let re=xe[ie];J(re[0]+k*h,re[1]+k*h,re[2]+k*h)}}n.addGroup(z,s.length/3-z,0)}function ye(){let z=s.length/3,ie=0;pe(V,ie),ie+=V.length;for(let re=0,me=C.length;re<me;re++){let be=C[re];pe(be,ie),ie+=be.length}n.addGroup(z,s.length/3-z,1)}function pe(z,ie){let re=z.length;for(;--re>=0;){let me=re,be=re-1;be<0&&(be=z.length-1);for(let De=0,U=h+m*2;De<U;De++){let W=k*De,Y=k*(De+1),we=ie+me+W,L=ie+be+W,fe=ie+be+Y,Me=ie+me+Y;Q(we,L,fe,Me)}}}function H(z,ie,re){l.push(z),l.push(ie),l.push(re)}function J(z,ie,re){ue(z),ue(ie),ue(re);let me=s.length/3,be=v.generateTopUV(n,s,me-3,me-2,me-1);j(be[0]),j(be[1]),j(be[2])}function Q(z,ie,re,me){ue(z),ue(ie),ue(me),ue(ie),ue(re),ue(me);let be=s.length/3,De=v.generateSideWallUV(n,s,be-6,be-3,be-2,be-1);j(De[0]),j(De[1]),j(De[3]),j(De[1]),j(De[2]),j(De[3])}function ue(z){s.push(l[z*3+0]),s.push(l[z*3+1]),s.push(l[z*3+2])}function j(z){r.push(z.x),r.push(z.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return cp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new _o[s.type]().fromJSON(s)),new i(n,e.options)}},lp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],l=e[n*3+1],c=e[s*3],h=e[s*3+1];return[new Te(r,a),new Te(o,l),new Te(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[s*3],d=e[s*3+1],g=e[s*3+2],_=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Te(a,1-l),new Te(c,1-u),new Te(f,1-g),new Te(_,1-p)]:[new Te(o,1-l),new Te(h,1-u),new Te(d,1-g),new Te(m,1-p)]}};function cp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ni=class i extends po{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Fi=class i extends gt{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=ft(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new O,f=new Te,d=new O,g=new O,_=new O,m=0,p=0;for(let v=0;v<=e.length-1;v++)switch(v){case 0:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,_.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:m=e[v+1].x-e[v].x,p=e[v+1].y-e[v].y,d.x=p*1,d.y=-m,d.z=p*0,g.copy(d),d.x+=_.x,d.y+=_.y,d.z+=_.z,d.normalize(),l.push(d.x,d.y,d.z),_.copy(g)}for(let v=0;v<=t;v++){let T=n+v*h*s,M=Math.sin(T),I=Math.cos(T);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*M,u.y=e[S].y,u.z=e[S].x*I,a.push(u.x,u.y,u.z),f.x=v/t,f.y=S/(e.length-1),o.push(f.x,f.y);let x=l[3*S+0]*M,E=l[3*S+1],w=l[3*S+0]*I;c.push(x,E,w)}}for(let v=0;v<t;v++)for(let T=0;T<e.length-1;T++){let M=T+v*e.length,I=M,S=M+e.length,x=M+e.length+1,E=M+1;r.push(I,S,E),r.push(x,E,S)}this.setIndex(r),this.setAttribute("position",new Ke(a,3)),this.setAttribute("uv",new Ke(o,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var vt=class i extends gt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,d=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let v=p*f-a;for(let T=0;T<c;T++){let M=T*u-r;g.push(M,-v,0),_.push(0,0,1),m.push(T/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let v=0;v<o;v++){let T=v+c*p,M=v+c*(p+1),I=v+1+c*(p+1),S=v+1+c*p;d.push(T,M,S),d.push(M,I,S)}this.setIndex(d),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Bi=class i extends gt{constructor(e=new $t([new Te(0,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(a,2));function c(h){let u=s.length/3,f=h.extractPoints(t),d=f.shape,g=f.holes;Kn.isClockWise(d)===!1&&(d=d.reverse());for(let m=0,p=g.length;m<p;m++){let v=g[m];Kn.isClockWise(v)===!0&&(g[m]=v.reverse())}let _=Kn.triangulateShape(d,g);for(let m=0,p=g.length;m<p;m++){let v=g[m];d=d.concat(v)}for(let m=0,p=d.length;m<p;m++){let v=d[m];s.push(v.x,v.y,0),r.push(0,0,1),a.push(v.x,v.y)}for(let m=0,p=_.length;m<p;m++){let v=_[m],T=v[0]+u,M=v[1]+u,I=v[2]+u;n.push(T,M,I),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return hp(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function hp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var it=class i extends gt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new O,f=new O,d=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let v=[],T=p/n,M=a+T*o,I=e*Math.cos(M),S=Math.sqrt(e*e-I*I),x=0;p===0&&a===0?x=.5/t:p===n&&l===Math.PI&&(x=-.5/t);for(let E=0;E<=t;E++){let w=E/t,b=s+w*r;u.x=-S*Math.cos(b),u.y=I,u.z=S*Math.sin(b),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(w+x,1-T),v.push(c++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<t;v++){let T=h[p][v+1],M=h[p][v],I=h[p+1][v],S=h[p+1][v+1];(p!==0||a>0)&&d.push(T,M,S),(p!==n-1||l<Math.PI)&&d.push(M,I,S)}this.setIndex(d),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(_,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var vn=class i extends gt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new O,d=new O,g=new O;for(let _=0;_<=n;_++){let m=a+_/n*o;for(let p=0;p<=s;p++){let v=p/s*r;d.x=(e+t*Math.cos(m))*Math.cos(v),d.y=(e+t*Math.cos(m))*Math.sin(v),d.z=t*Math.sin(m),c.push(d.x,d.y,d.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),g.subVectors(d,f).normalize(),h.push(g.x,g.y,g.z),u.push(p/s),u.push(_/n)}}for(let _=1;_<=n;_++)for(let m=1;m<=s;m++){let p=(s+1)*_+m-1,v=(s+1)*(_-1)+m-1,T=(s+1)*(_-1)+m,M=(s+1)*_+m;l.push(p,v,M),l.push(v,T,M)}this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var Vn=class i extends gt{constructor(e=new Cr(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new O,l=new O,c=new Te,h=new O,u=[],f=[],d=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function _(){for(let T=0;T<t;T++)m(T);m(r===!1?t:0),v(),p()}function m(T){h=e.getPointAt(T/t,h);let M=a.normals[T],I=a.binormals[T];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,E=Math.sin(x),w=-Math.cos(x);l.x=w*M.x+E*I.x,l.y=w*M.y+E*I.y,l.z=w*M.z+E*I.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let T=1;T<=t;T++)for(let M=1;M<=s;M++){let I=(s+1)*(T-1)+(M-1),S=(s+1)*T+(M-1),x=(s+1)*T+M,E=(s+1)*(T-1)+M;g.push(I,S,E),g.push(S,x,E)}}function v(){for(let T=0;T<=t;T++)for(let M=0;M<=s;M++)c.x=T/t,c.y=M/s,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new _o[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ls(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(fu(s))s.isRenderTargetTexture?(je("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(fu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function cn(i){let e={};for(let t=0;t<i.length;t++){let n=ls(i[t]);for(let s in n)e[s]=n[s]}return e}function fu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function up(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Yc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}var Ti={clone:ls,merge:cn},fp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,dp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Dt=class extends ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=fp,this.fragmentShader=dp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ls(e.uniforms),this.uniformsGroups=up(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Te().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new St().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new at().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bs=class extends Dt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},et=class extends ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gl,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ni=class extends et{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Te(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new qe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new qe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new qe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return ft(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return An('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){An('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var _i=class extends ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},yo=class extends ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ms(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Xa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mo=class extends Oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dc,endingEnd:dc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pc:r=e,o=2*t-n;break;case mc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pc:a=e,l=2*n-t;break;case mc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-t)/(s-t),_=g*g,m=_*g,p=-f*m+2*f*_-f*g,v=(1+f)*m+(-1.5-2*f)*_+(-.5+f)*g+1,T=(-1-d)*m+(1.5+d)*_+.5*g,M=d*m-d*_;for(let I=0;I!==o;++I)r[I]=p*a[h+I]+v*a[c+I]+T*a[l+I]+M*a[u+I];return r}},So=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},bo=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Eo=class extends Oi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),_=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*g;return r}let f=o*2,d=e-1;for(let g=0;g!==o;++g){let _=a[c+g],m=a[l+g],p=d*f+g*2,v=u[p],T=u[p+1],M=e*f+g*2,I=h[M],S=h[M+1],x=mp(n,t,v,I,s);r[g]=uf(x,_,T,S,m)}return r}};function uf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function pp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function mp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=uf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=pp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var yn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ms(t,this.TimeBufferType),this.values=Ms(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ms(e.times,Array),values:Ms(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Xa(e.settings)&&(n.settings={inTangents:Ms(e.settings.inTangents,Array),outTangents:Ms(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new So(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Eo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case hr:t=this.InterpolantFactoryMethodDiscrete;break;case ro:t=this.InterpolantFactoryMethodLinear;break;case Ja:t=this.InterpolantFactoryMethodSmooth;break;case fc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return je("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return ro;case this.InterpolantFactoryMethodSmooth:return Ja;case this.InterpolantFactoryMethodBezier:return fc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Xa(this.settings)&&(du(this.settings.inTangents,e),du(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Xa(this.settings)&&(pu(this.settings.inTangents,e),pu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(tt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){tt("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){tt("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&dd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){tt("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ja,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let _=t[u+g];if(_!==t[f+g]||_!==t[d+g]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Xa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function du(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function pu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}yn.prototype.ValueTypeName="";yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=ro;var zi=class extends yn{constructor(e,t,n){super(e,t,n)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=hr;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var To=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};To.prototype.ValueTypeName="color";var wo=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};wo.prototype.ValueTypeName="number";var Ao=class extends Oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Rn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Nr=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ao(this.times,this.values,this.getValueSize(),e)}};Nr.prototype.ValueTypeName="quaternion";Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hi=class extends yn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="string";Hi.prototype.ValueBufferType=Array;Hi.prototype.DefaultInterpolation=hr;Hi.prototype.InterpolantFactoryMethodLinear=void 0;Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends yn{constructor(e,t,n,s){super(e,t,n,s)}};Ro.prototype.ValueTypeName="vector";var Co=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ff=new Co,Io=class{constructor(e){this.manager=e!==void 0?e:ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Io.DEFAULT_MATERIAL_NAME="__DEFAULT";var Os=class extends Tt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}};var hc=new at,mu=new O,gu=new O,zs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=pn,this.map=null,this.mapPass=null,this.matrix=new at,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ui,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;mu.setFromMatrixPosition(e.matrixWorld),t.position.copy(mu),gu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){hc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===ws||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(hc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},qa=new O,Ya=new Rn,Jn=new O,Fr=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(qa,Ya,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Ya,Jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(qa,Ya,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(qa,Ya,Jn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ii=new O,xu=new Te,_u=new Te,Zt=class extends Fr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=pr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Nl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return pr*2*Math.atan(Math.tan(Nl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ii.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z),Ii.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ii.x,Ii.y).multiplyScalar(-e/Ii.z)}getViewSize(e,t){return this.getViewBounds(e,xu,_u),t.subVectors(_u,xu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Nl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yc=class extends zs{constructor(){super(new Zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=pr*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},ns=class extends Os{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new yc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},Mc=class extends zs{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0}},Br=class extends Os{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Mc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},vi=class extends Fr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sc=class extends zs{constructor(){super(new vi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Or=class extends Os{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new Sc}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Ss=-90,bs=1,Hs=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Zt(Ss,bs,e,t);s.layers=this.layers,this.add(s);let r=new Zt(Ss,bs,e,t);r.layers=this.layers,this.add(r);let a=new Zt(Ss,bs,e,t);a.layers=this.layers,this.add(a);let o=new Zt(Ss,bs,e,t);o.layers=this.layers,this.add(o);let l=new Zt(Ss,bs,e,t);l.layers=this.layers,this.add(l);let c=new Zt(Ss,bs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ws)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Po=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},zr=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=gp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function gp(){this._document.hidden===!1&&this.reset()}var Zc="\\[\\]\\.:\\/",xp=new RegExp("["+Zc+"]","g"),Jc="[^"+Zc+"]",_p="[^"+Zc.replace("\\.","")+"]",vp=/((?:WC+[\/:])*)/.source.replace("WC",Jc),yp=/(WCOD+)?/.source.replace("WCOD",_p),Mp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),Sp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),bp=new RegExp("^"+vp+yp+Mp+Sp+"$"),Ep=["material","materials","bones","map"],Za=["__proto__","constructor","prototype"],bc=class{constructor(e,t,n){let s=n||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Lt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(xp,"")}static parseTrackName(e){let t=bp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ep.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){je("PropertyBinding: No target node found for track: "+this.path+".");return}if(Za.includes(n)||Za.includes(t.objectIndex)||Za.includes(s)||Za.includes(r)){tt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){tt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){tt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){tt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){tt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){tt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){tt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;tt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){tt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){tt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=bc;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var N_=new Float32Array(1);var vu=new at,Hr=class{constructor(e,t,n=0,s=1/0){this.ray=new Li(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Cs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):tt("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return vu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vu),this}intersectObject(e,t=!0,n=[]){return Ec(e,this,n,t),n.sort(yu),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Ec(e[s],this,n,t);return n.sort(yu),n}};function yu(i,e){return i.distance-e.distance}function Ec(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Ec(r[a],e,t,!0)}}var Tc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function $c(i,e,t,n){let s=Tp(n);switch(t){case Oc:return i*e;case Fo:return i*e/s.components*s.byteLength;case Bo:return i*e/s.components*s.byteLength;case Vi:return i*e*2/s.components*s.byteLength;case Oo:return i*e*2/s.components*s.byteLength;case zc:return i*e*3/s.components*s.byteLength;case Cn:return i*e*4/s.components*s.byteLength;case zo:return i*e*4/s.components*s.byteLength;case Jr:case $r:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Kr:case Qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Go:case Vo:return Math.max(i,16)*Math.max(e,8)/4;case Ho:case ko:return Math.max(i,8)*Math.max(e,8)/2;case Wo:case Xo:case Yo:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qo:case jr:case Jo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case $o:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ko:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Qo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case jo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hl:case ul:case fl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case dl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ea:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Tp(i){switch(i){case pn:case Uc:return{byteLength:1,components:1};case Vs:case Nc:case kt:return{byteLength:2,components:1};case Uo:case No:return{byteLength:2,components:4};case Mn:case Do:case ln:return{byteLength:4,components:1};case Fc:case Bc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?je("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Uf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Dp(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let g=1;g<f.length;g++){let _=f[d],m=f[g];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++d,f[d]=m)}f.length=d+1;for(let g=0,_=f.length;g<_;g++){let m=f[g];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Np=`#ifdef USE_ALPHAHASH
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
#endif`,Fp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Op=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Gp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kp=`#ifdef USE_BATCHING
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
#endif`,Vp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Yp=`#ifdef USE_IRIDESCENCE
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
#endif`,Zp=`#ifdef USE_BUMPMAP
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
#endif`,Jp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$p=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Kp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,im=`#define PI 3.141592653589793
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
} // validated`,sm=`vec3 transformedNormal = objectNormal;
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
#endif`,rm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,am=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,um=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,pm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mm=`#ifdef USE_ENVMAP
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
#endif`,gm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ym=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Em=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Tm=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Am=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Im=`PhysicalMaterial material;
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
#endif`,Pm=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Lm=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Dm=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Um=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nm=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Fm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Om=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vm=`#if defined( USE_POINTS_UV )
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
#endif`,Wm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ym=`#if defined( USE_MORPHCOLORS )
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
#endif`,Zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jm=`#ifdef USE_MORPHTARGETS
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
#endif`,$m=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Km=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Qm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,n0=`#ifdef USE_NORMALMAP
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
#endif`,i0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,s0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,r0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,a0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,l0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,c0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,f0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,p0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,g0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,x0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,_0=`float getShadowMask() {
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
}`,v0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,M0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,S0=`#ifdef USE_SKINNING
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
#endif`,b0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,T0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#ifdef USE_TRANSMISSION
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,L0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,D0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U0=`uniform sampler2D t2D;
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,F0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z0=`#include <common>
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
}`,H0=`#if DEPTH_PACKING == 3200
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
}`,G0=`#define DISTANCE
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
}`,k0=`#define DISTANCE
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
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,W0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`uniform float scale;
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
}`,q0=`uniform vec3 diffuse;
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
}`,Y0=`#include <common>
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
}`,Z0=`uniform vec3 diffuse;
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
}`,J0=`#define LAMBERT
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
}`,$0=`#define LAMBERT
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
}`,K0=`#define MATCAP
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
}`,Q0=`#define MATCAP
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
}`,j0=`#define NORMAL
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
}`,eg=`#define NORMAL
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
}`,tg=`#define PHONG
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
}`,ng=`#define PHONG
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
}`,ig=`#define STANDARD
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
}`,sg=`#define STANDARD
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
}`,rg=`#define TOON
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
}`,ag=`#define TOON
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
}`,og=`uniform float size;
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
}`,lg=`uniform vec3 diffuse;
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
}`,cg=`#include <common>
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
}`,hg=`uniform vec3 color;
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
}`,ug=`uniform float rotation;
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
}`,fg=`uniform vec3 diffuse;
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
}`,ut={alphahash_fragment:Up,alphahash_pars_fragment:Np,alphamap_fragment:Fp,alphamap_pars_fragment:Bp,alphatest_fragment:Op,alphatest_pars_fragment:zp,aomap_fragment:Hp,aomap_pars_fragment:Gp,batching_pars_vertex:kp,batching_vertex:Vp,begin_vertex:Wp,beginnormal_vertex:Xp,bsdfs:qp,iridescence_fragment:Yp,bumpmap_pars_fragment:Zp,clipping_planes_fragment:Jp,clipping_planes_pars_fragment:$p,clipping_planes_pars_vertex:Kp,clipping_planes_vertex:Qp,color_fragment:jp,color_pars_fragment:em,color_pars_vertex:tm,color_vertex:nm,common:im,defaultnormal_vertex:sm,displacementmap_pars_vertex:rm,displacementmap_vertex:am,emissivemap_fragment:om,emissivemap_pars_fragment:lm,colorspace_fragment:cm,colorspace_pars_fragment:hm,envmap_fragment:um,envmap_common_pars_fragment:fm,envmap_pars_fragment:dm,envmap_pars_vertex:pm,envmap_physical_pars_fragment:Tm,envmap_vertex:mm,fog_vertex:gm,fog_pars_vertex:xm,fog_fragment:_m,fog_pars_fragment:vm,gradientmap_pars_fragment:ym,lightmap_pars_fragment:Mm,lights_lambert_fragment:Sm,lights_lambert_pars_fragment:bm,lights_pars_begin:Em,lights_toon_fragment:wm,lights_toon_pars_fragment:Am,lights_phong_fragment:Rm,lights_phong_pars_fragment:Cm,lights_physical_fragment:Im,lights_physical_pars_fragment:Pm,lights_fragment_begin:Lm,lights_fragment_maps:Dm,lights_fragment_end:Um,lightprobes_pars_fragment:Nm,logdepthbuf_fragment:Fm,logdepthbuf_pars_fragment:Bm,logdepthbuf_pars_vertex:Om,logdepthbuf_vertex:zm,map_fragment:Hm,map_pars_fragment:Gm,map_particle_fragment:km,map_particle_pars_fragment:Vm,metalnessmap_fragment:Wm,metalnessmap_pars_fragment:Xm,morphinstance_vertex:qm,morphcolor_vertex:Ym,morphnormal_vertex:Zm,morphtarget_pars_vertex:Jm,morphtarget_vertex:$m,normal_fragment_begin:Km,normal_fragment_maps:Qm,normal_pars_fragment:jm,normal_pars_vertex:e0,normal_vertex:t0,normalmap_pars_fragment:n0,clearcoat_normal_fragment_begin:i0,clearcoat_normal_fragment_maps:s0,clearcoat_pars_fragment:r0,iridescence_pars_fragment:a0,opaque_fragment:o0,packing:l0,premultiplied_alpha_fragment:c0,project_vertex:h0,dithering_fragment:u0,dithering_pars_fragment:f0,roughnessmap_fragment:d0,roughnessmap_pars_fragment:p0,shadowmap_pars_fragment:m0,shadowmap_pars_vertex:g0,shadowmap_vertex:x0,shadowmask_pars_fragment:_0,skinbase_vertex:v0,skinning_pars_vertex:y0,skinning_vertex:M0,skinnormal_vertex:S0,specularmap_fragment:b0,specularmap_pars_fragment:E0,tonemapping_fragment:T0,tonemapping_pars_fragment:w0,transmission_fragment:A0,transmission_pars_fragment:R0,uv_pars_fragment:C0,uv_pars_vertex:I0,uv_vertex:P0,worldpos_vertex:L0,background_vert:D0,background_frag:U0,backgroundCube_vert:N0,backgroundCube_frag:F0,cube_vert:B0,cube_frag:O0,depth_vert:z0,depth_frag:H0,distance_vert:G0,distance_frag:k0,equirect_vert:V0,equirect_frag:W0,linedashed_vert:X0,linedashed_frag:q0,meshbasic_vert:Y0,meshbasic_frag:Z0,meshlambert_vert:J0,meshlambert_frag:$0,meshmatcap_vert:K0,meshmatcap_frag:Q0,meshnormal_vert:j0,meshnormal_frag:eg,meshphong_vert:tg,meshphong_frag:ng,meshphysical_vert:ig,meshphysical_frag:sg,meshtoon_vert:rg,meshtoon_frag:ag,points_vert:og,points_frag:lg,shadow_vert:cg,shadow_frag:hg,sprite_vert:ug,sprite_frag:fg},sa=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Sr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ht(5,5,5),r=new Dt({name:"CubemapFromEquirect",uniforms:ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:yi});r.uniforms.tEquirect.value=t;let a=new We(s,r),o=t.minFilter;return t.minFilter===bi&&(t.minFilter=Jt),new Hs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},yl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Hs(1,10,null),this._boxMesh=new We(new ht(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Si||e.mapping===ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=pf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=df(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=df(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ml(i,e,t){return new sa(i,{minFilter:bi,generateMipmaps:e,type:kt,colorSpace:ur,depthBuffer:t})}function qs(i,e,t){return new Dt({name:i,uniforms:e,vertexShader:ut.cube_vert,fragmentShader:t,side:Kt,blending:yi,depthTest:!1,depthWrite:!1})}function df(i){return qs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pf(i){return qs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var dg=256,mf=256,pg=512,jc=class{constructor(e){this._cubeMapGenerator=new yl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(xl(6/r),16),dg),o=Math.min(2*a,mf),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Ml(a,!1,!1),n.texture.minFilter=Jt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=mg());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Si||e.mapping===ki?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(xl(s),mf),pg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ml(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function mg(){return qs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var ke={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},ai={basic:{uniforms:cn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:ut.meshbasic_vert,fragmentShader:ut.meshbasic_frag},lambert:{uniforms:cn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new qe(0)},envMapIntensity:{value:1}}]),vertexShader:ut.meshlambert_vert,fragmentShader:ut.meshlambert_frag},phong:{uniforms:cn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ut.meshphong_vert,fragmentShader:ut.meshphong_frag},standard:{uniforms:cn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag},toon:{uniforms:cn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new qe(0)}}]),vertexShader:ut.meshtoon_vert,fragmentShader:ut.meshtoon_frag},matcap:{uniforms:cn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:ut.meshmatcap_vert,fragmentShader:ut.meshmatcap_frag},points:{uniforms:cn([ke.points,ke.fog]),vertexShader:ut.points_vert,fragmentShader:ut.points_frag},dashed:{uniforms:cn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ut.linedashed_vert,fragmentShader:ut.linedashed_frag},depth:{uniforms:cn([ke.common,ke.displacementmap]),vertexShader:ut.depth_vert,fragmentShader:ut.depth_frag},normal:{uniforms:cn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:ut.meshnormal_vert,fragmentShader:ut.meshnormal_frag},sprite:{uniforms:cn([ke.sprite,ke.fog]),vertexShader:ut.sprite_vert,fragmentShader:ut.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ut.background_vert,fragmentShader:ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:ut.backgroundCube_vert,fragmentShader:ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ut.cube_vert,fragmentShader:ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ut.equirect_vert,fragmentShader:ut.equirect_frag},distance:{uniforms:cn([ke.common,ke.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ut.distance_vert,fragmentShader:ut.distance_frag},shadow:{uniforms:cn([ke.lights,ke.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:ut.shadow_vert,fragmentShader:ut.shadow_frag}};ai.physical={uniforms:cn([ai.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:ut.meshphysical_vert,fragmentShader:ut.meshphysical_frag};var _l={r:0,b:0,g:0},gg=new at,Nf=new ot;Nf.set(-1,0,0,0,1,0,0,0,1);function xg(i,e,t,n,s,r){let a=new qe(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,g=null;function _(I){let S=I.isScene===!0?I.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Si||x===ki||x===Yr||x===Zr)&&I.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(I):S=e.get(S)}return S}function m(I){let S=I.background,x=d.get(I);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(I,x));let E=I.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==E){let w=S.image;if(!(w&&(S.isCubeTexture===!0?w.length===6&&w.includes(void 0)===!1:w.height>0)))return null;g===null&&(g=new jc(i)),x.renderTarget=g.fromTexture(S,E,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=E}return x.renderTarget.texture}function p(I){let S=!1,x=_(I);x===null?T(a,o):x&&x.isColor&&(T(x,1),S=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function v(I,S){let x=_(S);x&&x.isCubeTexture?(c===void 0&&(c=new We(new ht(1,1,1),new Dt({name:"BackgroundCubeMaterial",uniforms:ls(ai.backgroundCube.uniforms),vertexShader:ai.backgroundCube.vertexShader,fragmentShader:ai.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(E,w,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(gg.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nf),c.material.toneMapped=mt.getTransfer(x.colorSpace)!==Et,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new We(new vt(2,2),new Dt({name:"BackgroundMaterial",uniforms:ls(ai.background.uniforms),vertexShader:ai.background.vertexShader,fragmentShader:ai.background.fragmentShader,side:Gi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=mt.getTransfer(x.colorSpace)!==Et,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),I.unshift(l,l.geometry,l.material,0,0,null))}function T(I,S){I.getRGB(_l,Yc(i)),t.buffers.color.setClear(_l.r,_l.g,_l.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(I,S=1){a.set(I),o=S,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,T(a,o)},render:p,addToRenderList:v,dispose:M}}function _g(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(C,N,P,F,V){let $=!1,k=u(C,F,P,N);r!==k&&(r=k,c(r.object)),$=d(C,F,P,V),$&&g(C,F,P,V),V!==null&&e.update(V,i.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,M(C,N,P,F),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return i.createVertexArray()}function c(C){return i.bindVertexArray(C)}function h(C){return i.deleteVertexArray(C)}function u(C,N,P,F){let V=F.wireframe===!0,$=n[N.id];$===void 0&&($={},n[N.id]=$);let k=C.isInstancedMesh===!0?C.id:0,D=$[k];D===void 0&&(D={},$[k]=D);let G=D[P.id];G===void 0&&(G={},D[P.id]=G);let ee=G[V];return ee===void 0&&(ee=f(l()),G[V]=ee),ee}function f(C){let N=[],P=[],F=[];for(let V=0;V<t;V++)N[V]=0,P[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:P,attributeDivisors:F,object:C,attributes:{},index:null}}function d(C,N,P,F){let V=r.attributes,$=N.attributes,k=0,D=P.getAttributes();for(let G in D)if(D[G].location>=0){let q=V[G],te=$[G];if(te===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(te=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(te=C.instanceColor)),q===void 0||q.attribute!==te||te&&q.data!==te.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function g(C,N,P,F){let V={},$=N.attributes,k=0,D=P.getAttributes();for(let G in D)if(D[G].location>=0){let q=$[G];q===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(q=C.instanceColor));let te={};te.attribute=q,q&&q.data&&(te.data=q.data),V[G]=te,k++}r.attributes=V,r.attributesNum=k,r.index=F}function _(){let C=r.newAttributes;for(let N=0,P=C.length;N<P;N++)C[N]=0}function m(C){p(C,0)}function p(C,N){let P=r.newAttributes,F=r.enabledAttributes,V=r.attributeDivisors;P[C]=1,F[C]===0&&(i.enableVertexAttribArray(C),F[C]=1),V[C]!==N&&(i.vertexAttribDivisor(C,N),V[C]=N)}function v(){let C=r.newAttributes,N=r.enabledAttributes;for(let P=0,F=N.length;P<F;P++)N[P]!==C[P]&&(i.disableVertexAttribArray(P),N[P]=0)}function T(C,N,P,F,V,$,k){k===!0?i.vertexAttribIPointer(C,N,P,V,$):i.vertexAttribPointer(C,N,P,F,V,$)}function M(C,N,P,F){_();let V=F.attributes,$=P.getAttributes(),k=N.defaultAttributeValues;for(let D in $){let G=$[D];if(G.location>=0){let ee=V[D];if(ee===void 0&&(D==="instanceMatrix"&&C.instanceMatrix&&(ee=C.instanceMatrix),D==="instanceColor"&&C.instanceColor&&(ee=C.instanceColor)),ee!==void 0){let q=ee.normalized,te=ee.itemSize,xe=e.get(ee);if(xe===void 0)continue;let Z=xe.buffer,he=xe.type,de=xe.bytesPerElement,ye=he===i.INT||he===i.UNSIGNED_INT||ee.gpuType===Do;if(ee.isInterleavedBufferAttribute){let pe=ee.data,H=pe.isInterleavedBuffer===!0?pe.stride:pe.itemSize,J=ee.offset;if(pe.isInstancedInterleavedBuffer||pe.isInstancedBufferAttribute){for(let Q=0;Q<G.locationSize;Q++)p(G.location+Q,pe.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Q=0;Q<G.locationSize;Q++)m(G.location+Q);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Q=0;Q<G.locationSize;Q++)T(G.location+Q,te/G.locationSize,he,q,H*de,(J+te/G.locationSize*Q)*de,ye)}else{if(ee.isInstancedBufferAttribute){for(let pe=0;pe<G.locationSize;pe++)p(G.location+pe,ee.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let pe=0;pe<G.locationSize;pe++)m(G.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let pe=0;pe<G.locationSize;pe++)T(G.location+pe,te/G.locationSize,he,q,te*de,te/G.locationSize*pe*de,ye)}}else if(k!==void 0){let q=k[D];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(G.location,q);break;case 3:i.vertexAttrib3fv(G.location,q);break;case 4:i.vertexAttrib4fv(G.location,q);break;default:i.vertexAttrib1fv(G.location,q)}}}}v()}function I(){w();for(let C in n){let N=n[C];for(let P in N){let F=N[P];for(let V in F){let $=F[V];for(let k in $)h($[k].object),delete $[k];delete F[V]}}delete n[C]}}function S(C){if(n[C.id]===void 0)return;let N=n[C.id];for(let P in N){let F=N[P];for(let V in F){let $=F[V];for(let k in $)h($[k].object),delete $[k];delete F[V]}}delete n[C.id]}function x(C){for(let N in n){let P=n[N];for(let F in P){let V=P[F];if(V[C.id]===void 0)continue;let $=V[C.id];for(let k in $)h($[k].object),delete $[k];delete V[C.id]}}}function E(C){for(let N in n){let P=n[N],F=C.isInstancedMesh===!0?C.id:0,V=P[F];if(V!==void 0){for(let $ in V){let k=V[$];for(let D in k)h(k[D].object),delete k[D];delete V[$]}delete P[F],Object.keys(P).length===0&&delete n[N]}}}function w(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:w,resetDefaultState:b,dispose:I,releaseStatesOfGeometry:S,releaseStatesOfObject:E,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function vg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];t.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function yg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Cn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let E=x===kt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==pn&&x!==ln&&!E&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(je("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&je("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&je("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),v=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:v,maxVaryings:T,maxFragmentUniforms:M,maxSamples:I,samples:S}}function Mg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new On,o=new ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let v=r?0:n,T=v*4,M=p.clippingState||null;l.value=M,M=h(g,f,T,d);for(let I=0;I!==T;++I)M[I]=t[I];p.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=d+_*4,v=f.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<p)&&(m=new Float32Array(p));for(let T=0,M=d;T!==_;++T,M+=4)a.copy(u[T]).applyMatrix4(v,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}var gf=256,Sg=3,bg=20,Ff=256,Bf=16,Eg=3,Tg=new O,wg=new qe,Xs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new yl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Tg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(wg));let m=new Hs(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=g,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gf,xl(e))}_fromTexture(e,t){e.mapping===Si||e.mapping===ki?this._setSize(e.image.length===0?gf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ml(e,!1,!1),n=Math.log2(e)-Sg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ml(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ag(),this._integrationMaterial=Rg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Bf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Eg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Ff*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Cg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Ag(){return qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ff}u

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
	`)}function Rg(){return qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bf}},`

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
	`)}function Cg(){return qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${bg}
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
	`)}function Ig(i){let e=new WeakMap,t=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Yr||d===Zr)if(e.has(f)){let g=e.get(f).texture;return o(g,f.mapping)}else{let g=f.image;if(g&&g.height>0){let _=new sa(g.height);return _.fromEquirectangularTexture(i,f),e.set(f,_),f.addEventListener("dispose",c),o(_.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,g=d===Yr||d===Zr,_=d===Si||d===ki;if(g||_){let m=t.get(f),p=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==p)return n===null&&(n=new Xs(i)),m=g?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),m.texture;if(m!==void 0)return m.texture;{let v=f.image;return g&&v&&v.height>0||_&&v&&l(v)?(n===null&&(n=new Xs(i)),m=g?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,t.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===Yr?f.mapping=Si:d===Zr&&(f.mapping=ki),f}function l(f){let d=0,g=6;for(let _=0;_<g;_++)f[_]!==void 0&&d++;return d===g}function c(f){let d=f.target;d.removeEventListener("dispose",c);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Pg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&An("WebGLRenderer: "+n+" extension not supported."),s}}}function Lg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(e.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)e.update(_[m],i.ARRAY_BUFFER)}function u(g){let _=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let v=_!==null?_.count:m.count-1,T=m.count>=65535?Ls:Ps,M=new T(Math.ceil(v/3)*6,1),I=M.array;if(_!==null){let x=_.array;p=_.version;for(let E=0,w=0;E<v;E+=3){let b=x[E+0],C=x[E+1],N=x[E+2];I[w++]=b,I[w++]=C,I[w++]=C,I[w++]=N,I[w++]=N,I[w++]=b}}else{p=m.version;for(let x=0,E=0;x<v;x+=3){let w=x+0,b=x+1,C=x+2;I[E++]=w,I[E++]=b,I[E++]=b,I[E++]=C,I[E++]=C,I[E++]=w}}M.version=p;let S=r.get(g);S&&e.remove(S),r.set(g,M)}function f(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&u(g)}else u(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function Dg(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),t.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),t.update(f,n,d))}function h(u,f,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let _=0;for(let m=0;m<d;m++)_+=f[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ug(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:tt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ng(i,e,t){let n=new WeakMap,s=new St;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let w=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",w)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],T=0;d===!0&&(T=1),g===!0&&(T=2),_===!0&&(T=3);let M=o.attributes.position.count*T,I=1;M>e.maxTextureSize&&(I=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*I*4*u),x=new mr(S,M,I,u);x.type=ln,x.needsUpdate=!0;let E=T*4;for(let b=0;b<u;b++){let C=m[b],N=p[b],P=v[b],F=M*I*4*b;for(let V=0;V<C.count;V++){let $=V*E;d===!0&&(s.fromBufferAttribute(C,V),S[F+$+0]=s.x,S[F+$+1]=s.y,S[F+$+2]=s.z,S[F+$+3]=0),g===!0&&(s.fromBufferAttribute(N,V),S[F+$+4]=s.x,S[F+$+5]=s.y,S[F+$+6]=s.z,S[F+$+7]=0),_===!0&&(s.fromBufferAttribute(P,V),S[F+$+8]=s.x,S[F+$+9]=s.y,S[F+$+10]=s.z,S[F+$+11]=P.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Te(M,I)},n.set(o,f),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Fg(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==h&&(e.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Bg={[Gr]:"LINEAR_TONE_MAPPING",[kr]:"REINHARD_TONE_MAPPING",[Vr]:"CINEON_TONE_MAPPING",[Wr]:"ACES_FILMIC_TONE_MAPPING",[qr]:"AGX_TONE_MAPPING",[rs]:"NEUTRAL_TONE_MAPPING",[Xr]:"CUSTOM_TONE_MAPPING"};function Og(i,e,t,n,s,r){let a=new Bt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new gt;h.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ke([0,2,0,0,2,0],2));let u=new Bs({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new We(h,u),d=new vi(-1,1,1,-1,0,1),g=null,_=null,m=!1,p,v=null,T=[],M=!1,I=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let E=0;E<T.length;E++){let w=T[E];w.setSize&&w.setSize(S,x)}},this.setEffects=function(S){T=S,M=T.length>0&&T[0].isRenderPass===!0;let x=a.width,E=a.height;T.length>0&&o===null&&(o=new Bt(x,E,{type:kt,depthBuffer:!1,stencilBuffer:!1}),l=new Bt(x,E,{type:kt,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&T.some(b=>b.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Hn(x,E),r===!0&&(c.format=si,c.type=as)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let b=0;b<T.length;b++){let C=T[b];C.setSize&&C.setSize(x,E),w&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===ii&&T.length===0)return!1;if(v=x,x!==null){let E=x.width,w=x.height;(a.width!==E||a.height!==w)&&this.setSize(E,w)}return M===!1&&S.setRenderTarget(a),p=S.toneMapping,S.toneMapping=ii,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=p,m=!0;let x=performance.now(),E=(x-I)/1e3;I=x;let w=a,b=o;for(let C=0;C<T.length;C++){let N=T[C];N.enabled!==!1&&(N.render(S,b,w,E),N.needsSwap!==!1&&(w=b,b=b===o?l:o))}if(g!==S.outputColorSpace||_!==S.toneMapping){g=S.outputColorSpace,_=S.toneMapping,u.defines={},mt.getTransfer(g)===Et&&(u.defines.SRGB_TRANSFER="");let C=Bg[_];C&&(u.defines[C]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=w.texture,S.setRenderTarget(v),S.render(f,d),v=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Of=new un,zf=new Hn(1,1),Hf=new Er(1),Gf=new mr,kf=new lo,Vf=new Sr,xf=[],_f=[],vf=new Float32Array(16),yf=new Float32Array(9),Mf=new Float32Array(4);function Ys(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=xf[s];if(r===void 0&&(r=new Float32Array(s),xf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Wt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function bl(i,e){let t=_f[e];t===void 0&&(t=new Int32Array(e),_f[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2fv(this.addr,e),Wt(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Vt(t,e))return;i.uniform3fv(this.addr,e),Wt(t,e)}}function kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4fv(this.addr,e),Wt(t,e)}}function Vg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;Mf.set(n),i.uniformMatrix2fv(this.addr,!1,Mf),Wt(t,n)}}function Wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;yf.set(n),i.uniformMatrix3fv(this.addr,!1,yf),Wt(t,n)}}function Xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Wt(t,e)}else{if(Vt(t,n))return;vf.set(n),i.uniformMatrix4fv(this.addr,!1,vf),Wt(t,n)}}function qg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Yg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2iv(this.addr,e),Wt(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3iv(this.addr,e),Wt(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4iv(this.addr,e),Wt(t,e)}}function $g(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Vt(t,e))return;i.uniform2uiv(this.addr,e),Wt(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Vt(t,e))return;i.uniform3uiv(this.addr,e),Wt(t,e)}}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Vt(t,e))return;i.uniform4uiv(this.addr,e),Wt(t,e)}}function El(i){return i.version===0&&(i.compareFunction=kc,i.needsUpdate=!0),i}function ex(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=El(zf):r=Of,t.setTexture2D(e||r,s)}function tx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||kf,s)}function nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=El(Hf):r=Vf,t.setTextureCube(e||r,s)}function ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Gf,s)}function sx(i){switch(i){case 5126:return zg;case 35664:return Hg;case 35665:return Gg;case 35666:return kg;case 35674:return Vg;case 35675:return Wg;case 35676:return Xg;case 5124:case 35670:return qg;case 35667:case 35671:return Yg;case 35668:case 35672:return Zg;case 35669:case 35673:return Jg;case 5125:return $g;case 36294:return Kg;case 36295:return Qg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return ex;case 35679:case 36299:case 36307:return tx;case 35680:case 36300:case 36308:case 36293:return nx;case 36289:case 36303:case 36311:case 36292:return ix}}function rx(i,e){i.uniform1fv(this.addr,e)}function ax(i,e){let t=Ys(e,this.size,2);i.uniform2fv(this.addr,t)}function ox(i,e){let t=Ys(e,this.size,3);i.uniform3fv(this.addr,t)}function lx(i,e){let t=Ys(e,this.size,4);i.uniform4fv(this.addr,t)}function cx(i,e){let t=Ys(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function hx(i,e){let t=Ys(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ux(i,e){let t=Ys(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function fx(i,e){i.uniform1iv(this.addr,e)}function dx(i,e){i.uniform2iv(this.addr,e)}function px(i,e){i.uniform3iv(this.addr,e)}function mx(i,e){i.uniform4iv(this.addr,e)}function gx(i,e){i.uniform1uiv(this.addr,e)}function xx(i,e){i.uniform2uiv(this.addr,e)}function _x(i,e){i.uniform3uiv(this.addr,e)}function vx(i,e){i.uniform4uiv(this.addr,e)}function yx(i,e,t){let n=this.cache,s=e.length,r=bl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=El(zf):a=Of;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Mx(i,e,t){let n=this.cache,s=e.length,r=bl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||kf,r[a])}function Sx(i,e,t){let n=this.cache,s=e.length,r=bl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=El(Hf):a=Vf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function bx(i,e,t){let n=this.cache,s=e.length,r=bl(t,s);Vt(n,r)||(i.uniform1iv(this.addr,r),Wt(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Gf,r[a])}function Ex(i){switch(i){case 5126:return rx;case 35664:return ax;case 35665:return ox;case 35666:return lx;case 35674:return cx;case 35675:return hx;case 35676:return ux;case 5124:case 35670:return fx;case 35667:case 35671:return dx;case 35668:case 35672:return px;case 35669:case 35673:return mx;case 5125:return gx;case 36294:return xx;case 36295:return _x;case 36296:return vx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return Mx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return bx}}var eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=sx(t.type)}},th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ex(t.type)}},nh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function Sf(i,e){i.seq.push(e),i.map[e.id]=e}function Tx(i,e,t){let n=i.name,s=n.length;for(Kc.lastIndex=0;;){let r=Kc.exec(n),a=Kc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Sf(t,c===void 0?new eh(o,i,e):new th(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new nh(o),Sf(t,u)),t=u}}}var Ws=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Tx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function bf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var wx=37297,Ax=0;function Rx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Ef=new ot;function Cx(i){mt._getMatrix(Ef,mt.workingColorSpace,i);let e=`mat3( ${Ef.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(i)){case fr:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return je("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Tf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Rx(i.getShaderSource(e),o)}else return r}function Ix(i,e){let t=Cx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Px={[Gr]:"Linear",[kr]:"Reinhard",[Vr]:"Cineon",[Wr]:"ACESFilmic",[qr]:"AgX",[rs]:"Neutral",[Xr]:"Custom"};function Lx(i,e){let t=Px[e];return t===void 0?(je("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vl=new O;function Dx(){mt.getLuminanceCoefficients(vl);let i=vl.x.toFixed(4),e=vl.y.toFixed(4),t=vl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ux(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ia).join(`
`)}function Nx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Fx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function ia(i){return i!==""}function wf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Af(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Bx=/^[ \t]*#include +<([\w\d./]+)>/gm;function ih(i){return i.replace(Bx,Ox)}function Ox(i,e){let t=ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ih(t)}var zx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Rf(i){return i.replace(zx,Hx)}function Hx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Gx={[is]:"SHADOWMAP_TYPE_PCF",[Gs]:"SHADOWMAP_TYPE_VSM"};function kx(i){return Gx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vx={[ki]:"ENVMAP_MODE_REFRACTION"};function Wx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Vx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Xx={[Pc]:"ENVMAP_BLENDING_MULTIPLY",[ku]:"ENVMAP_BLENDING_MIX",[Vu]:"ENVMAP_BLENDING_ADD"};function qx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Xx[i.combine]||"ENVMAP_BLENDING_NONE"}function Yx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=kx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Wx(t),u=qx(t),f=Ux(t),d=Nx(r),g=s.createProgram(),_,m,p=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ia).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d].filter(ia).join(`
`),m.length>0&&(m+=`
`)):(_=[Cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ia).join(`
`),m=[Cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,d,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ii?"#define TONE_MAPPING":"",t.toneMapping!==ii?ut.tonemapping_pars_fragment:"",t.toneMapping!==ii?Lx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ut.colorspace_pars_fragment,Ix("linearToOutputTexel",t.outputColorSpace),Dx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ia).join(`
`)),a=ih(a),a=wf(a,t),a=Af(a,t),o=ih(o),o=wf(o,t),o=Af(o,t),a=Rf(a),o=Rf(o),t.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,_=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Vc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let v=p+_+a,T=p+m+o,M=bf(s,s.VERTEX_SHADER,v),I=bf(s,s.FRAGMENT_SHADER,T);s.attachShader(g,M),s.attachShader(g,I),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(b){if(i.debug.checkShaderErrors){let C=s.getProgramInfoLog(g)||"",N=s.getShaderInfoLog(M)||"",P=s.getShaderInfoLog(I)||"",F=C.trim(),V=N.trim(),$=P.trim(),k=!0,D=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,I);else{let G=Tf(s,M,"vertex"),ee=Tf(s,I,"fragment");tt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+F+`
`+G+`
`+ee)}else F!==""?je("WebGLProgram: Program Info Log:",F):(V===""||$==="")&&(D=!1);D&&(b.diagnostics={runnable:k,programLog:F,vertexShader:{log:V,prefix:_},fragmentShader:{log:$,prefix:m}})}s.deleteShader(M),s.deleteShader(I),x=new Ws(s,g),E=Fx(s,g)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let E;this.getAttributes=function(){return E===void 0&&S(this),E};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(g,wx)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ax++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=I,this}var Zx=0,sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rh(e),t.set(e,n)),n}},rh=class{constructor(e){this.id=Zx++,this.code=e,this.usedTimes=0}};function Jx(i){return i===Vi||i===jr||i===ea}function $x(i,e,t,n,s,r){let a=new Cs,o=new sh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,E,w,b,C,N){let P=b.fog,F=C.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?b.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,k=e.get(x.envMap||V,$),D=f[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&je("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let ee=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,q=ee!==void 0?ee.length:0,te=0;F.morphAttributes.position!==void 0&&(te=1),F.morphAttributes.normal!==void 0&&(te=2),F.morphAttributes.color!==void 0&&(te=3);let xe,Z,he,de;if(D){let Ge=ai[D];xe=Ge.vertexShader,Z=Ge.fragmentShader}else{xe=x.vertexShader,Z=x.fragmentShader;let Ge=o.getVertexShaderStage(x),lt=o.getFragmentShaderStage(x);o.update(x,Ge,lt),he=Ge.id,de=lt.id}let ye=i.getRenderTarget(),pe=i.state.buffers.depth.getReversed(),H=C.isInstancedMesh===!0,J=C.isBatchedMesh===!0,Q=!!x.map,ue=!!x.matcap,j=!!k,z=j&&k.isPMREMTexture===!0,ie=!!x.aoMap,re=!!x.lightMap,me=!!x.bumpMap&&x.wireframe===!1,be=!!x.normalMap,De=!!x.displacementMap,U=!!x.emissiveMap,W=!!x.metalnessMap,Y=!!x.roughnessMap,we=x.anisotropy>0,L=x.clearcoat>0,fe=x.diffuseRoughness>0,Me=x.dispersion>0,se=x.retroreflectivity>0,K=x.iridescence>0,Re=x.sheen>0,Le=x.transmission>0,Ce=we&&!!x.anisotropyMap,R=L&&!!x.clearcoatMap,y=L&&!!x.clearcoatNormalMap,ne=L&&!!x.clearcoatRoughnessMap,Ae=fe&&!!x.diffuseRoughnessMap,_e=K&&!!x.iridescenceMap,Se=K&&!!x.iridescenceThicknessMap,Ee=Re&&!!x.sheenColorMap,le=Re&&!!x.sheenRoughnessMap,oe=!!x.specularMap,Ne=!!x.specularColorMap,Be=!!x.specularIntensityMap,B=Le&&!!x.transmissionMap,ve=Le&&!!x.thicknessMap,Ie=!!x.gradientMap,Ue=!!x.alphaMap,Fe=x.alphaTest>0,Oe=!!x.alphaHash,nt=!!x.extensions,Pe=ii;x.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(Pe=i.toneMapping);let ct=z?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Xe={shaderID:D,shaderType:x.type,shaderName:x.name,vertexShader:xe,fragmentShader:Z,defines:x.defines,customVertexShaderID:he,customFragmentShaderID:de,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:J,batchingColor:J&&C._colorsTexture!==null,instancing:H,instancingColor:H&&C.instanceColor!==null,instancingMorph:H&&C.morphTexture!==null,outputColorSpace:ye===null?i.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Q,matcap:ue,envMap:j,envMapMode:j&&k.mapping,envMapPMREM:z,envMapMaxLod:z?ct.length-1:null,envMapSize:z?ct[0].width:null,aoMap:ie,lightMap:re,bumpMap:me,normalMap:be,displacementMap:De,emissiveMap:U,normalMapObjectSpace:be&&x.normalMapType===Yu,normalMapTangentSpace:be&&x.normalMapType===gl,packedNormalMap:be&&x.normalMapType===gl&&Jx(x.normalMap.format),metalnessMap:W,roughnessMap:Y,anisotropy:we,anisotropyMap:Ce,clearcoat:L,clearcoatMap:R,clearcoatNormalMap:y,clearcoatRoughnessMap:ne,diffuseRoughness:fe,diffuseRoughnessMap:Ae,dispersion:Me,retroreflection:se,iridescence:K,iridescenceMap:_e,iridescenceThicknessMap:Se,sheen:Re,sheenColorMap:Ee,sheenRoughnessMap:le,specularMap:oe,specularColorMap:Ne,specularIntensityMap:Be,transmission:Le,transmissionMap:B,thicknessMap:ve,gradientMap:Ie,opaque:x.transparent===!1&&x.blending===ks&&x.alphaToCoverage===!1,alphaMap:Ue,alphaTest:Fe,alphaHash:Oe,combine:x.combine,mapUv:Q&&d(x.map.channel),aoMapUv:ie&&d(x.aoMap.channel),lightMapUv:re&&d(x.lightMap.channel),bumpMapUv:me&&d(x.bumpMap.channel),normalMapUv:be&&d(x.normalMap.channel),displacementMapUv:De&&d(x.displacementMap.channel),emissiveMapUv:U&&d(x.emissiveMap.channel),metalnessMapUv:W&&d(x.metalnessMap.channel),roughnessMapUv:Y&&d(x.roughnessMap.channel),anisotropyMapUv:Ce&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ae&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:Se&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:le&&d(x.sheenRoughnessMap.channel),specularMapUv:oe&&d(x.specularMap.channel),specularColorMapUv:Ne&&d(x.specularColorMap.channel),specularIntensityMapUv:Be&&d(x.specularIntensityMap.channel),transmissionMapUv:B&&d(x.transmissionMap.channel),thicknessMapUv:ve&&d(x.thicknessMap.channel),alphaMapUv:Ue&&d(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(be||we),vertexNormals:!!F.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!F.attributes.uv&&(Q||Ue),fog:!!P,useFog:x.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||F.attributes.normal===void 0&&be===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:pe,skinning:C.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:te,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(Ge=>Ge.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:Pe,decodeVideoTexture:Q&&x.map.isVideoTexture===!0&&mt.getTransfer(x.map.colorSpace)===Et,decodeVideoTextureEmissive:U&&x.emissiveMap.isVideoTexture===!0&&mt.getTransfer(x.emissiveMap.colorSpace)===Et,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===yt,flipSided:x.side===Kt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:nt&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&x.extensions.multiDraw===!0||J)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function _(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let w in x.defines)E.push(w),E.push(x.defines[w]);return x.isRawShaderMaterial===!1&&(m(E,x),p(E,x)),E.push(x.customProgramCacheKey),E.join()}function m(x,E){x.push(E.precision),x.push(E.outputColorSpace),x.push(E.envMapMode),x.push(E.envMapPMREM),x.push(E.envMapMaxLod),x.push(E.envMapSize),x.push(E.mapUv),x.push(E.alphaMapUv),x.push(E.lightMapUv),x.push(E.aoMapUv),x.push(E.bumpMapUv),x.push(E.normalMapUv),x.push(E.displacementMapUv),x.push(E.emissiveMapUv),x.push(E.metalnessMapUv),x.push(E.roughnessMapUv),x.push(E.anisotropyMapUv),x.push(E.clearcoatMapUv),x.push(E.clearcoatNormalMapUv),x.push(E.clearcoatRoughnessMapUv),x.push(E.diffuseRoughnessMapUv),x.push(E.iridescenceMapUv),x.push(E.iridescenceThicknessMapUv),x.push(E.sheenColorMapUv),x.push(E.sheenRoughnessMapUv),x.push(E.specularMapUv),x.push(E.specularColorMapUv),x.push(E.specularIntensityMapUv),x.push(E.transmissionMapUv),x.push(E.thicknessMapUv),x.push(E.combine),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.numSunLights),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numSunLightShadows),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.numLightProbeGrids),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function p(x,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){let E=f[x.type],w;if(E){let b=ai[E];w=Ti.clone(b.uniforms)}else w=x.uniforms;return w}function T(x,E){let w=h.get(E);return w!==void 0?++w.usedTimes:(w=new Yx(i,E,x,s),c.push(w),h.set(E,w)),w}function M(x){if(--x.usedTimes===0){let E=c.indexOf(x);c[E]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function I(x){o.remove(x)}function S(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:v,acquireProgram:T,releaseProgram:M,releaseShaderCache:I,programs:c,dispose:S}}function Kx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Qx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function If(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Pf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,g,_,m,p){let v=i[e];return v===void 0?(v={id:f.id,object:f,geometry:d,material:g,materialVariant:a(f),groupOrder:_,renderOrder:f.renderOrder,z:m,group:p},i[e]=v):(v.id=f.id,v.object=f,v.geometry=d,v.material=g,v.materialVariant=a(f),v.groupOrder=_,v.renderOrder=f.renderOrder,v.z=m,v.group=p),e++,v}function l(f,d,g,_,m,p,v){v.reversedDepth===!0&&(m=-m);let T=o(f,d,g,_,m,p);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(f,d,g,_,m,p){let v=o(f,d,g,_,m,p);g.transmission>0?n.unshift(v):g.transparent===!0?s.unshift(v):t.unshift(v)}function h(f,d){t.length>1&&t.sort(f||Qx),n.length>1&&n.sort(d||If),s.length>1&&s.sort(d||If)}function u(){for(let f=e,d=i.length;f<d;f++){let g=i[f];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function jx(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Pf,i.set(n,[a])):s>=r.length?(a=new Pf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function e_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new qe};break;case"SpotLight":t={position:new O,direction:new O,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function t_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var n_=0;function i_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function s_(i){let e=new e_,t=t_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new at,a=new at;function o(c){let h=0,u=0,f=0,d=0,g=0,_=0,m=0,p=0,v=0,T=0,M=0,I=0,S=0,x=0,E=0,w=0;c.sort(i_);for(let C=0,N=c.length;C<N;C++){let P=c[C],F=P.color,V=P.intensity,$=P.distance,k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Vi?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=F.r*V,u+=F.g*V,f+=F.b*V;else if(P.isSunLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,ee=t.get(P);ee.shadowIntensity=G.intensity,ee.shadowBias=G.bias,ee.shadowNormalBias=G.normalBias,ee.shadowRadius=G.radius,ee.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[g]=ee,n.sunShadowMap[g]=k;let q=G.getViewportCount();for(let te=0;te<q;te++)n.sunShadowMatrix[_+te]=G.getMatrix(te),n.sunShadowCascade[_+te]=G._cascadeData[te];_+=q,g++}n.sun[d]=D,d++}else if(P.isDirectionalLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let G=P.shadow,ee=t.get(P);ee.shadowIntensity=G.intensity,ee.shadowBias=G.bias,ee.shadowNormalBias=G.normalBias,ee.shadowRadius=G.radius,ee.shadowMapSize=G.mapSize,n.directionalShadow[m]=ee,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=P.shadow.matrix,I++}n.directional[m]=D,m++}else if(P.isSpotLight){let D=e.get(P);D.position.setFromMatrixPosition(P.matrixWorld),D.color.copy(F).multiplyScalar(V),D.distance=$,D.coneCos=Math.cos(P.angle),D.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),D.decay=P.decay,n.spot[v]=D;let G=P.shadow;if(P.map&&(n.spotLightMap[E]=P.map,E++,G.updateMatrices(P),P.castShadow&&w++),n.spotLightMatrix[v]=G.matrix,P.castShadow){let ee=t.get(P);ee.shadowIntensity=G.intensity,ee.shadowBias=G.bias,ee.shadowNormalBias=G.normalBias,ee.shadowRadius=G.radius,ee.shadowMapSize=G.mapSize,n.spotShadow[v]=ee,n.spotShadowMap[v]=k,x++}v++}else if(P.isRectAreaLight){let D=e.get(P);D.color.copy(F).multiplyScalar(V),D.halfWidth.set(P.width*.5,0,0),D.halfHeight.set(0,P.height*.5,0),n.rectArea[T]=D,T++}else if(P.isPointLight){let D=e.get(P);if(D.color.copy(P.color).multiplyScalar(P.intensity),D.distance=P.distance,D.decay=P.decay,P.castShadow){let G=P.shadow,ee=t.get(P);ee.shadowIntensity=G.intensity,ee.shadowBias=G.bias,ee.shadowNormalBias=G.normalBias,ee.shadowRadius=G.radius,ee.shadowMapSize=G.mapSize,ee.shadowCameraNear=G.camera.near,ee.shadowCameraFar=G.camera.far,n.pointShadow[p]=ee,n.pointShadowMap[p]=k,n.pointShadowMatrix[p]=P.shadow.matrix,S++}n.point[p]=D,p++}else if(P.isHemisphereLight){let D=e.get(P);D.skyColor.copy(P.color).multiplyScalar(V),D.groundColor.copy(P.groundColor).multiplyScalar(V),n.hemi[M]=D,M++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ke.LTC_FLOAT_1,n.rectAreaLTC2=ke.LTC_FLOAT_2):(n.rectAreaLTC1=ke.LTC_HALF_1,n.rectAreaLTC2=ke.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let b=n.hash;(b.sunLength!==d||b.directionalLength!==m||b.pointLength!==p||b.spotLength!==v||b.rectAreaLength!==T||b.hemiLength!==M||b.numSunShadows!==g||b.numDirectionalShadows!==I||b.numPointShadows!==S||b.numSpotShadows!==x||b.numSpotMaps!==E)&&(n.sun.length=d,n.directional.length=m,n.spot.length=v,n.rectArea.length=T,n.point.length=p,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.directionalShadowMatrix.length=I,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+E-w,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=w,b.sunLength=d,b.directionalLength=m,b.pointLength=p,b.spotLength=v,b.rectAreaLength=T,b.hemiLength=M,b.numSunShadows=g,b.numDirectionalShadows=I,b.numPointShadows=S,b.numSpotShadows=x,b.numSpotMaps=E,n.version=n_++)}function l(c,h){let u=0,f=0,d=0,g=0,_=0,m=0,p=h.matrixWorldInverse;for(let v=0,T=c.length;v<T;v++){let M=c[v];if(M.isSunLight){let I=n.sun[u];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(p),u++}else if(M.isDirectionalLight){let I=n.directional[f];I.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),f++}else if(M.isSpotLight){let I=n.spot[g];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(p),I.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(p),g++}else if(M.isRectAreaLight){let I=n.rectArea[_];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(p),a.identity(),r.copy(M.matrixWorld),r.premultiply(p),a.extractRotation(r),I.halfWidth.set(M.width*.5,0,0),I.halfHeight.set(0,M.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),_++}else if(M.isPointLight){let I=n.point[d];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){let I=n.hemi[m];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Lf(i){let e=new s_(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function r_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Lf(i),e.set(s,[o])):r>=a.length?(o=new Lf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var a_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,o_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,l_=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],c_=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],Df=new at,na=new O,Qc=new O;function h_(i,e,t){let n=new Ui,s=new Te,r=new Te,a=new St,o=new _i,l=new yo,c={},h=t.maxTextureSize,u={[Gi]:Kt,[Kt]:Gi,[yt]:yt},f=new Dt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:a_,fragmentShader:o_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new gt;g.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new We(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=is;let p=this.type;this.render=function(S,x,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===bu&&(je("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=is);let w=i.getRenderTarget(),b=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(yi),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=p!==this.type;P&&x.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=S.length;F<V;F++){let $=S[F],k=$.shadow;if(k===void 0){je("WebGLShadowMap:",$,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let D=k.getFrameExtents();s.multiply(D),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/D.x),s.x=r.x*D.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/D.y),s.y=r.y*D.y,k.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=G,k.map===null||P===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===Gs){if($.isPointLight){je("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Bt(s.x,s.y,{format:Vi,type:kt,minFilter:Jt,magFilter:Jt,generateMipmaps:!1}),k.map.texture.name=$.name+".shadowMap",k.map.depthTexture=new Hn(s.x,s.y,ln),k.map.depthTexture.name=$.name+".shadowMapDepth",k.map.depthTexture.format=Qn,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Nt,k.map.depthTexture.magFilter=Nt}else $.isPointLight?(k.map=new sa(s.x),k.map.depthTexture=new Er(s.x,Mn)):(k.map=new Bt(s.x,s.y),k.map.depthTexture=new Hn(s.x,s.y,Mn)),k.map.depthTexture.name=$.name+".shadowMap",k.map.depthTexture.format=Qn,this.type===is?(k.map.depthTexture.compareFunction=G?Gc:Hc,k.map.depthTexture.minFilter=Jt,k.map.depthTexture.magFilter=Jt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Nt,k.map.depthTexture.magFilter=Nt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);let ee=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();$.isPointLight!==!0&&k.updateMatrices($,E);let q=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:E.layers;for(let te=0;te<ee;te++){let xe=k.getCamera(te);if($.isPointLight){let Z=k.camera,he=k.matrix,de=$.distance||Z.far;de!==Z.far&&(Z.far=de,Z.updateProjectionMatrix()),na.setFromMatrixPosition($.matrixWorld),Z.position.copy(na),Qc.copy(Z.position),Qc.add(l_[te]),Z.up.copy(c_[te]),Z.lookAt(Qc),Z.updateMatrixWorld(),he.makeTranslation(-na.x,-na.y,-na.z),Df.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Df,Z.coordinateSystem,Z.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,te),i.clear();else{te===0&&(i.setRenderTarget(k.map),i.clear());let Z=k.getViewport(te);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),N.viewport(a)}n=k.getFrustum(te),M(x,E,xe,$,q,this.type)}k.isPointLightShadow!==!0&&this.type===Gs&&v(k,E),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,b,C)};function v(S,x){let E=e.update(_);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Bt(s.x,s.y,{format:Vi,type:kt}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,E,f,_,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,E,d,_,null)}function T(S,x,E,w){let b=null,C=E.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)b=C;else if(b=E.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let N=b.uuid,P=x.uuid,F=c[N];F===void 0&&(F={},c[N]=F);let V=F[P];V===void 0&&(V=b.clone(),F[P]=V,x.addEventListener("dispose",I)),b=V}if(b.visible=x.visible,b.wireframe=x.wireframe,w===Gs?b.side=x.shadowSide!==null?x.shadowSide:x.side:b.side=x.shadowSide!==null?x.shadowSide:u[x.side],b.alphaMap=x.alphaMap,b.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,b.map=x.map,b.clipShadows=x.clipShadows,b.clippingPlanes=x.clippingPlanes,b.clipIntersection=x.clipIntersection,b.displacementMap=x.displacementMap,b.displacementScale=x.displacementScale,b.displacementBias=x.displacementBias,b.wireframeLinewidth=x.wireframeLinewidth,b.linewidth=x.linewidth,E.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let N=i.properties.get(b);N.light=E}return b}function M(S,x,E,w,b,C){if(S.visible===!1)return;if(S.layers.test(b)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&C===Gs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,S.matrixWorld);let F=e.update(S),V=S.material;if(Array.isArray(V)){let $=F.groups;for(let k=0,D=$.length;k<D;k++){let G=$[k],ee=V[G.materialIndex];if(ee&&ee.visible){let q=T(S,ee,w,C);S.onBeforeShadow(i,S,x,E,F,q,G),i.renderBufferDirect(E,null,F,q,S,G),S.onAfterShadow(i,S,x,E,F,q,G)}}}else if(V.visible){let $=T(S,V,w,C);S.onBeforeShadow(i,S,x,E,F,$,null),i.renderBufferDirect(E,null,F,$,S,null),S.onAfterShadow(i,S,x,E,F,$,null)}}let P=S.children;for(let F=0,V=P.length;F<V;F++)M(P[F],x,E,w,b,C)}function I(S){S.target.removeEventListener("dispose",I);for(let E in c){let w=c[E],b=S.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}function u_(i,e){function t(){let B=!1,ve=new St,Ie=null,Ue=new St(0,0,0,0);return{setMask:function(Fe){Ie!==Fe&&!B&&(i.colorMask(Fe,Fe,Fe,Fe),Ie=Fe)},setLocked:function(Fe){B=Fe},setClear:function(Fe,Oe,nt,Pe,ct){ct===!0&&(Fe*=Pe,Oe*=Pe,nt*=Pe),ve.set(Fe,Oe,nt,Pe),Ue.equals(ve)===!1&&(i.clearColor(Fe,Oe,nt,Pe),Ue.copy(ve))},reset:function(){B=!1,Ie=null,Ue.set(-1,0,0,0)}}}function n(){let B=!1,ve=!1,Ie=null,Ue=null,Fe=null;return{setReversed:function(Oe){if(ve!==Oe){let nt=e.get("EXT_clip_control");Oe?nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.ZERO_TO_ONE_EXT):nt.clipControlEXT(nt.LOWER_LEFT_EXT,nt.NEGATIVE_ONE_TO_ONE_EXT),ve=Oe;let Pe=Fe;Fe=null,this.setClear(Pe)}},getReversed:function(){return ve},setTest:function(Oe){Oe?pe(i.DEPTH_TEST):H(i.DEPTH_TEST)},setMask:function(Oe){Ie!==Oe&&!B&&(i.depthMask(Oe),Ie=Oe)},setFunc:function(Oe){if(ve&&(Oe=rf[Oe]),Ue!==Oe){switch(Oe){case Ka:i.depthFunc(i.NEVER);break;case Qa:i.depthFunc(i.ALWAYS);break;case ja:i.depthFunc(i.LESS);break;case Ts:i.depthFunc(i.LEQUAL);break;case eo:i.depthFunc(i.EQUAL);break;case to:i.depthFunc(i.GEQUAL);break;case no:i.depthFunc(i.GREATER);break;case io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=Oe}},setLocked:function(Oe){B=Oe},setClear:function(Oe){Fe!==Oe&&(Fe=Oe,ve&&(Oe=1-Oe),i.clearDepth(Oe))},reset:function(){B=!1,Ie=null,Ue=null,Fe=null,ve=!1}}}function s(){let B=!1,ve=null,Ie=null,Ue=null,Fe=null,Oe=null,nt=null,Pe=null,ct=null;return{setTest:function(Xe){B||(Xe?pe(i.STENCIL_TEST):H(i.STENCIL_TEST))},setMask:function(Xe){ve!==Xe&&!B&&(i.stencilMask(Xe),ve=Xe)},setFunc:function(Xe,Ge,lt){(Ie!==Xe||Ue!==Ge||Fe!==lt)&&(i.stencilFunc(Xe,Ge,lt),Ie=Xe,Ue=Ge,Fe=lt)},setOp:function(Xe,Ge,lt){(Oe!==Xe||nt!==Ge||Pe!==lt)&&(i.stencilOp(Xe,Ge,lt),Oe=Xe,nt=Ge,Pe=lt)},setLocked:function(Xe){B=Xe},setClear:function(Xe){ct!==Xe&&(i.clearStencil(Xe),ct=Xe)},reset:function(){B=!1,ve=null,Ie=null,Ue=null,Fe=null,Oe=null,nt=null,Pe=null,ct=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,g=[],_=null,m=!1,p=null,v=null,T=null,M=null,I=null,S=null,x=null,E=new qe(0,0,0),w=0,b=!1,C=null,N=null,P=null,F=null,V=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,D=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(D=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=D>=1):G.indexOf("OpenGL ES")!==-1&&(D=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=D>=2);let ee=null,q={},te=i.getParameter(i.SCISSOR_BOX),xe=i.getParameter(i.VIEWPORT),Z=new St().fromArray(te),he=new St().fromArray(xe);function de(B,ve,Ie,Ue){let Fe=new Uint8Array(4),Oe=i.createTexture();i.bindTexture(B,Oe),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let nt=0;nt<Ie;nt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(ve,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,Fe):i.texImage2D(ve+nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Fe);return Oe}let ye={};ye[i.TEXTURE_2D]=de(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=de(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=de(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=de(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),pe(i.DEPTH_TEST),a.setFunc(Ts),be(!1),De(wc),pe(i.CULL_FACE),re(yi);function pe(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function H(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function J(B,ve){return B===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===ve&&f[i.READ_FRAMEBUFFER]===ve?!1:(i.bindFramebuffer(i.FRAMEBUFFER,ve),f[i.DRAW_FRAMEBUFFER]=ve,f[i.READ_FRAMEBUFFER]=ve,!0):f[B]===ve?!1:(i.bindFramebuffer(B,ve),f[B]=ve,!0)}function Q(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),f[B]||null}function ue(B,ve){let Ie=g,Ue=!1;if(B){Ie=d.get(ve),Ie===void 0&&(Ie=[],d.set(ve,Ie));let Fe=B.textures;if(Ie.length!==Fe.length||Ie[0]!==i.COLOR_ATTACHMENT0){for(let Oe=0,nt=Fe.length;Oe<nt;Oe++)Ie[Oe]=i.COLOR_ATTACHMENT0+Oe;Ie.length=Fe.length,Ue=!0}}else Ie[0]!==i.BACK&&(Ie[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(Ie)}function j(B){return _!==B?(i.useProgram(B),_=B,!0):!1}let z={[ss]:i.FUNC_ADD,[Tu]:i.FUNC_SUBTRACT,[wu]:i.FUNC_REVERSE_SUBTRACT};z[Au]=i.MIN,z[Ru]=i.MAX;let ie={[Cu]:i.ZERO,[Iu]:i.ONE,[Pu]:i.SRC_COLOR,[Cc]:i.SRC_ALPHA,[Bu]:i.SRC_ALPHA_SATURATE,[Nu]:i.DST_COLOR,[Du]:i.DST_ALPHA,[Lu]:i.ONE_MINUS_SRC_COLOR,[Ic]:i.ONE_MINUS_SRC_ALPHA,[Fu]:i.ONE_MINUS_DST_COLOR,[Uu]:i.ONE_MINUS_DST_ALPHA,[Ou]:i.CONSTANT_COLOR,[zu]:i.ONE_MINUS_CONSTANT_COLOR,[Hu]:i.CONSTANT_ALPHA,[Gu]:i.ONE_MINUS_CONSTANT_ALPHA};function re(B,ve,Ie,Ue,Fe,Oe,nt,Pe,ct,Xe){if(B===yi){m===!0&&(H(i.BLEND),m=!1);return}if(m===!1&&(pe(i.BLEND),m=!0),B!==Eu){if(B!==p||Xe!==b){if((v!==ss||I!==ss)&&(i.blendEquation(i.FUNC_ADD),v=ss,I=ss),Xe)switch(B){case ks:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mi:i.blendFunc(i.ONE,i.ONE);break;case Ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:tt("WebGLState: Invalid blending: ",B);break}else switch(B){case ks:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ac:tt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rc:tt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:tt("WebGLState: Invalid blending: ",B);break}T=null,M=null,S=null,x=null,E.set(0,0,0),w=0,p=B,b=Xe}return}Fe=Fe||ve,Oe=Oe||Ie,nt=nt||Ue,(ve!==v||Fe!==I)&&(i.blendEquationSeparate(z[ve],z[Fe]),v=ve,I=Fe),(Ie!==T||Ue!==M||Oe!==S||nt!==x)&&(i.blendFuncSeparate(ie[Ie],ie[Ue],ie[Oe],ie[nt]),T=Ie,M=Ue,S=Oe,x=nt),(Pe.equals(E)===!1||ct!==w)&&(i.blendColor(Pe.r,Pe.g,Pe.b,ct),E.copy(Pe),w=ct),p=B,b=!1}function me(B,ve){B.side===yt?H(i.CULL_FACE):pe(i.CULL_FACE);let Ie=B.side===Kt;ve&&(Ie=!Ie),be(Ie),B.blending===ks&&B.transparent===!1?re(yi):re(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let Ue=B.stencilWrite;o.setTest(Ue),Ue&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),W(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):H(i.SAMPLE_ALPHA_TO_COVERAGE)}function be(B){C!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),C=B)}function De(B){B!==Mu?(pe(i.CULL_FACE),B!==N&&(B===wc?i.cullFace(i.BACK):B===Su?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):H(i.CULL_FACE),N=B}function U(B){B!==P&&(k&&i.lineWidth(B),P=B)}function W(B,ve,Ie){B?(pe(i.POLYGON_OFFSET_FILL),(F!==ve||V!==Ie)&&(F=ve,V=Ie,a.getReversed()&&(ve=-ve,Ie=-Ie),i.polygonOffset(ve,Ie))):H(i.POLYGON_OFFSET_FILL)}function Y(B){B?pe(i.SCISSOR_TEST):H(i.SCISSOR_TEST)}function we(B){B===void 0&&(B=i.TEXTURE0+$-1),ee!==B&&(i.activeTexture(B),ee=B)}function L(B,ve,Ie){Ie===void 0&&(ee===null?Ie=i.TEXTURE0+$-1:Ie=ee);let Ue=q[Ie];Ue===void 0&&(Ue={type:void 0,texture:void 0},q[Ie]=Ue),(Ue.type!==B||Ue.texture!==ve)&&(ee!==Ie&&(i.activeTexture(Ie),ee=Ie),i.bindTexture(B,ve||ye[B]),Ue.type=B,Ue.texture=ve)}function fe(){let B=q[ee];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Me(){try{i.compressedTexImage2D(...arguments)}catch(B){tt("WebGLState:",B)}}function se(){try{i.compressedTexImage3D(...arguments)}catch(B){tt("WebGLState:",B)}}function K(){try{i.texSubImage2D(...arguments)}catch(B){tt("WebGLState:",B)}}function Re(){try{i.texSubImage3D(...arguments)}catch(B){tt("WebGLState:",B)}}function Le(){try{i.compressedTexSubImage2D(...arguments)}catch(B){tt("WebGLState:",B)}}function Ce(){try{i.compressedTexSubImage3D(...arguments)}catch(B){tt("WebGLState:",B)}}function R(){try{i.texStorage2D(...arguments)}catch(B){tt("WebGLState:",B)}}function y(){try{i.texStorage3D(...arguments)}catch(B){tt("WebGLState:",B)}}function ne(){try{i.texImage2D(...arguments)}catch(B){tt("WebGLState:",B)}}function Ae(){try{i.texImage3D(...arguments)}catch(B){tt("WebGLState:",B)}}function _e(B){return u[B]!==void 0?u[B]:i.getParameter(B)}function Se(B,ve){u[B]!==ve&&(i.pixelStorei(B,ve),u[B]=ve)}function Ee(B){Z.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),Z.copy(B))}function le(B){he.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),he.copy(B))}function oe(B,ve){let Ie=c.get(ve);Ie===void 0&&(Ie=new WeakMap,c.set(ve,Ie));let Ue=Ie.get(B);Ue===void 0&&(Ue=i.getUniformBlockIndex(ve,B.name),i.uniformBlockBinding(ve,Ue,Ue),Ie.set(B,Ue))}function Ne(B,ve,Ie){let Fe=c.get(ve).get(B);l[Fe]!==Ie&&(i.bindBufferBase(i.UNIFORM_BUFFER,Fe,Ie),l[Fe]=Ie)}function Be(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},ee=null,q={},f={},l={},d=new WeakMap,g=[],_=null,m=!1,p=null,v=null,T=null,M=null,I=null,S=null,x=null,E=new qe(0,0,0),w=0,b=!1,C=null,N=null,P=null,F=null,V=null,Z.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:pe,disable:H,bindFramebuffer:J,getBoundFramebuffer:Q,drawBuffers:ue,useProgram:j,setBlending:re,setMaterial:me,setFlipSided:be,setCullFace:De,setLineWidth:U,setPolygonOffset:W,setScissorTest:Y,activeTexture:we,bindTexture:L,unbindTexture:fe,compressedTexImage2D:Me,compressedTexImage3D:se,texImage2D:ne,texImage3D:Ae,pixelStorei:Se,getParameter:_e,updateUBOMapping:oe,uniformBlockBinding:Ne,texStorage2D:R,texStorage3D:y,texSubImage2D:K,texSubImage3D:Re,compressedTexSubImage2D:Le,compressedTexSubImage3D:Ce,scissor:Ee,viewport:le,reset:Be}}function f_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Te,h=new WeakMap,u=new Set,f,d=new WeakMap,g=new Set,_=new FinalizationRegistry(R=>g.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,y){return m?new OffscreenCanvas(R,y):dr("canvas")}function v(R,y,ne){let Ae=1,_e=Ce(R);if((_e.width>ne||_e.height>ne)&&(Ae=ne/Math.max(_e.width,_e.height)),Ae<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Se=Math.floor(Ae*_e.width),Ee=Math.floor(Ae*_e.height);f===void 0&&(f=p(Se,Ee));let le=y?p(Se,Ee):f;return le.width=Se,le.height=Ee,le.getContext("2d").drawImage(R,0,0,Se,Ee),je("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+Se+"x"+Ee+")."),le}else return"data"in R&&je("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),R;return R}function T(R){return R.type===ln&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function M(R){i.generateMipmap(R)}function I(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,y,ne,Ae,_e,Se=!1){if(R!==null){if(i[R]!==void 0)return i[R];je("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Ee;Ae&&(Ee=e.get("EXT_texture_norm16"),Ee||je("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let le=y;if(y===i.RED&&(ne===i.FLOAT&&(le=i.R32F),ne===i.HALF_FLOAT&&(le=i.R16F),ne===i.UNSIGNED_BYTE&&(le=i.R8),ne===i.UNSIGNED_SHORT&&Ee&&(le=Ee.R16_EXT),ne===i.SHORT&&Ee&&(le=Ee.R16_SNORM_EXT)),y===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(le=i.R8UI),ne===i.UNSIGNED_SHORT&&(le=i.R16UI),ne===i.UNSIGNED_INT&&(le=i.R32UI),ne===i.BYTE&&(le=i.R8I),ne===i.SHORT&&(le=i.R16I),ne===i.INT&&(le=i.R32I)),y===i.RG&&(ne===i.FLOAT&&(le=i.RG32F),ne===i.HALF_FLOAT&&(le=i.RG16F),ne===i.UNSIGNED_BYTE&&(le=i.RG8),ne===i.UNSIGNED_SHORT&&Ee&&(le=Ee.RG16_EXT),ne===i.SHORT&&Ee&&(le=Ee.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(ne===i.UNSIGNED_BYTE&&(le=i.RG8UI),ne===i.UNSIGNED_SHORT&&(le=i.RG16UI),ne===i.UNSIGNED_INT&&(le=i.RG32UI),ne===i.BYTE&&(le=i.RG8I),ne===i.SHORT&&(le=i.RG16I),ne===i.INT&&(le=i.RG32I)),y===i.RGB_INTEGER&&(ne===i.UNSIGNED_BYTE&&(le=i.RGB8UI),ne===i.UNSIGNED_SHORT&&(le=i.RGB16UI),ne===i.UNSIGNED_INT&&(le=i.RGB32UI),ne===i.BYTE&&(le=i.RGB8I),ne===i.SHORT&&(le=i.RGB16I),ne===i.INT&&(le=i.RGB32I)),y===i.RGBA_INTEGER&&(ne===i.UNSIGNED_BYTE&&(le=i.RGBA8UI),ne===i.UNSIGNED_SHORT&&(le=i.RGBA16UI),ne===i.UNSIGNED_INT&&(le=i.RGBA32UI),ne===i.BYTE&&(le=i.RGBA8I),ne===i.SHORT&&(le=i.RGBA16I),ne===i.INT&&(le=i.RGBA32I)),y===i.RGB&&(ne===i.UNSIGNED_SHORT&&Ee&&(le=Ee.RGB16_EXT),ne===i.SHORT&&Ee&&(le=Ee.RGB16_SNORM_EXT),ne===i.UNSIGNED_INT_5_9_9_9_REV&&(le=i.RGB9_E5),ne===i.UNSIGNED_INT_10F_11F_11F_REV&&(le=i.R11F_G11F_B10F)),y===i.RGBA){let oe=Se?fr:mt.getTransfer(_e);ne===i.FLOAT&&(le=i.RGBA32F),ne===i.HALF_FLOAT&&(le=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(le=oe===Et?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT&&Ee&&(le=Ee.RGBA16_EXT),ne===i.SHORT&&Ee&&(le=Ee.RGBA16_SNORM_EXT),ne===i.UNSIGNED_SHORT_4_4_4_4&&(le=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(le=i.RGB5_A1)}return(le===i.R16F||le===i.R32F||le===i.RG16F||le===i.RG32F||le===i.RGBA16F||le===i.RGBA32F)&&e.get("EXT_color_buffer_float"),le}function x(R,y){let ne;return R?y===null||y===Mn||y===as?ne=i.DEPTH24_STENCIL8:y===ln?ne=i.DEPTH32F_STENCIL8:y===Vs&&(ne=i.DEPTH24_STENCIL8,je("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Mn||y===as?ne=i.DEPTH_COMPONENT24:y===ln?ne=i.DEPTH_COMPONENT32F:y===Vs&&(ne=i.DEPTH_COMPONENT16),ne}function E(R,y){return T(R)===!0||R.isFramebufferTexture&&R.minFilter!==Nt&&R.minFilter!==Jt?Math.log2(Math.max(y.width,y.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?y.mipmaps.length:1}function w(R){let y=new WeakRef(R);n.get(R).__ref=y,g.add(y),_.register(R,y,y)}function b(R){let y=n.get(R).__ref;y!==void 0&&(g.delete(y),_.unregister(y))}function C(R){P(R.target)}function N(R){F(R.target)}function P(R){R.removeEventListener("dispose",C),b(R),$(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function F(R){R.removeEventListener("dispose",N),b(R),D(R)}function V(){for(let R of g){let y=R.deref();y!==void 0&&(y.isRenderTarget===!0?F(y):P(y))}g.clear(),u.clear()}function $(R){let y=n.get(R);if(y.__webglInit===void 0)return;let ne=R.source,Ae=d.get(ne);if(Ae){let _e=Ae[y.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&k(R),Object.keys(Ae).length===0&&d.delete(ne)}n.remove(R)}function k(R){let y=n.get(R);i.deleteTexture(y.__webglTexture);let ne=R.source,Ae=d.get(ne);delete Ae[y.__cacheKey],a.memory.textures--}function D(R){let y=n.get(R);y.__depthDisposeCallback&&y.__depthDisposeCallback();let ne=R.depthTexture;if(ne&&ne.renderTarget===R&&P(ne),R.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(y.__webglFramebuffer[_e]))for(let Se=0;Se<y.__webglFramebuffer[_e].length;Se++)i.deleteFramebuffer(y.__webglFramebuffer[_e][Se]);else i.deleteFramebuffer(y.__webglFramebuffer[_e]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[_e])}else{if(Array.isArray(y.__webglFramebuffer))for(let _e=0;_e<y.__webglFramebuffer.length;_e++)i.deleteFramebuffer(y.__webglFramebuffer[_e]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let _e=0;_e<y.__webglColorRenderbuffer.length;_e++)y.__webglColorRenderbuffer[_e]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[_e]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let Ae=R.textures;for(let _e=0,Se=Ae.length;_e<Se;_e++){let Ee=n.get(Ae[_e]);Ee.__webglTexture&&(i.deleteTexture(Ee.__webglTexture),a.memory.textures--),n.remove(Ae[_e])}n.remove(R)}let G=0;function ee(){G=0}function q(){return G}function te(R){G=R}function xe(){let R=G;return R>=s.maxTextures&&je("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,R}function Z(R){let y=[];return y.push(R.wrapS),y.push(R.wrapT),y.push(R.wrapR||0),y.push(R.magFilter),y.push(R.minFilter),y.push(R.anisotropy),y.push(R.internalFormat),y.push(R.format),y.push(R.type),y.push(R.generateMipmaps),y.push(R.mipmapsAutoUpdate),y.push(R.premultiplyAlpha),y.push(R.flipY),y.push(R.unpackAlignment),y.push(R.colorSpace),y.join()}function he(R,y){let ne=n.get(R);if(R.isVideoTexture&&Re(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&ne.__version!==R.version){let Ae=R.image;if(Ae===null)je("WebGLRenderer: Texture marked for update but no image data found.");else if(Ae.complete===!1)je("WebGLRenderer: Texture marked for update but image is incomplete");else{re(ne,R,y);return}}else R.isExternalTexture&&(ne.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+y)}function de(R,y){let ne=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&ne.__version!==R.version){re(ne,R,y);return}else R.isExternalTexture&&(ne.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+y)}function ye(R,y){let ne=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&ne.__version!==R.version){re(ne,R,y);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+y)}function pe(R,y){let ne=n.get(R);if(R.version>0&&ne.__version!==R.version){me(ne,R,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+y)}let H={[Pi]:i.REPEAT,[$n]:i.CLAMP_TO_EDGE,[so]:i.MIRRORED_REPEAT},J={[Nt]:i.NEAREST,[Lo]:i.NEAREST_MIPMAP_NEAREST,[Dc]:i.NEAREST_MIPMAP_LINEAR,[Jt]:i.LINEAR,[Xu]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},Q={[Ju]:i.NEVER,[kc]:i.ALWAYS,[$u]:i.LESS,[Hc]:i.LEQUAL,[Ku]:i.EQUAL,[Gc]:i.GEQUAL,[Qu]:i.GREATER,[ju]:i.NOTEQUAL};function ue(R,y){let ne=y.magFilter,Ae=y.minFilter;if(y.type===ln&&y.format!==Qn&&y.format!==si&&e.has("OES_texture_float_linear")===!1&&((ne!==Nt||Ae!==Nt&&Ae!==Lo)&&An("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),ne=Nt,Ae=Ae!==Nt&&Ae!==Jt&&y.mipmaps.length>0?Lo:Nt),i.texParameteri(R,i.TEXTURE_WRAP_S,H[y.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,H[y.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,H[y.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,J[ne]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,J[Ae]),y.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Q[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Nt||y.minFilter!==Dc&&y.minFilter!==bi||y.type===ln&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let _e=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,_e.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function j(R,y){let ne=!1;R.__webglInit===void 0&&(R.__webglInit=!0,y.addEventListener("dispose",C),w(y));let Ae=y.source,_e=d.get(Ae);_e===void 0&&(_e={},d.set(Ae,_e));let Se=Z(y);if(Se!==R.__cacheKey){_e[Se]===void 0&&(_e[Se]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ne=!0),_e[Se].usedTimes++;let Ee=_e[R.__cacheKey];Ee!==void 0&&(_e[R.__cacheKey].usedTimes--,Ee.usedTimes===0&&k(y)),R.__cacheKey=Se,R.__webglTexture=_e[Se].texture}return ne}function z(R,y,ne){return Math.floor(Math.floor(R/ne)/y)}function ie(R,y,ne,Ae){let Se=R.updateRanges;if(Se.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,ne,Ae,y.data);else{Se.sort((Be,B)=>Be.start-B.start);let Ee=0;for(let Be=1;Be<Se.length;Be++){let B=Se[Ee],ve=Se[Be],Ie=B.start+B.count,Ue=z(ve.start,y.width,4),Fe=z(B.start,y.width,4);ve.start<=Ie+1&&Ue===Fe&&z(ve.start+ve.count-1,y.width,4)===Ue?B.count=Math.max(B.count,ve.start+ve.count-B.start):(++Ee,Se[Ee]=ve)}Se.length=Ee+1;let le=t.getParameter(i.UNPACK_ROW_LENGTH),oe=t.getParameter(i.UNPACK_SKIP_PIXELS),Ne=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Be=0,B=Se.length;Be<B;Be++){let ve=Se[Be],Ie=Math.floor(ve.start/4),Ue=Math.ceil(ve.count/4),Fe=Ie%y.width,Oe=Math.floor(Ie/y.width),nt=Ue,Pe=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(i.TEXTURE_2D,0,Fe,Oe,nt,Pe,ne,Ae,y.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,le),t.pixelStorei(i.UNPACK_SKIP_PIXELS,oe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ne)}}function re(R,y,ne){let Ae=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Ae=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Ae=i.TEXTURE_3D);let _e=j(R,y),Se=y.source;t.bindTexture(Ae,R.__webglTexture,i.TEXTURE0+ne);let Ee=n.get(Se);if(Se.version!==Ee.__version||_e===!0){if(t.activeTexture(i.TEXTURE0+ne),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let Pe=mt.getPrimaries(mt.workingColorSpace),ct=y.colorSpace===Ei?null:mt.getPrimaries(y.colorSpace),Xe=y.colorSpace===Ei||Pe===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let oe=v(y.image,!1,s.maxTextureSize);oe=Le(y,oe);let Ne=r.convert(y.format,y.colorSpace),Be=r.convert(y.type),B=S(y.internalFormat,Ne,Be,y.normalized,y.colorSpace,y.isVideoTexture);ue(Ae,y);let ve,Ie=y.mipmaps,Ue=y.isVideoTexture!==!0,Fe=Ee.__version===void 0||_e===!0,Oe=Se.dataReady,nt=E(y,oe);if(y.isDepthTexture)B=x(y.format===si,y.type),Fe&&(Ue?t.texStorage2D(i.TEXTURE_2D,1,B,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,B,oe.width,oe.height,0,Ne,Be,null));else if(y.isDataTexture)if(Ie.length>0){Ue&&Fe&&t.texStorage2D(i.TEXTURE_2D,nt,B,Ie[0].width,Ie[0].height);for(let Pe=0,ct=Ie.length;Pe<ct;Pe++)ve=Ie[Pe],Ue?Oe&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,ve.width,ve.height,Ne,Be,ve.data):t.texImage2D(i.TEXTURE_2D,Pe,B,ve.width,ve.height,0,Ne,Be,ve.data);y.generateMipmaps=!1}else Ue?(Fe&&t.texStorage2D(i.TEXTURE_2D,nt,B,oe.width,oe.height),Oe&&ie(y,oe,Ne,Be)):t.texImage2D(i.TEXTURE_2D,0,B,oe.width,oe.height,0,Ne,Be,oe.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ue&&Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,B,Ie[0].width,Ie[0].height,oe.depth);for(let Pe=0,ct=Ie.length;Pe<ct;Pe++)if(ve=Ie[Pe],y.format!==Cn)if(Ne!==null)if(Ue){if(Oe)if(y.layerUpdates.size>0){let Xe=$c(ve.width,ve.height,y.format,y.type);for(let Ge of y.layerUpdates){let lt=ve.data.subarray(Ge*Xe/ve.data.BYTES_PER_ELEMENT,(Ge+1)*Xe/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,Ge,ve.width,ve.height,1,Ne,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,0,ve.width,ve.height,oe.depth,Ne,ve.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Pe,B,ve.width,ve.height,oe.depth,0,ve.data,0,0);else je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?Oe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Pe,0,0,0,ve.width,ve.height,oe.depth,Ne,Be,ve.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Pe,B,ve.width,ve.height,oe.depth,0,Ne,Be,ve.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Ue&&Fe&&t.texStorage2D(i.TEXTURE_2D,nt,B,Ie[0].width,Ie[0].height);for(let Pe=0,ct=Ie.length;Pe<ct;Pe++)ve=Ie[Pe],y.format!==Cn?Ne!==null?Ue?Oe&&t.compressedTexSubImage2D(i.TEXTURE_2D,Pe,0,0,ve.width,ve.height,Ne,ve.data):t.compressedTexImage2D(i.TEXTURE_2D,Pe,B,ve.width,ve.height,0,ve.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?Oe&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,ve.width,ve.height,Ne,Be,ve.data):t.texImage2D(i.TEXTURE_2D,Pe,B,ve.width,ve.height,0,Ne,Be,ve.data)}else if(y.isDataArrayTexture)if(Ue){if(Fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,B,oe.width,oe.height,oe.depth),Oe)if(y.layerUpdates.size>0){let Pe=$c(oe.width,oe.height,y.format,y.type);for(let ct of y.layerUpdates){let Xe=oe.data.subarray(ct*Pe/oe.data.BYTES_PER_ELEMENT,(ct+1)*Pe/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ct,oe.width,oe.height,1,Ne,Be,Xe)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,Ne,Be,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,B,oe.width,oe.height,oe.depth,0,Ne,Be,oe.data);else if(y.isData3DTexture)Ue?(Fe&&t.texStorage3D(i.TEXTURE_3D,nt,B,oe.width,oe.height,oe.depth),Oe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,Ne,Be,oe.data)):t.texImage3D(i.TEXTURE_3D,0,B,oe.width,oe.height,oe.depth,0,Ne,Be,oe.data);else if(y.isFramebufferTexture){if(Fe)if(Ue)t.texStorage2D(i.TEXTURE_2D,nt,B,oe.width,oe.height);else{let Pe=oe.width,ct=oe.height;for(let Xe=0;Xe<nt;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,B,Pe,ct,0,Ne,Be,null),Pe>>=1,ct>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let Pe=i.canvas;if(Pe.getAttribute("content")!=="drawable"&&Pe.setAttribute("content","drawable"),oe.hasAttribute("drawable")||oe.setAttribute("drawable",""),oe.parentNode!==Pe){Pe.appendChild(oe),u.add(y),Pe.onpaint=lt=>{let zt=lt.changedElements;for(let Ln of u)zt.includes(Ln.image)&&(Ln.needsUpdate=!0)},Pe.requestPaint();return}let ct;try{ct=Pe.getElementImageDefaultSize(oe)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;Pe.requestPaint();return}let Xe=Math.ceil(ct.width),Ge=Math.ceil(ct.height);if(Xe===0||Ge===0)return;(Fe||R.__width!==Xe||R.__height!==Ge)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Xe,Ge,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Xe,R.__height=Ge),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,oe,{width:Xe,height:Ge}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ie.length>0){if(Ue&&Fe){let Pe=Ce(Ie[0]);t.texStorage2D(i.TEXTURE_2D,nt,B,Pe.width,Pe.height)}for(let Pe=0,ct=Ie.length;Pe<ct;Pe++)ve=Ie[Pe],Ue?Oe&&t.texSubImage2D(i.TEXTURE_2D,Pe,0,0,Ne,Be,ve):t.texImage2D(i.TEXTURE_2D,Pe,B,Ne,Be,ve);y.generateMipmaps=!1}else if(Ue){if(Fe){let Pe=Ce(oe);t.texStorage2D(i.TEXTURE_2D,nt,B,Pe.width,Pe.height)}Oe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne,Be,oe)}else t.texImage2D(i.TEXTURE_2D,0,B,Ne,Be,oe);T(y)&&y.mipmapsAutoUpdate===!0&&M(Ae),Ee.__version=Se.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function me(R,y,ne){if(y.image.length!==6)return;let Ae=j(R,y),_e=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+ne);let Se=n.get(_e);if(_e.version!==Se.__version||Ae===!0){t.activeTexture(i.TEXTURE0+ne);let Ee=mt.getPrimaries(mt.workingColorSpace),le=y.colorSpace===Ei?null:mt.getPrimaries(y.colorSpace),oe=y.colorSpace===Ei||Ee===le?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe);let Ne=y.isCompressedTexture||y.image[0].isCompressedTexture,Be=y.image[0]&&y.image[0].isDataTexture,B=[];for(let Ge=0;Ge<6;Ge++)!Ne&&!Be?B[Ge]=v(y.image[Ge],!0,s.maxCubemapSize):B[Ge]=Be?y.image[Ge].image:y.image[Ge],B[Ge]=Le(y,B[Ge]);let ve=B[0],Ie=r.convert(y.format,y.colorSpace),Ue=r.convert(y.type),Fe=S(y.internalFormat,Ie,Ue,y.normalized,y.colorSpace),Oe=y.isVideoTexture!==!0,nt=Se.__version===void 0||Ae===!0,Pe=_e.dataReady,ct=E(y,ve);ue(i.TEXTURE_CUBE_MAP,y);let Xe;if(y.isDepthTexture){if(Fe=x(y.format===si,y.type),nt)if(Oe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Fe,ve.width,ve.height);else for(let Ge=0;Ge<6;Ge++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Fe,ve.width,ve.height,0,Ie,Ue,null)}else if(Ne){Oe&&nt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Fe,ve.width,ve.height);for(let Ge=0;Ge<6;Ge++){Xe=B[Ge].mipmaps;for(let lt=0;lt<Xe.length;lt++){let zt=Xe[lt];y.format!==Cn?Ie!==null?Oe?Pe&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,lt,0,0,zt.width,zt.height,Ie,zt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,lt,Fe,zt.width,zt.height,0,zt.data):je("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,lt,0,0,zt.width,zt.height,Ie,Ue,zt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,lt,Fe,zt.width,zt.height,0,Ie,Ue,zt.data)}}}else{if(Xe=y.mipmaps,Oe&&nt){Xe.length>0&&ct++;let Ge=Ce(B[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Fe,Ge.width,Ge.height)}for(let Ge=0;Ge<6;Ge++)if(Be){Oe?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,B[Ge].width,B[Ge].height,Ie,Ue,B[Ge].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Fe,B[Ge].width,B[Ge].height,0,Ie,Ue,B[Ge].data);for(let lt=0;lt<Xe.length;lt++){let Ln=Xe[lt].image[Ge].image;Oe?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,lt+1,0,0,Ln.width,Ln.height,Ie,Ue,Ln.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,lt+1,Fe,Ln.width,Ln.height,0,Ie,Ue,Ln.data)}}else{Oe?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,Ie,Ue,B[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Fe,Ie,Ue,B[Ge]);for(let lt=0;lt<Xe.length;lt++){let zt=Xe[lt];Oe?Pe&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,lt+1,0,0,Ie,Ue,zt.image[Ge]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,lt+1,Fe,Ie,Ue,zt.image[Ge])}}}T(y)&&y.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Se.__version=_e.version,y.onUpdate&&y.onUpdate(y)}R.__version=y.version}function be(R,y,ne,Ae,_e,Se){let Ee=r.convert(ne.format,ne.colorSpace),le=r.convert(ne.type),oe=S(ne.internalFormat,Ee,le,ne.normalized,ne.colorSpace),Ne=n.get(y),Be=n.get(ne);if(Be.__renderTarget=y,!Ne.__hasExternalTextures){let B=Math.max(1,y.width>>Se),ve=Math.max(1,y.height>>Se);_e===i.TEXTURE_3D||_e===i.TEXTURE_2D_ARRAY?t.texImage3D(_e,Se,oe,B,ve,y.depth,0,Ee,le,null):t.texImage2D(_e,Se,oe,B,ve,0,Ee,le,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),K(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ae,_e,Be.__webglTexture,0,se(y)):(_e===i.TEXTURE_2D||_e>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ae,_e,Be.__webglTexture,Se),t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(R,y,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,R),y.depthBuffer){let Ae=y.depthTexture,_e=Ae&&Ae.isDepthTexture?Ae.type:null,Se=x(y.stencilBuffer,_e),Ee=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;K(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(y),Se,y.width,y.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(y),Se,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Se,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ee,i.RENDERBUFFER,R)}else{let Ae=y.textures;for(let _e=0;_e<Ae.length;_e++){let Se=Ae[_e],Ee=r.convert(Se.format,Se.colorSpace),le=r.convert(Se.type),oe=S(Se.internalFormat,Ee,le,Se.normalized,Se.colorSpace);K(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,se(y),oe,y.width,y.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,se(y),oe,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,oe,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function U(R,y,ne){let Ae=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _e=n.get(y.depthTexture);_e.__renderTarget=y;let Se=Ae?y.depthTexture.image[0]:y.depthTexture.image;(!_e.__webglTexture||Se.width!==y.width||Se.height!==y.height)&&(Se.width=y.width,Se.height=y.height,y.depthTexture.needsUpdate=!0),Ae?pe(y.depthTexture,0):he(y.depthTexture,0);let Ee=_e.__webglTexture,le=se(y),oe=Ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+ne:i.TEXTURE_2D,Ne=y.depthTexture.format===si?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Qn)K(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,oe,Ee,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,oe,Ee,0);else if(y.depthTexture.format===si)K(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ne,oe,Ee,0,le):i.framebufferTexture2D(i.FRAMEBUFFER,Ne,oe,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function W(R){let y=n.get(R),ne=R.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==R.depthTexture){let Ae=R.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Ae){let _e=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Ae.removeEventListener("dispose",_e)};Ae.addEventListener("dispose",_e),y.__depthDisposeCallback=_e}y.__boundDepthTexture=Ae}if(R.depthTexture&&!y.__autoAllocateDepthBuffer)if(ne)for(let Ae=0;Ae<6;Ae++)U(y.__webglFramebuffer[Ae],R,Ae);else R.texture.mipmaps.length>0?U(y.__webglFramebuffer[0],R,0):U(y.__webglFramebuffer,R,0);else if(ne){y.__webglDepthbuffer=[];for(let Ae=0;Ae<6;Ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Ae]),y.__webglDepthbuffer[Ae]===void 0)y.__webglDepthbuffer[Ae]=i.createRenderbuffer(),De(y.__webglDepthbuffer[Ae],R,!1);else{let _e=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=y.__webglDepthbuffer[Ae];i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Se)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),De(y.__webglDepthbuffer,R,!1);else{let _e=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Se=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Se),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,Se)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Y(R,y,ne){let Ae=n.get(R);y!==void 0&&be(Ae.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&W(R)}function we(R){let y=R.texture,ne=n.get(R),Ae=n.get(y);R.addEventListener("dispose",N),w(R);let _e=R.textures,Se=R.isWebGLCubeRenderTarget===!0,Ee=_e.length>1;if(Ee||(Ae.__webglTexture===void 0&&(Ae.__webglTexture=i.createTexture()),Ae.__version=y.version,a.memory.textures++),Se){ne.__webglFramebuffer=[];for(let le=0;le<6;le++)if(y.mipmaps.length>0){ne.__webglFramebuffer[le]=[];for(let oe=0;oe<y.mipmaps.length;oe++)ne.__webglFramebuffer[le][oe]=i.createFramebuffer()}else ne.__webglFramebuffer[le]=i.createFramebuffer()}else{if(y.mipmaps.length>0){ne.__webglFramebuffer=[];for(let le=0;le<y.mipmaps.length;le++)ne.__webglFramebuffer[le]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(Ee)for(let le=0,oe=_e.length;le<oe;le++){let Ne=n.get(_e[le]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&K(R)===!1){ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let le=0;le<_e.length;le++){let oe=_e[le];ne.__webglColorRenderbuffer[le]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[le]);let Ne=r.convert(oe.format,oe.colorSpace),Be=r.convert(oe.type),B=S(oe.internalFormat,Ne,Be,oe.normalized,oe.colorSpace,R.isXRRenderTarget===!0),ve=se(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,ve,B,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+le,i.RENDERBUFFER,ne.__webglColorRenderbuffer[le])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),De(ne.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Se){t.bindTexture(i.TEXTURE_CUBE_MAP,Ae.__webglTexture),ue(i.TEXTURE_CUBE_MAP,y);for(let le=0;le<6;le++)if(y.mipmaps.length>0)for(let oe=0;oe<y.mipmaps.length;oe++)be(ne.__webglFramebuffer[le][oe],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,oe);else be(ne.__webglFramebuffer[le],R,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);T(y)?M(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(Ee){for(let le=0,oe=_e.length;le<oe;le++){let Ne=_e[le],Be=n.get(Ne),B=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(B=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(B,Be.__webglTexture),ue(B,Ne),be(ne.__webglFramebuffer,R,Ne,i.COLOR_ATTACHMENT0+le,B,0),T(Ne)&&M(B)}t.unbindTexture()}else{let le=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(le=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,Ae.__webglTexture),ue(le,y),y.mipmaps.length>0)for(let oe=0;oe<y.mipmaps.length;oe++)be(ne.__webglFramebuffer[oe],R,y,i.COLOR_ATTACHMENT0,le,oe);else be(ne.__webglFramebuffer,R,y,i.COLOR_ATTACHMENT0,le,0);T(y)?M(le):y.mipmaps.length>0&&i.texParameteri(le,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&W(R)}function L(R){let y=R.textures;for(let ne=0,Ae=y.length;ne<Ae;ne++){let _e=y[ne];if(T(_e)&&_e.mipmapsAutoUpdate===!0){let Se=I(R),Ee=n.get(_e).__webglTexture;t.bindTexture(Se,Ee),M(Se),t.unbindTexture()}}}let fe=[];function Me(R){if(R.samples>0){if(K(R)===!1){let y=R.textures,ne=R.width,Ae=R.height,_e=i.COLOR_BUFFER_BIT,Se=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=n.get(R),le=y.length>1;if(le)for(let Ne=0;Ne<y.length;Ne++)t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let Ne=0;Ne<y.length;Ne++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(_e|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(_e|=i.STENCIL_BUFFER_BIT)),le){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ne]);let Be=n.get(y[Ne]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Be,0)}i.blitFramebuffer(0,0,ne,Ae,0,0,ne,Ae,_e,i.NEAREST),l===!0&&(fe.length=0,fe.push(i.COLOR_ATTACHMENT0+Ne),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&fe.push(Se),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),le)for(let Ne=0;Ne<y.length;Ne++){t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.RENDERBUFFER,Ee.__webglColorRenderbuffer[Ne]);let Be=n.get(y[Ne]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ee.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ne,i.TEXTURE_2D,Be,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let y=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function se(R){return Math.min(s.maxSamples,R.samples)}function K(R){let y=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Re(R){let y=a.render.frame;h.get(R)!==y&&(h.set(R,y),R.update())}function Le(R,y){let ne=R.colorSpace,Ae=R.format,_e=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||ne!==ur&&ne!==Ei&&(mt.getTransfer(ne)===Et?(Ae!==Cn||_e!==pn)&&je("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):tt("WebGLTextures: Unsupported texture color space:",ne)),y}function Ce(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=xe,this.resetTextureUnits=ee,this.getTextureUnits=q,this.setTextureUnits=te,this.setTexture2D=he,this.setTexture2DArray=de,this.setTexture3D=ye,this.setTextureCube=pe,this.rebindTextures=Y,this.setupRenderTarget=we,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=Me,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=be,this.useMultisampledRTT=K,this.dispose=V}function d_(i,e){function t(n,s=Ei){let r,a=mt.getTransfer(s);if(n===pn)return i.UNSIGNED_BYTE;if(n===Uo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===No)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Fc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Uc)return i.BYTE;if(n===Nc)return i.SHORT;if(n===Vs)return i.UNSIGNED_SHORT;if(n===Do)return i.INT;if(n===Mn)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===kt)return i.HALF_FLOAT;if(n===Oc)return i.ALPHA;if(n===zc)return i.RGB;if(n===Cn)return i.RGBA;if(n===Qn)return i.DEPTH_COMPONENT;if(n===si)return i.DEPTH_STENCIL;if(n===Fo)return i.RED;if(n===Bo)return i.RED_INTEGER;if(n===Vi)return i.RG;if(n===Oo)return i.RG_INTEGER;if(n===zo)return i.RGBA_INTEGER;if(n===Jr||n===$r||n===Kr||n===Qr)if(a===Et)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Jr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Jr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ho||n===Go||n===ko||n===Vo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wo||n===Xo||n===qo||n===Yo||n===Zo||n===jr||n===Jo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wo||n===Xo)return a===Et?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===qo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yo)return r.COMPRESSED_R11_EAC;if(n===Zo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===jr)return r.COMPRESSED_RG11_EAC;if(n===Jo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===$o||n===Ko||n===Qo||n===jo||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===$o)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ko)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Qo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jo)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return a===Et?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hl||n===ul||n===fl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===hl)return a===Et?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dl||n===pl||n===ea||n===ml)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ea)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===as?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var p_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m_=`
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

}`,ah=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Tr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Dt({vertexShader:p_,fragmentShader:m_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new vt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},oh=class extends jn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,_=typeof XRWebGLBinding<"u",m=new ah,p={},v=t.getContextAttributes(),T=null,M=null,I=[],S=[],x=new Te,E=null,w=null,b=new Zt;b.viewport=new St;let C=new Zt;C.viewport=new St;let N=[b,C],P=new Po,F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let he=I[Z];return he===void 0&&(he=new Is,I[Z]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Z){let he=I[Z];return he===void 0&&(he=new Is,I[Z]=he),he.getGripSpace()},this.getHand=function(Z){let he=I[Z];return he===void 0&&(he=new Is,I[Z]=he),he.getHandSpace()};function $(Z){let he=S.indexOf(Z.inputSource);if(he===-1)return;let de=I[he];de!==void 0&&(de.update(Z.inputSource,Z.frame,c||a),de.dispatchEvent({type:Z.type,data:Z.inputSource}))}function k(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",D);for(let Z=0;Z<I.length;Z++){let he=S[Z];he!==null&&(S[Z]=null,I[Z].disconnect(he))}F=null,V=null,m.reset();for(let Z in p)delete p[Z];if(e.setRenderTarget(T),d=null,f=null,u=null,s=null,M=null,xe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(x.width,x.height,!1),w!==null){let Z=w.camera;Z.fov=w.fov,Z.zoom=w.zoom,Z.updateProjectionMatrix(),w=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&je("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&je("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",k),s.addEventListener("inputsourceschange",D),v.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,ye=null,pe=null;v.depth&&(pe=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=v.stencil?si:Qn,ye=v.stencil?as:Mn);let H={colorFormat:t.RGBA8,depthFormat:pe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(H),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Bt(f.textureWidth,f.textureHeight,{format:Cn,type:pn,depthTexture:new Hn(f.textureWidth,f.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let de={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Bt(d.framebufferWidth,d.framebufferHeight,{format:Cn,type:pn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),xe.setContext(s),xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function D(Z){for(let he=0;he<Z.removed.length;he++){let de=Z.removed[he],ye=S.indexOf(de);ye>=0&&(S[ye]=null,I[ye].disconnect(de))}for(let he=0;he<Z.added.length;he++){let de=Z.added[he],ye=S.indexOf(de);if(ye===-1){for(let H=0;H<I.length;H++)if(H>=S.length){S.push(de),ye=H;break}else if(S[H]===null){S[H]=de,ye=H;break}if(ye===-1)break}let pe=I[ye];pe&&pe.connect(de)}}function G(Z,he){he===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(he.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let he=Z.near,de=Z.far;m.texture!==null&&(m.depthNear>0&&(he=m.depthNear),m.depthFar>0&&(de=m.depthFar)),P.near=C.near=b.near=he,P.far=C.far=b.far=de,(F!==P.near||V!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),F=P.near,V=P.far),P.layers.mask=Z.layers.mask|6,b.layers.mask=P.layers.mask&-5,C.layers.mask=P.layers.mask&-3;let ye=Z.parent,pe=P.cameras;G(P,ye);for(let H=0;H<pe.length;H++)G(pe[H],ye);P.projectionMatrix.copy(b.projectionMatrix),P.projectionMatrixInverse.copy(b.projectionMatrixInverse),w===null&&Z.isPerspectiveCamera&&(w={camera:Z,fov:Z.fov,zoom:Z.zoom}),ee(Z,P,ye)};function ee(Z,he,de){de===null?Z.matrix.copy(he.matrixWorld):(Z.matrix.copy(de.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(he.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(he.projectionMatrix),Z.projectionMatrixInverse.copy(he.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=pr*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(Z){return p[Z]};let q=null;function te(Z,he){if(h=he.getViewerPose(c||a),g=he,h!==null){let de=h.views;d!==null&&(e.setRenderTargetFramebuffer(M,d.framebuffer),e.setRenderTarget(M));let ye=!1;de.length!==P.cameras.length&&(P.cameras.length=0,ye=!0);for(let Q=0;Q<de.length;Q++){let ue=de[Q],j=null;if(d!==null)j=d.getViewport(ue);else{let ie=u.getViewSubImage(f,ue);j=ie.viewport,Q===0&&(e.setRenderTargetTextures(M,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(M))}let z=N[Q];z===void 0&&(z=new Zt,z.layers.enable(Q),z.viewport=new St,N[Q]=z),z.matrix.fromArray(ue.transform.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale),z.projectionMatrix.fromArray(ue.projectionMatrix),z.projectionMatrixInverse.copy(z.projectionMatrix).invert(),z.viewport.set(j.x,j.y,j.width,j.height),Q===0&&(P.matrix.copy(z.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ye===!0&&P.cameras.push(z)}let pe=s.enabledFeatures;if(pe&&pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let Q=u.getDepthInformation(de[0]);Q&&Q.isValid&&Q.texture&&m.init(Q,s.renderState)}if(pe&&pe.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let Q=0;Q<de.length;Q++){let ue=de[Q].camera;if(ue){let j=p[ue];j||(j=new Tr,p[ue]=j);let z=u.getCameraImage(ue);j.sourceTexture=z}}}}for(let de=0;de<I.length;de++){let ye=S[de],pe=I[de];ye!==null&&pe!==void 0&&pe.update(ye,he,c||a)}q&&q(Z,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),g=null}let xe=new Uf;xe.setAnimationLoop(te),this.setAnimationLoop=function(Z){q=Z},this.dispose=function(){}}},g_=new at,Wf=new ot;Wf.set(-1,0,0,0,1,0,0,0,1);function x_(i,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Yc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,v,T,M){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,v,T):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Kt&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Kt&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let v=e.get(p),T=v.envMap,M=v.envMapRotation;T&&(m.envMap.value=T,m.envMapRotation.value.setFromMatrix4(g_.makeRotationFromEuler(M)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Wf),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,v,T){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*v,m.scale.value=T*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,v){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,t(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Kt&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let v=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function __(i,e,t,n){let s={},r={};function a(v,T){let M=T.program;n.uniformBlockBinding(v,M,s[v.id])}function o(v,T){let M=s[v.id];M===void 0&&(g(v),M=l(v),s[v.id]=M,v.addEventListener("dispose",m));let I=T.program;n.updateUBOMapping(v,I);let S=e.render.frame;r[v.id]!==S&&(c(v),r[v.id]=S)}function l(v){let T=i.createBuffer(),M=v.__size,I=v.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,M,I),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(v){let T=s[v.id],M=v.uniforms,I=v.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let S=0,x=M.length;S<x;S++){let E=M[S];if(Array.isArray(E))for(let w=0,b=E.length;w<b;w++)h(E[w],S,w,I);else h(E,S,0,I)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(v,T,M,I){if(f(v,T,M,I)===!0){let S=v.__offset,x=v.value;if(Array.isArray(x)){let E=0;for(let w=0;w<x.length;w++){let b=x[w],C=_(b,!0);u(b,v.__data,E),E+=C.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,v.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,v.__data)}}function u(v,T,M){typeof v=="number"||typeof v=="boolean"?T[M]=v:v.isMatrix3?(T[M]=v.elements[0],T[M+1]=v.elements[1],T[M+2]=v.elements[2],T[M+3]=0,T[M+4]=v.elements[3],T[M+5]=v.elements[4],T[M+6]=v.elements[5],T[M+7]=0,T[M+8]=v.elements[6],T[M+9]=v.elements[7],T[M+10]=v.elements[8],T[M+11]=0):ArrayBuffer.isView(v)?T.set(v.subarray(0,T.length-M),M):v.toArray(T,M)}function f(v,T,M,I){let S=v.value,x=T+"_"+M;if(Array.isArray(S)){I[x]===void 0&&(I[x]=[]);let E=I[x],w=!1;for(let b=0;b<S.length;b++)d(S[b],E,b)===!0&&(w=!0);return w}return d(S,I,x)}function d(v,T,M){if(T[M]===void 0)return typeof v=="number"||typeof v=="boolean"?T[M]=v:ArrayBuffer.isView(v)?T[M]=v.slice():T[M]=v.clone(),!0;{let I=T[M];if(typeof v=="number"||typeof v=="boolean"){if(I!==v)return T[M]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(I.equals(v)===!1)return I.copy(v),!0}}return!1}function g(v){let T=v.uniforms,M=0,I=16;for(let x=0,E=T.length;x<E;x++){let w=Array.isArray(T[x])?T[x]:[T[x]];for(let b=0,C=w.length;b<C;b++){let N=w[b],P=Array.isArray(N.value)?N.value:[N.value],F=Array.isArray(T[x])||Array.isArray(N.value),V=M;for(let k=0,D=P.length;k<D;k++){let G=P[k],ee=_(G,F),q=M%I,te=q%ee.boundary,xe=q+te;M+=te,xe!==0&&I-xe<ee.storage&&(M+=I-xe),k===0&&(V=M),M+=ee.storage}let $=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new $((M-V)/Float32Array.BYTES_PER_ELEMENT),N.__offset=V}}let S=M%I;return S>0&&(M+=I-S),v.__size=M,v.__cache={},this}function _(v,T){let M={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(M.boundary=4,M.storage=4):v.isVector2?(M.boundary=8,M.storage=8):v.isVector3||v.isColor?(M.boundary=16,M.storage=12):v.isVector4?(M.boundary=16,M.storage=16):v.isMatrix3?(M.boundary=16,M.storage=48):v.isMatrix4?(M.boundary=16,M.storage=64):v.isTexture?je("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(M.boundary=16,M.storage=v.byteLength):je("WebGLRenderer: Unsupported uniform value type.",v),T===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(v){let T=v.target;T.removeEventListener("dispose",m),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function p(){for(let v in s)i.deleteBuffer(s[v]);s={},r={}}return{bind:a,update:o,dispose:p}}var v_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ri=null;function y_(){return ri===null&&(ri=new Di(v_,16,16,Vi,kt),ri.name="DFG_LUT",ri.minFilter=Jt,ri.magFilter=Jt,ri.wrapS=$n,ri.wrapT=$n,ri.generateMipmaps=!1,ri.needsUpdate=!0),ri}var Sl=class{constructor(e={}){let{canvas:t=tf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=pn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let _=d,m=new Set([zo,Oo,Bo]),p=new Set([pn,Mn,Vs,as,Uo,No]),v=new Uint32Array(4),T=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,S=null,x=[],E=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,C=!1,N=null,P=null,F=null,V=null;this._outputColorSpace=rn;let $=0,k=0,D=null,G=-1,ee=null,q=new St,te=new St,xe=null,Z=new qe(0),he=0,de=t.width,ye=t.height,pe=1,H=null,J=null,Q=new St(0,0,de,ye),ue=new St(0,0,de,ye),j=!1,z=new Ui,ie=new co,re=!1,me=!1,be=new at,De=new O,U=new St,W={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Y=!1;function we(){return D===null?pe:1}let L=n;function fe(A,X){return t.getContext(A,X)}let Me,se,K,Re,Le,Ce,R,y,ne,Ae,_e,Se,Ee,le,oe,Ne,Be,B,ve,Ie,Ue,Fe,Oe;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ct,!1),t.addEventListener("webglcontextrestored",Xe,!1),t.addEventListener("webglcontextcreationerror",Ge,!1),L===null){let X="webgl2";if(L=fe(X,A),L===null)throw fe(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nt()}catch(A){throw t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),tt("WebGLRenderer: "+A.message),A}function nt(){Me=new Pg(L),Me.init(),Ue=new d_(L,Me),se=new yg(L,Me,e,Ue),K=new u_(L,Me),se.reversedDepthBuffer&&f&&K.buffers.depth.setReversed(!0),P=L.createFramebuffer(),F=L.createFramebuffer(),V=L.createFramebuffer(),Re=new Ug(L),Le=new Kx,Ce=new f_(L,Me,K,Le,se,Ue,Re),R=new Ig(b),y=new Dp(L),Fe=new _g(L,y),ne=new Lg(L,y,Re,Fe),Ae=new Fg(L,ne,y,Fe,Re),B=new Ng(L,se,Ce),oe=new Mg(Le),_e=new $x(b,R,Me,se,Fe,oe),Se=new x_(b,Le),Ee=new jx,le=new r_(Me),Be=new xg(b,R,K,Ae,g,l),Ne=new h_(b,Ae,se),Oe=new __(L,Re,se,K),ve=new vg(L,Me,Re),Ie=new Dg(L,Me,Re),Re.programs=_e.programs,b.capabilities=se,b.extensions=Me,b.properties=Le,b.renderLists=Ee,b.shadowMap=Ne,b.state=K,b.info=Re}_!==pn&&(w=new Og(_,t.width,t.height,o,s,r));let Pe=new oh(b,L);this.xr=Pe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let A=Me.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Me.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(A){A===void 0||A===pe||(pe=A,this.setSize(de,ye,!1))},this.getSize=function(A){return A.set(de,ye)},this.setSize=function(A,X,ge=!0){if(Pe.isPresenting){je("WebGLRenderer: Can't change size while VR device is presenting.");return}de=A,ye=X,t.width=Math.floor(A*pe),t.height=Math.floor(X*pe),ge===!0&&(t.style.width=A+"px",t.style.height=X+"px"),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(de*pe,ye*pe).floor()},this.setDrawingBufferSize=function(A,X,ge){de=A,ye=X,pe=ge,t.width=Math.floor(A*ge),t.height=Math.floor(X*ge),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(_===pn){tt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){je("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}w.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(q)},this.getViewport=function(A){return A.copy(Q)},this.setViewport=function(A,X,ge,ae){A.isVector4?Q.set(A.x,A.y,A.z,A.w):Q.set(A,X,ge,ae),K.viewport(q.copy(Q).multiplyScalar(we()).round())},this.getScissor=function(A){return A.copy(ue)},this.setScissor=function(A,X,ge,ae){A.isVector4?ue.set(A.x,A.y,A.z,A.w):ue.set(A,X,ge,ae),K.scissor(te.copy(ue).multiplyScalar(we()).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(A){K.setScissorTest(j=A)},this.setOpaqueSort=function(A){H=A},this.setTransparentSort=function(A){J=A},this.getClearColor=function(A){return A.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,ge=!0){let ae=0;if(A){let ce=!1;if(D!==null){let ze=D.texture.format;ce=m.has(ze)}if(ce){let ze=D.texture.type,Ye=p.has(ze),He=Be.getClearColor(),Ve=Be.getClearAlpha(),Qe=He.r,rt=He.g,_t=He.b;Ye?(v[0]=Qe,v[1]=rt,v[2]=_t,v[3]=Ve,L.clearBufferuiv(L.COLOR,0,v)):(T[0]=Qe,T[1]=rt,T[2]=_t,T[3]=Ve,L.clearBufferiv(L.COLOR,0,T))}else ae|=L.COLOR_BUFFER_BIT}X&&(ae|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ge&&(ae|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&L.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),N=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ct,!1),t.removeEventListener("webglcontextrestored",Xe,!1),t.removeEventListener("webglcontextcreationerror",Ge,!1),w!==null&&w.dispose(),Be.dispose(),Ee.dispose(),le.dispose(),Ce.dispose(),Le.dispose(),R.dispose(),Ae.dispose(),ne.dispose(),Fe.dispose(),Oe.dispose(),_e.dispose(),Pe.dispose(),Pe.removeEventListener("sessionstart",_h),Pe.removeEventListener("sessionend",vh),Xi.stop()};function ct(A){A.preventDefault(),Wc("WebGLRenderer: Context Lost."),C=!0}function Xe(){Wc("WebGLRenderer: Context Restored."),C=!1;let A=Re.autoReset,X=Ne.enabled,ge=Ne.autoUpdate,ae=Ne.needsUpdate,ce=Ne.type;nt(),Re.autoReset=A,Ne.enabled=X,Ne.autoUpdate=ge,Ne.needsUpdate=ae,Ne.type=ce}function Ge(A){tt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function lt(A){let X=A.target;X.removeEventListener("dispose",lt),zt(X)}function zt(A){Ln(A),Le.remove(A)}function Ln(A){let X=Le.get(A).programs;X!==void 0&&(X.forEach(function(ge){_e.releaseProgram(ge)}),(A.isShaderMaterial||A.isNodeMaterial)&&_e.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,ge,ae,ce,ze){X===null&&(X=W);let Ye=ce.isMesh&&ce.matrixWorld.determinantAffine()<0,He=ld(A,X,ge,ae,ce);K.setMaterial(ae,Ye);let Ve=ge.index,Qe=1;if(ae.wireframe===!0){if(Ve=ne.getWireframeAttribute(ge),Ve===void 0)return;Qe=2}let rt=ge.drawRange,_t=ge.attributes.position,Je=rt.start*Qe,pt=(rt.start+rt.count)*Qe;ze!==null&&(Je=Math.max(Je,ze.start*Qe),pt=Math.min(pt,(ze.start+ze.count)*Qe)),Ve!==null?(Je=Math.max(Je,0),pt=Math.min(pt,Ve.count)):_t!=null&&(Je=Math.max(Je,0),pt=Math.min(pt,_t.count));let Ft=pt-Je;if(Ft<0||Ft===1/0)return;Fe.setup(ce,ae,He,ge,Ve);let It,Ct=ve;if(Ve!==null&&(It=y.get(Ve),Ct=Ie,Ct.setIndex(It)),ce.isMesh)ae.wireframe===!0?(K.setLineWidth(ae.wireframeLinewidth*we()),Ct.setMode(L.LINES)):Ct.setMode(L.TRIANGLES);else if(ce.isLine){let en=ae.linewidth;en===void 0&&(en=1),K.setLineWidth(en*we()),ce.isLineSegments?Ct.setMode(L.LINES):ce.isLineLoop?Ct.setMode(L.LINE_LOOP):Ct.setMode(L.LINE_STRIP)}else ce.isPoints?Ct.setMode(L.POINTS):ce.isSprite&&Ct.setMode(L.TRIANGLES);if(ce.isBatchedMesh)if(Me.get("WEBGL_multi_draw"))Ct.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let en=ce._multiDrawStarts,Ze=ce._multiDrawCounts,hn=ce._multiDrawCount,wt=Ve?y.get(Ve).bytesPerElement:1,qi=Le.get(ae).currentProgram.getUniforms();for(let tn=0;tn<hn;tn++)qi.setValue(L,"_gl_DrawID",tn),Ct.render(en[tn]/wt,Ze[tn])}else if(ce.isInstancedMesh)Ct.renderInstances(Je,Ft,ce.count);else if(ge.isInstancedBufferGeometry){let en=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,Ze=Math.min(ge.instanceCount,en);Ct.renderInstances(Je,Ft,Ze)}else Ct.render(Je,Ft)};function xh(A,X,ge,ae){N!==null&&A.isNodeMaterial&&N.setObject(ae,A),re===!0&&oe.setState(A,ge,!1),A.transparent===!0&&A.side===yt&&A.forceSinglePass===!1?(A.side=Kt,A.needsUpdate=!0,Ks(A,X,ae),A.side=Gi,A.needsUpdate=!0,Ks(A,X,ae),A.side=yt):Ks(A,X,ae)}this.compile=function(A,X,ge=null){ge===null&&(ge=A),N!==null&&N.renderStart(A,X,ge),S=le.get(ge),S.init(X),E.push(S),ge.traverseVisible(function(ce){ce.isLight&&ce.layers.test(X.layers)&&(S.pushLight(ce),ce.castShadow&&S.pushShadow(ce))}),A!==ge&&A.traverseVisible(function(ce){ce.isLight&&ce.layers.test(X.layers)&&(S.pushLight(ce),ce.castShadow&&S.pushShadow(ce))}),S.setupLights(),N!==null&&N.updateLights(S.state.lightsArray),me=this.localClippingEnabled,re=oe.init(this.clippingPlanes,me),re===!0&&oe.setGlobalState(this.clippingPlanes,X),N!==null&&Ne.render(S.state.shadowsArray,ge,X);let ae=new Set;return A.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let ze=ce.material;if(ze)if(Array.isArray(ze))for(let Ye=0;Ye<ze.length;Ye++){let He=ze[Ye];xh(He,ge,X,ce),ae.add(He)}else xh(ze,ge,X,ce),ae.add(ze)}),S=E.pop(),N!==null&&N.renderEnd(),ae},this.compileAsync=function(A,X,ge=null){let ae=this.compile(A,X,ge);return new Promise(ce=>{function ze(){if(ae.forEach(function(Ye){let Ve=Le.get(Ye).currentProgram;(Ve===void 0||Ve.isReady())&&ae.delete(Ye)}),ae.size===0){ce(A);return}setTimeout(ze,10)}Me.get("KHR_parallel_shader_compile")!==null?ze():setTimeout(ze,10)})};let Dl=null;function ad(A){Dl&&Dl(A)}function _h(){Xi.stop()}function vh(){Xi.start()}let Xi=new Uf;Xi.setAnimationLoop(ad),typeof self<"u"&&Xi.setContext(self),this.setAnimationLoop=function(A){Dl=A,Pe.setAnimationLoop(A),A===null?Xi.stop():Xi.start()},Pe.addEventListener("sessionstart",_h),Pe.addEventListener("sessionend",vh),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){tt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;N!==null&&N.renderStart(A,X);let ge=Pe.enabled===!0&&Pe.isPresenting===!0,ae=w!==null&&(D===null||ge)&&w.begin(b,D);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),Pe.enabled===!0&&Pe.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(Pe.cameraAutoUpdate===!0&&Pe.updateCamera(X),X=Pe.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,X,D),S=le.get(A,E.length),S.init(X),S.state.textureUnits=Ce.getTextureUnits(),E.push(S),be.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?ie.setFromArrayCamera(X):z.setFromProjectionMatrix(be,wn,X.reversedDepth),me=this.localClippingEnabled,re=oe.init(this.clippingPlanes,me),I=Ee.get(A,x.length),I.init(),x.push(I),this.info.render.frame++,Pe.enabled===!0&&Pe.isPresenting===!0){let Ye=b.xr.getDepthSensingMesh();Ye!==null&&Ul(Ye,X,-1/0,b.sortObjects)}Ul(A,X,0,b.sortObjects),I.finish(),N!==null&&N.updateLights(S.state.lightsArray),b.sortObjects===!0&&I.sort(H,J),Y=Pe.enabled===!1||Pe.isPresenting===!1||Pe.hasDepthSensing()===!1,Y&&Be.addToRenderList(I,A),this.info.autoReset===!0&&this.info.reset(),re===!0&&oe.beginShadows();let ce=S.state.shadowsArray;if(Ne.render(ce,A,X),re===!0&&oe.endShadows(),(ae&&w.hasRenderPass())===!1){let Ye=I.opaque,He=I.transmissive;if(S.setupLights(),X.isArrayCamera){let Ve=X.cameras;if(He.length>0)for(let Qe=0,rt=Ve.length;Qe<rt;Qe++){let _t=Ve[Qe];Mh(Ye,He,A,_t)}Y&&Be.render(A);for(let Qe=0,rt=Ve.length;Qe<rt;Qe++){let _t=Ve[Qe];yh(I,A,_t,_t.viewport)}}else He.length>0&&Mh(Ye,He,A,X),Y&&Be.render(A),yh(I,A,X)}D!==null&&k===0&&(Ce.updateMultisampleRenderTarget(D),Ce.updateRenderTargetMipmap(D)),ae&&w.end(b),A.isScene===!0&&A.onAfterRender(b,A,X),Fe.resetDefaultState(),G=-1,ee=null,E.pop(),E.length>0?(S=E[E.length-1],Ce.setTextureUnits(S.state.textureUnits),re===!0&&oe.setGlobalState(b.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?I=x[x.length-1]:I=null,N!==null&&N.renderEnd()};function Ul(A,X,ge,ae){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)ge=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Ye=X.isArrayCamera?ie:z;if(!A.frustumCulled||A.intersectsFrustum(Ye)){ae&&U.setFromMatrixPosition(A.matrixWorld).applyMatrix4(be);let He=Ae.update(A),Ve=A.material;Ve.visible&&I.push(A,He,Ve,ge,U.z,null,X)}}else if(A.isMesh||A.isLine||A.isPoints){let Ye=X.isArrayCamera?ie:z;if(!A.frustumCulled||A.intersectsFrustum(Ye)){let He=Ae.update(A),Ve=A.material;if(ae&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),U.copy(A.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),U.copy(He.boundingSphere.center)),U.applyMatrix4(A.matrixWorld).applyMatrix4(be)),Array.isArray(Ve)){let Qe=He.groups;for(let rt=0,_t=Qe.length;rt<_t;rt++){let Je=Qe[rt],pt=Ve[Je.materialIndex];pt&&pt.visible&&I.push(A,He,pt,ge,U.z,Je,X)}}else Ve.visible&&I.push(A,He,Ve,ge,U.z,null,X)}}}let ze=A.children;for(let Ye=0,He=ze.length;Ye<He;Ye++)Ul(ze[Ye],X,ge,ae)}function yh(A,X,ge,ae){let{opaque:ce,transmissive:ze,transparent:Ye}=A;S.setupLightsView(ge),re===!0&&oe.setGlobalState(b.clippingPlanes,ge),ae&&K.viewport(q.copy(ae)),ce.length>0&&pa(ce,X,ge),ze.length>0&&pa(ze,X,ge),Ye.length>0&&pa(Ye,X,ge),K.buffers.depth.setTest(!0),K.buffers.depth.setMask(!0),K.buffers.color.setMask(!0),K.setPolygonOffset(!1)}function Mh(A,X,ge,ae){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ae.id]===void 0){let Je=Me.has("EXT_color_buffer_half_float")||Me.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ae.id]=new Bt(1,1,{generateMipmaps:!0,type:Je?kt:pn,minFilter:bi,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}let ze=S.state.transmissionRenderTarget[ae.id],Ye=ae.viewport||q;ze.setSize(Ye.z*b.transmissionResolutionScale,Ye.w*b.transmissionResolutionScale);let He=b.getRenderTarget(),Ve=b.getActiveCubeFace(),Qe=b.getActiveMipmapLevel();b.setRenderTarget(ze),b.getClearColor(Z),he=b.getClearAlpha(),he<1&&b.setClearColor(16777215,.5),b.clear(),Y&&Be.render(ge);let rt=b.toneMapping;b.toneMapping=ii;let _t=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),S.setupLightsView(ae),re===!0&&oe.setGlobalState(b.clippingPlanes,ae),pa(A,ge,ae),Ce.updateMultisampleRenderTarget(ze),Ce.updateRenderTargetMipmap(ze),Me.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let pt=0,Ft=X.length;pt<Ft;pt++){let It=X[pt],{object:Ct,geometry:en,material:Ze,group:hn}=It;if(Ze.side===yt&&Ct.layers.test(ae.layers)){let wt=Ze.side;Ze.side=Kt,Ze.needsUpdate=!0,Sh(Ct,ge,ae,en,Ze,hn),Ze.side=wt,Ze.needsUpdate=!0,Je=!0}}Je===!0&&(Ce.updateMultisampleRenderTarget(ze),Ce.updateRenderTargetMipmap(ze))}b.setRenderTarget(He,Ve,Qe),b.setClearColor(Z,he),_t!==void 0&&(ae.viewport=_t),b.toneMapping=rt}function pa(A,X,ge){let ae=X.isScene===!0?X.overrideMaterial:null;for(let ce=0,ze=A.length;ce<ze;ce++){let Ye=A[ce],{object:He,geometry:Ve,group:Qe}=Ye,rt=Ye.material;rt.allowOverride===!0&&ae!==null&&(rt=ae),He.layers.test(ge.layers)&&Sh(He,X,ge,Ve,rt,Qe)}}function Sh(A,X,ge,ae,ce,ze){N!==null&&ce.isNodeMaterial&&N.setObject(A,ce),A.onBeforeRender(b,X,ge,ae,ce,ze),A.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ce.onBeforeRender(b,X,ge,ae,A,ze),ce.transparent===!0&&ce.side===yt&&ce.forceSinglePass===!1?(ce.side=Kt,ce.needsUpdate=!0,b.renderBufferDirect(ge,X,ae,ce,A,ze),ce.side=Gi,ce.needsUpdate=!0,b.renderBufferDirect(ge,X,ae,ce,A,ze),ce.side=yt):b.renderBufferDirect(ge,X,ae,ce,A,ze),A.onAfterRender(b,X,ge,ae,ce,ze)}function bh(A){let X=0;for(let ge of A)ge.texture!==null&&X++;return X}function Ks(A,X,ge){X.isScene!==!0&&(X=W);let ae=Le.get(A),ce=S.state.lights,ze=S.state.shadowsArray,Ye=ce.state.version,He=_e.getParameters(A,ce.state,ze,X,ge,S.state.lightProbeGridArray),Ve=_e.getProgramCacheKey(He),Qe=ae.programs;ae.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,ae.fog=X.fog;let rt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ae.envMap=R.get(A.envMap||ae.environment,rt),ae.envMapRotation=ae.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,Qe===void 0&&(A.addEventListener("dispose",lt),Qe=new Map,ae.programs=Qe,ae.programVariants=new Map);let _t=Qe.get(Ve);if(_t!==void 0){if(ae.currentProgram===_t&&ae.lightsStateVersion===Ye)return Th(A,He),_t}else He.uniforms=_e.getUniforms(A),N!==null&&A.isNodeMaterial&&N.build(A,ge,He),A.onBeforeCompile(He,b),_t=_e.acquireProgram(He,Ve),Qe.set(Ve,_t),ae.uniforms=He.uniforms;let Je=ae.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Je.clippingPlanes=oe.uniform),Th(A,He),ae.needsLights=hd(A),ae.lightsStateVersion=Ye,ae.needsLights&&(Je.ambientLightColor.value=ce.state.ambient,Je.sunLights.value=ce.state.sun,Je.sunLightShadows.value=ce.state.sunShadow,Je.directionalLights.value=ce.state.directional,Je.directionalLightShadows.value=ce.state.directionalShadow,Je.spotLights.value=ce.state.spot,Je.spotLightShadows.value=ce.state.spotShadow,Je.rectAreaLights.value=ce.state.rectArea,Je.ltc_1.value=ce.state.rectAreaLTC1,Je.ltc_2.value=ce.state.rectAreaLTC2,Je.pointLights.value=ce.state.point,Je.pointLightShadows.value=ce.state.pointShadow,Je.hemisphereLights.value=ce.state.hemi,Je.sunShadowMatrix.value=ce.state.sunShadowMatrix,Je.sunShadowCascade.value=ce.state.sunShadowCascade,Je.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,Je.spotLightMatrix.value=ce.state.spotLightMatrix,Je.spotLightMap.value=ce.state.spotLightMap,Je.pointShadowMatrix.value=ce.state.pointShadowMatrix),ae.numLightProbeGrids=bh(S.state.lightProbeGridArray),ae.currentProgram=_t,ae.uniformsList=null,_t}function od(A,X,ge,ae,ce){let ze=Le.get(A),Ye=ze.currentProgram.id+","+ae+","+ce,He=ze.programVariants.get(Ye);return He===void 0?(He=Ks(A,X,ge),ze.programVariants.set(Ye,He)):(ze.currentProgram=He,ze.uniformsList=null,ze.outputColorSpace=ae,ze.toneMapping=ce),He}function Eh(A){if(A.uniformsList===null){let X=A.currentProgram.getUniforms();A.uniformsList=Ws.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function Th(A,X){let ge=Le.get(A);ge.outputColorSpace=X.outputColorSpace,ge.batching=X.batching,ge.batchingColor=X.batchingColor,ge.instancing=X.instancing,ge.instancingColor=X.instancingColor,ge.instancingMorph=X.instancingMorph,ge.skinning=X.skinning,ge.morphTargets=X.morphTargets,ge.morphNormals=X.morphNormals,ge.morphColors=X.morphColors,ge.morphTargetsCount=X.morphTargetsCount,ge.numClippingPlanes=X.numClippingPlanes,ge.numIntersection=X.numClipIntersection,ge.vertexAlphas=X.vertexAlphas,ge.vertexTangents=X.vertexTangents,ge.toneMapping=X.toneMapping}function ld(A,X,ge,ae,ce){X.isScene!==!0&&(X=W),Ce.resetTextureUnits();let ze=X.fog,Ye=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?X.environment:null,He=D===null?b.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:mt.workingColorSpace,Ve=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,Qe=R.get(ae.envMap||Ye,Ve),rt=ae.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,_t=!!ge.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),Je=!!ge.morphAttributes.position,pt=!!ge.morphAttributes.normal,Ft=!!ge.morphAttributes.color,It=ii;ae.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(It=b.toneMapping);let Ct=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,en=Ct!==void 0?Ct.length:0,Ze=Le.get(ae),hn=S.state.lights;if(re===!0&&(me===!0||A!==ee)){let Pt=A===ee&&ae.id===G;oe.setState(ae,A,Pt)}let wt=!1,qi=!1;ae.version===Ze.__version?Ze.needsLights&&Ze.lightsStateVersion!==hn.state.version||ce.isBatchedMesh&&Ze.batching===!1||!ce.isBatchedMesh&&Ze.batching===!0||ce.isBatchedMesh&&Ze.batchingColor===!0&&ce._colorsTexture===null||ce.isBatchedMesh&&Ze.batchingColor===!1&&ce._colorsTexture!==null||ce.isInstancedMesh&&Ze.instancing===!1||!ce.isInstancedMesh&&Ze.instancing===!0||ce.isSkinnedMesh&&Ze.skinning===!1||!ce.isSkinnedMesh&&Ze.skinning===!0||ce.isInstancedMesh&&Ze.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&Ze.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&Ze.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&Ze.instancingMorph===!1&&ce.morphTexture!==null||Ze.envMap!==Qe||ae.fog===!0&&Ze.fog!==ze||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==oe.numPlanes||Ze.numIntersection!==oe.numIntersection)||Ze.vertexAlphas!==rt||Ze.vertexTangents!==_t||Ze.morphTargets!==Je||Ze.morphNormals!==pt||Ze.morphColors!==Ft||Ze.morphTargetsCount!==en||Ze.numLightProbeGrids!==bh(S.state.lightProbeGridArray)?wt=!0:(Ze.outputColorSpace!==He||Ze.toneMapping!==It)&&(qi=!0):(wt=!0,Ze.__version=ae.version);let tn=Ze.currentProgram;(wt===!0||qi===!0)&&(tn=qi===!0?od(ae,X,ce,He,It):Ks(ae,X,ce),N&&ae.isNodeMaterial&&N.onUpdateProgram(ae,tn,Ze));let ma=!1,wi=!1,Yi=!1,bt=tn.getUniforms(),Yt=Ze.uniforms;if(K.useProgram(tn.program)&&(ma=!0,wi=!0,Yi=!0),ae.id!==G&&(G=ae.id,wi=!0),ma||ee!==A){K.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),bt.setValue(L,"projectionMatrix",A.projectionMatrix),bt.setValue(L,"viewMatrix",A.matrixWorldInverse);let Gt=bt.map.cameraPosition;Gt!==void 0&&Gt.setValue(L,De.setFromMatrixPosition(A.matrixWorld)),se.logarithmicDepthBuffer&&bt.setValue(L,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&bt.setValue(L,"isOrthographic",A.isOrthographicCamera===!0),ee!==A&&(ee=A,wi=!0,Yi=!0)}if(Ze.needsLights&&(hn.state.sunShadowMap.length>0&&bt.setValue(L,"sunShadowMap",hn.state.sunShadowMap,Ce),hn.state.directionalShadowMap.length>0&&bt.setValue(L,"directionalShadowMap",hn.state.directionalShadowMap,Ce),hn.state.spotShadowMap.length>0&&bt.setValue(L,"spotShadowMap",hn.state.spotShadowMap,Ce),hn.state.pointShadowMap.length>0&&bt.setValue(L,"pointShadowMap",hn.state.pointShadowMap,Ce)),ce.isSkinnedMesh){bt.setOptional(L,ce,"bindMatrix"),bt.setOptional(L,ce,"bindMatrixInverse");let Pt=ce.skeleton;Pt&&(Pt.boneTexture===null&&Pt.computeBoneTexture(),bt.setValue(L,"boneTexture",Pt.boneTexture,Ce))}ce.isBatchedMesh&&(bt.setOptional(L,ce,"batchingTexture"),bt.setValue(L,"batchingTexture",ce._matricesTexture,Ce),bt.setOptional(L,ce,"batchingIdTexture"),bt.setValue(L,"batchingIdTexture",ce._indirectTexture,Ce),bt.setOptional(L,ce,"batchingColorTexture"),ce._colorsTexture!==null&&bt.setValue(L,"batchingColorTexture",ce._colorsTexture,Ce));let Dn=ge.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&B.update(ce,ge,tn),(wi||Ze.receiveShadow!==ce.receiveShadow)&&(Ze.receiveShadow=ce.receiveShadow,bt.setValue(L,"receiveShadow",ce.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&X.environment!==null&&(Yt.envMapIntensity.value=X.environmentIntensity),Yt.dfgLUT!==void 0&&(Yt.dfgLUT.value=y_()),wi){if(bt.setValue(L,"toneMappingExposure",b.toneMappingExposure),Ze.needsLights&&cd(Yt,Yi),ze&&ae.fog===!0&&Se.refreshFogUniforms(Yt,ze),Se.refreshMaterialUniforms(Yt,ae,pe,ye,S.state.transmissionRenderTarget[A.id]),Ze.needsLights&&Ze.numLightProbeGrids>0){let Pt=M,Gt=0;for(let Yn of S.state.lightProbeGridArray)Yn.texture!==null&&(Pt.textures[Gt]=Yn.texture,Pt.min[Gt]=Yn.boundingBox.min,Pt.max[Gt]=Yn.boundingBox.max,Pt.resolution[Gt]=Yn.resolution,Pt.intensity[Gt]=Yn.intensity,Gt++);for(let Yn in Pt)Pt[Yn].length=Gt;Yt.probesSH.value=Pt.textures,Yt.probesMin.value=Pt.min,Yt.probesMax.value=Pt.max,Yt.probesResolution.value=Pt.resolution,Yt.probesIntensity.value=Pt.intensity}Ws.upload(L,Eh(Ze),Yt,Ce)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Ws.upload(L,Eh(Ze),Yt,Ce),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&bt.setValue(L,"center",ce.center),bt.setValue(L,"modelViewMatrix",ce.modelViewMatrix),bt.setValue(L,"normalMatrix",ce.normalMatrix),bt.setValue(L,"modelMatrix",ce.matrixWorld),ae.uniformsGroups!==void 0){let Pt=ae.uniformsGroups;for(let Gt=0,Yn=Pt.length;Gt<Yn;Gt++){let Ah=Pt[Gt];Oe.update(Ah,tn),Oe.bind(Ah,tn)}}return tn}function cd(A,X){A.ambientLightColor.needsUpdate=X,A.sunLights.needsUpdate=X,A.sunLightShadows.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function hd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(A,X,ge){let ae=Le.get(A);ae.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),Le.get(A.texture).__webglTexture=X,Le.get(A.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:ge,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){let ge=Le.get(A);ge.__webglFramebuffer=X,ge.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,ge=0){D=A,$=X,k=ge;let ae=null,ce=!1,ze=!1;if(A){let He=Le.get(A);if(He.__useDefaultFramebuffer!==void 0){K.bindFramebuffer(L.FRAMEBUFFER,He.__webglFramebuffer),q.copy(A.viewport),te.copy(A.scissor),xe=A.scissorTest,K.viewport(q),K.scissor(te),K.setScissorTest(xe),G=-1;return}else if(He.__webglFramebuffer===void 0)Ce.setupRenderTarget(A);else if(He.__hasExternalTextures)Ce.rebindTextures(A,Le.get(A.texture).__webglTexture,Le.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let rt=A.depthTexture;if(He.__boundDepthTexture!==rt){if(rt!==null&&Le.has(rt)&&(A.width!==rt.image.width||A.height!==rt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(A)}}let Ve=A.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(ze=!0);let Qe=Le.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Qe[X])?ae=Qe[X][ge]:ae=Qe[X],ce=!0):A.samples>0&&Ce.useMultisampledRTT(A)===!1?ae=Le.get(A).__webglMultisampledFramebuffer:Array.isArray(Qe)?ae=Qe[ge]:ae=Qe,q.copy(A.viewport),te.copy(A.scissor),xe=A.scissorTest}else q.copy(Q).multiplyScalar(pe).round(),te.copy(ue).multiplyScalar(pe).round(),xe=j;if(ge!==0&&(ae=P),K.bindFramebuffer(L.FRAMEBUFFER,ae)&&K.drawBuffers(A,ae),K.viewport(q),K.scissor(te),K.setScissorTest(xe),ce){let He=Le.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+X,He.__webglTexture,ge)}else if(ze){let He=X;for(let Ve=0;Ve<A.textures.length;Ve++){let Qe=Le.get(A.textures[Ve]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+Ve,Qe.__webglTexture,ge,He)}}else if(A!==null&&ge!==0){let He=Le.get(A.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,He.__webglTexture,ge)}G=-1};function wh(A){let X=Le.get(A);return(X.__readFormat!==A.format||X.__readType!==A.type)&&(X.__readFormat=A.format,X.__readType=A.type,X.__formatReadable=se.textureFormatReadable(A.format),X.__typeReadable=se.textureTypeReadable(A.type)),X}this.readRenderTargetPixels=function(A,X,ge,ae,ce,ze,Ye,He=0){if(!(A&&A.isWebGLRenderTarget)){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=Le.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ye!==void 0&&(Ve=Ve[Ye]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve){let Qe=K.getBoundFramebuffer(L.READ_FRAMEBUFFER);K.bindFramebuffer(L.READ_FRAMEBUFFER,Ve);try{let rt=A.textures[He],_t=rt.format,Je=rt.type;A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+He);let pt=wh(rt);if(pt.__formatReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(pt.__typeReadable===!1){tt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-ae&&ge>=0&&ge<=A.height-ce&&L.readPixels(X,ge,ae,ce,Ue.convert(_t),Ue.convert(Je),ze)}finally{K.bindFramebuffer(L.READ_FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(A,X,ge,ae,ce,ze,Ye,He=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=Le.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ye!==void 0&&(Ve=Ve[Ye]),Array.isArray(Ve)&&(Ve=Ve[0]),Ve)if(X>=0&&X<=A.width-ae&&ge>=0&&ge<=A.height-ce){let Qe=K.getBoundFramebuffer(L.READ_FRAMEBUFFER);K.bindFramebuffer(L.READ_FRAMEBUFFER,Ve);let rt=A.textures[He],_t=rt.format,Je=rt.type;A.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+He);let pt=wh(rt);if(pt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(pt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ft=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ft),L.bufferData(L.PIXEL_PACK_BUFFER,ze.byteLength,L.STREAM_READ),L.readPixels(X,ge,ae,ce,Ue.convert(_t),Ue.convert(Je),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),K.bindFramebuffer(L.READ_FRAMEBUFFER,Qe);let It=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await sf(L,It,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ft),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ze),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(Ft),L.deleteSync(It),ze}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,ge=0){let ae=Math.pow(2,-ge),ce=Math.floor(A.image.width*ae),ze=Math.floor(A.image.height*ae),Ye=X!==null?X.x:0,He=X!==null?X.y:0;Ce.setTexture2D(A,0),K.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,ge,0,0,Ye,He,ce,ze),K.unbindTexture()},this.copyTextureToTexture=function(A,X,ge=null,ae=null,ce=0,ze=0){let Ye,He,Ve,Qe,rt,_t,Je,pt,Ft,It=A.isCompressedTexture?A.mipmaps[ze]:A.image;if(ge!==null)Ye=ge.max.x-ge.min.x,He=ge.max.y-ge.min.y,Ve=ge.isBox3?ge.max.z-ge.min.z:1,Qe=ge.min.x,rt=ge.min.y,_t=ge.isBox3?ge.min.z:0;else{let bt=Math.pow(2,-ce);Ye=Math.floor(A.width*bt),He=Math.floor(A.height*bt),A.isDataArrayTexture?Ve=It.depth:A.isData3DTexture?Ve=Math.floor(It.depth*bt):Ve=1,Qe=0,rt=0,_t=0}ae!==null?(Je=ae.x,pt=ae.y,Ft=ae.z):(Je=0,pt=0,Ft=0);let Ct=Ue.convert(X.format),en=Ue.convert(X.type),Ze;X.isData3DTexture?(Ce.setTexture3D(X,0),Ze=L.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Ce.setTexture2DArray(X,0),Ze=L.TEXTURE_2D_ARRAY):(Ce.setTexture2D(X,0),Ze=L.TEXTURE_2D),K.activeTexture(L.TEXTURE0),K.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,X.flipY),K.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),K.pixelStorei(L.UNPACK_ALIGNMENT,X.unpackAlignment);let hn=K.getParameter(L.UNPACK_ROW_LENGTH),wt=K.getParameter(L.UNPACK_IMAGE_HEIGHT),qi=K.getParameter(L.UNPACK_SKIP_PIXELS),tn=K.getParameter(L.UNPACK_SKIP_ROWS),ma=K.getParameter(L.UNPACK_SKIP_IMAGES);K.pixelStorei(L.UNPACK_ROW_LENGTH,It.width),K.pixelStorei(L.UNPACK_IMAGE_HEIGHT,It.height),K.pixelStorei(L.UNPACK_SKIP_PIXELS,Qe),K.pixelStorei(L.UNPACK_SKIP_ROWS,rt),K.pixelStorei(L.UNPACK_SKIP_IMAGES,_t);let wi=A.isDataArrayTexture||A.isData3DTexture,Yi=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){let bt=Le.get(A),Yt=Le.get(X),Dn=Le.get(bt.__renderTarget),Pt=Le.get(Yt.__renderTarget);K.bindFramebuffer(L.READ_FRAMEBUFFER,Dn.__webglFramebuffer),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Gt=0;Gt<Ve;Gt++)wi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Le.get(A).__webglTexture,ce,_t+Gt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Le.get(X).__webglTexture,ze,Ft+Gt)),L.blitFramebuffer(Qe,rt,Qe+Ye,rt+He,Je,pt,Je+Ye,pt+He,L.DEPTH_BUFFER_BIT,L.NEAREST);K.bindFramebuffer(L.READ_FRAMEBUFFER,null),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(ce!==0||A.isRenderTargetTexture||Le.has(A)){let bt=Le.get(A),Yt=Le.get(X);K.bindFramebuffer(L.READ_FRAMEBUFFER,F),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,V);for(let Dn=0;Dn<Ve;Dn++)wi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bt.__webglTexture,ce,_t+Dn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,bt.__webglTexture,ce),Yi?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Yt.__webglTexture,ze,Ft+Dn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Yt.__webglTexture,ze),ce!==0?L.blitFramebuffer(Qe,rt,Qe+Ye,rt+He,Je,pt,Je+Ye,pt+He,L.COLOR_BUFFER_BIT,L.NEAREST):Yi?L.copyTexSubImage3D(Ze,ze,Je,pt,Ft+Dn,Qe,rt,Ye,He):L.copyTexSubImage2D(Ze,ze,Je,pt,Qe,rt,Ye,He);K.bindFramebuffer(L.READ_FRAMEBUFFER,null),K.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Yi?A.isDataTexture||A.isData3DTexture?L.texSubImage3D(Ze,ze,Je,pt,Ft,Ye,He,Ve,Ct,en,It.data):X.isCompressedArrayTexture?L.compressedTexSubImage3D(Ze,ze,Je,pt,Ft,It.width,It.height,Ve,Ct,It.data):L.texSubImage3D(Ze,ze,Je,pt,Ft,Ye,He,Ve,Ct,en,It):A.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ze,Je,pt,Ye,He,Ct,en,It.data):A.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ze,Je,pt,It.width,It.height,Ct,It.data):L.texSubImage2D(L.TEXTURE_2D,ze,Je,pt,Ye,He,Ct,en,It);K.pixelStorei(L.UNPACK_ROW_LENGTH,hn),K.pixelStorei(L.UNPACK_IMAGE_HEIGHT,wt),K.pixelStorei(L.UNPACK_SKIP_PIXELS,qi),K.pixelStorei(L.UNPACK_SKIP_ROWS,tn),K.pixelStorei(L.UNPACK_SKIP_IMAGES,ma),ze===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&L.generateMipmap(Ze),K.unbindTexture()},this.initRenderTarget=function(A){Le.get(A).__webglFramebuffer===void 0&&Ce.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ce.setTextureCube(A,0):A.isData3DTexture?Ce.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ce.setTexture2DArray(A,0):Ce.setTexture2D(A,0),K.unbindTexture()},this.resetState=function(){$=0,k=0,D=null,K.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}};var Zs={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Sn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},M_=new vi(-1,1,1,-1,0,1),lh=class extends gt{constructor(){super(),this.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ke([0,2,0,0,2,0],2))}},S_=new lh,Wn=class{constructor(e){this._mesh=new We(S_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,M_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Tl=class extends Sn{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Dt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Ti.clone(e.uniforms),this.material=new Dt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Wn(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var ra=class extends Sn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},wl=class extends Sn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Al=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Te);this._width=n.width,this._height=n.height,t=new Bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:kt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Tl(Zs),this.copyPass.material.blending=yi,this.timer=new zr}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),a.needsSwap){if(n){let o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ra!==void 0&&(a instanceof ra?n=!0:a instanceof wl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Te);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Xf={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new qe(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Js=class i extends Sn{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Te(e.x,e.y):new Te(256,256),this.clearColor=new qe(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Bt(r,a,{type:kt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Bt(r,a,{type:kt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Bt(r,a,{type:kt,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),a=Math.round(a/2)}let o=Xf;this.highPassUniforms=Ti.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Dt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Te(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Ti.clone(Zs.uniforms),this.blendMaterial=new Dt({uniforms:this.copyUniforms,vertexShader:Zs.vertexShader,fragmentShader:Zs.fragmentShader,premultipliedAlpha:!0,blending:Mi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new qe,this._oldClearAlpha=1,this._basic=new an,this._fsQuad=new Wn(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Te(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(n*n))/n);let s=[],r=[];for(let a=1;a<e;a+=2){let o=t[a],l=a+1<e?t[a+1]:0,c=o+l;s.push((a*o+(a+1)*l)/c),r.push(c)}return new Dt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Te(.5,.5)},direction:{value:new Te(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Dt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Js.BlurDirectionX=new Te(1,0);Js.BlurDirectionY=new Te(0,1);var aa={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Rl=class extends Sn{constructor(){super(),this.isOutputPass=!0,this.uniforms=Ti.clone(aa.uniforms),this.material=new Bs({name:aa.name,uniforms:this.uniforms,vertexShader:aa.vertexShader,fragmentShader:aa.fragmentShader}),this._fsQuad=new Wn(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===Et&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Gr?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===kr?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Vr?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===qr?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===rs?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Xr&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var qf={name:"HorizontalBlurShader",uniforms:{tDiffuse:{value:null},h:{value:.001953125}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float h;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

			gl_FragColor = sum;

		}`};var Yf={name:"VerticalBlurShader",uniforms:{tDiffuse:{value:null},v:{value:.001953125}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform float v;

		varying vec2 vUv;

		void main() {

			vec4 sum = vec4( 0.0 );

			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
			sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

			gl_FragColor = sum;

		}`};var In=i=>()=>(i=Math.imul(i^i>>>15,1|i)+1831565813|0,((i^i>>>14)>>>0)/4294967296),b_=(i,e)=>{let t=In(e),n=Float32Array.from({length:i*i},t);return(s,r)=>{let a=Math.floor(s),o=Math.floor(r),l=s-a,c=r-o,h=l*l*(3-2*l),u=c*c*(3-2*c),f=(d,g)=>n[(g%i+i)%i*i+(d%i+i)%i];return(f(a,o)*(1-h)+f(a+1,o)*h)*(1-u)+(f(a,o+1)*(1-h)+f(a+1,o+1)*h)*u}},oa=(i,e=4,t=5)=>{let n=Array.from({length:t},(s,r)=>b_(e<<r,i+r*17));return(s,r)=>{let a=0,o=.5;return n.forEach((l,c)=>{a+=o*l(s*(e<<c),r*(e<<c)),o*=.5}),a}};function bn(i,{height:e,color:t,rough:n,strength:s=2}){let r=new Float32Array(i*i),a=new Uint8Array(i*i*4),o=new Uint8Array(i*i*4),l=new Uint8Array(i*i*4);for(let u=0;u<i;u++)for(let f=0;f<i;f++)r[u*i+f]=e(f/i,u/i);let c=(u,f)=>r[(f+i)%i*i+(u+i)%i];for(let u=0;u<i;u++)for(let f=0;f<i;f++){let d=(u*i+f)*4,g=r[u*i+f],_=(c(f-1,u)-c(f+1,u))*s,m=(c(f,u-1)-c(f,u+1))*s,p=Math.hypot(_,m,1);o[d]=(_/p*.5+.5)*255,o[d+1]=(m/p*.5+.5)*255,o[d+2]=(1/p*.5+.5)*255,o[d+3]=255;let v=t?t(f/i,u/i,g):[1,1,1];a[d]=v[0]*255,a[d+1]=v[1]*255,a[d+2]=v[2]*255,a[d+3]=255;let T=(n?n(f/i,u/i,g):.9)*255;l[d]=l[d+1]=l[d+2]=T,l[d+3]=255}let h=(u,f)=>{let d=new Di(u,i,i);return d.wrapS=d.wrapT=Pi,d.magFilter=Jt,d.minFilter=bi,d.generateMipmaps=!0,d.anisotropy=8,f&&(d.colorSpace=rn),d.needsUpdate=!0,d};return{map:h(a,1),normalMap:h(o),roughnessMap:h(l)}}var Xt=(i,e,t)=>{let n={};for(let s in i)n[s]=i[s].clone(),n[s].repeat.set(e,t),n[s].needsUpdate=!0;return n};function Ot(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new br(n);return s.colorSpace=rn,s.anisotropy=8,s}var ch=(i,e,t)=>i.map((n,s)=>n+(e[s]-n)*t),oi=i=>Math.min(1,Math.max(0,i));function Zf(i){let e=oa(7),t=oa(21,8,4),n=oa(99,32,2),s=In(5),r=bn(i,{height:(_,m)=>e(_,m)*.5+n(_,m)*.35,color:(_,m,p)=>{let v=.93+e(_,m)*.12;return[v,v,v].map(oi)},rough:()=>.88,strength:2.2}),a=bn(i,{height:(_,m)=>n(_,m)*.9+t(_,m)*.25,color:(_,m,p)=>{let v=.2+n(_,m)*.13+(e(_,m)-.5)*.1;return[v,v*1.01,v*1.05].map(oi)},rough:(_,m)=>oi(1.15-e(_,m)*.75),strength:3.2}),o=bn(i,{height:(_,m)=>t(_,m)+n(_,m)*.3,color:(_,m,p)=>ch([.17,.3,.1],[.36,.42,.16],oi(e(_,m)*2-.5)),rough:()=>.97,strength:3}),l=bn(i,{height:(_,m)=>{let p=Math.floor(m*8),v=(_*8+p%2*.5)%1,T=m*8%1;return Math.sin(v*Math.PI)*.55+(1-T)*.6+n(_,m)*.08},color:(_,m,p)=>{let v=Math.floor(m*8),T=Math.floor(_*8+v%2*.5)%8,M=.8+(v*7+T*13)%5*.07;return[.68*M,.25*M,.15*M].map(oi)},rough:()=>.78,strength:3.5}),c=bn(i,{height:_=>Math.sin(_*Math.PI*2*10)*.5+.5,color:(_,m)=>{let p=.8+e(_,m)*.25;return[p,p,p].map(oi)},rough:(_,m)=>oi(.25+e(_,m)*.4),strength:3}),h=bn(i,{height:(_,m)=>{let p=Math.floor(m*8),v=(_*4+p%2*.5)%1,T=m*8%1;return(Math.min(v,1-v)*4<.14||Math.min(T,1-T)<.07?0:.7)+n(_,m)*.2},color:(_,m,p)=>{let v=Math.floor(m*8),T=p<.3?.42:.7+(v*5+Math.floor(_*4+v%2*.5)*3)%4*.05;return[T,T*.93,T*.82].map(oi)},rough:()=>.9,strength:2.4}),u=bn(i/2,{height:()=>s(),strength:.35}),f=bn(i/2,{height:(_,m)=>(_*36+Math.abs(m-.5)*3)%1<.3||Math.abs(m-.5)<.03?0:1,color:()=>[.07,.07,.08],strength:3}),d=bn(i/2,{height:(_,m)=>t(_*1,m*.25)*1.4,color:(_,m,p)=>ch([.2,.13,.08],[.42,.3,.2],oi(p)),strength:5}),g=bn(i/2,{height:(_,m)=>n(_,m)+t(_,m),color:(_,m,p)=>ch([.5,.6,.45],[1,1,.9],oi(p-.2)),strength:6});return{plaster:r,asphalt:a,soil:o,tile:l,tin:c,paver:h,flake:u,tread:f,bark:d,leaf:g}}function Qt(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new gt;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(u.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let g=0;g<d.count;++g)u.push(d.getX(g)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Jf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let _=0;_<a[h].length;++_)d.push(a[h][_][f]);let g=Jf(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Jf(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?ln:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new At(a,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let f=0,d=h.count;f<d;f++)for(let g=0;g<t;g++){let _=h.getComponent(f,g);o.setComponent(f+u,g,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}var E_=new Float64Array(1),K1=new Int32Array(E_.buffer);var la=new O;function Pn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;la.copy(e),la[n]=0,la.normalize();let c=.5*a/(a+o),h=1-la.angleTo(i)/l;return Math.sign(la[t])===1?h*c:o/(a+o)+c+c*(1-h)}var En=class i extends ht{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new O,c=new O,h=new O(e,t,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,f=this.attributes.normal.array,d=this.attributes.uv.array,g=u.length/6,_=new O,m=.5/a;for(let p=0,v=0;p<u.length;p+=3,v+=2)switch(l.fromArray(u,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),u[p+0]=h.x*Math.sign(l.x)+c.x*r,u[p+1]=h.y*Math.sign(l.y)+c.y*r,u[p+2]=h.z*Math.sign(l.z)+c.z*r,f[p+0]=c.x,f[p+1]=c.y,f[p+2]=c.z,Math.floor(p/g)){case 0:_.set(1,0,0),d[v+0]=Pn(_,c,"z","y",r,n),d[v+1]=1-Pn(_,c,"y","z",r,t);break;case 1:_.set(-1,0,0),d[v+0]=1-Pn(_,c,"z","y",r,n),d[v+1]=1-Pn(_,c,"y","z",r,t);break;case 2:_.set(0,1,0),d[v+0]=1-Pn(_,c,"x","z",r,e),d[v+1]=Pn(_,c,"z","x",r,n);break;case 3:_.set(0,-1,0),d[v+0]=1-Pn(_,c,"x","z",r,e),d[v+1]=1-Pn(_,c,"z","x",r,n);break;case 4:_.set(0,0,1),d[v+0]=1-Pn(_,c,"x","y",r,e),d[v+1]=1-Pn(_,c,"y","x",r,t);break;case 5:_.set(0,0,-1),d[v+0]=Pn(_,c,"x","y",r,e),d[v+1]=1-Pn(_,c,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var hh=Uint8Array.fromBase64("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Bwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb+AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv0ABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwbpAAcG/gAHBvoABwb8AAcG/wAHBv8ABwb+AAcG/AAHBvoABwb/AAcG/wAHBv8ABwb/AAcG/wAHBv8ABwboAAcG+QAHBvMABwbqAAcG/gAHBv4ABwboAAcG4AAHBt4ABwbqAAcG4AAHBuAABwbqAAcG/wAHBv4ABwb/AAcG/QAHBu8ABwbvAAcG3wAHBt4ABwbQAAcG/QAHBtAABwabAAcGmwAHBo0ABwb8AAcG+wAHBuUABwbnAAcG2wAHBs4ABwaYAAcGkAAHBpoABwaaAAcGhAAHBoQABwb7AAcG5AAHBvQABwblAAcG2wAHBs0ABwaYAAcGhAAHBoAABgeDAAYHjAAHBuQABwbmAAcG7gAHBsgABwbVAAcG1AAHBpYABwaDAAcGgwAHBoMABgeDAAYHhAAGB4QABgeMAAcG5gAHBskABwaCAAcGggAHBpYABwaDAAYHhAAGB4QABgetAAYHlwAHBsgABwa1AAcGyAAHBrcABwaPAAcGiAAHBogABwaBAAcGgQAGB4YABgeGAAYHkAAGB5AABgePAAYHnQAGB50ABgfUAAYH3wAGB9MABgfRAAcGoAAHBo8ABwaIAAcGiAAGB98ABgfeAAYH6gABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8ABwaFAAcGhgAHBoYABgeTAAYHiAAGB4EABgeHAAYHhwAGB5EABgeRAAYHxQAGB8UABgfhAAYH4QAGB9MABgfrAAYH6gAGB+oABgfyAAYH/QABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8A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AAL/AAAC/wAAAv8AAAL/AAAC/wAAAv8AAAL+AAAC/gAAAv0AAAL5AAAC/gAAAv8AAAL/AAAC/wAAAv8AAAL/AAAC/wAAAv4AAAL+AAAC/AAAAv8AAAL/AAAG/wAAAv8AAAb/AAAC/wAABv8AAAb/AAAG/wAABv8AAAb+AAAG9gAABvsAAAb/AAAG/wAABv4AAAbyAAAG/gAABscAAAb/AAAG/wAABv8AAAb/AAAG/wAABv4AAAa3AAAG/wAABv8AAAb/AAAG/gAABv4AAAb/AAAG/wAABv8AAAb/AAAGwQAABqYAAAamAAAGnQAABpYAAQDUAAEA/gABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADAv8AAwL/AAMC7AADAuUAAwLHAAMCpAADAo4AAgOEAAIDgAACA48AAgPgAAIA9QACAPIAAgC7AAIAmgAAAsAAAALVAAAC/wAAAv8AAAL9AAAC/QAAAvsAAALyAAAC/QAAAv8AAAL/AAAC/wAAAv4AAAL/AAAC/wAABv8AAAb+AAAG/wAABv4AAAb/AAAG/gAABvwAAAb+AAAG/QAABvkAAAb9AAAG6QAABv8AAAb/AAAG/QAABv8AAAb9AAAG/wAABv8AAAb/AAAG/gAABv8AAAb/AAAG/gAABtgAAAaoAAAG7QAABqkAAAa+AAAGvQAABpoAAQDtAAEA2AABAP0AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADAv8AAwL/AAMC7AADAuUAAwLVAAMC1AADAo0AAwKHAAIDgAACA4UAAgOKAAID0gACA+EAAgPjAAIA9QACANkAAgCiAAACygAAAvEAAALzAAAC+gAAAv8AAAL/AAAC/wAAAvoAAAL/AAAC/wAAAv8AAAL/AAAC/wAAAv8AAAL/AAAG/gAABv4AAAb/AAAG/QAABvoAAAb1AAAG6gAABvwAAAb/AAAG/AAABvMAAAb/AAAG/wAABv8AAAb9AAAG/gAABv8AAAb/AAAG/wAABv8AAAb9AAAG4wAABtoAAAbuAAAGzwAABscAAAbTAAAG7QAABsQAAAbCAAAGywAABtsAAAblAAAG0QAABtEAAAbZAAABvwAAAcYAAAG+AAEAhQABAIgAAAHGAAEAggABAJIAAQC/AAEA7AABAP4AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMC/wADAv8AAwLfAAMC5QADAtQAAwKNAAMChgACA4UAAgPhAAIA9QACAPAAAgDiAAIAkQAAAqsAAAKsAAAC6gAAAvcAAAL1AAAC/QAAAv8AAAL/AAAC/gAAAvwAAAL+AAAC/wAAAv8AAAL/AAAC/wAAAv8AAAb/AAAC/wAABv8AAAb9AAAG/AAABvsAAAb6AAAG/wAABvkAAAb/AAAG/wAABvwAAAb9AAAG9wAABv8AAAb+AAAG/AAABv8AAAb/AAAG/gAABvoAAAblAAAG5gAABvcAAAHtAAAB2wAABuMAAAHeAAAB6QAAAcIAAAG6AAEAiQAAAYMAAAGWAAEAkAABAPAAAQDTAAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwLkAAMC7AADAo0AAgOAAAIDhwACA5EAAgPUAAIDkwACA+MAAgPlAAIA9AACAOcAAgCvAAAC6wAAAvgAAAL/AAAC/wAAAv4AAAL7AAAC9wAAAv8AAAL/AAAC/wAAAv8AAAL/AAAC/wAABv8AAAL/AAAG/gAABv8AAAb6AAAG+gAABvoAAAb6AAAG/wAABvwAAAb9AAAG+gAABvkAAAb/AAAG/gAABv8AAAb/AAAG/wAABv8AAAb/AAAG+wAABvwAAAb6AAAB+gAABvIAAAHHAAABvAABAIUAAQC6AAEAkAABAP4AAQD8AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/gADBf8AAwX/AAMF/wADBf8AAwX/AAMF/gADBf8AAwX/AAMF/wADBf8AAwX/AAMF/wADBf8AAwX/AAMF/gADBf4AAwX+AAMF/wADBf8AAwX/AAMF/gADBf8AAwX/AAMC7AADAuQAAwKoAAMCywADAo0AAwKFAAIDgAACA9QAAgD3AAIA9wACANwAAgDVAAIApAAAAoQAAgCoAAAC2QAAAvQAAAL2AAAC9QAAAv0AAAL+AAAC/gAAAv4AAAL/AAAC/wAABv8AAAb/AAAG/wAABv4AAAb9AAAG/QAABv4AAAb8AAAG/gAAAfYAAAHmAAAB4wAAAeYAAAHCAAABvgABAIcAAQC4AAEA+QABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAMF/wADBf8AAwX9AAMF/gADBf4AAwX+AAMF/gADBf0AAwX+AAMF/QADBf4AAwX9AAMF/gADBf4AAwX+AAMF/QADBf4AAwX+AAMF/gADBf8AAwX9AAMF/QADBf4AAwX+AAMF/gADBf4AAwX+AAMF/gADBf4AAwX+AAMF/gADAuwAAwLeAAMC4gADAuMAAwK0AAMCjgACA4AAAgOHAAIDkwACA9UAAgPTAAID5AACA/cAAgD1AAIA8wACANIAAgCuAAIAsgAAAs4AAAL2AAAC9QAAAvMAAAL7AAAC/AAAAvsAAAL/AAAG/wAABv4AAAj/AAAG/wAABv4AAAb+AAAI/wAACP8AAAj/AAAG/gAABv4AAAb+AAAG/QAAAfoAAAG+AAABtQABAIwAAQD4AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAwX9AAMF+QADBfkAAwX6AAMF/AADBfwAAwX6AAMF+gADBfoAAwX7AAMF/QADBfsAAwX6AAMF/AADBfwAAwX9AAMF+wADBfsAAwX8AAMF/QADBfoAAwX8AAMF/QADBfwAAwX9AAMF/AADAuIAAwLsAAMC7AADAuEAAwLMAAMCnQADAogAAwKFAAMChAACA4AAAgOHAAIDhwACA5QAAgPWAAID5AACA/cAAgPmAAIE9gACAPAAAgDxAAACzwACAI8AAAK6AAACsAAAAvgAAAL+AAAC/gAABP8AAAT/AAAC/wAAAv8AAAL/AAAG/wAABv8AAAb/AAAG/wAACP8AAAH2AAAB7gAAAeUAAAHUAAABwgAAAYUAAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wADBfcAAwX4AAMF9gADBfUAAwX0AAMF9wADBfQAAwXzAAMF9QADBfUAAwX2AAMF+QADBfkAAwX6AAMC4AADAuAAAwKPAAMCjwADApAAAwKPAAMCjgADAoEAAgOHAAIDhwACA5YAAgOVAAIDwAACA+YAAgPlAAID5gACA+YAAgTdAAIE5wACAOoAAgTtAAIAvAACANkAAAKlAAAC9wAAAvgAAAL4AAAC/QAAAvwAAAT/AAAC/wAAAv0AAAT/AAAE/wAAAv8AAAL/AAAG/wAABv8AAAb/AAAG/wAABv8AAAb/AAAB/wAAAf4AAAH6AAABxQAAAZ0AAQCOAAABiQABANEAAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAgOHAAIDlgACA4cAAgPWAAID1gACA+YAAgPmAAIE1AACBMoAAgTAAAIEuQACBOEAAgSiAAIEtwACBNYAAgSiAAIAyAAAAoYAAAKwAAIAhwAAAsgAAAL6AAAC+gAAAvwAAAL+AAAE/wAAAv4AAAT/AAAC/wAAAv8AAAb/AAAG/wAABv8AAAb/AAAG/wAABv8AAAH2AAAB8AAAAeUAAAHTAAABxQAAAZoAAQDlAAEA/AABAP4AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wACBKkAAgSaAAIElwACBJ8ABAKSAAIEkwAEApMAAgSsAAIAjgAAAp4AAALDAAAC3QAABNwAAALyAAAE+QAABPsAAAL9AAAE/QAABP0AAAT+AAAE/gAABP8AAAT/AAAE/wAACP8AAAT/AAAI/wAACP8AAAb/AAAB/wAAAf4AAAHwAAAB9gAAAa0AAQD+AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8ABALCAAQC2gAEAsoABALYAAQCogAEAtwABALaAAQCoQAEAqgABAKlAAQC5AAEAqQABAC5AAQCuwAEAJUABACPAAQAmQAEAJQABADTAAAElgAABJwABACLAAAEkgAABJkABACwAAAEwAAABNwAAATXAAAErgAABPcAAATkAAAE+AAABPoAAAT/AAAI/wAACP8AAAj/AAAI/wAACP8AAAj/AAAI/wAACP8AAAj/AAAB/wAAAfwAAAH6AAAB5QAAAcYAAAGgAAABngABALAAAQD7AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8ABQPzAAUD9QAFA/YABQP1AAUD9AAFA/UABQP2AAUEjgAFBM0ABQSPAAUEtwAFBIMABQSMAAQFhwAFBIQABAWWAAUEoAAEBYcABAWHAAQFhwAFBIMABAWHAAQF1gAEBeYABAXmAAQF1QAEBeYABAXlAAQF5gAEAu8ABAL5AAQA5wAEAMwABADgAAAEyAAABL8AAAT1AAAE/AAABPwAAAT/AAAE/wAABP8AAAT/AAAE/wAACP8AAAj/AAAI/wAAAdIAAQDVAAEA7gABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8ABQP5AAUD/QAFA/sABQP6AAUD+QAFA/0ABQP8AAUD+gAFA/wABQP8AAUD+gAFA/sABQP8AAUD9wAFA/wABQP5AAUD+QAFA/0ABQP5AAUD+wAFA/0ABQP6AAUD+gAFA/wABQP7AAUD/QAFA/kABQP7AAUD/QAFA/wABQP8AAUD/AAFA/0ABQP9AAUD/QAFA/wABQP9AAUE7QAFBOAABQThAAUE4gAFBN8ABQTeAAUEugAFBJoABQSFAAUEggAEBYcABAWUAAQF1gAEBeYABAD0AAQA9gAEAMEABACjAAQA6AAEAJwAAASDAAAExgAABPYAAAT5AAAE/gAABP8AAAT/AAAI/wAACP8AAAj+AAAI/wAACP8AAAj+AAAI/gAAAfcAAAH6AAAB8AAAAeUAAAHNAAABwQAAAZ0AAQCDAAEA/gABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8ABQP+AAUD/QAFA/4ABQP+AAUD/QAFA/8ABQP/AAUD/gAFA/4ABQP+AAUD/gAFA/4ABQP/AAUD/gAFA/4ABQP+AAUD/gAFA/4ABQP9AAUD/gAFA/4ABQP+AAUE5AAFBN4ABQTeAAUE9AAFBJAABQSCAAUEoAAEBYUABAWHAAQF5AAEBeUABAD1AAQA9AAEAI4AAATsAAAE6QAABPcAAAT8AAAE+wAABP8AAAT/AAAE/wAACP8AAAj+AAAI/QAACP4AAAj+AAAI/gAACP0AAAH6AAABvQAAAZUAAQClAAEA8gABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP+AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/gAFA/8ABQP+AAUD/wAFA/8ABQP/AAUE5AAFBN8ABQSGAAUE0QAFBIIABAWTAAQF4wAEAOMABADSAAAEugAABOoAAATrAAAE+QAABP4AAAT+AAAE/wAABP8AAAj/AAAI/wAACP4AAAj6AAAI/gAACP0AAAj9AAAI/QAACPsAAAj6AAAI+QAAAfcAAAHwAAAB5gAAAc4AAAG3AAEA2QABAMsAAQD+AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFBMwABQSHAAQFlAAEBZEABAXUAAQF0wAEBeIABAXvAAQA+AAEAPgABADSAAQAuAAEAKIAAASYAAAE7wAABPoAAAT2AAAE/QAABP4AAAT/AAAI/AAACP4AAAj9AAAI/AAACPsAAAj/AAAI/wAACP8AAAj/AAAI9AAACO8AAAH5AAAI9wAAAe8AAAHoAAAByAAAAe0AAAGyAAABxwABAJQAAQD+AAEA/QABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFBOQABQTsAAUElAAFBI0ABAWGAAQFhAAEBdAABADxAAQA5QAEALUAAATKAAAE8QAABOcAAAT/AAAE/wAABP4AAAT7AAAE/wAABP8AAAT/AAAE/wAABP8AAAT/AAAI/wAACP8AAAj4AAAI/wAACPkAAAj6AAAI+gAACP8AAAj5AAAI+wAACP8AAAj8AAAI/gAACPkAAAj/AAAI/gAACP8AAAj/AAAI3gAACN8AAAjoAAAI4wAACOMAAAHsAAAB2QAACOUAAAG+AAABugAAAbIAAAHAAAEAkgABAKMAAQCJAAEAlQABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wABAP8AAQD/AAEA/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUD/wAFA/8ABQP/AAUE/wAFBP8ABQTlAAUE3QAFBNQABQSDAAUEhwAEBZMABAWKAAQFgAAEBc8ABAXkAAQA8wAEAMAABACtAAAExAAABOkAAATiAAAE9AAABP4AAAT0AAAE+wAABP8AAAT/AAAE+QAABP8AAAT/AAAE/wAABP8AAAT/AAAE/wAACP8AAAj+AAAI+AAACP0AAAj9AAAI/gAACP0AAAj6AAAI+wAACPwAAAj4AAAI9wAACP8AAAj8AAAI6gAACP8AAAj2AAAI6wAACP8AAAj9AAAI/wAACP8AAAj+AAAI/wAACP8AAAj/AAAI/gAACMEAAAjgAAAI4QAACNkAAAi/AAEAhgAAAb8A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CQiTAAkIxgAJCLUACQj/AAkI/wAJCP8ACQj+AAkI/gAJCP4ACQj+AAkI9wAJCPoACQj3AAkI+gAJCPoACQjjAAkI2gAJCPIACQjkAAkI5AAJCP8ACQj/AAkI/QAJCP0ACQj8AAkI/gAJCPcACQj3AAkI+gAJCPgACQjtAAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP4ACQj+AAkI/gAJCP0ACQj+AAkI/QAJCP4ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/gAJCP0ACQj+AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj+AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAJCP8ACQj/AAkI/wAAAAEAAgADAAQABQADAAIABAAGAAIAAwAGAAAAAgAHAAAABgAHAAgAAAAJAAoACwAMAAUADQAMAAMABQAOAAMADAAOAAYAAwAPAAYADgAPAAcABgAQABEAEgATAA4ADAAUABUAAQAWAAEAFQAWAAIAAQAWAAQAAgAWABcABAAYABQAAQAYAAEAAAAZAAAACAAZABgAAAAaABsAHAAaAB0AGwAeAAoACQAeABoACgAeAB0AGgAeAB8AHQAgAAQAFwAgAAUABAAgAB8AHgAgABcAHwAhABkACAAhAAgABwARABkAIQARACIAGQAjABEAEAAjACIAEQAjACQAIgAlACQAIwAlACYAJAALAAoAGgALABwAJwALABoAHAAoAB4ACQAoAAkACwANAAUAIAANAB4AKAANACAAHgApAAwADQAPACEABwASACEADwASABEAIQAqACMAEAAqABAAEgArACMAKgArACUAIwAsACcALQAsAAsAJwAuAAsALAAuACgACwAvACgALgAvAA0AKAApABMADAApAA0ALwAwAA4AEwAwAA8ADgAxAA8AMAAxABIADwAyABIAMQAyACoAEgAzACoAMgAzACsAKgA0AC4ALAA1ACkALwA2ACkANQA2ABMAKQAwABMANgA3ABUAFAA4ABsAHQA4ADkAGwA6AB0AHwA6ADgAHQA7AB8AFwA7ADoAHwA8ABUANwA8ABYAFQA8ABcAFgA8ADsAFwA9ADcAFAA9ABQAGAA9ADwANwA+ABgAGQA+AD0AGAA/ABkAIgA/AD4AGQBAACIAJABAAD8AIgBBACQAJgBBAEAAJABCABsAOQBCABwAGwBDADoAOwBDADsAPABEAD0APgA/AEQAPgBFAEEAJgBFACYAJQBGABwAQgBGACcAHABHAEUAJQBHACUAKwBIACcARgBIAC0AJwBJAC8ALgBKADEAMABLAEcAKwBLACsAMwA0AEkALgBMAC8ASQBMAEkANAA1AC8ATABNAEoAMABNADAANgAxAEoATQBOAEsAMwBOADMAMgBPACwALQBQACwATwBQADQALABRADQAUABRAEwANABSAEwAUQBSADUATABTADUAUgBTADYANQBUADYAUwBUAE0ANgBVAE0AVABVADEATQBWADEAVQBWADIAMQBOADIAVgBXAFIAUQBYAFIAVwBYAFMAUgBZADkAOABZAFoAOQBbADgAOgBbAFkAOABcADwAPQBdAD8AQABdAF4APwBfAEAAQQBfAF0AQABgADkAWgBgAEIAOQBhAGAAWgBhAFoAWQBiAFsAOgBiAGEAWQBiAFkAWwBjADoAQwBjAGIAOgBkADwAXABkAEMAPABkAGMAQwBlAFwAPQBlAD0ARABlAGQAXABmAGUARABnAD8AXgBnAEQAPwBnAGYARABoAGcAXgBoAF4AXQBpAF8AQQBpAEEARQBpAGgAXQBpAF0AXwBqAEIAYABqAEYAQgBrAGMAZABmAGwAZQBtAGYAZwBuAGkARQBuAEUARwBvAEgARgBvAC0ASABwAC0AbwBPAC0AcABUAFMAWABxAHIAcwBxAHQAcgB1AHQAcQB1AHYAdAB3AE8AcAB4AE8AdwB4AFAATwBRAFAAeABVAFQAWAB5AFYAVQB5AE4AVgB6AHMAewB6AHEAcwB8AHEAegB8AHUAcQB9AHgAdwB+AHgAfQB+AFEAeABXAFEAfgB/AFgAVwCAAFgAfwCBAFgAgACBAFUAWACCAFUAgQCCAHkAVQCDAHsAhACDAHoAewCFAHoAgwCFAHwAegB+AH0AhgCHAFcAfgB/AFcAhwCIAIEAgACCAIEAiACJAH4AhgCKAH4AiQCKAIcAfgCLAIcAigCLAH8AhwCMAH8AiwCMAIAAfwCIAIAAjACNAIoAiQCOAIoAjQCOAIsAigCMAIsAjgCPAGAAYQCQAGEAYgCQAI8AYQCRAGQAZQBoAJIAZwCTAGIAYwCTAJAAYgBrAGQAkQBrAJMAYwBsAJEAZQBsAGsAkQBtAGcAkgCUAG0AkgCUAJIAaABpAJQAaACVAGoAYACVAEYAagCWAJUAYACWAGAAjwCXAGwAZgCXAGYAbQCYAGkAbgCYAG4ARwCYAJkAlACYAJQAaQCaAJgARwCaAEcASwCbAHIAdACbAJwAcgCdAHQAdgCdAJsAdACeAJoASwCeAEsATgCfAJoAngCfAKAAmgChAHIAnAChAHMAcgChAKAAnwChAJwAoACiAJ0AdgCiAHYAdQCjAJ4ATgCjAE4AeQCjAHkAggCkAJ4AowCkAJ8AngB7AHMAoQB7AJ8ApAB7AKEAnwClAKIAdQClAHUAfACmAKIApQB3AHAApwCoAKMAggCpAKMAqACpAKQAowCqAIQAewCqAKQAqQCqAHsApACrAIMAhACrAIQAqgCsAKUAfACsAHwAhQCsAIUAgwCsAIMAqwCnAH0AdwCGAH0ApwCtAIIAiACuAIIArQCuAKgAggCvAKgArgCvAKkAqACwAKkArwCwAKoAqQCGAKcAsQCyAK0AiACzAK0AsgCzAK4ArQC0AIYAsQC1AIkAhgC1AI0AiQC1AIYAtAC2AIgAjACyAIgAtgC3AI0AtQC4AI0AtwC4AI4AjQC5AI4AuAC5AIwAjgC2AIwAuQC6AGsAbAC7AI8AkAC7AJAAkwC7AJYAjwC8ALsAkwC6AJMAawC6ALwAkwC9ALoAbAC9AGwAlwC+AL0AlwC/AG0AlAC/AJcAbQC/AL4AlwDAAJQAmQDAAL8AlADBAEYAlQDCAMEAlQDCAJUAlgDDAJkAmADDAJgAmgDDAMAAmQDEAJoAoADEAMMAmgDFAKAAnADFAMQAoADGAJwAmwDGAMUAnADHAJsAnQDHAMYAmwDIAEYAwQDIAG8ARgDJAMcAnQDJAJ0AogCmAMkAogDKAG8AyADKAHAAbwDLAKYApQDLAMkApgDMAHAAygDMAKcAcADNAKsAqgDNAKoAzgDPAMsApQDPAKUArADPAKwAqwDPAKsAzQDQAK8ArgDRAM4AqgDRAKoAsADRALAArwDRAK8A0ADNAM4A0QDQAK4AswDSALQAsQDSALUAtADTALIAtgDUALgAtwC5ALgA1ADTALYAuQDVAJYAuwDWALsAvADWANUAuwDXALwAugDXANYAvADYALoAvQDYANcAugDYAL0AvgDZAL4AvwDZANgAvgDaAL8AwADaANkAvwDCAJYA1QDCANsAwQDcAMAAwwDcANoAwADdAMMAxADdANwAwwDeAMQAxQDeAN0AxADfAMUAxgDfAN4AxQDgAMYAxwDgAN8AxgDhAMEA2wDhAMgAwQDiANwA3QDjAOIA3QDjAN0A3gDkAOMA3gDkAN4A3wDlAOAAxwDlAMcAyQDlAOQA3wDlAN8A4ADmAMgA4QDmAMoAyADnAOUAyQDnAMkAywDnAOQA5QDoAMoA5gDoAMwAygDpAOcAywDpAMsAzwDpAM8AzQDqAMwA6ADqAKcAzADrANEA0ADsAOkAzQDsAM0A0QDsANEA6wDtAKcA6gDuAOsA0ADuANAAswDuALMA7wDtALEApwDvALMAsgDTAO8AsgDwANUA1gDxANYA1wDxAPAA1gDYAPEA1wDyANgA2QDyAPMA2AD0ANUA8AD0AMIA1QD0ANsAwgD1ANkA2gD1APIA2QD1ANoA3AD2APUA3AD3ANwA4gD3APYA3AD4AOIA4wD4APcA4gDkAPgA4wD5AOYA4QD6APsA9wD6APcA+AD8AOQA5wD8APoA+AD8APgA5AD9AOYA+QD9AOgA5gD+APwA5wD+AOcA6QD+APoA/AD9AOoA6AD/AP4A6QD/AOkA7AD/AOwA6wAAAf8A6wAAAesA7gABAQAB7gABAe4A7wACAQEB7wACAe8A0wADAbEA7QADAdIAsQAEAQIB0wAFAbUA0gAFAdIAAwEGAbcAtQAGAbUABQHUALcABgEHAbkA1AAIAQQB0wAIAdMAuQAIAbkABwEJAfAA8QAJAQoB8AALAfEA2AALAQkB8QAMAdgA8wAMAQsB2AANAdsA9AAKAfQA8AAKAQ0B9AAMAfMA8gAOAQwB8gAOAfIA9QAPAeEA2wAPAdsADQEQAfUA9gAQAQ4B9QD3ABAB9gARAfkA4QARAeEADwESAfcA+wASARAB9wD6ABIB+wATAfoA/gATARQBEgETARIB+gAVARMB/gAVAf4A/wAVARQBEwEWAeoA/QAXARUB/wAXAf8AAAEYAeoAFgEYAe0A6gAZARcBAAEZAQABAQEYARoB7QAbARkBAQEbAQEBAgEaAQMB7QAcAQcB1AAdAQoBCQEdAQ0BCgEdAQ8BDQEeAQsBDAEfAQwBDgEfAR4BDAEgAQ4BEAEgAR8BDgEgARABEgEhAfkAEQEUASABEgEUASIBIAEjAfkAIQEjAf0A+QAkARQBFQEkASIBFAElASQBFQElARUBFwEmASUBFwEmARcBGQEnASYBGQEnARkBGwEoAScBGwEoARsBAgEpAQMBGgEEASgBAgEqAQUBAwEqAQMBKQErAQgBBwEsAQgBKwEsAQQBCAEtAQYBBQEtAQUBKgHUAAYBLQEuAdQALQEcAdQALgEvAQ8BHQEwAR0BCQEwAS8BHQExAQkBCwExATABCQEyAQsBHgEyATEBCwEyAR4BHwEzAQ8BLwEzATQBDwE0AREBDwEgATUBHwE2ASIBJAE3ATYBJAE3ASQBJQE4Af0AIwE4ARYB/QA5ASUBJgE5ASYBJwEoATkBJwE6ARoBGAEsASgBBAEpAToBOwEpARoBOgErAQcBHAE8ASsBHAE9ATEBMgE9ATIBHwE+ATQBMwE/AT4BMwE/ATMBLwFAAT8BLwFAAS8BMAE1AT0BHwFBAREBNAFCATUBIAFCASABIgEhAREBQQFDAUIBIgFDASIBNgFEASMBIQFFAUMBNgFFATYBNwFGAUUBNwFGATcBJQFHAUYBJQFHASUBOQFHATkBKAFIAToBGAEqASkBOwFJASsBPAFJASwBKwFKATABMQFAATABSgFKATEBPQE+AUEBNAFLATUBQgFLAUIBQwFMAUsBQwFMAUMBRQFNAUwBRQFNAUUBRgE4ASMBRAFNAUYBRwFOASgBLAFPASgBTgFJAU4BLAFQASoBOwEtASoBUAFRAT8BQAFKAVEBQAFSAUoBPQFTAT0BNQFTAVIBPQFUAUEBPgFUAT4BPwFTATUBSwFVASEBQQFWASEBVQFWAUQBIQFXARgBFgFXAUgBGAFPAUcBKAFJATwBWAFZARwBLgE8ARwBWQFaAS0BUAEuAS0BWgFbAVEBSgFSAVsBSgFUAT8BUQFcAVUBQQFUAVwBQQFdAUwBTQFeATsBOgFeAToBSAFOAUkBWAFQATsBXgFYATwBWQFfAS4BWgFZAS4BXwFgAVsBUgFhAVIBUwFhAWABUgFiAVwBVAFjAVMBSwFjAWEBUwFkAVYBVQFlAWQBVQFlAVUBXAFjAUsBTAFmARYBOAFmAVcBFgFnAU4BWAFoAVABXgFpAVgBWQFnAVgBaQFaAVABaAFqAWIBVAFqAVQBUQFbAWoBUQFiAWUBXAFrAWQBZQFdAWMBTAFPAU4BbAFtAWwBTgFtAU4BZwFuAUgBVwFuAV4BSAFvAV4BbgFoAV4BbwFwAVoBaAFxAV8BWgFxAVoBcAFyAVkBXwFyAV8BcQFpAVkBcgFzAWoBWwFzAVsBYAF0AXMBYAF1AWABYQF1AXQBYAF2AWEBYwF2AXUBYQF2AWMBXQF3AVYBZAF3AUQBVgF3ATgBRAF4ATgBdwF4AWYBOAFsAU0BRwFsAUcBTwF5AWgBbwFwAWgBeQF6AWcBaQF7AWkBcgF8AWUBYgF8AWsBZQFqAXwBYgF6AW0BZwF9AW8BbgF5AW8BfQF+AXIBcQF7AXIBfgF6AWkBewF/AXkBfQFwAXkBfwGAAXEBcAF+AXEBgAGBAXQBdQGCAWQBawF8AYIBawF2AYEBdQGDAXcBZAGEAV0BTQGFAYQBTQGFAU0BbAGGAW4BVwGGAWYBhwGGAVcBZgGIAX0BbgGJAW0BegGJAXoBewGIAW4BigF/AX0BiAGLAXABfwGAAXABiwGMAXsBfgGNAXMBdAGOAXwBagFzAY4BagGPAXQBgQGPAY0BdAGCAYMBZAF2AY8BgQF2AZABjwGRAXYBXQGRAV0BhAGSAXgBdwGSAWYBeAGFAWwBbQGHAWYBkgGTAW0BiQGKAW4BhgGIAYoBlAGMAYkBewGVAX4BgAGMAX4BlQGLAX8BlgGXAYABiwGVAYABlwGYAY4BcwGNAZgBcwGZAYIBfAGOAZkBfAGaAYMBggGZAZoBggGbAYMBmgGQAXYBkQGQAZwBjwGdAXcBgwGdAZIBdwGFAZEBhAGeAZIBnQGfAYUBbQGfAW0BkwGgAYYBhwGgAYoBhgGTAYkBoQGgAZQBigGhAYkBjAGiAYgBlAGiAX8BiAGjAaEBjAGiAZQBpAGWAX8BogGlAYsBlgGXAYsBpQGjAYwBlQGmAZgBjQGmAY0BjwGcAaYBjwGnAZ0BgwGoAZIBngGoAYcBkgGpAaoBhQGpAYUBnwGrAYcBqAGrAaABhwGhAZ8BkwGsAZQBoAGtAaEBowGkAZQBrAGuAaIBpAGWAaIBrgGjAZUBrwGvAZUBlwGwAZgBpgGZAZsBmgGxAY4BmAGwAbEBmAGyAaYBnAGyAbABpgGzAacBgwG0AbMBgwG0AYMBmwGnAbUBnQG2AZwBkAG2AZABkQG3AZ0BtQG4AbYBkQG4AZEBhQG3AZ4BnQG4AYUBqgGoAZ4BtwGpAbgBqgG5AasBqAG6AakBnwG7AasBuQG7AaABqwG8AboBnwG8AZ8BoQG9AaABuwG9AawBoAGtAbwBoQG+AawBvQG+AaQBrAGuAaQBvgG/Aa0BowHAAZYBrgGlAZYBwAHBAaMBrwHCAaMBwQHCAb8BowHDAa8BlwHDAZcBpQHEAZsBmQHEAbQBmwGOAcQBmQHFAbABsgG0AcYBswHHAbIBnAHHAcUBsgG1AbMBxgG1AacBswG2AccBnAG/AbwBrQHAAa4ByAHJAaUBwAHDAaUByQHKAa8BwwHBAa8BygHLAcwBzQHOAcwBywHLAc0BzwHQAc4BywHRAcsBzwHQAcsB0QHSAcQBjgGxAdIBjgHTAbQBxAHSAdMBxAHUAbEBsAHFAdQBsAHVAbcBtQHWAdUBtQHXAbYBuAHYAbcB1QHYAagBtwHZAdcBuAHZAbgBqQHaAagB2AHaAbkBqAHbAdkBqQHbAakBugHcAbkB2gHcAbsBuQHdAdsBugHdAboBvAHeAb0BuwHfAbwBvwHgAb0B3gHgAb4BvQHIAa4BvgHIAb4B4AHCAd8BvwHhAcIBwQHiAcAByAHiAckBwAHjAcMByQHKAcMB4wHkAcEBygHlAckB4gHjAckB5QHmAecB6AHpAecB5gHpAeoB5wHrAeoB6QHrAewB6gHmAegB7QHMAekB5gHrAekBzAHOAesBzAHuAe8B6wHwAe8B7gHxAfIB8wHxAe0B8gHNAeYB7QHNAcwB5gHuAesBzgHNAe0B8QH0AfAB7gH1AfEB8wHPAc0B8QH2Ac4B0AH2Ae4BzgH0Ae4B9gH3AfEB9QHPAfEB9wH4AfQB9gH5AfUB+gH3AfUB+QH7AdAB0QH2AdAB+wHRAc8B9wH8AfYB+wH8AfgB9gH9AfcB+QH+AfcB/QH+AdEB9wH7AdEB/gH8AfsB/wEAAv4B/QEBAv4BAAIBAvsB/gH/AfsBAQICAtIBsQHUAQICsQEDAtQBxQEEAsUBxwEEAgMCxQEFArUBxgEGAgUCxgEGAsYBtAEEAscBtgHWAbUBBQIHAgQCtgEHArYB1wEHAtcB2QEIAtgB1QEIAtoB2AEJAgcC2QEJAtkB2wHeAbsB3AHfAd0BvAEKAuAB3gHIAeABCgLhAd8BwgHhAcEB5AELAsoB4wEMAg0CDgIPAhACDQLnAQwCEQLqAQwC5wHqAQ0CDALsAQ0C6gHsAQ8CDQISAg8C7AHoARMCFALoAecBEQLoARECEwLvAewB6wHvARIC7AEVAhIC7wHyARQCFgLyAe0B6AHyAegBFALwARUC7wEXAhUC8AEYAhYCGQLyARgC8wHyARYCGAIaAhcC8AEYAhkCGwIaAvAB9AEcAvMBGAIcAhgCGwL1AfMBHAIdAvQB+AEdAhoC9AH6AfUBHAL6ARwCHgL9AfkB+gEfAvgB/AEfAh0C+AH9AfoBHgIgAh8C/AEhAh4CIgIhAv0BHgIjAvwB/wEgAvwBIwIkAv0BIQIkAgAC/QElAgACJAIBAgACJQIjAgECJgIjAv8BAQImAgECJQLTAScCtAEoAtMB0gECAigC0gEpAgIC1AEDAikC1AEGArQBJwIoAicC0wEqAikCAwIEAioCAwIrAgUCBgIsAggC1QHcAdoBCALdAQkC2wEtAt4B3AEuAt0B3wEvAt4BLQIwAi4C3wEKAt4BMQLhAeQBMgIzAt8B4QE0AsgBCgI1AuIByAE1AsgBNALlAeIBNQI2AuMB5QELAuMBNgI3Ag4CDQI4AjcCDQIQAjgCDQIOAhECDAIOAjkCEQIOAjoCOQI7AhACDwI8AjsCDwI8Aj0COwI+AhECOQI+AhMCEQI+AhQCEwISAjwCDwI/AjwCEgIVAj8CEgJAAhYCFAIXAj8CFQJBAj8CFwJBAkICPwJAAhkCFgJDAhcCGgJDAkECFwJEAkECQwJFAhsCGQJGAhsCRQJGAhwCGwIdAkMCGgJHAkMCHQJHAkQCQwJIAkQCRwJJAhwCRgJJAh4CHAJKAh0CHwJHAh0CSgJKAh8CSwIiAh4CSQJMAiACIwJLAiACTAJLAh8CIAJNAiECIgJNAiQCIQJOAiQCTQJOAiUCJAJOAiYCJQJMAiMCJgJPAgICKQJPAigCAgInAisCBgJQAicCKAJPAlACKAJRAk8CKQJSAioCBAJSAlECKQJSAikCKgJTAtYBBQJUAgQCBwJUAlICBAIsAtYBUwIsAtUB1gFVAlQCBwIJAlUCBwJWAggCLAJWAtwBCAJXAgkC3QEtAtwBVgIuAlcC3QExAt4BLwIzAjAC3wEyAjMC4QFYAgoCWQJYAjQCCgI1AjQCWAJaAjIC5AFaAuQBygFaAsoBCwJbAjoCDgJbAlwCOgJbAl0CXAJbAg4CNwI4AlsCNwI4Al4CWwJfAjgCEAJfAl4COAJfAhACOwI9Al8COwI9Al4CXwI9AmACXgJhAmACPQJiAmMCZAI6AmICOQI6AmMCYgI6AlwCYwJhAj0CPAJhAmUCYAJCAmUCYQJmAmUCQgJiAj4COQJiAmcCPgJiAmQCZwJhAjwCPwJoAmYCQgJnAhQCPgJnAkACFAJCAmECPwJpAmgCQgJpAkICQQJqAkACZwJqAmsCbAJqAmcCawJqAhkCQAJqAkUCGQJqAmwCRQJEAmkCQQJtAmkCRAJFAmwCbgJtAkQCSAJvAkYCRQJvAkUCbgJwAm0CSAJvAm4CcQJwAkgCRwJyAm8CcQJGAm8CcgJzAnACRwJ0AkYCcgJ0AkkCRgJKAnMCRwJ0AnICdQJ2AiICSQJ2AkkCdAJ3AnMCSgJ4AksCTAJ5AksCeAJ5AkoCSwJ3AkoCeQJ6AnQCdQJ7AnQCegJ7AnYCdAJNAiICdgJNAnYCewJ8Ak4CTQJ9AiYCTgJ9Ak4CfAJ9AkwCJgJ+Ak0CewJ8Ak0CfgJ/An0CfAJ/AkwCfQJ/AngCTAKAAnwCfgKAAn8CfAIrAlMCBQKBAisCJwJQAoECJwKCAlACTwJRAoICTwKDAlMCKwJXAlUCCQKEAi8CLQKEAjECLwJZAgoCMQKFAgsCNgKGAgsChQKGAloCCwJgAocCiAJdAokCigJdAogCiQKIAl0CWwKIAlsCXgJgAogCXgJlAosCYAJmAosCZQJdAmMCXAJdAooCYwJkAooCjAJkAmMCigKNAmYCaAJrAowCjgJrAmQCjAJpAo0CaAJrAmcCZAKPAo0CaQKPAmkCbQKOAmwCawKQAo8CbQJsApECkgJsAo4CkQJuAmwCkgJxApICkwJxAm4CkgJwApACbQKUApACcAKVAnACcwKVApQCcAJyAnEClgJ1ApYClwJ1AnIClgKVAnMCdwKYAnUClwJ6AnUCmAKZAncCeQKaAnoCmAJ7AnoCmgKbAngCfwJ5AngCmwKcAnkCmwKcApkCeQKdAnsCmgKdAn4CewKeAn4CnQKeAoACfgKfAn8CgAKbAn8CnwKeAp0CoAKfAoACngKhAoECUAKCAqECUAKiAlECUgKBAoMCKwKjAoICUQKiAqMCUQJUAqICUgKkAiwCUwKlAlYCLAKmAi0CVgKnAi4CMAKoAjUCWAKoAlgCqQLlATUCqAKqAloChgKIAqsCiQKIAqwCqwKHAqwCiAKtAocCYAKtAmACiwKJAq4CigKJAqsCrgKvArACiwKvAosCZgKMAq4CsQKKAq4CjAKNAq8CZgKOAowCsQKOArECkQKyAo0CjwKQArICjwKzArICkAKSApECtAK1ArMCkAK1ApAClAJxApMCtgK3ApQClQK3ArUClAK4AnECtgKWAnECuAK5ArcClQKXApYCuAK6ApUCdwK6ArkClQKZAroCdwK6ApkCuwKaApgCvAK7ApkCnAK7ApwCvQK+ApoCvAKgApoCvgKgAp0CmgK/ApsCnwLAApsCvwLAApwCmwK/Ap8CngLBAoMCgQKhAsECgQLCAqECggKjAsICggLDAlMCgwLDAqQCUwLBAsMCgwLEAlQCVQLEAqICVAKlAiwCpALFAlUCVwKmAlYCpQLGAlcCLgLHAqcCMALHAjACMwLIAlkCMQLJAscCMwLJAjMCMgLIAlgCWQLKAlgCyAKpAlgCygKqAjICWgKHAssCrAKHAswCywLNAocCrQLNAswChwLNAq0CiwKwAs0CiwLOAs0CsAKuAs8C0AKuAtECzwKrAtECrgLSAs4CsAKvAtICsALTAtICrwKuAtQCsQKuAtAC1AKNAtMCrwLVAtMCjQKxAtQC1gLVAo0CsgLWApECsQLXAtUCsgKRAtYCtAKzAtcCsgLYAtcCswKSAtkC2gKSArQC2QK1AtgCswKTApIC2gK2ApMC2gLbArUCtwK4ArYC3ALbArcCuQLdApcCuAKYApcC3QLeAroCuwK8ApgC3wLeArsCvQK9ApwCwAKeAqAC4ALhAr8CngLiAsICowLiAqMCogLjAsMCwQLEAuICogLkAqUCpALDAuQCpALFAsQCVQLlAsUCVwLlAlcCxgLmAi0CpgLmAoQCLQLGAi4CpwLJAjICqgLnAjYC5QGFAjYC5wKoAqkC6ALpAoUC5wLqAoUC6QLqAoYChQLLAusCrALsAtECqwLsAqwC6wLsAqsCrALtAswCzQLNAu4C7QLOAu4CzQLRAu8CzwLQAs8C8ALTAs4C0gLTAvECzgLQAvAC1ALyAvEC0wLyAtMC1QLWAtQC8wLWAvMC9AL1AtUC1wK0AtYC9AK0AvQC2QLYAvYC1wL3AtgCtQK2AtoC+AL3ArUC2wLcArYC+AL5AtwC+AK4AtwC+QL6AtsCuQL7AvoCuQLdAvkC/ALdArgC+QL7ArkCugLfAt0C/QLfApgC3QLeAvsCugL+ArwC3wL/At4CvQK+ArwC/gKgAr4CAAMBA8ACvwICA70CwAICA8ACAQP/Ar0CAgPgAqACAAPhAp4C4AIDA78C4QIDAwEDvwIEA8ECoQIFA6ECwgIFAwQDoQLiAgUDwgLjAgYDwwIEA+MCwQLFAgcDxALIAjEChAIIA+UBqAIIA6gC6ALnAuUBCAPqAqoChgIJA+sCywIJA8sCzALrAgoD7ALtAgsDzALvAgwDzwLsAu8C0QINA84C8QLwAs8CDgPyAg0D8QLUAvACDwPzAtQCDwPVAhAD8gL2AvUC1wLZAvQCEQMSAxMD9gISA/YC2AIUA9oC2QISA9gC9wL4AtoCFAMVA/kC+AL6AvcC2wIWA/oC+wL9At0C/AIXA/sC3gIWA/sCFwMXA94C/wIYA98C/QL+At8CGAMZA74C/gIZA/4CGgMAA74CGQMbA/8CAgMcA/8CGwMdA+ACAAMeAwMD4QIfAyADIQMiAyADHwMjAyQDJQMjAx8DJAMmAx8DIwMmAyIDHwMnAyIDJgMnAygDIgMpAyUDKgMpAyMDJQMrAyMDKQMrAyYDIwMsAyYDKwMsAycDJgMtAycDLAMuAyoDLwMuAykDKgMuAysDKQMwAysDLgMwAywDKwMxAywDMAMtAywDMQMyAy4DMwMyAzADLgMxAzADMgM0AzUDNgM3AzgDNQM5AzUDNAM3AzUDOQM5AzQDOgM7AzcDOQM8AzkDPQM7AzkDPAM8Az0DPgM/AzsDPANAAzsDPwNBA+MCBANBAwYD4wJCAwQDBQNCA0EDBANDAwUD4gJDA0IDBQNEA+ICxAJEA0MD4gJFA8MCBgNFA+QCwwJEA8QCBwNGA6UC5AJHA6UCRgNHA6YCpQJIA8UC5QJJA8kCqgJKA8kCSQNLA6kCygLoAqkCSwMLAwkDzAILA0wDCQNNAwsD7QJNA04DCwPuAk0D7QIMAwoDTwMMA+wCCgMMA+8C7AJQA+4CzgIOAwwDUQMMAw4DzwINA1ADzgLwAg4DUQPwAlEDUgPyAlMDDQNSAw8D8AIPA1IDVAMQA1UD8gIPA1QD8wIQA9UC9QJWA/QC8wITAxAD9QITA1cDEAP0AlYDEQMTA/UC9gIUA9kCEQNYA/gCFANZAxID9wIVA/gCWANZA/cC+gIVA/wC+QIcAxcD/wJaAxcDHAMYAxoD/gIdAwADGQNbAwIDAQMbAwIDWwMdAxkDXAMdA+EC4AJdA+ECHQMeA+ECXQMgA14DXwNgA14DIAMhA2EDHwMhA18DYQMgA18DIQMiA2ADIANiA2ADIgNiA2MDYANkA2MDYgMkA2UDZgMkAx8DYQMkA2EDZQMoA2IDIgNkA2IDKANmAyUDJAMnA2QDKANnA2QDJwMqA2YDaAMqAyUDZgNpAycDLQNpA2cDJwNqA2gDawNqAyoDaAMvAyoDagNsAy0DMQNsAzEDbQNpAy0DbAMzAy4DLwNtAzEDMgMvA2oDbgNvAy8DbgNvAzMDLwNwAzMDbwNxAzMDcANxAzIDMwNyAzIDcwNyA20DMgNzAzIDcQNwA28DdAN1A3ADdAN1A3EDcAN2A3cDeAN2A3kDdwN6A3sDfAM4A3oDfAN9A3oDOAM1A3wDfgM4A3wDNQM2A38DgAM2A34DfwM1A34DNgOBA30DOAOCA30DgQOBAzgDNwODA4IDgQOEA4MDgQOFAzYDgAM6AzYDhQM6AzQDNgOEA4EDNwM9AzkDOgOGAzoDhQM9AzoDhgNAAzcDOwNAA4QDNwOHA4QDQAOHA4MDhAM+Az0DhgOIA4cDQAOJA4cDiAOKAz4DhgOLAz4DigOMA0ADPwOIA0ADjAONAz4DiwONAzwDPgOMAzwDjQOMAz8DPAOOA4kDiAOPA4gDjAOOA4gDjwONA4sDkAORA40DkAOSA40DkQOSA4wDjQOTA5EDlAOVA5EDkwOVA5IDkQOWAwYDQQOWA5cDBgOYA0EDQgOYA5YDQQOYA5QDlgOYA5MDlAOZA0IDQwOZA5gDQgOZA5MDmAOZA5UDkwOaA0MDRAOaA5kDQwOXA0UDBgOXA5sDRQOcA0QDBwOcA5oDRAObA+QCRQObA0YD5AKdA5wDBwOdAwcDxQJIA50DxQJIA+UCxgLmAqYCRwOeA0gDxgKnAp4DxgJKA8cCyQKfA8oCyAKgA8oCnwNLA8oCoAOhA+gCSwMIA+gCoQPrAqIDCgPrAkwDogNMA+sCCQNOA0wDCwOjA00D7gKkA+4CUAOlA1ADDQOlA6QDUAOmA6UDDQNTA6YDDQNSA1EDpwNVA1MD8gKoA/MCVANWA/MCqAOpA1cDEwOqA6kDEwOrAxEDrAOqAxMDEgNYAxQDEQNYAxEDqwOtA6oDEgOtAxIDWQOuAxUDWAOvA60DWQOvA1kD+gIVA64DsAOxA68D+gKxA/oCFgOyA7EDFgOzA/0C/AK0A/0CswO1A7IDFgO1AxYDFwNaA7UDFwMYA/0CtgMaAxgDtgMaA7YDtwO4AxkDGgO5AxwDGwO6AwMDHgO6AwEDAwO7AwEDugNbAwEDuwO8A70DXwO8A18DXgNeA74DvANgA74DXgNgA78DvgNhA70DwANhA18DvQNlA8ADwQNlA2EDwANkA8IDYwPDA8IDZAPEA2YDZQPEA2UDwQPFA8MDZAPGA8MDxQNmA8QDxwNnA8UDZAPIA8UDZwPIA8YDxQNoA8cDyQNoA2YDxwPKA2cDaQPKA8gDZwNrA2gDyQPLA2kDbAPKA2kDywPLA2wDbQNqA2sDzAPNA20DcgPLA20DzQNuA2oDzAPNA3IDzgPPA84DcgPQA3IDcwPQA88DcgPRA24D0gPRA28DbgN0A28D0QPTA3MDcQPTA9ADcwPUA3EDdQPTA3ED1APRA9ID1QPWA9MD1APXA3QD0QPXA3UDdAPYA3UD1wPUA3UD2APXA9ED2QPaA9QD2APWA9QD2gPbA9cD2QPcA9gD1wPaA9gD3APdA9wD1wPeA9cD2wPdA9cD3gPfA9wD3QPeA9sD4APhA90D3gPfA90D4QPiA94D4APhA94D4gPjA98D4QPkA+AD5QN4A+AD5AN4A+ID4AN3A+IDeAN3A+ED4gPmA+EDdwPmA+MD4QPnA+MD5gPoA+cD5gPpA+UD6gPkA+UD6QN5A+YDdwPoA+YDeQPrA+cD6APpA+oD7APtA+QD6QN4A+QD7QPuA3kDdgPoA3kD7gPvA+sD6APwA+kD7APtA+kD8AN2A3gD7QPxA+gD7gPvA+gD8QPyA+0D8AN2A+0D8gPyA/AD8wP0A+8D8QP1A/ID8wP2A/ID9QP2A3YD8gP3A3YD9gP4A3YD9wP4A+4DdgP5A+4D+AP5A/ED7gP0A/ED+QP6A/kD+AP7A/cD9gP4A/cD+wN7A/UD/AN7A/YD9QP7A/YDewP9A/gD+wP6A/gD/QP+A/oD/QP/A/oD/gP8A/UDAAT9A/sDewMBBP4D/QN6A/0DewN8A/wDAgR7A/wDfAN9A/0DegN9AwEE/QN8A38DfgN8AwIEfwMDBAQEAQSCAwEEfQMDBAEEggN/AwIEBQSAAwUEBgSAA38DBQSAAwYEBwQIBIADBwQJBAMEggOFA4ADCAQJBIIDgwOGAwgECgSGA4UDCAQLBAkEgwMLBIMDhwMMBAkECwSGAwoEDQSJAwsEhwMMBAsEiQOKA4YDDQQOBAwEiQMPBIoDDQQQBIkDjgMQBA4EiQOLA4oDDwSPA4wDkgOQA4sDDwQRBI4DjwMRBBAEjgMSBI8DkgMRBI8DEgSUA5ADEwSUA5EDkAMUBJIDlQMSBJIDFAQVBBMEFgQVBJYDlAMVBJcDlgMVBJQDEwQXBJkDmgMXBJUDmQMXBBQElQMYBBQEFwQYBBIEFAQZBJcDFQQZBJsDlwMZBBUEFgQaBBcEmgMaBJoDnAMaBBgEFwQbBJsDGQQbBEYDmwMcBBoEnAMdBEYDGwSdAxwEnAMeBEgDngMfBIQC5gKnAscCIAQhBIQCHwQhBMgChAJKAyAExwIhBJ8DyAJJA6oCIgQjBKADnwMkBEsDoAMkBKADIwQiBKoC6gIiBOoCJQQkBKEDSwMmBAgDoQMnBOcCCAMnBAgDJgQoBOkC5wIoBOcCJwQlBOoC6QIlBOkCKAQpBEwDTgOiA08DCgOiAyoETwMrBO4CpAMrBKMD7gIsBE8DKgQsBAwDTwOlAy0EpAMsBFEDDAOnA1EDLgQvBFQDUgMvBKgDVAMwBFUDEAMwBBADVwNWA6gDMQSsA1YDMQSsAxEDVgMyBKkDqgMzBDIEqgM0BFgDqwMzBKoDrQOuA1gDNASvAzMErQOwA/wCFQOzA/wCsAM1BLEDsgM1BLIDtQM2BLQDswO0AzYENwS2A/0CtAO2A7QDOAS5A1oDHAO3A7gDGgNcAxkDuAO5AxsDWwO5A1sDuwM5BB0DXAM5BFwDOgQ5BF0DHQM7BLoDHgM8BD0EvQM+BL0DvAM+BDwEvQM+BLwDvgM/BD4EvgNABD8EvgO/A0AEvgNBBL0DPQRBBMADvQO/A2ADYwNCBL8DYwNDBGMDwgNDBEIEYwPAA0EERATCA0UEQwTDA0UEwgPBA8ADRARGBMQDwQPGA0cEwwNIBMYDyANIBEcExgPHA8QDRgRJBEgEyAPJA8cDSgRLBMgDygNLBEkEyANrA0oETARrA8kDSgRNBGsDTAROBMsDTwROBMoDywNOBEsEygPMA2sDTQRPBMsDzQPMA00EUARuA8wDUATPA9AD0wNRBFAEUgRuA1AEUQRTBM8D0wPSA24DUQTVA9IDUQRTBNMD1gPVA1EEVARVBFME1gPVA9kD0QNVBNYD2gPZA9UDVATZA1QEVgRVBNoD3APjA1UE3ANXBFUE4wPjA9wD3wPZA1YEWATgA9sD2QPgA9kDWARZBFcE4wNaBFkE4wPnA1oE4wPlA+ADWATlA1gEWwTlA1sE6gNcBOcD6wNcBFoE5wNdBFwE6wNdBF4EXARdBOsD7wNfBPAD7ANgBF0E7wPzA/ADXwRhBGAE7wNiBF8EYwTzA18EYgT0A/kD/wNhBO8D9AP/A/kD+gNkBPQD/wP1A2IEAAT1A/MDYgRlBGQE/wNlBP8D/gMCBPwDAAQCBAAEZgRnBP4DAQRnBGUE/gMCBGYEaAQEBGcEAQQCBGgEBQQFBGgEBgRpBGoEAwRpBAMECQQIBAcEawQKBAgEbAQNBGwEbQQNBAoEbARuBAwEDgRuBA4EEAQPBA0EbQRvBG4EEAQPBG0EcARxBBAEEQRvBBAEcQRyBA8EcARyBJADDwQTBJADcgRzBHEEEQQWBHIEdAQWBBMEcgRzBBIEGARzBBEEEgR1BBkEFgR1BBYEdAR2BBgEGgR3BBgEdgR3BHMEGAR1BBsEGQR4BBsEdQR4BB0EGwR5BBoEHAR5BBwEnQN5BHYEGgR6BEYDHQR7BJ0DSAN6BEcDRgMeBHsESAMfBOYCRwN8BCEEHwQgBJ4DpwJ9BCAESgN+BJ8DIQR9BEoDSQMjBJ8DfgQiBH0ESQN/BKEDJAR/BCYEoQOABCoEogOBBKIDTAOBBEwDKQQpBE4DTQNNA4IEKQSDBE0DowODBIIETQMqBIQELAQtBCsEpAMuBFEDLASFBC0EpQOFBKUDpgOGBIUEpgNTA4YEpgOHBFIDpwOHBC8EUgMwBFMDVQOIBDAEVwOJBIgEVwMyBIkEVwMyBFcDqQOKBKsDrAOLBDIEMwQ0BKsDigSMBK4DNASNBDMErwOOBLADrgOxA40ErwOPBLEDNQQ2BLMDsAOQBDUEtQM4BLQDNwSRBLUDWgOSBJEEWgO3A7YDOASTBLkDlASSBFoDuQOSBLkDkwSUBLkDuwM6BFwDuAOVBF0DOQQ7BB4DXQM7BF0DlQSWBJcEQQSYBEEEPQSYBJYEQQSZBD0EPASZBJgEPQSZBDwEPgSaBEAEvwOaBD8EQASbBL8DQgSbBJoEvwOcBJsEQgSXBEQEQQSXBJ0ERASXBJ4EnQScBEIEQwScBEMERQSfBJwERQSfBKAEnAREBJ0EoQSiBEUEwwOiBJ8ERQShBMEDRAShBEYEwQOjBKIEwwOjBMMDRwSkBKMERwSkBEcESASlBMcDRgRJBKQESASmBKQESQRKBMcDpQRKBKUEpwSoBEkESwSmBEkEqASnBEwESgSpBKgESwRNBEwEpwSqBE4ETwSpBEsETgSpBE4EqgSrBE8EzQOsBM0DzgOrBM0DrASsBM4DrQStBM4DzwOtBM8DrgSuBM8DUwSvBFEEUgSvBFQEUQSwBFMEVQSxBFMEsARXBLAEVQRWBFQEsgSzBLAEVwRYBFYEsgSzBFcEWQRYBLIEtASzBFkEtQRbBFgEtARbBLQEtgS1BFkEWgS3BFsEtgS3BOoDWwRcBLUEWgReBLUEXAReBLgEtQS5BOoDtwS5BOwD6gO6BF4EXQS7BOwDuQS7BF8E7ANgBLoEXQS7BGMEXwS8BGAEYQRkBGEE9AO9BGEEZAS9BLwEYQRmBAAEYgRmBGIEYwRmBGMEvgS/BL0EZAS/BGQEZQRmBL4EaARnBL8EZQTABL8EZwTABMEEvwTABGcEBATCBMAEBATDBAYEaATCBAQEAwRqBMIEAwTEBAYEwwTEBAcEBgTFBMIEagRrBAcExATFBGoEaQTGBGkECQTGBMUEaQRsBAgEawQMBMYECQRsBGsExwTIBMYEDARsBMcEyQTKBMgEDARtBGwEyQTKBAwEbgRwBG0EyQTLBG4EbwTLBG8EcQRyBHAEzATNBHEEcwTNBMsEcQR0BHIEzATOBHQEzATOBHUEdATPBHMEdwTQBHUEzgTQBHgEdQTRBHcEdgTRBM8EdwTSBHYEeQTSBHkEnQN6BB0EeAR7BNIEnQMfBEcDegTTBHsEHgTTBB4EngMgBNMEngN+BCEEfATUBCMEfgTUBCQEIwTVBH0EIgTVBCIE1gTXBCQE1ATXBH8EJATWBCIEJQTWBCUE2ATZBCYEfwTZBH8E2gTbBCcEJgTbBCYE2QQoBCcE2wTYBCUEKASBBIAEogOABIQEKgQrBIMEowPcBCwEhATdBCsELQSFBN0ELQTeBCwE3ATeBC4ELATfBKcDLgTfBIcEpwPgBIYEUwPhBOAEUwMvBIcE4gThBFMDMATjBOEEMATjBDAEiATkBKgDLwTkBDEEqAPlBIgEiQQyBOUEiQSsAzEE5gTnBDQEigToBIsEMwSMBDQE5wSNBOgEMwTpBK4DjATpBI4ErgOPBI0EsQM2BLADjgSQBI8ENQSQBLUD6gTrBDgENwSRBOoEtQPsBLgDtwM6BLgD7ASUBLsD7QTuBDoE7ATuBDkEOgTtBLsDugPvBJ4ElwTwBJcElgTwBO8ElwTwBJYEmATwBJgEmQSaBD4EPwSgBJsEnATxBKAEnwTyBPEEnwTyBJ8EogTzBPIEogTzBKIEowTzBKMEpATzBPQE8gT1BEYEoQT1BKUERgT2BPMEpAT3BPYEpAT3BKQEpgT4BPcEpgT4BKYEqAT5BPgEqAT5BKgEqQSpBKoE+gT7BE0EpwT8BE8EqwT6BKoETwT6BE8E/AT9BKsErAT9BPwEqwT+BE0E+wT9BKwE/wT+BFAETQT/BKwErQT/BK0EAAX+BFIEUAQBBQAFrQQBBa0ErgRSBAIFAwVSBP4EAgUBBa4EUwQDBa8EUgQEBQEFUwQEBVMEsQQFBa8EAwUFBVQErwQGBVQEBQUGBbIEVASxBLAEswQHBbEEswQIBbIEBgUIBbQEsgS2BLQECAW4BLMEtQReBAkFuAQKBQkFXgQKBV4EugQLBQoFugQLBboEYAQMBbsEuQQLBWAEvAQMBWMEuwQNBQsFvAQMBb4EYwQOBbwEvQQOBb0EvwTBBA4FvwQPBWgEvgQQBWgEDwUQBcMEaAQRBcMEEAXEBMMEEQUSBWsExAQSBccEawQTBcoEbgTLBBMFbgTNBHMEzwQUBdAEzgQVBc8E0QQWBdAEFAUWBXgE0AQWBXoEeAQXBdEEdgQXBXYE0gQYBXoEFgUYBR8EegTTBNIEewQZBX4EfAQaBSAEfQQbBX4EGQXUBH4EGwUaBX0E1QTUBBsFHAUdBRoF1QQeBX8E1wTaBH8EHgUfBSgE2wTYBCgEHwUgBYAEgQQpBCEFgQQiBSMFggQiBYIEgwQkBSIFgwSEBIAEJQUkBYMEKwTdBCQFKwQmBdwEhAQnBd0EhQQoBScFhQTeBNwEJgXeBN8ELgQpBYUEhgQpBYYE4ATfBCoFhwQqBeIEhwTiBCsFLwQsBeMEiATkBC8EKwUsBYgE5QQtBTEE5ATmBDEELQUuBeUEMgQvBawD5gQuBTIEiwQvBYoErAMwBYwE5wQxBegEjQQyBYwEMAUyBekEjAQzBTEFjQQ0BY4E6QQ1BY0EjwQ1BTMFjQQ2BTYEjgSPBJAENwU3BZAE6gQ3BDYENgXqBJEEkgQ4BTgE6wQ4BbcDOATsBLcDOQU6BZQE7QQ6BZMElAQ7BTkE7gSVBDkEOwXtBLoDOwQ8BZ4E7wQ8BT0FngQ8Be8E8ASZBDwF8AQ+BT4EmgQ/BZoEmwQ/BZsEoARABT8FoAQ9BZ0EngQ9BUEFnQRCBUAFoARCBaAE8QRBBaEEnQT0BEIF8QT0BPEE8gRDBaEEQQVDBfUEoQREBfQE8wRFBfUEQwVGBUQF8wRGBfME9gRHBfUERQVHBaUE9QRIBUYF9gRIBfYE9wRJBaUERwVJBacEpQRKBUgF9wRKBfcE+ARLBUoF+ARLBfgE+QT7BKcESQVMBUsF+QRMBfkEqQRMBakETQVOBfoE/ARNBakE+gRNBfoETgVOBf0ETwVOBfwE/QRQBf0E/wRPBf0EUAUCBf4E+wRRBVAF/wRRBf8EAAVSBQAFAQVTBVIFAQVTBQEFBAVUBQUFAwVVBVMFBAVVBQQFsQRUBQYFBQVWBQYFVAVVBbEEBwVWBQgFBgVXBQgFVgVXBbYECAUJBQcFswQJBbMEuARXBbcEtgRYBbcEVwVZBQkFCgVaBVkFCgVbBbcEWAVbBbkEtwRaBQoFCwVbBQwFuQQNBVoFCwVcBQwFWwVdBQwFXAVeBQ0FvARfBV4FvARfBbwEDgVdBb4EDAVgBb4EXQVfBQ4FwQRgBQ8FvgRhBV8FwQRhBcEEwAQQBQ8FYgVjBWEFwAQQBWIFZAVjBcAEwgRkBREFEAVlBcQEEQVmBcIExQRmBWcFwgQSBcQEZQVoBWYFxQRoBcUExgRpBWoFawVsBWoFaQVtBRIFbgVtBW8FcAVtBW4FbwVxBXIFcwV0BXIFcQV0BWsFcgV1BWsFdAV1BWkFawV1BWwFaQV2BWwFdQV3BWwFdgV3BXgFbAV5BXgFdwV5BXAFeAV6BRIFbQV6BXAFeQV6BW0FcAV7BWgFxgR7BcYEyAR8BXMFfQV8BXEFcwV+BXEFfAV+BXQFcQV/BXQFfgV/BXUFdAWABXUFfwWABXYFdQWBBXYFgAWCBXYFgQWCBXcFdgWDBXcFggWDBXkFdwWEBXkFgwWEBXoFeQV6BccEEgXKBHsFyASFBYIFgQWDBYIFhQWGBYQFgwWHBccEegWHBckExwSHBYQFhgWHBXoFhAWIBYMFhQWGBYMFiAWJBYgFhQWHBXAEyQSKBRMFywSLBXwFfQWMBXwFiwWMBX4FfAV/BX4FjAWNBYAFfwWBBYAFjQWOBYoFywSOBcsEzQSPBYUFgQWPBYkFhQXMBHAEhwXMBIcFkAWRBY4FzQSSBX0FkwWLBX0FkgWUBYEFjQWPBYEFlAWRBc0EzwSQBRQFzgSQBc4EzAQVBZEFzwSVBdEEFwWVBRUF0QSNBX8FjAWWBY8FlAUYBRYFlwWYBZMFmQWYBZIFkwWaBZIFmAWaBYsFkgWbBYsFmgWbBYwFiwWcBYwFmwWcBY0FjAWdBY0FnAWdBZQFjQWWBZQFnQWeBRcF0gSfBZgFmQWfBZoFmAWgBZoFnwWgBZsFmgWhBZsFoAWhBZwFmwWiBZwFoQWiBZ0FnAWjBZ0FogWjBZYFnQWXBR8EGAXTBJ4F0gSkBZ8FmQWlBZ8FpAWlBaAFnwWmBaAFpQWmBaEFoAWnBaEFpgWiBaEFpwWoBR8ElwV8BB8EqAWpBdMEIAQaBakFIASqBdQEHAWqBdcE1ATVBNYEqwUeBdcEqgWsBdgEHwWrBdYE2ASrBdgErAUhBSAFgQStBSkEggStBSEFKQQjBa0FggQlBYAEIAWuBSQF3QQnBa4F3QQpBSgFhQTfBN4ErwUqBd8ErwWwBSkF4ASxBeIEKgWwBeAE4QSxBSsF4gSyBbAF4QSyBeEE4wQsBbIF4wQtBeQEKwWzBSwF5QQuBbMF5QS0BS4FiwS1BYoELwW2BYoEtQW3BbQFiwS2BecEigQwBecEtgW4BbcFiwS4BYsE6AQxBbgF6AQ0BekEMgU2BY4ENAU3BTUFjwS5BTcENgU3BeoEugXrBDcEuQW6BeoEkgS6BZIEuwW8BTgF6wS9BZIEkwQ5BbcDOAU5BTgFvgW9BZMEOgW/Be4E7AQ6Be0EwAXBBe0EOwTCBTsElQQ8BcMFPQU+BTwFmQQ+BZkEPgQ/BT4FmgTEBT8FQAXFBT0FwwXFBUEFPQXEBUAFQgXGBcQFQgXHBcYFQgXHBUIF9ATIBUEFxQXIBUMFQQXJBccF9ATJBfQERAXKBUMFyAXKBUUFQwXLBckFRAXLBUQFRgXMBUUFygXMBUcFRQXNBcsFRgXNBUYFSAXOBUcFzAXOBUkFRwVKBc0FSAXPBUkFzgXQBdEFSgXQBUoFSwXPBfsESQXSBdAFSwXSBUsFTAXSBUwFTQXSBU0F0wXUBfsEzwXTBU0FTgXTBU4F1QXVBU4FTwXVBU8F1gXWBU8FUAXWBVAF1wXYBfsE1AXYBQIF+wTXBVAFUQXXBVEF2QXaBdkFUQXaBVEFAAXYBQMFAgXbBdoFAAXbBQAFUgXbBVIFUwXcBQMF2AXcBVQFAwXdBdsFUwXdBVMFVQXcBVYFVAXeBd0FVQXfBVYF3AXeBVUFBwXfBVcFVgXgBd4FBwXgBQcFCQXhBVcF3wXiBeAFCQVYBVcF4QXiBQkFWQXjBVgF4QXjBVsFWAXkBeIFWQXkBVkFWgXlBeQFWgXlBVoFDQVcBVsF4wXmBeUFDQXmBQ0FXgVdBVwF5wXoBeYFXgXoBV4FXwXnBWAFXQViBQ8FYAXpBV8FYQXqBekFYQXqBWEFYwVjBesF6gXsBREFZAVnBWMFwgRlBREF7AVlBW4FEgXtBe4FawVqBe0FawXvBWoFbAXwBe8FbAXwBfEF7wVvBfEF8AVvBfIF8QVuBfIFbwVuBWUF8gXzBWYFaAVyBWsF7gVyBfQFcwVyBfUF9AVyBe4F9QV4BfAFbAVwBfAFeAVwBW8F8AVzBfQF9gX3BWgFewV9BfYF+AV9BXMF9gX5BXsFygT5BcoEEwWKBfkFEwX6BYgFiQX6BYYFiAX7BYcFhgX7BYYF+gV9BfgFkwX8BYkFjwX6BYkF/AX9BfoF/AX+BY4FkQX/Bf0F/AUABpAFhwUABocF+wUBBvwFjwUCBvwFAQYCBv8F/AUDBhQFkAUEBpEFFQUDBhYFFAUFBhYFAwYBBo8FlgUFBpcFFgUGBpkFkwUGBpMFBwYIBgEGlgUJBpkFBgYKBpYFowUKBggGlgULBqQFmQULBgkGDAYLBpkFCQYNBqQFCwalBaQFDQYOBqMFogUKBqMFDgYPBqUFDQYPBqYFpQUQBqYFDwYQBqcFpgURBqcFEAYRBqIFpwURBg4GogWpBZ4F0wQSBnwEqAUSBhkFfAQbBRkFEgarBR0F1QQTBh4FqgUTBqoFFAYVBtoEHgUVBh4FEwYWBtoEFQYWBtkE2gQXBtsE2QQXBtkEFgYYBqwFHwUYBh8F2wQYBtsEFwYZBiIFJAWuBRkGJAUmBYQEGgYbBt4EJgWxBSoFrwUcBikFsAWyBRwGsAWxBR0GKwUeBrIFLAUfBi0FIAYfBuYELQUhBrMFLgUfBi8F5gQhBi4FtAW1BS8FHwYiBrQFtwW4BSIGtwUjBrgFMQUyBTAFJAYzBSMGMQUlBjMFNQUmBiUGNQUmBjUFNwW+BbwF6wS+BesEJwa+BTgFvAW7BZIEvQW/BewEOQUoBu4EvwU7Be4EKAbCBcEFOwQpBu0EwQUpBsAF7QQqBpUEOwXCBZUEKgYrBsMFPAUrBiwGwwUtBi4GPwUvBj8FxAUvBi0GPwUwBsUFwwUsBjAGwwUxBsQFxgUxBi8GxAUxBsYFxwUyBjEGxwUzBsUFMAYzBsgFxQUyBscFyQU0BsgFMwY0BsoFyAU1BjIGyQU1BskFywU2BsoFNAY2BswFygU3BjUGywU3BssFzQU4BswFNgY4Bs4FzAU3Bs0FSgU3BkoF0QU3BtEFOQY6Bs4FOAY6Bs8FzgU7BjkG0QU7BtEF0AU8BjsG0AU8BtAF0gU8BtIF0wU6BtQFzwU9BtQFOgY+BjwG0wU+BtMF1QU+BtUF1gU+BtYFPwY/BtYF1wU/BtcF2QU9BtgF1AVABtgFPQZBBkIG2QVBBtkF2gVDBkEG2gVDBtoF2wVEBtgFQAZEBtwF2AVFBkMG2wVFBtsF3QVGBtwFRAZFBt0F3gVGBt8F3AVHBkUG3gVIBt8FRgZJBkcG3gVJBt4F4AVKBt8FSAZKBuEF3wVLBkkG4AVLBuAF4gVKBkwG4QVNBksG4gVMBuMF4QVNBuIF5AVOBuMFTAZPBk0G5AVPBuQF5QVQBuMFTgZRBk8G5QVQBlwF4wVRBuUF5gVSBlwFUAZSBucFXAVRBuYF6AVTBlEG6AVUBmAF5wXpBegFXwVVBmAFVAZVBmIFYAVWBmIFVQZWBmQFYgVnBesFYwXsBWQFVgZXBmUF7AVlBVcGWAZZBmcFZgVaBlsG7QVcBu0FagVcBloG7QXvBVwGagVdBu8F8QXyBV0G8QXyBVgGXQbyBWUFWAZZBmYF8wVbBu4F7QVbBvUF7gVbBl4G9QVbBl8GXgZgBvUFXgZgBvQF9QVgBvYF9AVgBl4GYQb3BfMFaAViBvgF9gVjBvcFewVjBnsF+QVkBmMG+QVkBvkFigUHBvgFYgYHBpMF+AVlBvsF+gX+BYoFjgX9BWUG+gVmBvsFZQZmBgAG+wVmBmUG/QUEBv4FkQVnBv4FBAZmBv0F/wVoBmYG/wUABgMGkAUABmYGaAYDBmgGaQYDBgAGaAZqBgUGAwZqBgMGaQYCBgEGCAZrBpUFFwVsBgIGCAZrBhcFngVtBgkGBgZuBmwGCAZuBggGCgZvBpcFBQZwBgkGbQZwBgwGCQZwBm0GcQZyBgsGDAZyBgwGcAZzBm4GCgZzBgoGDgZzBg4GdAZvBqgFlwVyBg0GCwZyBnAGdQZ2Bg0GcgYPBg0GdgZ3BhAGDwZ4BhEGEAZ4BhAGdwZ0Bg4GEQZ0BhEGeAZ5BnMGdAZ6Bp4FqQV3Bg8GdgZ7BqkFGgV8BhsFEgZ8BhwFGwV9BnsGGgV9BhoFHQV9Bh0FqwUUBqoFHAV+BqsFrAV+Bn0GqwV/BhUGEwZ/BhQGgAZ/BhMGFAaBBhYGFQaBBhUGfwaCBhgGFwaDBn4GrAWDBqwFGAaDBhgGggaEBn8GhQaEBoEGfwaGBoEGhAaGBhYGgQaHBhYGhgaHBhcGFgaIBhcGhwaIBoIGFwaIBoMGggaJBoQGigaJBoYGhAaJBocGhgaLBocGiQaLBogGhwaMBiAFIQWMBo0GIAWMBo4GjQaMBooGjgaMBokGigaPBiEFrQWPBowGIQWPBokGjAaPBosGiQaQBq0FIwWQBo8GrQWQBosGjwYgBY0GJQWRBiMFIgUZBpEGIgUlBRoGhASuBZIGGQYaBhsGJgWTBq4FJwWUBicFKAWUBpMGJwUbBq8F3gQpBZQGKAWVBrEFrwWWBhwGsgUdBpcGKwWWBrIFHgaXBi0FKwWYBh4GLAUgBi0FlwaYBiwFswUhBpgGswWZBiEGtAUiBpkGtAWaBjIFJAY0BTIFmgYlBiMGMwWaBjYFNAWbBjYFmgacBjYFmwadBiYGNwWcBrkFNgWdBjcFugWeBrkFnAaeBusEuQW7BZ0GugUnBusEngafBjkFvgWgBr0FOgWhBr0FoAahBrsFvQU6BcAFKQaiBjsFKAYqBjsFogajBsIFKgajBsEFwgWkBsEFowalBiwGKwalBqYGLAanBisGPAWnBjwFPgWoBj4FPwWpBj8FLgapBqgGPwWqBqkGLgarBi4GLQarBqoGLgarBi0GLwamBjAGLAamBqwGMAatBqsGLwYxBq0GLwasBq4GMAavBq0GMQYyBq8GMQawBjAGrgawBjMGMAaxBq8GMgawBjQGMwayBrEGMgayBjIGNQazBjQGsAazBjYGNAa0BrIGNQa0BjUGNwa1BjYGswa1BjgGNga2BrQGNwa2BjcGOQa3BjgGtQa3BjoGOAa4BrYGOQa4BjkGOwa5BrgGOwa5BjsGPAa6Bj4Guwa6BrkGPAa6BjwGPga8Bj0GOga7Bj4GPwa7Bj8GvQa9BtkFQga9Bj8G2QW+Bj0GvAa+BkAGPQa/BkIGQQbABr8GQQbABkEGQwbBBkAGvgbBBkQGQAbCBsAGQwbCBkMGRQbDBkQGwQbDBkYGRAbEBsIGRQbEBkUGRwbDBkgGRgbFBkgGwwbEBkcGSQbGBkgGxQbGBkoGSAbEBkkGSwbGBkwGSgbHBsQGSwbIBkwGxgbHBksGTQbJBkwGyAbJBk4GTAbJBlAGTgbKBk8GUQZSBlAGyQbLBsoGUQbLBlEGUwbMBucFUgbNBssGUwbNBlMG6AVUBucFzAbpBc0G6AXOBlUGVAbPBlUGzgbQBukF6gXrBdAG6gXRBlUGzwbRBlYGVQZXBuwFVgbSBmcFWQbTBlgGVwbUBtIGWQbVBl8GWwbWBlsGWgbWBtUGWwZcBtYGWgbXBlwG7wXYBtcG7wVdBlgG0wZdBtgG7wVdBtMG2AbZBtQGWQZfBmEGXgbZBlkG8wXaBmAGYQb3BdkG8wXbBmAG2gbbBvYFYAbbBtoG3AbbBmIG9gXbBt0GYgbbBtwG3QbeBvcFYwbfBmIG3QZkBt4GYwbgBmQGigXhBuAGigXfBgcGYgZnBuEGigVnBooF/gXiBmgG/wXiBv8FAgbjBmgG4gbjBmkGaAbkBuIGAgZpBuIG5AZpBuMG4gblBgQGFQXkBgIGbAblBhUFlQXlBpUFawbmBgcG3wbmBgYGBwbnBmkG5AZqBmkG5wboBgYG5gboBm0GBgboBuYG6QbqBuQGbAbqBmwGbgbqBm4G6wZvBgUGagZvBucG7AZvBmoG5wZxBm0G6AZ1BnAGcQbrBm4GcwbtBnIGdQbtBnYGcgbuBnQGeAZ5BusGcwZ5BnQG7gbvBqgFbwbwBnYG7QbxBncGdgbxBnYG8AZ4BncG8QbyBu4GeAbzBqgF7wbzBhIGqAUUBhwFfAb0Bn0Gfgb0Bn4G9QaABhQG9gaFBn8GgAb1Bn4GgwaFBoAG9wb4BoQGhQb5BvUGgwb5BoMGiAb5BogG+gb7BvUG+Qb8BoUG9waOBoUG/Ab4BooGhAb4Bo4Gigb4BoUGjgb6BogGiwaLBvkG+gb9BvkGiwb9BvsG+Qb+Bv8GJQUAByUFjQYAB/4GJQUAB/wG/gYAB40GjgYAB44G/AaQBv0GiwYBByMFkQYBB5AGIwUBB/0GkAYlBf8GGgaSBpEGGQYCB5IGrgWTBgIHrgUbBhoGAwcbBgQHrwUEB5UGrwUFB5QGKQUFBykFHAaVBgYHsQUdBrEFBgcHB5YGHgaYBgcHHgYgBggHHwYJB5gGIQYKB7UFHwYKB7YFtQULByIGuAUkBjAFtgUjBgsHuAUMByYGnQYNBw4HnQYNB50GuwW/BTkFnwYPBygGvwWgBjoFKQYPBxAHKAaiBigGEAcRByoGogYRB6MGKgakBikGwQUSB6YGpQYTB6UGKwYTBxIHpQanBhMHKwYUB6cGPgUVB6gGqQYWB6kGqgYWBxUHqQYWB6oGqwYXB6wGpgYSBxcHpgatBhYHqwYXB64GrAYYBxkHrQYYB60GrwYaB7AGrgYaB64GFwcYB68GsQYbBxgHsQYbB7EGsgYbBxwHHQcbBx0HGAe0BhsHsga0BrYGHge5Bh4Htga5BrYGuAa5BroGHwcgBzoGtwYhB7sGIgchBx8HugYhB7oGuwYgB7wGOgYiB7sGvQa9BkIGIwckB7wGIAckB74GvAYlByMHQgYlB0IGvwYmB74GJAcnB78GwAbBBr4GJgcnB8AGwgYoBycHwgYpB8MGwQYoB8IGxAYqB8MGKQcrBygHxAYqB8UGwwYqB8YGxQbIBsYGKgcsB8QGxwYtBywHxwYtB8cGTQYuB8kGyAYtB00GTwYvBy0HTwYwB8kGLgcxBzAHLgcvB08GygYwB1IGyQYyBy8HygYzB1IGMAfLBjIHygYzB8wGUgY0B8wGMwfNBjUHywY2B80G6QU3B+sFZwXSBjcHZwU4B1cGVgY5B9YGXAY5BzoH1gY7BzkHXAY7B1wG1wY8B9cG2AY8BzsH1wY9B1cGOAc9B9MGVwY9B9gG0wY9BzwH2AY+B18G1QY+Bz8HXwbWBj4H1QbWBjoHPgc/B2EGXwY/B0AHYQZBB2EGQAdBB9oGYQZBB9wG2gZCB9kG9wVDB90G3AbeBkIH9wVEB90GQwdEB98G3QZFB94GZAbgBkUHZAZGB2cGBAZHB98GRAdHB+YG3wZIB+cG5AbpBuYGRwdJB0gH5AZJB+QG6gZKB+cGSAdKB+wG5wZKB0gHSQdLB+UGawZMB+gG6QZMB3EG6AZMB3UGcQZNB0kH6gZNB+oG6wZNB+sGTgdPB+wGSgdPB28G7AZPB0kHTQdPB0oHSQdQB0sHawZQB2sGngVRB3UGTAdRB+0GdQZOB+sGeQZOB3kG7gZOB+4GUgfvBm8GTwdQB54FegZTB+0GUQdUB+0GUwdVB/AG7QZVB+0GVAdWB/AGVQdWB/EG8AZXB/EGVgfyBngG8QbyBvEGVwfyBlIH7gZYB3oGqQVZBxIG8wZZB3wGEgZaB1gHqQVaB6kFewZaB3sGfQb0BloHfQb2BhQGfAb2BnwGWwdcB/QG9QZcB/UG+wb3BoAG9gb8BvcGXQdeB/sG/Qb/Bv4G/Ab/BvwGXQdfB14H/QZfB/0GAQdfBwEHkQZgB18HkQZhBxoG/wZgB5EGkgYCB2AHkgZiB5MGlAZjBwQHGwZkBx0GBgcIByAGlwZlBx8GCAcJByEGmQYKBx8GZQdmB5kGIgZnByIGCwdoByQGtgVpByQGaAeaBiQGaQdqBwsHIwZrB2oHIwZrByMGJQZrByUGJgabBpoGbAcMB2sHJgZtB5wGmwZtB54GnAYOBwwHnQZuB54GbQduBycGnga+BScGbwcNB7sFoQZvB58GvgVwB78FnwagBikGpAYRB6IGcQdyBxIHEwdzBxMHpwZzB3IHEwd0B3MHpwZ1B6cGFAd1B3QHpwZ2BxQHPgV3B3YHPgV4Bz4FqAZ4B3cHPgV4B6gGFQd4BxUHFgd5BxIHcgd5BxcHEgd4B3oHdwcZB3gHFgcZBxYHrQZ7BxcHeQd8B30HeAd8B3gHGQd7BxoHFwd7B34HGgcdB3wHGQcdBxkHGAd+B7AGGgd/B34HewccB4AHHQeBB7AGfgeBB7MGsAaBB34HfweCB4MHgAeCB4AHHAeCBxwHGweCBxsHtAaEB7MGgQeEB7UGswaFB4MHggeCB7QGHgeCBx4HhQeEB7cGtQaGB4cHhQeGB4UHHgeGBx4HuQaGB7kGHwcgB7cGhAeIByAHhAcfB4cHhgciB70GIweJByIHIweJByMHJQeKB4kHJQeLB4oHJQeLByUHvwYnB4sHvwaMByYHjQeMB8EGJgeOB4wHjQePB4sHJwePBycHKAeMBykHwQaQBykHjAeRB48HKAeRBygHKweSByoHKQeSBykHkAeTByoHkgeUB5EHKweUBysHxAaTB8gGKgeVB5QHxAaVB8QGLAeWB8gGkweXB5UHLAeWBy4HyAaXBywHLQcxBy4HlgcvB5cHLQeYBzAHMQeYBzMHMAeZBzIHywaaBzQHMwebBzQHmgecBzQHmwecB8wGNAedB8wGnAedB1QGzAbOBlQGnQeeB58HzQaeB80GNgegB54HNgegBzYH6QXQBqAH6QWhB9AG6wWhB+sFNweiB1YG0QajBzcH0gaiBzgHVgakB6MH0galBzkHOwemB6UHOwc8Bz0HOAc8B6YHOwfUBqQH0ganB9QG2QZCB6cH2QaoB0QHQwdFB0IH3gapB0UH4AapB+AG4QaqB0QHqAerB6kH4QarB+EGZwarB2cGRgesB0QHqgetB0YHBAatBwQG5QZHB0QHrAeuB60H5QZLB64H5QavB00HTgevB04HsAexB08HTQexB00HrweyB7AHTgeyB04HUgfvBk8HsQfvBrEHrwdYB1AHegZbB3wGWQezB1oH9Aa0B7MH9Aa0B/QGXAe1B/YGWwe1B/cG9ga2B7QHXAe2B1wH+wa3B/cGtQe3B10H9wa2B/sGXge4B7YHXgf/Bl0Htwf/BrcHYQe5B18HYAe5B14HXwe5B7gHXge6B7kHYAcCB7oHYAcDBxoGYQcDB7sHGwYFB2IHlAYEBwYHlQa8BwUHHAaWBrwHHAaXBh0GZAeXBmQHvQe9BwgHlwYJBwcHmAa+BwoHZQdmBwkHmQa/B7YFCgdoB7YFvwdnB8AHIgZsB5oGaQdvBycGbgfBB58GbwdwB58GwQehBqAGwgcPB78FcAfCB6AGpAbDB6QGowZxB6IGEAfEB3MHdAfEB3QHdQfFB3UHFAfFB8QHdQd6BxQHdgd6B8UHFAd3B3oHdgfGB3MHxAfGB3IHcwfGB3kHcgfHB8gHxAfHB8QHxQfJB8cHxQfJB8UHegd9B3oHeAd5B8oHewfGB8sHeQfJB3oHfQfMB8kHfQd8B8wHfQfKB38HewfNB8oHeQfLB80HeQfOB8wHfAfPB38HygfPB8oHzQeAB9AHzgeAB84HfAeAB3wHHQfRB4EHfwfPB9EHfwfSB9AHgAeDB9IHgAfRB4QHgQfTB9EHzweFB9QH0geFB9IHgwfVB4QH0QfVB9EH0weHB9YH1AeHB9QHhQfVB4gHhAfXB4cHHwfXB9YHhwfXB9gH1gfXBx8HIQfXByEHIgeJB9cHIgeJB9gH1weKB9gHiQeKB9kH2AfaByAHiAfaByQHIAfbB9oHiAfcB4oHiwfcB9kHigfaByYHJAeOB9oH2wfdB9wHiweNByYH2geOB40H2gfdB4sHjwfdB94H3AffB44H4AePB94H3QeQB4wHjgeQB44H3wfeB+EH4gfjB94HjwfeB+QH4QfjB48HkQflB+YHkAfmB5IHkAfjB+QH3gfjB5EHlAfnB5IH5gfnB5MHkgfkB+MHlAfoB+QHlAfoB5QHlQfpB+gHlQfpB5UHlwfqBzEHlgfrB+kHlwfrB5cHLwfsBzEH6gfrBy8HMgfrBzIH7QfsB5gHMQfuB+0HMgfvB5gH7AfvBzMHmAfwB+4HMgfxBzMH7wfwBzIHmQfxB5oHMwfxB5sHmgfyB/AHmQfyB5kHywY1B/IHywbzB5wHmwf0BzUHzQafB/QHzQadB/UHzgb1B88Gzgb2B6AH0AahB/YH0AaiB9EG9wf4BzcHowf5B/gHowf6BzgHogekB/kHowf7BzgH+gf7BzwHOAf7B6YHPAenB6QH1AZCB/wHpwf9B6oHqAf+B64HSwf/B0wH6Qb+B0sHUAeyB1IHAAgBCK8HsAcBCO8GrwcBCLAHsgcCCP4HUAcDCFQHUwdVB1QHAwgECPIGVwcFCAAIUgcFCFIH8gYFCPIGBAgGCO8GAQgGCPMG7wYCCFAHWAcHCPMGBggICAIIWAdZB/MGBwgJCAgIWAcJCFgHWgcKCFsHWQcJCFoHswe1B1sHCggLCLQHtgcLCLYHuAcLCLgHuQcMCLcHtQcMCGEHtwcNCAMHYQcOCLoHAgcOCAIHkwZjBxsGuwe9B2QHDwgQCGUHCAcRCAoHvge/BwoHEQjAB2YHIgYSCJsGbAcTCJsGEggTCG0HmwYUCAwHDgcUCA4HFQgTCG4HbQcWCA0HoQbBB28HFwihBsIHGAgZCA8HcAcaCMMHowbDB8IHpAYQBw8HGwgaCKMGEQcaCBEHHAjIB8YHxAcdCMgHxwfJBx0IxwceCM0HywceCMsHxgcfCB4IxgcfCMYHyAcgCB8IyAcgCMgHHQghCCAIHQghCB0IyQfOByEIyQfOB8kHzAceCM8HzQciCCEIzgfQByIIzgcjCM8HHgjSByII0AckCNMHzwfUByUI0gcmCNUH0wcmCNMHJAjWByUI1AfWB9gHJQgnCIgH1QcnCNUHJggoCCcIJgjYB9kHKQgqCIgHJwgoCCoIJwjZBysIKQgqCNsHiAcsCC0ILggsCC4IKwgsCNkH3AcsCCsI2QfgB44H2wcqCOAH2wcvCOAHKgjiBy0ILAjcB+IHLAgvCN8H4AfiB9wH3gcwCN8HLwgwCC8IMQgyCDAIMQgzCDIINAg1CDMINAg1CDQILQjiBzUILQg2CDAIMggzCDYIMgjhBzUI4gffB+UHkAcwCDcI3wc4COEH5Ac4CDUI4Qc3COUH3wc4CDkINQg6CDcIMAg7CDkIOAjkBzsIOAjnB+YH5Qc3COcH5Qc8COcHNwg9COQH6Ac+CJMH5wc+CJYHkwc8CD4I5wc/CD4IPAjoB0AIPQg+COoHlgfpB0AI6AdBCOoHPghCCEEIPghCCD4IPwjpB0MIQAjrB0MI6QfsB+oHQQhECOwHQQhECEEIQgjtB0MI6wfuB0UI7QdGCO8H7AdHCEYI7AfuB0gIRQhJCPEH7wdJCO8HRghKCO4H8AdKCEgI7gdKCPAH8gf0B/IHNQdLCJ0HnAdLCJwH8wdMCPQHnwdNCPUHnQdOCEwInwdOCJ8HngdPCM8G9Qf3B9EGzwb4B6EHNwf6B6IH9wdQCPkHpAdRCKUHpgf7B1EIpgdQCKQHpwf8B1AIpwdSCEEHQAdTCNwGQQdDB9wGUwhUCPwHQgdFB1QIQgdVCEUHqQdWCFUIqQdWCKkHqwdXCKsHRgdXCFYIqwesB6oH/QdYCFcIRgdYCEYHrQeuB1gIrQdZCLIHAAhaCAEIsgdaCLIHWQhTB1EHWwgGCAEIWggKCFkHBwhcCAkIswddCLUHCgheCFwIswdeCLMHtAdfCLUHXQhgCF4ItAdgCLQHCwgMCLUHXwhhCGAICwhhCAsIuQdhCLkHugcNCGEHDAhiBw4IkwZiCGIHBQdjCAYHBAe8B2QIBQdlCAYHYwhkBwYHZQgPCGQHZQgHB2YIlgYQCAgHvQdnCAcHCQe+B2UHEAhnCAkHZgcRCL4HaAhpCGcHCwdqB2kICwdqCGwHaQdrCGoHawcSCGwHaggMB2wIawdtCG8HbgduCBUIDgduCA4HDQduCA0HFghvCKEGGAhwCHAHwQdxCBkIcAdxCHAHcAgbCA8HGQjDB3IIwgdzCBAHGwhzCHEHEAd0CBEHcQd1CBEHdAgcCBEHdQh2CB4IHwh3CHYIHwh3CB8IIAh3CCAIIQgiCHcIIQgjCCQIzwd4CCMIHgh5CHgIHgh5CB4Idgh6CHkIdgh6CHYIdwh7CHoIdwh7CHcIIgjSB3sIIgh4CCQIIwh8CHgIeQh9CHwIeQh9CHkIegh7CH0IegglCHsI0gcmCCQIeAh+CCYIeAh+CHgIfAh/CH4IfAh/CHwIfQiACH8IfQiACH0IewglCIAIewgpCH8IgAglCNgHKQglCCkIgAgoCCYIfgiBCH4IfwgpCIEIfwiBCCgIfggrCIEIKQgxCCoIKAiBCDEIKAgrCC4IgQiCCDEIgQiDCIIIgQguCIMIgQgtCIMILggxCC8IKgg0CIIIgwgtCDQIgwgyCDEIggg0CDIIggg5CDMINQiECDAINgiFCIQINgiFCDYIMwg5CIUIMwiECDoIMAg7CIUIOQiGCDwINwiGCDcIOgiHCIYIOgiHCDoIhAiICIcIhAiICIQIhQiJCIgIhQiKCIkIhQiKCIUIOwg7COQHPQiGCD8IPAg9CIoIOwiLCIkIigg9CIsIigiMCD8Ihgg9CI0IiwiOCEIIPwiMCI4IPwiPCI0IPQhACI8IPQhDCI8IQAiOCEQIQgiPCJAIjQiRCEQIjgiSCJAIjwhDCJIIjwiSCJMIkAiSCEMI7QdHCOwHRAiUCEcIRAiUCEQIkQhFCJII7QeSCJUIkwhICJIIRQiWCEcIlAiXCEYIRwiWCJcIRwiXCEkIRghICJgIkgiXCJkISQiaCEgISgiaCJgISAiZCPEHSQiZCJsH8QfyB5oISgiZCPMHmwf0B5sI8gdLCPMHmQhNCJ0HSwigB04IngecCKAH9gdPCPUHnQhPCPcHzwaeCKEH+AefCJ4I+AefCPgH+QegCPoH9wdQCJ8I+Qc6B6EIPgeiCDkHpQdRCKIIpQejCPsH+gejCFEI+wekCEAHPwelCEMHUwioB0MHpQimCFQIRQdVCKYIRQf9B6gHpwioCFgIrgeoCK4H/gepCKgI/geqCFkIAAhaCFkIqgipCP4HAgipCAIIqwisCAYIWgisCKoIrQisCFoIqgisCAcIBgiuCAcIrAivCKsIAgivCAIICAiuCAoIBwiwCAoIrgivCAgICQhcCK8ICQhdCAoIsAixCF4IYAiyCAwIXwhhCLEIYAizCGEIugcNCAwIsggNCLIItAi1CLMIugcOCLUIugdkCGIIBQe2CLwHlgZmCLYIlga3CGYIBwdoCL4HEAi4CL8HEQi4CGgHvwe5CGgHuAi5CGkHaAdqCGkHuQhpCGoHawi6CBIIaghsCGsIawcTCBIIuggUCGwIDAe7CG4HEwhtCG4HuwgXCG8HbQi8CKEGbwi8CG4IFgi8CBYIoQZwCMEHFwi9CBkIcQgbCBkIvQi+CMMHGgiLCIgIiQiMCIYIhwi/CIwIhwjACL8IhwjACIcIiAjBCMAIiAjBCIgIiwjBCIsIjQjCCIwIvwjACMIIvwjDCMAIwQiQCMEIjQiQCMMIwQiMCJEIjgjECMIIwAjDCMQIwAjCCJEIjAiTCMMIkAjFCMQIwwiTCMUIwwjGCJQIkQjHCMYIkQjHCJEIwgjECMcIwgiVCMUIkwjGCJYIlAjICMcIxAjICMQIxQiVCMgIxQiVCJIImAjJCMgIlQiYCMkIlQjKCJcIlgjKCMsIlwjMCMoIlgjMCJYIxgjNCMkImAjNCJgImgjLCJkIlwjOCMsIygjOCMoIzAjPCM0ImgjQCJkIywjQCNEImQjSCJoI8gfSCM8ImgibCNII8gdLCJkI0QjTCJsI9AfTCPQHTAjTCEwITgjUCPYHoQfVCPcHTwjUCKEHngjWCNQIngjWCJ4InwigCPcH1Qj6B6AI1wjYCDoHOQeiCNgIOQfZCKIIUQijCNkIUQjaCD4HoQjaCD8HPgfbCFAI/AfcCNsI/AfcCPwHVAjdCFUIVgjdCFYIVwjeCN8IVwjeCFcIWAioCN4IWAjgCKoIAAjhCKgIqQitCKoI4AjiCKwIrQirCOEIqQiuCKwI4gjjCK8IXAjkCF0IsAjlCOMIXAjlCFwIXgjmCF0I5AjmCF8IXQjnCOUIXgjnCF4IsQiyCF8I5gjoCOcIsQjoCLEIYQizCOgIYQi0CAMHDQi0COkIAwfpCLsHAwfpCGMHuwdiB+oIDgjrCAQHYwfrCOwIBAfsCGMIBAdjCO0IZQi2CGQIvAftCA8IZQhnCLcIBwdmB+4IZwjvCGYHwAfwCO8IwAfxCPAIwAfxCMAHZwfxCGcHaQi7CBMI8gjzCBQIFQj0CBcIbQj0CHAIFwgYCMIHcghyCMMHvgj1CBsIvQj2CHMIGwhxB3MI9gi+CBwIdQi+CBoIHAjICMYIxwj3CMwIxgj4CPcIxgj5CPgIxgj5CMYIyAj6CPkIyAjJCPoIyAj7CM4IzAj7CMwI9wj8CP0I+gj8CPoIyQj+CMkIzQj+CM0Izwj+CPwIyQjSCP4IzwjSCP8I/gibCAAJ0gjTCAEJmwgCCQMJ0wgCCdMITggECU0ISwgCCU4IoAcECfUHTQicCAIJoAedCPUHBAnUCJwI9gcFCU8InQjVCE8IBQnWCAYJ1AgHCaAI1QgICdYInwjXCKAIBwnXCKMI+gfXCAkJowgKCQgJnwgKCZ8IUAgLCaMICQkLCdkIowgLCaII2QgMCQoJUAjbCAwJUAgNCdwIVAgNCVQIpggOCaYIVQgPCacIqAcOCVUIEAkQCVUI3QjdCFcI3wgRCawH/QcSCVYHVQdXB1YHEgkTCa0I4AjiCK0IEwkUCeEIqwgVCa4I4ggUCasIrwiwCK4IFQnjCBQJrwgWCeQIsAjlCBcJ4wjmCOQIFgkYCbII5ggYCbQIsgjqCLUIDggZCeoIYge9Bw8IGgnuCLcIZwgbCRAIHAkbCWgIEAjvCO4IZgcRCGgIGwkdCbgIEQi5CLgIHQkeCWoIuQgfCWoIHgkfCboIagggCRMIugjyCBMIIAkhCW0IuwjzCBUIbgjzCG4IIgkiCW4IvAghCfQIbQgjCXAI9AhxCHAIIwkYCHIIJAn2CBsI9QglCXEH9gglCXQIcQcmCXQIJQl1CHQIJgm+CCcJcggoCSkJKgkrCSkJKAksCS0JLgksCSoJLQkvCSoJLAkvCSgJKgkwCSwJLgksCfcI+AgsCTAJ9wgvCfgI+QgvCSwJ+AgxCfkI+ggxCS8J+QgxCSgJLwkyCSsJKAkzCcsIzggzCTQJywj7CPcIMAn7CDMJzgj7CC4JMwn7CDAJLgn9CDEJ+gj9CCgJMQk1CfwI/gg1Cf0I/Ag1CSgJ/Qg1CTIJKAk2CcsINAk2CdAIywg2CTcJ0Ag4CTUJ/gg4Cf4I/wg5Cf8I0gg5CTgJ/wg5CTUJOAk5CToJNQk7CdAINwk7CdEI0Ag7CTwJ0Qg7CT0JPAk7CTcJPQk+CTkJ0gg+CdIIAAk/CQAJmwg/CT4JAAk/CTkJPgk/CUAJOQk8CUsI0QgBCT8JmwhBCQEJ0whBCT8JAQlCCUsIPAkDCUEJ0whDCQMJAglDCUEJAwlDCUQJQQlCCQQJSwicCEMJAglFCUYJnAhFCZwI1AhHCdUIBQlICdUIRwlICQcJ1QgICQYJ1ghJCQwJ2wjcCEkJ2wgOCQ0JpggPCagHpQjfCBAJ3QhKCawHEQlLCd8I3ghMCawHSglMCUcHrAfpBkcHTAlNCd4IqAhOCeAIAAhOCQAITwnhCE0JqAgFCE8JAAhQCeAITglQCRMJ4AhRCeIIEwlRCRMJUAlSCeEIFAkVCeIIUQlTCVIJFAlUCVMJFAlUCRQJ4whVCbAIFQkXCVQJ4wgWCbAIVQlWCRcJ5QhXCVYJ5QhXCeUI5wgYCVgJtAhZCVcJ5whZCecI6AizCFkJ6AhaCbQIWAlaCekItAhbCWMH6QhbCesIYwdkCFwJYgjtCGMI7Ai2CFwJZAhdCQ8I7QheCbYIZggaCQ8IXQkcCb0HGgkcCRAIvQfuCF8JtwhgCe4I7whhCREIGwkdCREIYQkeCbkIHQliCfEIaQhiCWkIawhsCGIJawggCboIHwlsCBQIYwlkCRQI8whlCbsI8gghCbsIZQlmCW8IGAhmCbwIbwhnCXEIIwloCRgIJAlnCb0IcQgkCXIIJwlpCXUIJgknCb4IdQgnCXUIaQlqCWsJbAlqCW0JawluCW0JaglvCWwJcAlvCWoJbAlvCW4JaglxCXIJcwl0CXIJcQl1CXQJcQl2CXQJdQl3CXgJeQl3CXoJeAl7CXoJdwl7CXMJegl8CXMJewl8CXEJcwl1CXEJfAl9CX4Jdgl/CXUJfAl9CXUJfwl9CXYJdQmACX8JfAmACX0JfwmBCXcJeQmCCXcJgQmCCXsJdwl8CXsJggmDCX0JgAmECXwJggmACXwJhAmFCYAJhgmFCYMJgAkpCYAJhAmGCYAJKQkpCYIJKgkpCYQJggktCYEJhwkqCYEJLQkqCYIJgQkrCYYJKQmFCYYJKwkyCYUJKwmICYUJMgkuCYcJiQkuCS0JhwkzCS4JiQk0CYkJNgk0CTMJiQk6CTIJNQk3CYoJPQk3CTYJiglACToJOQlACYsJOglECUAJPwlECT8JQQlCCTwJPQmMCUIJPQmMCQQJQgmNCUQJQwmdCAQJjAmNCUMJnAhGCY0JnAiOCUUJ1AgGCY4J1AiPCQcJSAmPCdcIBwmQCdcIjwmQCQkJ1wiRCdgIoggLCZEJogjaCKQIPweSCQoJDAmkCJMJQAdJCZIJDAlSCEAHkwmUCUkJ3AiUCdwIDQmVCQ0JDgmWCRAJ3wj9Bw8JEQlLCZYJ3whNCUsJ3ghRCVAJTglRCU4JlwlSCU0J4QiYCRUJUQlVCRUJmAmZCeYIFglYCeYImQlYCRgJ5giaCVkJswibCbMItQhiCBkJYgdmCJwJXgkbCRwJnQmeCWEJGwnwCGAJ7whiCZ8J8QigCR8JHgljCRQIZAlkCfMIoQmhCfMIIgmiCfQIIQlmCSIJvAgjCfQIoglmCRgIaAmjCWcJIwmkCb0IZwn1CL0IpAklCfYIpQmmCacJqAmpCacJpgmqCaYJqAlrCaYJqgmpCWsJbQmpCaYJawltCasJqQmsCasJbQmtCa4JrwmtCagJrgmtCaoJqAlrCa0JbAlrCaoJrQmwCW0JbgmwCawJbQmxCa0JrwlsCa0JsQlwCbEJsglwCWwJsQmzCW4JbwmzCbAJbgm0CbAJswmzCW8JtQm2CbIJtwm2CXAJsgm4CXAJtgm1CXAJuAm1CW8JcAm5CbMJtQm6CbMJuQm6CbQJswm4CbYJuwm8CbUJuAm9CbUJvAm5CbUJvQm+CbcJvwm+CbYJtwm7CbYJvgnACbgJuwm8CbgJwAnBCb0JvAm+Cb8JwgnDCbsJvgnECbsJwwnECcAJuwnFCcAJxAnFCbwJwAnBCbwJxQnGCb0JwQnDCb4JxwnGCcEJxQnICcMJxwnECcMJyAnJCcQJyAnKCcQJyQnKCcUJxAnKCcYJxQnLCcoJyQnMCckJyAnLCckJzAnNCcgJzgnMCcgJzQnPCcoJywnQCcoJzwlyCcsJzAnPCcsJcgl6Cc0JzglzCc0JeglzCcwJzQlyCcwJcwl0Cc8JcgnQCc8JdAl4Cc4J0Ql6Cc4JeAl2CdAJdAnSCdAJdgl4CdEJ0wl+CdIJdgnUCdIJfgl4CdMJ1QnUCX4JfQl5CXgJ1QnWCdQJfQnWCX0Jgwl5CdUJ1wnYCXkJ1wmBCXkJ2AnYCYcJgQmHCdgJ2QnZCYkJhwnaCYgJMgmLCdoJMgmKCYkJ2QmKCTYJiQmLCTIJOgnbCT0JigncCYsJQAncCd0Jiwk9CdsJ3gncCUAJRAmMCT0J3gnfCdwJRAmNCd8JRAngCZ0IjAngCQUJnQiOCUYJRQnhCY4JBgnhCQYJCAniCeEJCAniCQgJCgnjCZEJCwkJCeMJCwnkCZQJDQmVCeQJDQnlCZUJDgnlCQ4JEAnmCeUJEAnmCRAJlgkPCf0HpwhKCREJDwnnCekGTAnoCUsJTQn/B+kG5wlbCFEHTAfpCU4JTwmXCU4J6QnqCVEJlwnrCU0JUgnrCewJTQmYCVEJ6glTCesJUglTCVQJ7QnuCVUJmAntCVQJFwnvCVUJ7gnvCRYJVQnwCe0JFwnwCRcJVgnxCRYJ7wnxCZkJFgnyCfAJVgnyCVYJVwnzCZkJ8QnzCVgJmQn0CfIJVwn0CVcJWQmaCfQJWQmbCZoJswhaCVsJ6QjqCJsJtQj1CewI6wheCVwJtghdCe0I9gmcCWYItwhfCZwJtwidCRwJGgmeCRsJnQlgCfcJ7gjwCPgJYAn5CWEJ+gn5CR0JYQn7CfAI8Qj5CR4JHQmfCfsJ8Qj8CZ8JYgn9CR8JoAn+CWIJbAj9CSAJHwn+CWwIYwn/CSAJ/QllCfIIIAllCSAJ/wmhCSIJAAoACiIJZgmjCSMJogkBCiQJJwkCCiUJpQkmCSUJAgqnCQMKBAqnCQUKAwoFCqcJqQmrCQUKqQmrCQYKBQqoCQQKBwqoCacJBAqsCQgKqwkJCggKrAmuCQcKCgquCagJBwoLCgkKrAmvCQoKDAqvCa4JCgoNCqwJsAkNCgsKrAkOCq8JDAqxCa8JDgoPCg0KsAmyCQ4KEAqyCbEJDgoPCrAJtAkPCrQJEQq3CbIJEAoRCrQJEgoSCrQJugm9CboJuQkTChIKugm/CbcJFAoTCr0JFQoTCroJvQnCCb8JFArHCb4JwgkVCr0JxgkWChMKFQrCCRQKFwoWChUKxgnHCcIJFwoYCsYJygkYChYKxgnHCRcKGQrHCc4JyAnOCccJGQoaChgKygkaCsoJ0AkbChwKGgrOCRkK0QnRCRkKHQrSCRoK0AkbChoK0gkdCtMJ0QkeCtIJ1AkeCh8K0gkgCh4K1AkhCtMJHQohCtUJ0wkgCtQJ1gnXCdUJIQoiCiAK1gnXCSEKIwoiCtYJgwkjCtgJ1wkiCoMJhQnZCdgJIwqICSIKhQnaCSIKiAkkCtkJIwokCooJ2QklCtoJiwndCSUKiwnbCYoJJAomCowJ3gngCYwJJgrgCScKBQknCkcJBQknCigKRwkoCkgJRwkpCkgJKAopCo8JSAmQCY8JKQoqCuIJCgnYCKEIOgcrCgkJkAkrCuMJCQmSCSoKCgksCpIJSQktCqUIUwgsCkkJlAksCpQJ5AnlCeQJlQkPCaUILgovCuYJlgkwCi8KlgkwCpYJSwkxCjAKSwnoCTEKSwnsCegJTQkyCukJTwkzCpcJ6QkzCukJMgrqCZcJMwo0CpgJ6gk1CuwJ6wk1CusJUwk1ClMJ7QnuCZgJNArvCe4JNgo3CvAJ8gk4CvMJ8Qn0CTcK8gk5ClgJ8wk5CloJWAk6CpoJmwk7ChkJYgg7CmIIXAn2CewI9Qn2Ce0I7Ag8ChoJXQmdCRoJPAr3CV8J7gj6CWEJngn7CfgJ8Ag9Ch4J+Qk9CqAJHgk+CmMJZAk/CmQJoQlACiEJZQmiCSEJQAo/CqEJAApBCqMJoglnCaMJQgoBCkMKJAmkCfYI9QilCfYIpAlECiYJAgppCSYJRAonCWkJRQpGCkcKBApICgQKAwpICkYKBAoDCkkKSAoFCkkKAwoGCkkKBQoGCkoKSQpLCkoKBgoICksKBgoICgYKqwkICkwKSwoHCgQKRwoHCk0KTgoHCkcKTQoJCkwKCAoJCk8KTApQCk8KCQoKCgcKTgoKClEKDAoKCk4KUQpSCgkKCwpSClAKCQoMClEKUwoNClIKCwpUClIKDQoOClMKVQoOCgwKUwpUCg0KDwoQCg4KVQpWClQKDwpXCg8KEQpWCg8KVwq3CRAKWApXChEKWQpZChEKEgpZChIKWgpYChQKtwlbChIKEwpbCloKEgoUClgKXApdChMKFgpeChQKXApeChcKFApeClwKXwoXCl4KYAoYCl0KFgocCl0KGApgChkKFwocChgKGgoZCmAKYQpiChwKGwphCh0KGQofCmIKGwpjCh0KYQpjCmEKZAofChsK0gkeCmUKHwohCh0KYwpmCh4KIApmCiAKIgpnCmYKIgolCmcKIgolCiIK2gloCiUK3QlpCtsJJApoCt0J3AlpCt4J2wkmCt4JaQrfCWgK3AlqCo0JRglqCkYJjglrCmoKjgnhCWsKjglsCikKKAptCpAJKQpuCtgIkQnjCW4KkQkrCpAJbQpvCioKkgksCm8KkglTCEEHUgguCqUILQpwCiwK5AlwCuQJ5QnlCeYJcQovCnEK5gkvCnIKcQpKCQ8Jcwp0Ci8KMAp1CjEK6Al1CugJ7AlbCEwH/wcyCk8Jdgp3CjMKMgp3CjIKeAoFCHYKTwl5CjMKdwp5CuoJMwo0CuoJeQp6CjQKeQp7CnwKNQo2CjQKegp7CjUK7Ql7Cu0JfQo2Cu4JNAp+Cu8JNgp/Cn0K7Ql/Cu0J8AmACu8JfgqACvEJ7wmBCn8K8AmBCvAJNwo4CvEJgAr0CYEKNwo5CoIKWgk5CvMJOAqaCYMK9AmCClsJWglbCYQK6wgZCYUK6gj1CesIhAqGCl0J9gk8Cl0JhgpfCYcKnAn4CfcJYAn6CZ4JiAr+CfwJYgk+Cv4JYwlkCYkKPgpACmUJigqJCmQJPwqLCqIJQApmCYwKAAqMCmYJaAmMCmgJQwpDCmgJJAmkCWcJQgoBCicJRQoCCqUJpAlFCmkJRAqNCo4KRgqPCkYKSAqPCo0KRgqPCkgKSQqQCo8KSQqQCkkKSgqRCpAKSgqSCkoKSwqSCpEKSgqOCkcKRgpMCpIKSwpMCpMKkgpPCpQKTApNCpUKTgqWCk8KUApRCk4KlQqXCpYKUAqXClAKUgpUCpcKUgqYCpcKVAqZCpgKVAqaClQKVgqZClQKmgqbClYKVwqbClcKnAqaClYKmwqdChAKVQqdClgKEAqcClcKWQqeClkKWgqfClgKnQqfClwKWApaClsKoAqgClsKEwpfClwKnwqhCqAKEwqhChMKXQqiCqEKXQpfCmAKXgqiCl0KHAphCmAKXwpiCqIKHApiCqMKogphCl8KZAqkCmIKHwqlCmMKZAplCqQKHwqlCiEKYwqmCiEKpQqnCmUKHgqnCh4KZgqoCiEKpgqoCiMKIQqoCqYKqQqqCqcKZgqqCmYKZwqrCiMKqAqsCqoKZwqsCmcKJQokCiMKqwqtCiQKqwpoCqwKJQppCiQKrQquCiYKaQqvCiYKrgqwCmgK3wmwCt8JjQmxCiYKrwqxCuAJJgpqCrAKjQknCuAJsQqyCuEJ4gmyCmsK4QltCikKbAqyCuIJKgqzCisKbQqzCuMJKwqzCm4K4wm0CrMKbQpvCrUKKgq2Cm8KLApwCrcKLApxCnAK5QlyCi8KdAp1CjAKMQq4CngKuQq5CngKMgq5CjIKdgq6CngKuAq6CncKeAq7CnkKdwq7CncKugq7CroKuAq7CrgKvAp8CnUK7Am9ClMHWwgDCFMHvQq+ClUHAwi/ChIJVQe/ClUHvgrAClcHEgkECFcHwAp2CgUIBAh6CnkKuwp8CuwJNQrBCnsKfQrBCsIKewrDCn4KNgrDCjYKxArFCn4KwwrGCsEKfQrGCn0KfwrHCn4KxQrHCoAKfgrICscKxQrJCsYKfwrJCn8KgQrJCsoKxgo4CoAKxwrLCoEK9AnLCskKgQqDCssK9AnMCjoKmwmCCs0KWwnMCpsJ6giFCswK6gjOCjsKXAn2CfUJzwrOClwJXgnQCs4KXgnQCl4JnAmHCtAKnAnRCp0JPAr3CYcKXwmICp4JnQnSCvcJ+AnTCvkJ+gnUCvsJnwn8CdQKnwnVCj0K1grVCqAJPQrVCv0JoAnVCv8J/QmKCmUJ/wmLCkEKognXCgAKjArYCqQJQgrZCgIKpAnaCkQKAgrbCtwKjgrdCo4KjQrdCtsKjgrdCo0KjwreCpEKkgreCpAKkQrfCt4KkgqTCt8KkgrgCo4K3ArgCkcKjgqTCkwKlArhCpMKlArhCuIKkwpNCkcK4ArjCuEKlArjCpQKTwrjCk8KlgqVCk0K5ArlClEKlQrmCpYKlwrlClMKUQqYCuYKlwrnCuYKmAroClMK5QroClUKUwrnCpgKmQrpClUK6ArqCpkKmgrpCp0KVQrrCpoKmwrqCpoK6wrrCpsKnArrCpwK7ArsCpwKWQrsClkKngrtCp8KnQruCp4KWgrvCu4KWgrvCloKoArwCu4K7wrxCp8K7QryCp8K8QrzCu8KoArzCqAKoQryCl8KnwryCvEK9AqjCqEKogqjCvMKoQr1Cl8K8gr2CqMKYgr1CmQKXwqkCvYKYgr3CmQK9Qr3CqUKZAr4CqQKZQr5CqUK9wr5CqYKpQr6CvgKZQr6CmUKpwqpCqYK+Qr7CvoKpwr7CqcKqgqrCqgKqQr8Cq0Kqwr8CmkKrQr9CqwKaAquCmkK/Ar9CmgKsAr+Cv0KsAr+CrAKagooCicKsQqyCv8KawoAC2wKAQsAC20KbAq1CrIKKgoCC6EI2AgCCwMLoQgEC9gIbgoECwIL2AgFC24KswoFCwQLbgq0Cm0KAAu0CgULswoGC9oIoQgGC6QI2ggGCwcLpAgDCwYLoQgIC6QIBwsIC5MJpAi1Cm8KtgoJC5MJCAsJC1IIkwkJC1MIUggKC1MICQsKCy0KUwi3CrYKLAoKCy4KLQpxCgsLcAoKCw8JLgpyCgwLcQpzCg8JCgsNC0oJcwoOC3QKMAoPC0oJDQsPC0wJSgkQCxELEgt1Cg4LMArnCUwJDwsTC+cJDwsUCxULEQsUCxELEAsWC+cJEwsWC/8H5wkXC7gKuQoXC7kKGAsZC7wKuAoZC7gKFwsZCxcLFQsZCxULFAsaC/8HFgsaC1sI/we9ClsIGgsYC7kKdgoYC3YKGwsZC7sKvAocCwMIvQq+CgMIHAvAChIJvwodCwQIwAobC3YKBAgbCwQIHQt6CrsKGQt8CnsKHgsfC3oKIAvECjYKegrECnoKHwvCCiELewoiC8MKxArICsUKwwrICsMKIgsjC8gKIgvGCiQLJQvGCiULwQomC8cKyAonCyYLyAonC8gKIwsoC8YKygooCykLJAsoCyQLxgooC8oKyQoqCzgKxworCyoLxworC8cKJgssCykLKAstCygLyQotC8kKywotCywLKAuDCi0LywoqCzkKOAoqC4IKOQo6CoMKmgmEClsJzQouC4UKGQk7Ci4LGQnPCvUJhArPCoYK9gkvCzwKhgrRCjwKLwswC4cK9wkxC4gKnQnSCjAL9wn7CdIK+Ak9CvkJ0wr+CTILMws0C/8J1Qo0C4oK/wk1C0AKigo1C4sKQAqLCjULNgs3C0EKiwo4C6MJQQo4C0EKNws4C0IKownYCkIKOQvZCqQJ2Ao6C0QK2gpFCjsLAQo8CwIK2QraCgIKPAs9Cz4L3Ao/C9wK2wo/Cz0L3Ao/C9sK3QqQCt0KjwpAC94K3wpAC5AK3gpAC98KkwriCkALkwo+C+AK3Ao+C0EL4ApCC+IK4QpDC0IL4QrkCuAKQQvkCk0K4ArkCkELRAtDC+EK4wpFC5UK5ApGC0ML4wpGC+MKlgpGC5YK5gpGC0cLQwvlCpUKRQtIC0YL5gpJC0gL5gpJC+YK5wpKC+UKSwtKC+gK5QpMC0kL5wpMC+cKmQpMC5kKTQtOC+gKSgtOC+kK6ApNC5kK6gpOC08L6QpQC+oK6wpPC50K6QpRC+sK7ApQC+sKUQtSC+wKngpRC+wKUgtTC50KTwtTC+0KnQpSC54KVAtUC54K7gpVC1ILVAvwClQL7gpWC+0KUwtWC/EK7QrzCvAK7wr0CvEKVgtXC/MKowpYC/IK9ApYC/UK8gpXC6MK9gpZC/UKWAtaC1cL9gpbC/UKWQtaC/YKpApbC/cK9QpcC1oLpApcC6QK+ApdC/cKWwtdC/kK9wpcC/gK+gpeC/kKXQtfC1wL+gpfC2ALXAteC6kK+QphC18L+gphC/oK+wpiC6kKXgtiC6sKqQphC/sKqgpjC2ELqgpjC6oKrAr8CqsKYgtjC6wK/QpkC68KrgqxCq8KZAtqCmUL/gr/CmULagr/CmoKawpmC2wKKAoBC2wKZgtnC/8KsgpoCwALAQtpC2cLsgppC7IKtQpqCwILBAtrC7QKAAtrCwULtApsC2kLtQptCwcLBgtuCwMLAgtuCwYLAwtuC20LBgsFC2oLBAtvCwULawtwCwgLBwtwC3ELCAu2CmwLtQpxCwkLCAtyCwkLcQtyC3MLCQtzCwoLCQu3CnQLtgp1C7cKcAoLC3ULcAoMCwsLcQpzC3MKCgt2C3MKcwt0CncLcgp4C3cLdAp5C3oLewt5C3sLfAt9C3oLeQt+C30LeQt9C38LeguAC30Lfgt4C3QKDgt2Cw0Lcwp9CxILfwuBC30LgAuCCw0LdguCCw8LDQuDC38LEguDCxILEQuBCxILfQuBCxALEguECw4LdQqFCw8LgguFCxMLDwuDCxELFQuGCxALgQuGCxQLEAuHC4QLdQqICxMLhQuICxYLEwsXC4MLFQsXCxgLiQsXC4kLgwuGCxkLFAuKCxYLiAuKCxoLFguLC70KGguLCxoLiguJCxgLGwuJCxsLjAseC4cLdQoeC3UKfAqNCxwLvQqNC70KiwuNC74KHAuOC74KjQuOC78KvgqPC8AKvwqPC78KjguQCx0LwAqQC8AKjwuMCxsLHQuMCx0LkAsgC3oKGQshCx4LewqRCyILxAqRC8QKHwvCCsEKkgvBCiULkguTCyMLIgslC5QLlQslC5ULkgsnC5YLJguXCycLIwuXCyMLkwuYC5cLkwuYC5MLmQuaC5gLmQuaC5kLmwucC5oLmwucC5sLlAudCyULJAudC5wLlAudC5QLJQspC50LJAsrCyYLlgueC5YLJwueCycLlwueC5cLmAufC5wLnQssC58LnQssC50LKQugCywLLQugCy0LgwqhC4IKKguiC6ALgwqiC4MKOgqhC80KggqjC4QKzQrPCoQKowsxC50J0QqkC/oJiAqlC9IK+wnUCqUL+wnWCj0K0wqmC9UK1gozC/wJ/gkyC/4JPgqJCjILPgqnC4kKPwqnCz8KqAs2CzcLiwrXCj8KAArXCowKqQs5C0IKOAs7C0UKqgs7C0MKAQqrC9gKOQusC9kK2AqsC9gKqws8C9kKrAs9C60LPguuC+IKQguuC0AL4gqtC0QLQQutC0ELPguuC0ILQwuvC+QKRAuvC0UL5AqwC0cLRguxC0ULrwuxC+UKRQuyC7ALRguyC0YLSAuzC+UKsQuzC0sL5Qq0C7ILSAu0C0gLSQu1C0sLswu1C0oLSwu2C7QLSQu2C0kLTAtOC0oLtQu3C7YLTAu3C0wLTQu3C00L6gq3C+oKUAu3C1ALuAu5C08LTgu6C1ALUQu4C1ALugu6C1ELUgu6C1ILuwu8C08LuQu8C1MLTwtVC7sLUgu9C1ULVAu9C1QL8Aq+C1MLvAu+C1YLUwu/C70L8Aq/C/AK8wq+C/QKVgvAC/QKvgvBC78L8wrBC/MKVwvAC1gL9ArCC1gLwAvCC1kLWAvDC8ELVwvDC1cLWgvCC1sLWQvEC8MLWgvEC1oLXAvFC1sLwgvFC10LWwvGC10LxQtgC8QLXAvGC14LXQvHC14LxgvHC2ILXgvIC18LYQvJC8gLYQvJC2ELYwvKC2ILxwvKC/wKYgvKC64K/ArLC8kLYwvLC2ML/QpkC64KygvLC/0K/gplC8sL/grMC7EKZAvMCygKsQrMC2YLKApoCwELZgtnC80L/wrOCwALaAvOC2sLAAvPC20LbgvPC9ALbQvRC24LAgvRC88LbgvSCwILagvSC9ELAgvSC2oLBQtvC9ILBQvTC28LawvTC2sLzgvQCwcLbQvQC3ALBwvQC9QLcAvVC9ALzwvWC9EL0gvXC9YL0gvXC9ILbwvTC9cLbwvYC2wLtgrZC3AL1AvZC3ELcAvaC3EL2QvaC3ILcQvbC9oL2Qt0C9gLtgrcC3IL2gvcC3MLcgt1C3QLtwoMC90LCwveC98L4AveC+AL4Qt3C+ILDAt3CwwLcgrcC3YLcwvjC+QL3wvlC+ML3wvlC98L3gvmC+UL3gvnC3YL3AvlC3wLewvlC3sL4wt+C+UL5gvoC+MLewvoC3sLegvoC+QL4wt5C3wL5Qt+C3kL5QvpC+gLegvpC3oLfwvpC+QL6AuEC3gLDguEC+oLeAvrC3YL5wvrC4ILdgvpC38LgwvsC4ELgAvtC4IL6wvtC4ULggvtC+sL7gvpC4ML7wvsC4YLgQuIC4UL7QvwC4gL7QvxC+8LgwvxC4MLiQvxC4kL8gvxC/IL8wvxC/ML7wv0C4YL7AuKC4gL8Av1C4sLigv1C4oL8Av2C40Liwv2C4sL9Qv3C40L9gv4C5AL+Qv4C/ILiQv4C4kLjAv4C4wLkAv4C/oL8gsZC4YL9Av3C44LjQuOC/cL+Qv5C5ALjwv5C48LjgsgCxkL9Av7Cx4LIQsfCyAL/Av9C/sLIQv9CyELwgr+C5ELHwv/C/0Lwgr/C8IKkgsADJMLIgsADCILkQsADJELAQwCDP8LkgsCDJILlQuTCwAMAwwEDJkLkwsEDJMLAwwEDAMMBQwGDJsLmQsGDJkLBAwGDAQMBQwGDAUMBwwGDJULlAsGDJQLmwsGDAcMlQsIDJgLmgsIDJoLnAsJDCsLlgsJDJYLngsKDJ4LmAsKDJgLCAyfCwgMnAufCwoMCAwLDJ8LLAsLDAwMnwsLDCwLoAsNDKELKgsNDCsLCQwNDCoLKwsODKALogsNDA8MoQvMCqILOgrMChAMogvOCi4LOwoRDIYKzwoSDM4K0AovC4YKEQyHChIM0AowCxMMhwoUDDAL0goVDBQM0gqlCxUM0goWDPoJpAvTCvoJFgzUChcMpQsYDBcM1AoYDNQK/AmmC9YKGQwzCxgM/Ak0C9UKpgsaDIoKNAsbDDILiQobDIkKpwscDDULigocDIoKGgzXCqgLPwo3CzYLHQypC4wKQwo5CzgLHgzaCjwLHwyqC0UKRAqqC0QKOgs9CyAMrQshDD0LPwshDD8L3QoiDCEM3QojDCIM3QojDN0KkAokDJAKQAslDEALrgsmDEQLrQsgDCYMrQsnDCUMrgsnDK4LQwsoDCcMQwsoDEMLRwspDEQLJgwpDK8LRAsqDCgMRwsqDEcLsAsrDK8LKQwrDLELrwssDCoMsAssDLALsgstDLELKwwtDLMLsQsuDCwMsgsuDLILtAsvDLMLLQwvDLULswsuDLQLtgswDLULLwwwDE4LtQsxDC4MtgsxDLYLtwsyDLcLuAsxDLcLMgwwDLkLTgszDLkLMAwyDLgLugsyDLoLNAw0DLoLuws0DLsLNQwzDLwLuQs1DLsLNgw2DLsLVQs2DFULNww4DLwLMww5DDcMVQs5DFULvQs4DL4LvAs6DDkMvQs6DL0Lvws7DL4LOAw7DMALvgs8DMALOww9DDoMvws9DL8LwQs+DD0MwQs/DMALPAw/DMILwAs+DMELwwtADD4MwwvFC8ILPwxADMMLxAtBDEAMxAtCDMYLxQtDDEEMxAtDDMQLYAtEDMYLQgxDDGALXwtFDEMMXwtGDMYLRAxGDMcLxgtGDEQMRwxIDEUMXwtIDF8LyAtJDEgMyAtJDMgLyQtKDMcLRgxKDMoLxwtLDMoLSgxMDEkMyQtNDMoLSwxNDGQLygtMDMkLywtODEwMywtODMsLZQtPDMwLZAvNC2UL/wpQDGYLzAtQDGgLZgvOC2gLUAxpC80LZwtRDGkLbAtRDGwL2AtSDNQL0AvVC88L0QvVC1IM0AtTDNUL0QvWC1MM0QtUDNMLzgvYC1UMUQxWDNQLUgxWDNkL1AtXDFYMUgxYDFcMUgxYDFIM1QtTDFgM1QtZDFMM1gtaDFkM1gtaDNYL1wtbDFoM1wtbDNcL0wtcDFsM0wtcDNMLVAzbC9kLVgxdDNsLVgxdDFYMVwxeDF8MWgxeDFoMWwxgDF4MWwxgDFsMXAxhDNgLdAvbC9wL2gtiDGMM2wtiDNsLXQxkDF4MYAxlDNwL2wtjDGUM2wtmDGEMdAtmDHQLdQtnDGgMZAxmDHULCwvdC2YMCwtpDGoMaAxrDGkMaAxrDGgMZwxsDGsMZwxsDGcMbQziC90LDAtlDOcL3AvgC2kMawxsDOEL4AtsDOALawzfC+QLaQzfC2kM4AveC+ELbAxuDOILdwvmC94LbAxvDGUMYwxuDHcLeAtpDHAMagx+C+YLcQx4C3IMbgxzDHIMeAuAC34LdAxzDHgL6gtvDOcLZQx1DGkM5At1DOQL6Qt1DHAMaQx2DOoLhAvuC+sL5wt3DO4L5wt3DOcLbwx1DHgMcAzsC4ALeQx2DIQLhwt6DO0L7gt7DHoM7gt7DO4LdwzzC3wMeAx1DOkL7wt1DO8L8wt1DPMLeAx9DHYMhwt6DPAL7Qt6DPUL8Av2C/ULegz2C3oMewz2C3sMfgx/DPYLfgz6C4AMfAzyC/oLfAzyC3wM8wuBDH0Mhwv2C38MggyDDPkL9wuDDPcL9guDDPYLggyDDIIMgAyDDPoL+AuDDPgL+QuDDIAM+guBDIcLHgv8CyAL9Av7C4EMHguEDB8L/Av+Cx8LhAwBDJEL/gsBDAMMAAwFDAMMAQyFDAcMBQwCDJULBwwCDAcMhQwMDJ4LCgwMDAoMnwuGDA0MCQyHDAkMngsMDIcMngsODAsMoAsPDM0KoQuIDMwKhQqIDBAMzArNCokMowsuC4gMhQqJDM8KowuKDM8KiQyLDC4LzgqLDIwMLguNDBEMzwqODM4KEgyODIsMzgqPDI4MEgyQDC8LEQyRDI8MEgyRDBIMhwqQDNEKLwsTDJEMhwqSDNEKkAySDDEL0QoUDBMMMAuTDIgKMQuTDKQLiAoWDKQLkwwZDNMKFgwZDNYK0woaDDQLpgsbDDMLMguUDBsMpwuVDJQMpwuVDKcLqAs2CzULHAypC6gL1wo4CzcLHQyWDKkLQwqWDEMKOwurCzkLHgwfDDwLrAuXDNoKHww6C9oKlww6C5cMqgshDCAMPQskDJgMkAqZDCQMQAuaDEALJQyaDJkMQAsgDJsMJgyaDCUMJwycDJoMJwydDCYMmwycDCcMKAyeDJwMKAyfDCYMnQyfDCkMJgyeDCgMKgygDCkMnwygDCsMKQyhDJ4MKgyhDCoMLAyiDCsMoAyiDC0MKwyjDKEMLAyjDCwMLgykDC0MogykDC8MLQwuDKUMowykDDAMLwymDKUMLgymDC4MMQynDDAMpAyoDKYMMQyoDDEMMgynDDMMMAypDKgMMgypDDIMNAypDDQMNQypDDUMqgyrDDMMpwyqDDUMNgyrDDgMMwysDDcMOQysDK0MNwyuDDgMqwyvDKwMOQw7DDgMrgyvDDkMOgywDK8MOgyxDDwMOwyyDLAMOgyyDDoMPQyzDDwMsQy0DLIMPQy0DD0MPgyzDD8MPAy1DLQMPgy1DD4MQAyzDMULPwxCDMULswy2DEAMQQy2DLcMtQy2DLUMQAy4DLYMQQy4DEEMQwxHDEQMQgy5DLgMQwy5DEMMRQy6DEYMRwxIDLkMRQxJDLsMSAxMDLsMSQxNDEsMSgxPDGQLTQy8DE4MZQu8DGULzQu9DMwLTwy9DFAMzAtRDL4MzQtRDM0LaQu/DM4LUAy/DFQMzgvADFQMvwxdDFcMWAzBDF0MWAzBDFgMUwzCDMEMUwzCDFMMWQxfDMIMWQxfDFkMWgzDDFwMVAzDDGAMXAzADMMMVAxhDFUM2AvEDGIMXQzEDF0MwQzFDMQMwQzGDMUMwQzGDMEMwgzHDMYMwgzHDMIMXwzIDF4MZAzIDMcMXwzIDF8MXgzDDGQMYAzJDMMMwAxqDMgMZAxqDGQMaAxqDMcMyAxnDGQMwwzJDGcMwwzKDMUMxgzJDG0MZwzdC8sMZgzdC8wMywzJDGwMbQzNDMkMzgzdC+ILzAxvDGMMYgzPDMoMxgzHDM8MxgzNDGwMyQxuDMwM4gtuDNAMzAzmC2wMzQxxDOYLzQxuDHIM0AzRDG8MYgzEDNEMYgzSDNEMxAzFDNIMxAzKDNIMxQzHDGoMcAzTDH4LcQzTDHEM1Ax4DMcMcAx4DM8Mxwx0DH4L0wxzDNUMcgzqC9UMcwzWDNIMygzPDNYMygx5DIALdAzXDHcMbwzXDG8M0QzYDNcM0QzYDNEM0gzWDNgM0gx4DNYMzwx+DHsMdwx+DHcM1wzZDH4M1wzZDNcM2AzZDNgM1gyADNkM1gx8DIAM1gx8DNYMeAzaDOwLeQx/DH4M2QyADIIMfwyADH8M2QzbDOwL2gzbDPQL7Av7C9wMgQzdDIQM/AvcDPsL/QvcDP0L3gz+C4QM3wz9C/8L4AzhDAEM/gvgDP8LAgziDAUMAQyFDAUM4gyFDOIM4wwCDIUM4wyHDIYMCQzkDIcMDAwLDOQMDAzlDA8MDQyGDOUMDQwODOYMCwznDM0KDwwODKILEAzoDM0K5wzpDIgMLguJDM0K6AyMDOkMLguLDOkMjAyNDM8KigyNDJAMEQzqDI8MkQzqDJEMEwzrDOoMEwwUDOsMEwzsDDELkgyTDDEL7AztDBQMFQzuDBYMkwztDBUMpQvvDKULFwwZDBYM8AzxDBcMGAzyDKYLGQzzDBgMMwv0DBoMpgsbDPMMMwv1DDYLHAz2DJUMqAsdDDYL9wz2DKkL+Az2DKgLqQv5DDgLHQweDDgL+Qz6DKsLHgw7C6oL+wwfDKwL/AyXDB8M/Qz+DCAMIQz/DCMMkAqYDP8MkAoADZgMJAwBDSQMmQwBDQANJAwBDZkMmgwCDSAM/gwCDZsMIAwDDQENmgycDAMNmgwEDZsMAg0EDZ0MmwwFDQMNnAyeDAUNnAwEDZ8MnQwEDQYNnwwHDQUNngwGDaAMnwwIDQcNngwIDZ4MoQwJDaAMBg0JDaIMoAwKDQgNoQwKDaEMowwLDaIMCQ0LDaQMogwMDQoNowwMDaMMpQwNDaQMCw0ODQwNpQwODaUMpgwNDacMpAwPDQ4NpgwPDaYMqAwPDRANDg0RDacMDQ0SDakMEw0SDQ8NqAwSDagMqQwTDakMqgwTDaoMFA0VDacMEQ0VDasMpwwUDTYMFg0UDaoMNgytDBYNNgytDDYMNwyuDKsMFQ0XDa0MrAyvDBcNrAyvDLAMGA2vDBgNFw0ZDTsMrgwaDTsMGQ0aDbEMOwwYDbAMsgwaDbMMsQwbDbMMGg0YDbIMtAy0DBwNGA0cDbQMtQy3DBwNtQwdDUIMswwdDbMMGw22DB4NtwwdDUcMQgweDbYMuAwfDUcMHQ25DB4NuAy5DCANHg26DEcMHw1IDCANuQy7DCANSAy6DEoMRgwhDUoMugwiDSENugwjDbsMTAwhDU0MSgwjDUwMTgwkDU0MIQ0lDSMNTgwkDU8MTQwlDU4MvAy8DCYNJQ29DE8MJA2+DCYNvAy+DLwMzQsnDVAMvQy/DFAMJw0oDb8MJw0pDb4MUQwqDcAMvwxVDCkNUQwrDVUMYQwrDSwNVQwtDcAMKg0tDckMwAwrDWEMZgwrDWYMywwrDcsMLg3ODMkMLQ3MDC4NywwvDc4MMA0vDc0MzgzQDDENzAwyDc0MLw3QDHIMMQ0yDXEMzQwyDdQMcQwzDdMM1AzVDDQNNQ1yDNUMNQ02DXQM0ww2DdMMMw3VDDcNNA04DXQMNg05DdUM6gs5DTcN1Qw4DXkMdAw6DTkN6gs6DeoLdgzaDHkMOA07DToNdgw7DXYMfQw8DTsNfQw8DX0MgQw9DTwNgQw+DfwL9AvcDD0NgQzdDPwLPg3fDIQM3QzhDP4L3wzeDP0L4Aw/DQEM4QziDAEMPw1ADQIM4wzgDAIMQA3kDAsM5gxBDeYMDgxCDQ4MEAxCDRAMiAxDDYoMiQxEDekMiwxFDUQNiwxFDYsMjgxFDY4MjwxGDZAMjQxHDUUNjwzqDEcNjwxIDZIMkAxJDZMM7AzuDJMMSQ1KDe0MpQvwDBYM7gzvDEoNpQtLDRkM8AzxDO8MFwzxDEwN7wzyDBkMSw3xDBgM8wz0DKYL8gwbDJQMTQ0bDE0N8wz1DBwMGgyUDJUMTg1PDTYL9QxPDfcMNgv2DE4NlQz5DB0M9wxQDakLlgz4DKkLUA0eDPkMUQ37DJYMOwv8DKwLqwv8DKsL+gxSDaoLlwyqC1INUw1UDf4MIQwiDFQNIQxVDf8MmAxVDZgMAA0BDVUNAA1UDQIN/gxUDVYNAg1XDVUNAQ0DDVcNAQ1YDQQNAg1WDVgNAg1ZDVcNAw1ZDQMNBQ1aDQQNWA0HDVkNBQ0HDVsNWQ1cDQYNBA1cDQQNWg1dDQcNCA1dDVsNBw0KDV0NCA1eDQYNXA1eDQkNBg0KDV8NXQ1gDQkNXg1gDQsNCQ1hDQoNDA1hDV8NCg1gDQ0NCw0QDWENDA0QDQwNDg0QDQ8NYg0QDWINYw1kDQ0NYA1kDRENDQ1iDQ8NEg1iDRINEw1lDWINEw1lDRMNFA0WDWUNFA0WDWYNZQ1nDRENZA1nDRUNEQ1oDWYNFg1oDRYNrQxpDWcNZA0XDWgNrQxnDa4MFQ0ZDa4MZw1qDRkNZw1qDWcNaQ1rDRcNGA0YDWwNaw1tDRkNag1tDRoNGQ1uDW0Nag1vDWwNGA1vDXANbA1xDRoNbQ0cDW8NGA1xDRsNGg1yDXENbQ0cDXMNbw10DRsNcQ1yDXQNcQ11DRwNtwx1DXMNHA10DR0NGw12DXQNcg10DXcNHQ11DbcMHg14DXUNHg0fDR0Ndw15DR8Ndw0gDXgNHg0iDR8NeQ0iDboMHw16DSINeQ17DXwNfQ27DHsNIA1+DSINeg17DbsMIw1+DX8NIg1/DSENIg2ADXsNIw2ADSMNJQ1/DSQNIQ0lDYENgA0lDYINgQ2DDSQNfw0mDYINJQ2EDSQNgw2EDb0MJA2FDYINJg2+DIUNJg2GDb0MhA0nDb0Mhg0oDScNhg2HDYUNvgwpDYcNvgyIDYcNKQ0sDYgNKQ0qDb8MKA0sDSkNVQwwDS0NKg0wDSoNiQ0uDYoNKw3ODC0NMA0uDYsNig2MDS8NMA2LDS4NzAyLDcwMMQ2MDTINLw0yDYwNjQ2ODTINjQ1yDI8NkA1yDJANMQ2RDTINjg2PDXIMNQ2SDdQMMg2SDTINkQ2TDdQMkg2TDTMN1AyUDTMNkw2UDTYNMw03DZUNNA2WDTYNlA2WDTgNNg2XDTcNOQ2XDTkNOg2YDTgNlg07DZcNOg2YDdoMOA2ZDfQL2ww+DfQLmQ2aDT0N3AybDdwM3gw/DeEM3wycDZsN3gycDd4M4AycDeAMnQ2dDeAMQA2eDeUMhgyHDJ4NhgyfDYcM5AzmDJ8N5AygDecMDwzlDKANDwyhDUENDgyhDQ4MQg2iDaENQg2iDUINiAzoDEMNiQyjDegM5wyiDYgM6QykDaIN6QxEDaQN6QylDYoMQw2lDY0MigxHDaYNRQ2nDZAMRg2nDUgNkAyoDUcN6gyoDeoM6wypDesMFAzsDJIMSA2pDRQM7QyqDfAM7gyrDUoN7wxMDasN7wxLDfAMqg3xDKwNTA2tDfIMSw3xDK4NrA2uDfEM8wz0DPIMrQ2uDfMMTQ2vDfQMsA2vDRoM9AxNDZQMsQ2vDfUMGgyyDfUMrw2yDU8N9QxODfYMsw1ODbMNtA1PDbINtQ2zDfYM+Az3DE8NtQ1QDZYM+wy2DR4MUQ36DB4Mtg37DKoLUw39DB8M/Az9DPwMtw23DZcM/Qy3DVMNUg23DVINlwy4DVQNIgy5DbgNIgy5DSIMIwy6DbkNIwy6DSMM/wy7DboN/wy8Df8MVQ28DbsN/wy9DVQNuA29DVYNVA2+Db0NuA25Db4NuA27Db8Nug1XDbwNVQ1WDVoNWA3ADbwNVw1bDVcNWQ3BDVoNVg3BDVYNvQ1bDcINVw3BDVwNWg1dDcMNWw3EDV4NXA1fDcMNXQ1gDV4NxA3FDV8NYQ3GDccNxQ3GDcUNYQ3GDWENEA3GDRANYw3IDckNYA1jDWINxw1jDccNxg3JDWQNYA1lDWYNyg1lDcoNyw1lDcsNYg1mDWgNyg1pDWQNyQ3MDWkNyQ3NDcoNaA3NDWgNFw3NDRcNaw3ODWkNzA3PDc0Naw3PDdAN0Q3PDdENzQ1qDWkNzg3SDWoNzg3PDWsNbA3TDWoN0g1uDWoN0w3UDW4N0w1wDdUN0A1wDc8NbA1wDdANzw3WDdcN1Q1wDdYN1Q3YDW4N1A3ZDdgN1A3ZDdQN2g3XDdkN2g3bDW0Nbg3cDdkN1w3WDdwN1w3YDdsNbg1zDXANbw1zDdYNcA3bDXINbQ3dDdgN2Q3cDd0N2Q3eDdwN1g1zDd4N1g3fDdsN2A3dDd8N2A3bDeANcg3fDeAN2w3hDd8N3Q3hDd0N3A3iDeEN3A3iDdwN3g1zDeIN3g3jDeAN3w3kDeINcw3kDXMNdQ12DXIN4A3lDXYN4A11DeYN5A3nDXQNdg3lDecNdg3oDXUNeA3oDeYNdQ3nDXcNdA3pDecN5Q15DXcN5w3oDXgNIA3qDXkN5w3qDecN6Q3rDegNIA3rDewN6A16DXkN6g3tDXoN6g19DesNIA19DewN6w19De4N7A19DSANew19De8N7g3wDX4Neg3xDfANeg3xDXoN7Q18De8NfQ3wDfINfg2BDe8NfA18DXsNgA3yDX8Nfg2BDfMN7w30DfIN8A2BDXwNgA2BDfUN8w3yDYMNfw32DfIN9A31DYENgg33DYMN8g33DYQNgw2FDfgNgg2GDYQN9w35DYYN9w35DSgNhg2HDfoN+A2HDfgNhQ37DSgN+Q2JDSgN+w2JDSoNKA2IDfoNhw38DfoNiA38DYgNLA38DSwNKw0wDYkN/Q2KDf4N/A2KDfwNKw3/DTAN/Q2LDf4Nig2MDTAN/w2LDZAN/g2NDYwN/w2QDYsNMQ0ADo0NAQ6PDQIOAw6QDY8NAw4EDo4NjQ0EDo0NAA41DQUOAg6PDTUNAg4GDpENjg0HDgYOjg0HDo4NBA4IDgkOBQ41DQgOBQ4KDpENBg4KDpINkQ0KDgYOBw4LDjUNNA0LDgwOCA4LDggONQ0NDpINCg4NDpMNkg0ODgsONA0ODjQNlQ0ODgwOCw4NDpQNkw0ODpUNNw0PDpQNDQ4PDpYNlA0QDg4ONw0QDjcNlw0PDpgNlg0QDpcNOw0RDtoMmA2ZDdoMEQ6ZDdsM2gw9DRIOOw09DTsNPA0TDt0MPg0UDpoN3AwTDt8M3QwVDt8MEw6bDRQO3AwWDt8MFQ4WDj8N3wwWDhUOFw4YDj8NFg4ZDp0NQA2cDZ0NGQ6cDRkOmw0aDuIMPw0aDj8NGA4bDuMM4gwbDuIMGg5ADeMMGw6fDZ4NhwwcDp8N5gwdDuYMQQ0dDhwO5gyhDR0OQQ2gDaMN5wweDkMN6AyjDR4O6AweDqUNQw0fDqQNRA0gDh8ORA2lDUYNjQwgDkQNRQ2mDSAORQ0hDkYNpQ0iDqYNRw0jDqcNRg2oDSIORw0kDqgN6wwkDusMqQ0lDuwMSA0lDkkN7AwmDkkNJQ7uDEkNJg5KDakN7QxKDScOKA5KDSgOqQ2rDScOSg0pDksNqg2tDUsNKQ6wDfQMrQ0qDq4NTQ0qDk0NsQ20DbENlAy0DZQMTg21DbINKw61DfkM9wxRDfkMtQ0sDvgMUA0sDrMN+AwsDlAN+wwtDvwM+gwtDvoMtg0uDvwMLQ4uDrcN/Ay6DS8OuQ0vDr4NuQ2/DS8Oug0wDr8Nuw0wDrsNvA0xDr0Nvg0yDjEOvg0yDr4NLw4zDjIOLw4zDi8Ovw00DjMOvw00Dr8NMA7ADTQOMA7ADTAOvA3CDcANVw0xDsENvQ3CDTQOwA3DDcINWw3BDcQNXA01DsENMQ7DDTYOwg03DsQNwQ03DsENNQ44DjYOww1fDTgOww3IDWANxA3IDcQNNw45DsgNNw7FDToOOA7FDTgOXw07DsgNOQ7HDToOxQ3HDWINyw3LDTwOxw3MDckNyA3MDcgNOw49DswNOw7LDcoNPA49Dj4OzA0/Dj4OPQ4/Dj0OQA5BDkIOQw7RDUEOQw7RDcoNzQ3RDUMOyg1EDj8OQA5FDkQOQA5FDkAOQg5BDkUOQg7ODcwNPg7SDc4NPg4/DtINPg5GDj8ORA5FDkYORA7QDUEO0Q3VDUUOQQ7QDdUNQQ7UDdMN0g3UDdINPw5GDtQNPw7XDUYORQ7VDdcNRQ7aDdQNRg7XDdoNRg7hDeMN3w3lDeAN4w1HDuUN4w1IDkcO4w1IDuMN4Q1JDkgO4Q1KDkkO4Q1KDuEN4g1KDuIN5A1KDuQN5g1HDukN5Q1LDuYN6A1LDkoO5g1MDkcOSA5JDkwOSA5NDkkOSg5LDk0OSg5ODuoN6Q1ODukNRw5MDk4ORw5PDkwOSQ5NDk8OSQ7sDUsO6A3sDU0OSw5ODu0N6g1QDkwOTw5NDlAOTw7uDU0O7A1MDu0NTg7uDVAOTQ5QDu0NTA7vDVAO7g1RDu0NUA7vDVEOUA5SDvEN7Q1RDlIO7Q30DfAN8Q1TDlEO7w3zDVMO7w1TDlIOUQ5SDvQN8Q31DVMO8w1UDvQNUg5TDlQOUg5UDvYN9A31DVUOUw72DfcN8g1VDlQOUw5WDlUO9Q1XDvYNVA5XDvcN9g1WDvUNgg34DVYOgg1YDvkN9w1YDvcNVw5ZDlYO+A1ZDloOVg5bDvkNWA5ZDvgN+g1cDvsN+Q1bDlwO+Q36DVoOWQ5dDloO+g1eDvsNXA5eDlwOXw78DV0O+g39DYkN+w1eDv0N+w38DWAOXQ7+DWEOYA7+DWAO/A3/Df0NXg5iDv8NXg4DDmMOYQ7+DQMOYQ6QDQMO/g0BDo0N/w0BDv8NYg5kDgEOYg5lDmYOZw5jDmUOZw5oDgEOZA5pDmgOZA5lDmkOZA5lDmQOZg4CDmUOYw5jDgMOAg5qDgAOAQ5qDgEOaA5rDmoOaA5rDmgOaQ5sDmsOaQ5sDmkOZQ5tDmwOZQ4CDm0OZQ5uDgQOAA5uDm8OBA5wDm4OAA5wDgAOag5xDnAOag5xDmoOaw5yDnEOaw5yDmsObA5zDnIObA5zDmwObQ4FDgkOcw4FDnMObQ4FDm0OAg50DgQObw50DgcOBA51DnQObw51Dm8Obg52DnMOCQ52DgkOCA53DgcOdA53DgoOBw54DnYOCA54DggODA55DgoOdw55Dg0OCg56DngODA56DgwODg57DnoODg58Dg0OeQ58Dg8ODQ57Dg4OEA4RDg8OfQ4RDpgNDw5+DhAOOw0SDn4OOw09DZoNfw4TDj4NgA4VDhMOgA4VDoAOgQ4UDn8Omg2CDhQOmw2CDpsNGQ6CDhkOgw6EDhgOFg6EDhYOFw4aDhgOhA6FDhsOGg6GDkANGw6GDhsOhQ4ZDkANhg4ZDoYOgw6HDqAN5QyHDogOoA2HDuUMng2JDp4Nnw2KDokOnw0cDooOnw2LDocOng2MDh0OoQ2iDYwOoQ2NDqINpA0fDo0OpA2ODqUNHg6PDiEOpQ0jDkYNIQ4iDpAOpg2QDiIOqA2RDqcNIw6RDkgNpw0kDpAOqA2SDkgNkQ6SDiUOSA0oDiQOqQ2TDu4MJg6TDqoN7gyUDicOqw2VDqoNkw4pDqoNlQ6WDqsNTA2sDZYOTA0qDqwNrg2XDrANrQ2XDq8NsA2xDZgOmQ6xDZkOKg6xDbQNmA6aDrUNKw6zDZsOtA2cDrMNLA5RDbUNmg62DVENnQ62DZ0OLQ4sDvsMUw0sDlMNng6fDrcNLg63DZ8OUw2gDjEOMg6hDqAOMg6hDjIOMw40DqEOMw42DjQOwg2iDjUOMQ6iDjEOoA6jDqIOoA6kDqMOoA6kDqAOoQ6kDqEONA42DqQONA6lDjcONQ6lDjUOog6mDqcOpA6mDqQONg6mDjYOOA45DjcOpQ6oDjkOpQ6pDqcOpg6pDqYOOA6pDjgOOg6qDjsOOQ6qDjkOqA6rDqoOqA6pDjoOxw09DjsOqg6sDq0OqQ48DqwOqQ48DqkOxw1ADqoOqw5ADj0Oqg5CDkAOqw5DDkIOqw5DDqsOrQ5DDq0OrA5DDqwOPA5DDjwOyg2uDlcOVA6vDq4OVA6vDlQOVQ6wDlgOVw6wDlcOrg6xDrAOrg6xDq4Orw6yDlUOVg5bDlgOsA6zDrEOrw6zDq8OVQ6zDlUOsg6yDlYOWg60DlsOsA6xDrQOsA5aDrMOsg61DrQOsQ6zDrUOsQ60Dl8OWw61DrYOtA5fDlwOWw62Dl8OtA5dDrMOWg63DrUOsw5dDrcOsw64DrkOXw64Dl8Otg66DrYOtQ63DroOtQ65Dl4OXw66DrgOtg67DroOtw5dDrsOtw67DrwOug5gDrsOXQ69DrkOuA5hDrsOYA65DmIOXg69DmIOuQ5mDr0OuA5mDrgOug68DmYOug5nDrwOuw5hDmcOuw5nDmEOYw69DmQOYg5mDmQOvQ5nDmYOvA6+Dm4OcA6+Dr8Obg7ADnAOcQ7ADr4OcA7BDnEOcg7BDsAOcQ7BDnIOcw6/DnUObg6/DnQOdQ7CDsEOcw7CDnMOdg7DDnQOvw7DDncOdA54DsIOdg7EDsIOeA55DncOww56DsQOeA7FDg8OfA7GDnsOEA59Dg8OxQ5+DsYOEA6ADpkNEQ5/DhIOPQ2ADj4NmQ1/DhQOxw7IDhcOFQ7IDhUOgQ6CDscOFA6CDoMOxw6EDhcOyA6EDsgOyQ6DDoYOyg7LDhoOhA6FDhoOyw6IDswOoA2LDogOhw6JDosOng3NDokOig4cDs4Oig7PDhwOHQ6MDs8OHQ7QDqMNoA3MDtAOoA3MDogOiw7RDowOog2jDY4OHg6NDtEOog3SDo0OHw7SDh8OIA6ODo8OpQ3TDtIOIA7TDiAOpg3UDiMOIQ7UDiEOjw6QDtMOpg3VDpEOIw7WDpAOJA7VDpIOkQ4oDtYOJA4mDiUOkg4nDtcOKA4nDpQO1w6WDpQOqw3YDpYOrA2tDSkOlQ7ZDq0NlQ7ZDpUO2g6sDdsO2A6XDq0N2Q4qDtsOrA2ZDtsOKg4rDrINrw0rDq8N3A6YDrQNmw6aDisO3A6bDrMNnA6bDpwO3Q6dDlENmg6cDiwO3Q6eDt4OLA4uDi0O3w7gDp8OLg7gDi4O3w6fDuAO4Q7hDlMNnw7hDp4OUw3iDqIOow7iDqUOog6nDuIOow6nDqMOpA7iDqgOpQ6rDqgO4g6tDqsO4g6nDqkOrQ6nDq0O4g7jDr8Ovg7jDuQOvw7lDr4OwA7lDuMOvg7mDsAOwQ7mDuUOwA7nDuYOwQ7kDugOvw7pDucOwQ7pDsEOwg7pDsIOxA7DDr8O6A7qDnkOww7rDsQOeg7sDnkO6g7tDusOeg7tDnoOew7uDnkO7A7uDnwOeQ7vDu0Oew7FDnwO7g7GDu8Oew7wDhEOfQ7xDhEO8A7yDn4OEg6ADhEO8Q5/DvIOEg6BDoAO8w7IDoEO9A7HDoMO9Q71DoMOyg72DssOhA72DoQOyQ6FDssO9g7KDoYOhQ6JDvcOiw7ODs0Oig6LDvgOzA7NDvcOiQ7PDs4OHA6MDvkOzw6ODqMN0A76DtEOjQ76DvsO0Q76Do0O0g78Do8Ojg79DtIO0w7+DtQOjw7+Do8O/A79DtMOkA7+DiMO1A6QDv8O/Q7VDiMO/g7WDv8OkA4AD/8O1g4BDwAP1g4BD9YOKA4CD5IO1Q4CDyYOkg7XDgEPKA4CD5MOJg4DD5UOkw4DD5MOAg+UDgQP1w7YDpQOlg7YDgQPlA4FD5cO2Q4FD68Nlw7cDq8NBQ8GD5kOmA4HDwYPmA4HD5gOmw4ID5oO3A4ID9wOCQ8HD5sO3Q6dDpoOCA/dDiwO3g7fDi0OnQ7hDgoPng7mDgsP5Q4MD+YO5w4MDwsP5g7oDuQODQ/pDgwP5w7qDsMO6A4OD+kOxA7rDg4PxA4PD8UO7g4QD+8Oxg4RD8UODw8RD30OxQ4SDxAPxg4SD8YOfg4TD30OEQ8TD/AOfQ4UDxIPfg4VD/AOEw8VD/EO8A7yDhQPfg6ADvEOFQ/zDoAOFQ/zDhUPFg/yDn8Oxw7yDscOFw/0DoEO8w7HDvUOGA/JDsgO9A73DhkPiw4aD/cOzQ4bDxoPzQ4bD80Ozg75Ds4Ozw75DhsPzg4cD9AOzA74DhwPzA74DosOGQ/7DvkOjA77DowO0Q4cD44O0A4cDx0Pjg4eDxwP+A4fDx0PHA8dD/wOjg4gD/oO0g4hDyAP0g4hD9IO/Q7/DiIP/Q7+DiMP1Q4kD9UOIw8kDwIP1Q7XDiUPAQ8DDwIPJg8EDyUP1w7aDpUOAw8nDwQP2A4oD9oOKQ8nD9gO2w4oD9kO2g4qDycP2w4oDwUP2Q4JDwUPKA8GD9sOmQ7cDgUPCQ8rDwgPCQ/dDiwPBw8tD50OCA/dDt4OLA+dDi0PLg/fDp0OLg8vD54OCg/eDp4OLw8wD98OLg/gDt8OMA8KD+EO4A4xD+QO4w4xDzIP5A4zD+MO5Q4zDzEP4w4LDzMP5Q4NDzQP6A7pDjUPDA80D+oO6A42Dw4P6w43D+oOOA83D+wO6g45DzYP6w45D+sO7Q46D+wONw86D+4O7A47DzkP7Q47D+0O7w48D+4OOg88Dw8P7g49DzsP7w49D+8OEA8RDw8PPA8+Dz0PEA8+DxAPEg8+DxIPFA8WDxUPEw8XDz4PFA8XDxQP8g70DvMOFg/0DhYPPw8YDxcPxw71DsoOQA/1DkAPGA+FDvYOQQ9AD8oOhQ5AD4UOQQ9CDxkP9w4aD0IP9w4bD0MPGg9ED/gOGQ9EDx4P+A5DD0IPGg9FDxsP+Q4fDxwPHg/7DkUP+Q4gD/sO+g5GD0cP+w4gD0YP+w5ID/wOHQ9IDx0PHw9GDyAPIQ9ID0kP/A4hD0oPRg9JD/4O/A4iD0oPIQ8iDyEP/Q5LDyMP/g5LD/4OSQ9MDyIP/w5ND/8OAA9ND0wP/w5ODyMPSw8kDyMPTg9NDwAPAQ9PD00PAQ9QDwIPJA8lD08PAQ8mDwIPUA9RDwMPJg9SDyUPBA8pD9oOAw8nD1IPBA8nD1MPUg8nDyoPUw8qD9sOVA8GD1QP2w4GD1UPVA9VDwYPBw9VDwcPVg9WDwcPLA9XDwgPKw9XDy0PCA8sD94OWA8tD1cPWQ8uDy0PWQ9YD94OLw9YDy8PWg8wDy4PWw8wDwoP4A4vDwoPMA8vDzAPWw9cDzEPMw8LD1wPMw9dD+QOMg9eDwsPDA8ND+QOXQ8ND18PNA8ND10PXw81D14PDA80D2AP6g5hDzUP6Q5hD+kODg9iD2EPDg9jD+oOYA9kD2IPDg9lD+oOYw9lDzgP6g42D2QPDg9mDzgPZQ9mDzcPOA9nDzYPOQ9oDzcPZg9oDzoPNw9pD2cPOQ9pDzkPOw88DzoPaA89D2kPOw9qDxEPPA9qDxMPEQ8WDxMPag8/DxYPaw9sD8kO9A5sD/QOPw/2DskObA9CD0QPGQ9FD0MPGw9tD0QPQg9uD20PQg9uD0IPQw9HD0UP+w5vDx8PHg9vDx4PRA9tD28PRA9HD3APRQ9vD0gPHw9xD0kPSA9yD0cPRg9KD3IPRg9zD3IPSg9MD0oPIg90D0sPSQ9xD3QPSQ91D3MPSg9MD3UPSg9MD3YPdQ90D04PSw9ND3YPTA9ND3cPdg9QDyQPTg94D1APTg9PD3cPTQ9PD3kPdw9RDyYPUA9RD1APeA8lD3kPTw9SD3oPeQ9SD3kPJQ8pDwMPUQ9SD1MPeg9UD1MPKg9UD3sPUw98DwkPKA98DygPfQ9VD34PVA9/DwkPfA9WD4APVQ9/DysPCQ9XDysPfw9XD38PgQ9ZD1cPgQ+CDywPWA8sD4IPVg9aDy8Pgw9aD4IPWA8vD1sPgw+ED4UPhg8yD4YPXQ8xD1wPhA8xD4YPMg8xD4QPhg8LD4cPXA+IDwsPXg+ID4cPCw+JD14PNQ+JD4gPXg9hD4kPNQ80D4oPYA+LD2UPYw+MD2QPNg+ND2UPiw+ND2YPZQ+OD4wPNg+ODzYPZw+PD2YPjQ+PD2gPZg+QD44PZw+QD2cPaQ9qD2gPjw9qDzwPaA+QD2kPPQ+QDz0PPg+QDz4PFw8WD2oPkQ9rDxYPkQ9rD5EPkg9sDz8Paw9sD2sPkw8YD5QPFw8YD0APlA/2DmwPlQ9BD/YOlQ+WD0MPRQ+XD24PQw+WD5cPQw+YD28PbQ+ZD5gPbQ+ZD20Pbg+XD5kPbg+aD5YPRQ+aD0UPcA9vD3EPSA+YD5sPbw+cD3APRw9yD5wPRw+bD3EPbw+dD5wPcg9zD50Pcg+eD3QPcQ+bD54PcQ91D50Pcw+fD04PdA+fD3QPng92D6APdQ+fD3gPTg93D6APdg+hD1EPeA95D6APdw+hD6IPUQ96D6MPeQ+iDykPUQ+kD6IPoQ96D6UPow9TD3sPpQ9TD6UPeg99DykPog99DygPKQ99D6IPpA+mD30PpA97D6cPpQ9UD6cPew98D30Ppg+oD3wPpg9+D6cPVA+oD38PfA9+D4APqQ9+D1UPgA+BD38PqA+BD6gPqg+CD1oPqw+CD6sPqQ+AD4IPqQ+AD1YPgg9ZD4EPrA+sDy4PWQ+tDy4PrA+tD1sPLg9aD4MPqw+tD4MPWw+ED64PhQ9cD64PhA9cD68Prg+HD68PXA+HD7APrw+GD7EPXQ+GD4UPsQ+ID7IPhw9fD10PsQ9fD7EPsw+KDzQPXw9hD7QPiQ+1D2EPYg+1D7QPYQ+2D2APig+3D7UPYg+4D2APtg+4D2MPYA+5D7cPYg+5D2IPZA+6D2MPuA+6D4sPYw+7D7kPZA+7D2QPjA+PD4sPug+PD40Piw+8D7sPjA+8D4wPjg9qD48PvQ+QD7wPjg++D5APFw++DxcPlA+TD2sPkg+VD2wPkw+YD78Pmw/AD5gPmQ/BD8APmQ/BD5kPlw/CD8EPlw/DD8IPlw/DD5cPlg+cD5oPcA/AD78PmA/ED8MPlg/ED5YPmg+cD8QPmg+/D8UPmw/FD54Pmw/GD54PxQ/HD50PdQ/GD58Png+gD8cPdQ/ID58Pxg/JD3gPnw/ID8kPnw/JD6EPeA/KD8kPyA95D8sPoA/MD6EPyQ+jD80Pyw+jD8sPeQ/MD6QPoQ+lD80Pow/OD6QPzA+nD80PpQ+mD6QPzg/PD6YPzg+oD6YPzw+pD9APpw+pD6cPfg+qD6gP0Q+qD6wPgQ+sD6oP0Q+sD9EP0g+rD9APqQ/SD60PrA+tD9IP0w+tD9MP1A/UD4MPrQ+rD4MP1A+FD9UPsQ+yD7APhw+xD9YPsw/XD4gPiQ/XD7IPiA/YD9cPiQ/ZD18Psw/ZD4oPXw+0D9gPiQ/aD4oP2Q/bD4oP2g/bD7YPig/cD7UPtw+4D7YP2w+5D9wPtw+PD7oPuA+8D5AP3Q+8D90Puw/eD2oPvQ/fD90PkA+RD2oP3g+SD5EP3g+SD94P4A++D98PkA++D5QP3w9BD5UP4Q9AD0EP4Q/iD78PwA/jD+IPwA/jD8APwQ/kD8IPww/lD78P4g/mD+cP5A/mD+QPww/oD+YPww/oD8MPxA/pD8QPnA/pD5wPnQ/qD8UPvw/pD+gPxA/pD50Pxw/rD8UP6g/sD+YP6A/pD+wP6A/tD8YPxQ/rD+0PxQ/uD+wP6Q/HD+4P6Q/tD8gPxg/uD+8P7A/wD8gP7Q/xD+8P7g/xD+4Pxw/xD8cPoA/yD8gP8A/xD6APyw/yD8oPyA/xD/MP7w/0D/MP8Q/LD/QP8Q/MD8kPyg/1D8wPyg/ND/QPyw/0D/YP8w/OD8wP9Q/3D84P9Q+nD/YP9A+nD/QPzQ/PD84P9w/4D88P9w/QD/kP+g/QD/YPpw/RD6gPzw/RD88P+A/RD/gP+w/8D/0P+Q/QD6sP/A/QD/wP+Q/SD9EP+w/SD/sP/g/TD9IP/g/TD/4P/w/UD9MP/w/UD/8P/Q/8D9QP/Q/8D6sP1A8AEIUPrg8AEAEQhQ8CEK4Prw8CEAAQrg8DEAIQrw/VD4UPARCwDwMQrw8EELAPsg8EEAMQsA/WD7EP1Q/XDwQQsg/XDwUQBBCzD9YPBhCzDwYQ2Q8HENgPtA/aD9kPCBAJEAcQtA8JELQPtQ8KEAkQtQ8KELUP3A+9D7gP2w8LEAoQ3A8LENwPuQ+PD7gPvQ8LELkPuw8LELsP3Q/fD5QPDBCTD5IP4A+TD+APDRCVD5MPDRBAD+EPDhCUD0APDhCUDw4QDBAPEOIP4w8PEBAQ4g8REOMPwQ8REA8Q4w8SEMEPwg8SEBEQwQ8SEMIP5A8QEOUP4g8TEBAQDxAREBMQDxAUEBEQEhAVEBQQEhDnDxUQEhDnDxIQ5A8WEL8P5Q8WEOoPvw8WEOsP6g8XEBYQ5Q8XEOUPEBDmDxgQ5w8ZEOsPFhAaEBsQ5g/sDxoQ5g8cEO0P6w8ZEBwQ6w8cEPAP7Q/vDx0QGhDvDxoQ7A8eEPAPHBAeEPIP8A/vDx8QHRAgEPIPHhAhEPIPIBAhEMoP8g/zDyIQHxDzDx8Q7w/1D8oPIRAjEPUPIRD2DyIQ8w/3D/UPIxAkEPcPIxD6DyUQIhD2D/oPIhD6DyYQJRD6D/YP0A8kEPgP9w8kEPsP+A8nEPsPJBD5D/0PJhD5DyYQ+g/7DycQKBD+D/sPKBD+DygQKRApEP8P/g/9D/8PKRAAECoQARABECsQ1Q8BECoQKxAsEAMQBBDWD9UPLRAFECwQBBDWDy4QBhDWDy0QLhAvEAUQ1w8vENcP2A8vEDAQBRAxEC8Q2A8yENkPBhAzEDEQ2A80ENkPMhA0EAgQ2Q81EDMQ2A81ENgPBxA2EAgQNBA2ENoPCBA3EDUQBxA3EAcQCRA4ENoPNhA4ENsP2g8KEDcQCRA4EL0P2w8LEDkQChA6EL0POBA7EDkQCxA7EAsQ3Q86EN4PvQ/gD94POhDfDzsQ3Q88EJUPDRCVDzwQ4Q89EBAQExA9EBcQEBA+ED0QExA+EBMQERAUED4QERAZEBYQFxA/ED0QPhBAED8QPhBAED4QFBBAEBQQFRAYEBUQ5w8YEEAQFRAbEBgQ5g9BEBkQFxBBEBcQPRBBED0QPxBCEEEQPxBCED8QQBBDEEIQQBBDEEAQGBAbEEMQGBBEEBwQGRBFEEQQGRBFEBkQQRBGEEMQGxAaEEYQGxBFEEcQRBAdEEYQGhBIEBwQRBBIEB4QHBBHEEgQRBBJEEYQHRBKEEgQRxBJEEsQRhBJEB0QHxAgEB4QSBBMECAQSBBMEEgQShBJEE0QSxBOEE0QSRAiEE4QSRAiEEkQHxAjECEQIBBPECMQIBBPECAQTBAiECUQThAlEFAQThBRECQQIxBRECMQTxBSEFEQTxBRECcQJBAnEFEQUhAoECcQUhBTECgQUhBTEFIQVBBTEFQQVRBWEFMQVRBWEFUQUBAmEFYQUBAmEFAQJRBXECkQKBBXECgQUxApEFcQUxBWECYQ/Q9WEP0PKRBWECkQUxAqEFgQKxACEFkQABADEFkQAhBaEAMQLBAtENUPKxBbECwQBRBbEFoQLBAuEC0QXBAwEFsQBRAwEF0QWxBeEAYQLhBfEDAQLxBgEAYQXhBhEF8QLxBhEC8QMRBiEAYQYBBiEDIQBhBjEGEQMRBjEDEQMxBkEDIQYhBkEDQQMhBlEGMQMxBlEDMQNRA2EDQQZBBmEGUQNRBmEDUQNxBnEDgQNhBmEDcQChBmEAoQORBoEOAPOhA7EGkQORA7EN8PahANEOAPaBAMEGoQ3w8MEA4QahBrEEUQQRBsEGsQQRBsEEEQQhBsEEIQQxBGEGwQQxBrEG0QRRBKEEcQRRBtEEoQRRBuEGsQbBBLEGwQRhBuEG0QaxBvEG4QbBBLEG8QbBBwEEoQbRBxEHAQbRBxEG0QbhBNEG8QSxBPEEwQShBwEE8QShByEHEQbhByEG4QbxBNEHIQbxBzEHAQcRByEHMQcRBOEHIQTRBSEE8QcBBzEFIQcBByEFQQcxByEE4QUBBUEFIQcxBVEHIQUBBVEFQQchB0ECoQABB0EFgQKhBZEHQQABB1EFkQAxBaEHUQAxB2ECsQWBB2EC0QKxBbEHcQWhB4EC4QXBBeEC4QeBB5EF0QMBB5EDAQXxB6EGAQXhB7EHkQXxB7EF8QYRB8EGAQehB8EGIQYBB9EHsQYRB9EGEQYxB+EGIQfBB+EGQQYhB/EH0QYxB/EGMQZRBnEGQQfhBnEDYQZBBmEH8QZRCAEDgQZxCAEGcQgRBmEDkQghCDEDgQgBCDEDoQOBBoEDoQgxBpEIIQORBpEDsQahCEEA0QaBA8EA0QhBDhDzwQhRAOEOEPhRCGEFgQdBBZEIYQdBB3EHUQWhB3EIcQdRCIEHcQWxBcEC0QdhCJEIgQWxCJEFsQXRCKEIkQXRCLEFwQjBCLEHgQXBCNEIoQXRCOEHgQixCOEF4QeBCPEI0QXRCPEF0QeRCQEF4QjhCQEHoQXhCREI8QeRCREHkQexCSEHoQkBCSEHwQehCTEJEQexCTEHsQfRCUEHwQkhCUEH4QfBCVEJMQfRCVEH0QfxCBEH4QlBCBEGcQfhCCEJUQfxCCEH8QZhCDEIAQgRCWEGgQgxCEEGgQlhCXEGoQmBBpEGoQlxCZEDwQhBCFEDwQmRCYEGoQDhCYEA4QhRCaEJsQWBCGEJoQWBCHEJwQdRCdEFgQmxCdEHYQWBCIEIcQdxCMEHYQnRCMEFwQdhCKEJ4QiRCfEIsQjBCgEIoQjRChEIsQnxChEI4QixCiEKAQjRCiEI0QjxCjEI4QoRCjEJAQjhCkEKIQjxCkEI8QkRClEJAQoxClEJIQkBCmEKQQkRCmEJEQkxCnEJIQpRCnEJQQkhCoEKYQkxCoEJMQlRCBEJQQpxCpEIEQpxCoEJUQghCoEIIQqhCpEIMQgRCWEIMQqRCqEIIQaRCqEGkQlxCrEIQQlhCZEIQQqxCYEIUQrBCaEK0QmxCuEFkQdRCcEK4QdRCbEK8QnRCwEIcQiBCwEJwQhxCxEIwQnRCeEIgQiRCyEIwQsRCzEJ4QihC0EIwQshC0EJ8QjBC1ELMQihC1EIoQoBChEJ8QtBCiELUQoBC2EKMQoRC3EKIQpBC2EKUQoxC4ELcQpBC4EKQQphC2EKcQpRC5EKcQthC4EKYQqBC4EKgQuhC5EKkQpxC7EJYQqRC7EKkQuRC6EKgQqhC6EKoQvBC9EKsQlhC9EJYQuxC+EJkQqxC+EKsQvRC/EJgQrBC8EKoQlxC8EJcQmBC8EJgQvxCsEJkQvhCsEIUQmRDAEK4QnBDAEMEQrhCbEK0QrxCwEMAQnBDCEJ0QrxDCELEQnRCeEMMQsBCeELAQiBCxEMQQxRCxEMIQxBDGEMcQnhCyELEQxRCzEMYQnhDIELQQshDJELQQyBDJEKEQtBC3ELUQohC3EMoQtRDJELYQoRDLELYQyRC5ELYQyxDMELsQuRDMELkQyxC6EM0QuBC9ELsQzBC9EMwQzhC+EL0QzhC/EM8Q0BDRELoQvBDRELwQvxDREL8Q0BDPEKwQvhDPEL8QrBDSEIYQWRDTEFkQrhDTENIQWRDBENMQrhCtENQQrxDVEMAQsBDVEMEQwBDWENUQsBDCEK8Q1xDWELAQwxCeENYQwxDHENYQnhDYEMcQxhDZELIQxRDKENgQxhDKEMYQsxDIELIQ2RDZEMkQyBDKELMQtRDaEMkQ2RDbEMoQtxDLEMkQ2hDNENsQtxDNELcQuBDcEMwQyxDcEMsQ2hDNELoQ3RDNEN0Q2xDOEMwQ3BDREN0QuhDRENAQ3RDeEM4Q3xDeEL4QzhDeEOAQ0BDeENAQzxDeEM8QvhDeEN8Q4BCaEOEQrRDhENQQrRDhEOIQ1BDVEOMQwRDkEK8Q1BDXEK8Q5BDWEOUQ1RDCEOYQxBDCENcQ5hDHEOcQ1hDoEMQQ6RDoEMUQxBDqEOsQxxDqEMcQ2BDoENkQxRDZEOgQ7BDqENgQyhDcENoQ7RDuENwQ7RDdEO8Q2xDOENwQ7hDfEM4Q7hDgEN8Q8BDQEOAQ8BDQEPAQ8RDdENAQ8RDyENMQwRDjEPIQwRDzEOMQ1RDzENUQ5RDkEOYQ1xDWEPMQ5RDnEPMQ1hD0EMQQ5hD1EOcQxxD2EMQQ9BD2EOkQxBD3EPUQxxD3EMcQ6xDsEOkQ9hDsEOgQ6RD3EOsQ6hD3EOoQyhD3EMoQ+BD5ENkQ7BDaENkQ+RD6EPgQyhD6EMoQ2xD6ENsQ7xDuEO0Q+xDvEN0Q8RD8EN8Q7hDwEN8Q/BD9EOEQmhD+EJoQhhD+EP0QmhDSEP4QhhD/ENIQ0xAAEdMQ8hAAEf8Q0xDjEAAR8hABEdQQ4hDzEAIR4xABEeQQ1BABEQMR5BAEEeQQAxEEEeYQ5BAFEeYQBBEFEfQQ5hD3EAYR5xD3EOcQ9RD2EPQQBREHEfkQ7BDaEPkQBxH7EO0Q2hD7ENoQBxEIEe4Q+xD8EO4QCBHwEPwQCREKEfEQ8BAKEfAQCRHvEPEQChH9EAsR4RAMEQERDREOEQIR8xADEQERDBEPEQ4R8xAPEfMQ5xAQEQQRAxEREQ8R5xAREecQBhEFEQQREBESERERBhESEQYR9xDsEPYQBRHsEAURExESEfcQ+BASEfgQFBH6EBQR+BAVEfsQBxEIEfsQFRH8EAgRFhEXEfoQ7xAXEe8QChH/EBgR0hAZEeEQCxEZEeIQ4RAaEQAR4xABEeIQGREBERkRGxECERoR4xAOERwRAhEdEQMRDBEeEQ4RDxEfEQMRHREfERARAxESER4RDxESEQ8REREfEQUREBETEQURHxEHEewQExEgERQR+hAgEfoQFxEJEfwQFhH+ECER/RAiEf4Q0hAYESIR0hAhEQsR/RAhESMRCxEkEf8QABEkERgR/xAkESURGBEmESURJBEnEQARGhEnESQRABEnESYRJBEZESgRGxEpEScRGhEpERoRAhEqEQERGxErESkRAhEsEQERKhEsEQ0RAREcESsRAhEtEQ0RLBEtEQwRDREuERwRDhEfEQwRLREfER0RDBEvES4RDhEvEQ4RHhEvER4REhEvERIRFBEwES8RFBExEQcRExEyERURBxEyEQcRMREyETERMxEgETARFBEgERcRMBEIERURMhE0ESER/hAiETQR/hAYETURIhE2ESURJhEnETYRJhEoERkRCxE3EScRKRErETcRKRE4ESwRKhE5ESsRHBE6ESwROBE6ES0RLBE7ETkRHBE7ERwRLhETES0ROhETER8RLREvETsRLhEIETIRMxEIETMRPBEXEQoRPRE0ET4RIREiET8RNBE1ET8RIhE1EUARPxEhEUERIxElETURGBFCETYRJxFDEUIRJxFEESgRRRFEERsRKBE3EUMRJxFGERsRRBFGESoRGxFHETcRKxE4ESoRRhE5EUcRKxFIERMROhEvEUkROxFKERMRSBFKETERExEzETERShEwEUkRLxE8ETMRSxE9ETARFxEWEQgRPBFMET4RNBE/EUwRNBE+EUERIRE+EU0RQRFOETURJRFOEUARNRFOEU8RQBFQESMRQRFQEQsRIxFREU4RJREoEQsRUBEoEVIRUxEoEVARUhFUEVERJRFUESURNhFUETYRQhFVESgRUxFWEVQRQhFFESgRVRFXEVYRQhFXEUIRQxFYEUQRRRFZEVcRQxFZEUMRNxFaEUQRWBFaEUYRRBFbEVkRNxFbETcRRxFcEUYRWhFcETgRRhFdEVsRRxFdEUcRORFcEToROBFIEToRXBFIEVwRXhFdETkROxFdETsRSRFLETMRShEwET0RXxFgEQkRFhEKEQkRYBFhEU0RPhFMEWERPhFiEUwRPxFjET8RQBFjEWIRPxFPEWMRQBFNEVARQRFkEU8RThFkEU4RURFREWURZBFmEVQRVhFmEVERVBFnEWYRVhFoEWYRZxFpEUURVRFqEWcRVhFqEVYRVxFrEUURaRFrEVgRRRFsEWoRVxFsEVcRWRFaEVgRaxFdEWwRWRFdEVkRWxFeEVwRWhFtEUgRXhFtEUoRSBFLEUoRbRFLEW0RbhFvEUkRMBFvETARXxFwERYRPBFgERYRcBFxEQoRYBFfET0RChFfEQoRcRFyEWERTBFyEXMRYRF0EUwRYhF0EXIRTBF1EWIRYxF1EXQRYhFzEU0RYRF2EWMRTxF2EXURYxF3EVARTRF3EVIRUBF4EXYRTxF4EU8RZBFlEXgRZBF5EWURURF5EXoRZRF7EXoReRF8EVIRfRF8EVMRUhF+EXkRURF+EVERZhF/EWYRaBF/EX4RZhF/EXkRfhF/EXsReRGAEXsRfxGBEVMRfBGBEVURUxGCEX8RaBGCEWgRZxGDEVURgRGDEWkRVRGEEYIRZxGEEWcRahGFEWkRgxGFEWsRaRGGEYQRahGGEWoRbBGHEWsRhRGHEVoRaxGIEYYRbBGIEWwRXRFeEVoRhxGJEV4RhxFdEUkRbxFdEW8RiBGJEW0RXhFuEW0RiRFvEV8RihGLETwRSxGLEUsRbhFwETwRixGMEXMRchGNEXIRdBGNEYwRchGOEXQRdRGOEY0RdBGPEU0RcxGPEZARTRFzEYwRjxGREXURdhGREY4RdRF4EZERdhF3EU0RkBGSEXgRZRGTEWURehGTEZIRZRGUEZMRehGVEZYRlBF9EVIRdxF7EZQRehGXEXsRgBGXEZQRexGXEZURlBGYEZURlxGYEZkRlRGaEXwRfRGbEZcRgBGbEYARfxGYEZcRmxGcEXwRmhGcEYERfBGdEZsRfxGdEX8RghGeEYERnBGeEYMRgRGfEZ0RghGfEYIRhBGfEYQRoBGHEYMRnhGHEYURgxGgEYQRhhGgEYYRoRGhEYYRiBGhEYgRohGjEW4RiRGjEYkRpBGKEaIRiBGKEYgRbxGKEaURohGLEW4RoxFfEaURihFfEXERpRGmEY8RjBGmEacRjxGoEYwRjRGoEaYRjBGpEY0RjhGpEagRjRGqEakRjhGrEXcRkBGrEawRdxGrEa0RrBGnEZARjxGnEasRkBGREaoRjhGuEZEReBGuEaoRkRGuEa8RqhGwEXgRkhGwEa4ReBGwEa8RrhGwEbERrxGyEXcRrBGzEZIRkxGzEbARkhG0EZQRlhG0EZMRlBG0EbMRkxG1EZYRlRG2EZURmRG2EbURlRG2EZYRtRG2EbcRlhG4EXcRshG4EX0RdxG5EbYRmRG5EZkRmBG6EbYRuRG7EX0RuBG7EZoRfRG8EbkRmBG8EZgRmxG8EZsRvRG+EZoRuxG+EZwRmhG9EZsRnRG9EZ0RvxHAEZwRvhHAEZ4RnBHBEaARoRHBEaERohG/EZ0RnxG/EZ8RoBG/EaARwRGHEZ4RwBHCEYcRwBHCEYkRhxGkEYkRwhGkEcIRwxGiEaURxBHFEYsRoxHFEaMRpBGlEXERxhHHEXARixHHEYsRxRHIEWARcBHIEXARxxHGEXERYBHGEWARyBGrEckRrRGrEcoRyRHLEasRpxHLEcoRqxHMEacRphHMEcsRpxHNEcwRphHNEc4RzBHPEaYRqBHPEc0RphHPEc4RzRHPEdARzhHREagRqRHREc8RqBHREdARzxHSEakRqhHSEdERqRHSEdMR0RGvEdIRqhGvEdMR0hHUEa8RsRHUEdURrxHWEawRrRHXEdQRsRHXEbERsBHYEbARsxHYEdcRsBHZEbMRtBHZEdgRsxHaEbQRlhHaEdkRtBHbEZYRtxHbEdoRlhHcEawR1hHcEbIRrBHdEdsRtxHdEbcRthHeEbYRuhHeEd0RthHfEbIR3BHfEbgRshHeEboRuRHeEbkR4BHhEbgR3xHhEbsRuBHiEeARuRHiEbkRvBHiEbwRvRHiEb0R4xHkEbsR4RHkEb4RuxHlEeYR5xHlEecR6BHpEb8RwRHpEcER5RHpEeUR6BHjEb0RvxHjEb8R6RHAEb4R5BHDEcAR5BHqEaIR6xHqEesR5hHqEeURwRHqEcERohHqEeYR5RHDEcIRwBHEEesRohHFEaQRwxHFEcMR7BHEEaUR7RHGEe0RpRHGEcgR7RHKEe4RyRHLEe8RyhHwEcsRzBHwEe8RyxHOEfARzBHxEdAR0RHTEfER0RHyEdMRrxHzEa8R1RHzEfIRrxHzEfQR8hH1Ea0RyRH2EfMR1RH2EdUR1BH3Ea0R9RH3EdYRrRH4EfYR1BH4EdQR1xH5EdcR2BH5EfgR1xH6EdgR2RH6EfkR2BH7EdkR2hH7EfoR2RH8EdoR2xH8EfsR2hH9EdYR9xH9EdwR1hH+Ef8R+BH+EfgR+REAEv4R+REAEvkR+hEBEgAS+hEBEvoR+xECEvwR2xECEtsR3RECEgES+xECEvsR/BEDEt0R3hEDEgIS3REEEtwR/REEEt8R3BEFEgYS/xEFEv8R/hEHEgUS/hEHEv4RABIDEt4R4BEDEuARCBIDEggSAhIJEt8RBBIJEuER3xEKEgkSBBLnEQsSBhLoEecRBhLoEQYSBRIMEukR6BEMEugRBRIMEgUSBxINEuMR6RENEukRDBINEgwSBxINEgcSDhIPEggS4BEPEuAR4hEPEuIR4xEPEuMRDRIPEg0SDhIPEg4SCBIJEuQR4REQEgkSChIQEgoSERLrERISExLrERMSCxLnEeYR6xHnEesRCxIUEuQRCRIUEsMR5BEUEgkSEBIVEhYSEhLrEcQRFRLrERUSEhLsEcMRFBLsERQSEBIXEuwREBLtERgSFhIVEsQR7REVEu0RFhIZEsUR7BEZEscRxREZEuwRFxLIEccRGRLIERkSFxLIERcSGBLtEcgRGBLKERoS7hHKERsSGhLKERwSGxLvERwSyhHvER0SHBIeEvARzhEeEh8S8BHQER4SzhHQESASHhLxESAS0BHxESESIBIiEvER0xHyESIS0xHyESMSIhLyESQSIxIlEvIR9BElEiQS8hElEiYSJBInEu4RGhInEskR7hEoEiUS9BEoEvQR8xEpEskRJxIpEvURyREqEigS8xEqEvMR9hErEvURKRIrEvcR9REsEioS9hEsEvYR+BEtEvcRKxItEv0R9xEuEi0SKxIuEisSLxIwEjESMhIzEjQSNRI2EiwS+BE2EvgR/xE2EjcSLBI4EgASARI4EjkSABI6EgESAhI6EjgSARItEgQS/REKEgQSLRIKEi0SLhI7EhESChI7EgoSLhI7Ei4SMRI8EjsSMRI8EjESMBI9EjwSMBI9EjASPhI/Ej0SPhI/Ej4SQBJBEj8SQBJBEkASNBJCEkESNBJCEjQSMxILEkISMxILEjMSNxI2Ev8RBhI2EgYSCxI2EgsSNxI5EgcSABJDEg4SBxJDEgcSORJDEjkSOBI6EgISCBI6EggSDhI6Eg4SQxI6EkMSOBJEEhESOxJEEjsSPBJEEjwSPRJFEkQSPRJFEj0SPxJBEkUSPxITEkISCxITEkESQhIQEhESRBJGEhASRBJFEkYSRBJHEkUSQRJHEhMSEhJHEkESExIXEhASRhIYEhcSRhIYEkYSRRIWEkcSEhIWEhgSRRIWEkUSRxJIEhsSHBJIEkkSGxJKEhwSHRJKEkgSHBJLEh8SHhJLEkwSHxJNEh4SIBJNEksSHhJNEk4SSxJNEk8SThIhEk0SIBJQEiMSJBJQElESIxJSEiQSJhJSElASJBJTEhsSSRJTEhoSGxJUElMSSRJUEkkSSBJVEkoSHRJVEh0S7xFVEh8STBJVEvARHxJVEu8R8BFWEiES8RFWEiMSURJWEiISIxJWEvERIhJXElISJhJXEiYSJRJXElgSUBJXElASUhJZEhoSUxJZEicSGhJaElcSJRJaEiUSKBJbEicSWRJbEikSJxJcEloSKBJcEigSKhJdEikSWxJdEisSKRJeEi8SKxJeEisSXRJeEl0SWxJeElsSXxJgEl4SXxJgEl8SYRJiEjISYBJiEmASYRJjEmQSZRJmEjUSYxI3EmYSZxJcEioSLBJcEiwSNxJcEjcSZxJoEi8SXhJoEi4SLxJoEmASMhJoEjISMRJoEjESLhJoEl4SYBIwEjISYhI+EjASYhI+EmISaRJkEkASPhJkEj4SaRJjEjUSNBJjEjQSQBJjEkASZBIzEjUSZhI3EjMSZhJqEk4STxJrEkgSShJsEk4SahJsEksSThJsEkwSSxJsEm0STBJuEmoSTxJuEk8STRJuEmwSahJvEk0SIRJvEm4STRJwElESUBJxEkgSaxJxElQSSBJxElMSVBJxEnISUxJzEmsSShJzEkoSVRJzEnESaxJ0EkwSbRJ0ElUSTBJ0EnMSVRJ1Em8SIRJ1EiESVhJ2ElEScBJ2ElYSURJ2EnUSVhJ3EnASUBJ3ElASWBJ3EnYScBJ4ElgSVxJ4EncSWBJ5ElMSchJ5ElkSUxJ6EnkSchJ6EnIScRJ7EnoScRJ7EnEScxJ8EnsScxJ8EnMSdBJ9En4SdRJ9EnUSdhJ/En0SdhJ/EnYSdxKAEngSVxKAElcSWhKAEn8SdxKAEncSeBKBElkSeRKBElsSWRJfElsSgRJfEoESeRJfEnkSehJhEl8SehJhEnoSexJiEmESexJiEnsSfBKCEmkSYhKCEmISfBJlEoISgxJjEmUSgxJjEoMSfhJ9EmYSYxJ9EmMSfhJnEmYSfRJnEn0SfxKEEoASWhKEEloSXBKEElwSZxKEEmcSfxKEEn8SgBKFEmkSghKFEmUSZBKFEmQSaRKFEoISZRKGEm0SbBKGEocSbRKIEmwSbhKIEoYSbBKJEm4SbxKJEogSbhKKEm0ShxKKEnQSbRKLEooShxKLEocShhKMEosShhKMEoYSiBKNEokSbxKNEm8SdRKNEowSiBKNEogSiRKKEnwSdBKOEoISfBKOEnwSihKOEooSixKDEoISjhKDEo4SixKDEosSjBKPEo0SdRKPEnUSfhKPEn4SgxKPEoMSjBKPEowSjRI=");var ha=Math.PI,w_=new O(1,0,0),li,$f=()=>{if(li)return li;let i=new DataView(hh.buffer,hh.byteOffset),e=i.getUint32(0,!0),t=i.getUint32(4,!0),n=new Float32Array(e*3),s=new Float32Array(e*3),r=new Uint8Array(e*4),a=new Float32Array(e*4),o=new Uint16Array(t),l=8;for(let c=0;c<e*3;c++,l+=2)n[c]=i.getInt16(l,!0)/32767*2;for(let c=0;c<e;c++,l+=4)for(let h=0;h<3;h++)s[c*3+h]=i.getInt8(l+h)/127;for(let c=0;c<e;c++,l+=4){r[c*4]=i.getUint8(l),r[c*4+1]=i.getUint8(l+1);let h=i.getUint8(l+2)/255;a[c*4]=h,a[c*4+1]=1-h}for(let c=0;c<t;c++,l+=2)o[c]=i.getUint16(l,!0);return li=new gt,li.setAttribute("position",new At(n,3)),li.setAttribute("normal",new At(s,3)),li.setAttribute("skinIndex",new At(r,4)),li.setAttribute("skinWeight",new At(a,4)),li.setIndex(new At(o,1)),li.boundingSphere=new dn(new O(0,.9,0),1.3),li},A_=i=>{let e=new ni({roughness:.5,metalness:0,clearcoat:1,clearcoatRoughness:.18,emissive:"#fff",emissiveIntensity:1}),t=e.userData.u={uc:{value:new qe(i)},uf:{value:new St(1,0,0,0)}};return e.onBeforeCompile=n=>{Object.assign(n.uniforms,t),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 bp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
bp=position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 bp;uniform vec3 uc;uniform vec4 uf;float rC=.0;vec3 rE=vec3(0.);float rR=.5;
float ed(float d){float w=max(fwidth(d),1e-5);return 1.-smoothstep(-w,w,d);}
vec3 skinC(){vec3 p=bp,W=vec3(.90,.905,.885),A=uc,N=vec3(.030,.055,.085),c=W;float z=abs(p.z);rR=.42;rC=.55;
 if(p.y>1.235){vec3 q=p-vec3(0.,1.475,0.);
  float hood=ed(q.x+.22*q.y-.03);c=mix(W,A,hood);float ln=ed(abs(q.x+.22*q.y-.03)-.0035);c=mix(c,c*.45,ln*.6);
  float er=length(vec2(q.x+.012,q.y+.02));if(z>.272){c=mix(A,W,ed(er-.062));c=mix(c,A*.55,ed(abs(er-.034)-.005));}
  if(q.x>0.){float e=pow(pow(z/.222,3.)+pow(abs(q.y+.006)/.158,3.),1./3.);c=mix(c,vec3(.55,.60,.62),ed(e-1.055)*.8);float g=ed(e-1.);vec3 gl=mix(vec3(.006,.018,.030),vec3(.020,.060,.085),smoothstep(-.15,.16,q.y));c=mix(c,gl,g);rR=mix(rR,.12,g);rC=mix(rC,1.,g);
   vec2 k=vec2(p.z-uf.y*.02,q.y-.018-uf.z*.015);float s=sign(k.x);vec2 m=vec2(abs(k.x)-.088,k.y);float bl=max(uf.x,.06);
   float ey=length(m/vec2(.040,.056*bl))-1.;float eye=ed(ey);float smi=ed(.050-length((m-vec2(0.,-.072+(1.-uf.w)*-.03))/vec2(1.25,1.)));eye*=smi;
   vec3 ec=mix(vec3(.30,.86,.98),vec3(.86,1.,1.),smoothstep(.055,-.05,m.y));float pu=ed(length((m-vec2(s*0.,-.004))/vec2(1.,1.15))-.019);ec=mix(ec,vec3(.03,.20,.30),pu*.92*step(.3,bl));ec=mix(ec,vec3(1.35),ed(length(m-vec2(-s*.009,.013))-.0085)*step(.3,bl));
   float my=q.y+.078-k.x*k.x*(11.+6.*uf.w);float mo=ed(max(abs(my)-.0052-.004*uf.w,abs(k.x)-.040));float ch=exp(-dot((vec2(abs(k.x)-.150,q.y+.052)),(vec2(abs(k.x)-.150,q.y+.052)))*2600.);
   rE=(ec*eye*1.05+vec3(.55,.95,1.)*mo*.9+vec3(1.,.36,.34)*ch*.42)*g;c=mix(c,vec3(0.),max(eye,mo)*g);}
 }else if(p.y<.745&&z<.3){ // \u09AA\u09CD\u09AF\u09BE\u09A8\u09CD\u099F \u0986\u09B0 \u099C\u09C1\u09A4\u09BE
  c=N*1.25;rR=.86;rC=0.;float cu=ed(.205-p.y);float cf=ed(abs(p.y-.212)-.010);c=mix(W*.97,c,cu);c=mix(c,N*2.4,cf);if(p.y<.2){rR=.5;rC=.25;float so=ed(p.y-.034);c=mix(c,A*.85,so);float lc=ed(abs(p.y-.100-p.x*-.25)-.006)*ed(.055-p.x)*ed(z-.14)*ed(.072-z);c=mix(c,A,lc);}
 }else if(z>.20||(z>.165&&p.y<1.0)){ // \u09B9\u09BE\u09A4\u09BE \u0986\u09B0 \u09B9\u09BE\u09A4
  float t=dot(p-vec3(0.,1.095,.15*sign(p.z)),vec3(0.,-.667,.745*sign(p.z)));float sl=ed(t-.285);c=mix(W,A,sl);rR=mix(.42,.84,sl);rC=mix(.5,0.,sl);c=mix(c,W,ed(abs(t-.272)-.009));c=mix(c,vec3(.13,.17,.20),ed(abs(t-.452)-.006)*.55);
 }else{ // \u099C\u09BE\u09AE\u09BE
  c=A;rR=.84;rC=0.;c=mix(c,A*.55,ed(abs(p.y-.772)-.012));
  float st=ed(abs(z-.098+.05*smoothstep(1.02,1.12,p.y)*0.)-.021)*step(.0,p.x+.16);vec3 br=vec3(.33,.165,.065);c=mix(c,br*.8,st);
  float bg=max(abs(p.y-.96)-.158,z-.139);if(p.x<-.145&&bg<0.){c=br;rR=.8;float sz=ed(abs(bg+.018)-.0022);c=mix(c,vec3(.75,.55,.33),sz*.8);float fl=ed(abs(p.y-.985+z*z*1.1)-.003);c=mix(c,br*.45,fl);c=mix(c,vec3(.80,.62,.30),ed(length(vec2(p.y-.905,p.z))-.013));}
  if(p.x>.06){float r=length(vec2(p.y-.975,p.z));c=mix(c,W,ed(r-.034));float rr=length(vec2(p.y-.975,p.z))-.021;c=mix(c,A*.7,ed(rr));}}
 return c;}`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb=skinC();`).replace("#include <roughnessmap_fragment>","float roughnessFactor=rR;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance=rE*1.25;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
material.clearcoat*=rC;`)},e.customProgramCacheKey=()=>"tuktuk2",e},ca,R_,uh=()=>R_??=(ca=Ot(128,128,(i,e,t)=>{i.fillStyle="#c5281f",i.fillRect(0,0,e,t),i.fillStyle="rgba(255,246,228,.9)";for(let n=0;n<4;n++)i.globalAlpha=.55,i.fillRect(n*32+4,0,9,t),i.fillRect(0,n*32+4,e,9),i.globalAlpha=.9,i.fillRect(n*32+18,0,3,t),i.fillRect(0,n*32+18,e,3);i.globalAlpha=.16,i.fillStyle="#000";for(let n=0;n<e;n+=3)i.fillRect(n,0,1,t),i.fillRect(0,n,e,1)}),ca.wrapS=ca.wrapT=Pi,ca.anisotropy=8,new et({map:ca,roughness:.94,side:yt})),C_,fh,I_=()=>C_??=(()=>{let t=new vt(1,1,56,14),n=t.attributes.position,s=t.attributes.uv;for(let r=0,a=0;r<=14;r++)for(let o=0;o<=56;o++,a++){let l=o/56*ha*2,c=r/14*ha*2,h=1+.16*Math.sin(c*3+l*2)+.09*Math.sin(l*5+c*2)+.1*Math.sin(c*5-l*3),u=.04*h,f=.103+.012*Math.cos(l)+Math.cos(c)*u*1.15;n.setXYZ(a,Math.cos(l)*f*1,1.172+Math.sin(c)*u*1.05+.016*Math.sin(l*2+.7)-.022*Math.cos(l),Math.sin(l)*f*1.16),s.setXY(a,l*.62,c*.21)}return t.computeVertexNormals(),t})(),Kf=(i,e)=>{let n=new vt(1,1,8,14),s=n.attributes.position,r=n.attributes.uv;for(let a=0,o=0;a<=14;a++)for(let l=0;l<=8;l++,o++){let c=a/14,h=l/8-.5,u=.62+.38*Math.min(1,c*2.2);s.setXYZ(o,Math.sin(h*9+c*1.5)*.011*(1-c*.4)+Math.sin(c*3.4)*.012,-c*i,h*e*u),r.setXY(o,h*e*6.2,c*i*6.2)}return n.computeVertexNormals(),n},P_={},L_=i=>P_[i]??=Ot(320,120,(e,t,n)=>{e.fillStyle="#f3ead6",e.beginPath(),e.roundRect(0,0,t,n,22),e.fill(),e.strokeStyle="#a77a45",e.lineWidth=4,e.setLineDash([11,8]),e.beginPath(),e.roundRect(10,10,t-20,n-20,15),e.stroke(),e.fillStyle="#173b3a",e.font="bold 74px Kalpurush",e.textAlign="center",e.textBaseline="middle",e.fillText(i,t/2,n/2+6)});function Qf({c:i="#14b8a6",name:e="\u099F\u09C1\u0995\u099F\u09C1\u0995"}={}){let t=new dt,n=A_(i),s=(S,x,E,w)=>{let b=new Ds;return b.position.set(x,E,w),S.add(b),b},r=[],a=[],o=(S,x,E,w)=>{r.push(S),a.push(new at().makeTranslation(-x,-E,-w))},l=s(t,0,.72,0),c=s(l,0,.51,0);o(l,0,.72,0),o(c,0,1.23,0);let h=[-1,1].map(S=>{let x=s(t,0,.735,S*.088),E=s(x,.004,-.305,S*.014);return o(x,0,.735,S*.088),o(E,.004,.43,S*.102),[x,E]}),u=[-1,1].map(S=>{let x=s(l,0,.375,S*.15),E=S*.47,w=s(x,0,0,0);w.rotation.x=E;let b=new O(0,-.165,S*.185).applyAxisAngle(w_,E),C=s(x,b.x,b.y,b.z),N=s(C,0,0,0);return N.rotation.x=S*.74,o(w,0,1.095,S*.15),o(N,0,.93,S*.335),[x,C]}),f=new _r($f(),n);f.castShadow=!0,f.boundingSphere=$f().boundingSphere,t.add(f),t.updateMatrixWorld(!0),f.bind(new vr(r,a),new at);let d=new We(I_(),uh());d.position.y=-.72,d.castShadow=!0,l.add(d),fh??=[Kf(.34,.13),Kf(.17,.12)];let g=new dt;g.position.set(-.085,.452,.118);let _=new We(fh[0],uh());_.rotation.y=-.35,_.position.x=-.03,_.castShadow=!0,g.add(_),l.add(g);let m=new We(fh[1],uh());if(m.position.set(.118,.44,-.07),m.rotation.set(0,.3,.22),l.add(m),e){let S=new We(new vt(.168,.063).rotateY(-ha/2),new et({map:L_(e),transparent:!0,roughness:.85,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));S.position.set(-.2685,.318,0),l.add(S)}let p=new Float32Array(10),v=(S,x,E,w)=>{p[w]+=(E-p[w])*.34,S.rotation[x]=p[w]},T=n.userData.u.uf.value,M="",I=0;return{g:t,tor:l,pose(S,x,E,w={}){let b=S=="run",C=S=="sit",N=S=="air",P=E%9,F=w.wave??(S=="idle"&&P>4.5&&P<7.2?1:0),V=Math.sin(x);S!=M&&C&&p.fill(0),M=S,h.forEach(([k,D],G)=>{let ee=x+G*ha;v(k,"z",C?1.4:N?G?.95:-.15:b?Math.sin(ee)*.8+.18:0,G),v(D,"z",C?-1.3:N?G?-1.25:-.7:b?-(.22+1.05*Math.max(0,Math.cos(ee))):0,2+G)}),u.forEach(([k,D],G)=>{let ee=x+G*ha,q=G?1:-1,te=F*G;v(k,"z",te?0:C?1.02:N?1.7:b?-Math.sin(ee)*.8:Math.sin(E*1.6+G)*.05,4+G),v(D,"z",C?.42:N?.5:b?1.25:te?0:.2,6+G),v(k,"x",te?-2.05:-q*(N?.45:C?-.2:b?.04:0),8+G),D.rotation.x=te?-Math.sin(E*9)*.38-.25:0}),l.rotation.z=b?-.13:C?-(w.ln||0):0,l.rotation.y=b?V*.09:0,l.position.y=.72+(b?Math.abs(V)*.05:Math.sin(E*1.8)*.005),g.rotation.z=C||b?-.5+Math.sin(E*11)*.14:N?-1.3:-.05+Math.sin(E*1.7)*.04,g.rotation.x=.12;let $=w.look??(F?1:C||b?0:Math.sin(E*.7)*.3);I+=($-I)*.12,c.rotation.y=I,c.rotation.z=(b?.08:0)+(w.ln||0)*.7,c.rotation.x=F?Math.sin(E*3)*.05:0,T.x=E%3.7<.12?0:1,T.y=Math.sin(E*.43)*.5,T.w+=((F?1:b?.55:.25)-T.w)*.12}}}var ua=(i,e,t=0)=>new O(i,e,t),jf=[{x:.98,z:0,r:.25},{x:-.82,z:.56,r:.29},{x:-.82,z:-.56,r:.29}];function ed(i,{real:e}={}){let t=new dt,n=new dt;t.add(n);let s=(D,G={})=>new et({color:D,roughness:.5,...G}),r=new ni({color:e?"#0b5c38":"#067a4c",metalness:.35,roughness:.38,clearcoat:1,clearcoatRoughness:.06,normalMap:Xt(i.flake,3,3).normalMap,normalScale:new Te(.25,.25)}),a=new ni({color:"#15181d",metalness:.2,roughness:.45,clearcoat:.8,clearcoatRoughness:.15}),o=new et({color:e?"#1c5a3c":"#f2b21b",roughness:.75,normalMap:Xt(i.plaster,2,2).normalMap}),l=s("#dfe5ea",{metalness:1,roughness:.16}),c=s(e?"#3a2320":"#8c2f1c",{roughness:.6,normalMap:i.tin.normalMap}),h=s("#1b1e22",{roughness:.8}),u=new ni({color:"#bfe3ee",transparent:!0,opacity:.24,roughness:.04,metalness:0,clearcoat:1,side:yt,depthWrite:!1}),f=(D,G=0)=>new et({color:"#222",emissive:D,emissiveIntensity:G,roughness:.3}),d=f("#fff1cf",.6),g=f("#ff2413",.5),_=f("#12ffc8",0),m=f("#ff8a1f",.3);_.color.set("#9fd");let p=(D,G,ee,q,te=n)=>{let xe=new We(D,G);return ee&&xe.position.set(...ee),q&&xe.rotation.set(...q),xe.castShadow=G!==u,xe.receiveShadow=!0,te.add(xe),xe},v=(D,G,ee=.04)=>{let q=new $t;D.forEach((xe,Z)=>Z?xe.length==4?q.quadraticCurveTo(...xe):q.lineTo(...xe):q.moveTo(...xe)),q.closePath();let te=new kn(q,{depth:G-2*ee,bevelEnabled:!0,bevelThickness:ee,bevelSize:ee,bevelSegments:4,curveSegments:14});return te.translate(0,0,-G/2+ee),te};p(v([[1.12,.42],[1.3,.5,1.27,.66],[1.2,.9,.98,1],[.84,1.04],[.72,.94],[.7,.5],[-.34,.48],[-.38,.86],[-.5,.96,-.66,.96],[-1.28,.98],[-1.42,.92,-1.42,.72],[-1.38,.46],[-1.1,.36],[.9,.36]],1),r),p(v([[-.4,.48],[-.4,.84],[-.5,.92,-.64,.92],[-1.26,.94],[-1.38,.9,-1.38,.72],[-1.36,.48]],1.26),r),p(v([[.86,1.66],[.7,1.78,.3,1.8],[-.9,1.78],[-1.3,1.76,-1.38,1.5],[-1.42,.98],[-1.34,.98],[-1.3,1.46],[-1.24,1.68,-.9,1.7],[.3,1.72],[.66,1.7,.84,1.62]],1.24,.03),o);let T=p(new vt(.98,.74),u,[.83,1.34,0],[0,Math.PI/2,0]);T.rotation.order="YXZ",T.rotation.x=-.1;for(let D of[-.54,.54]){let G=new Gn([ua(.84,1,D),ua(.82,1.3,D),ua(.76,1.68,D)]);p(new Vn(G,10,.024,8),l),p(new st(.02,.02,.82,8),l,[-.42,1.3,D]),p(new En(1.15,.13,.1,3,.03),a,[.14,.33,D*1.02]),p(new En(1.05,.022,.03,2,.01),m,[.14,.405,D*1.1]),p(new vn(.36,.055,10,30,Math.PI),a,[-.82,.34,D*1.17]),p(new st(.045,.05,.16,16),l,[-1.44,.36,D*.5],[0,0,Math.PI/2]),p(new it(.07,16,12),l,[.9,1.26,D*1.32]).scale.set(.4,1,1),p(new st(.009,.009,.2,6),l,[.87,1.2,D*1.16],[D>0?1:-1,0,0]),p(new it(.055,16,12),g,[-1.43,.8,D*.9]).scale.set(.35,1,1.5),p(new xt(.016,1.35,4,8),_,[.05,.262,D*.9],[0,0,Math.PI/2]),p(new it(.05,16,12),d,[1.17,.63,D*.62]).scale.set(.5,1,1)}if(p(new xt(.016,.8,4,8),_,[-1.3,.28,0],[Math.PI/2,0,0]),e||p(v([[1,.28],[1.44,.26],[1.44,.3],[1.3,.36],[1,.36]],1.12,.012),a),!e)for(let D of[-.52,.52])p(new En(.3,.13,.02,2,.008),a,[1.28,.32,D]);p(new st(.125,.1,.1,28),l,[1.16,.86,0],[0,0,-Math.PI/2+.25]),p(new it(.11,24,16,0,6.29,0,1.3),d,[1.16,.865,0],[0,0,-Math.PI/2+.25]);for(let D=0;D<4;D++)p(new En(.03,.016,.5,2,.007),l,[1.255,.5+D*.034,0]);if(!e)for(let D=-3;D<4;D++)p(new ht(.26,.12,.014),a,[-1.36,.3,D*.13],[0,0,-.3]);if(e){for(let D of[-.42,0,.42])p(new xt(.012,1.9,4,6),h,[-.3,1.795,D],[0,0,Math.PI/2]);p(new En(.03,.3,.62,2,.01),u,[-1.415,1.42,0],[0,0,-.1]),p(new xt(.022,1.1,4,8),l,[-1.49,.44,0],[Math.PI/2,0,0]);for(let D of[-.3,.3])p(new xt(.016,.2,4,8),l,[-1.47,.54,D])}else p(v([[-1.5,1.84],[-1.1,1.82],[-1.1,1.845],[-1.5,1.885]],1.2,.01),o);if(!e)for(let D of[-.4,.4])p(new ht(.05,.13,.02),a,[-1.26,1.8,D],[0,0,-.2]);let M=Ot(1024,300,(D,G,ee)=>{D.fillStyle="#c81e3a",D.fillRect(0,0,G,ee),D.strokeStyle="#ffd23e",D.lineWidth=14,D.strokeRect(12,12,G-24,ee-24);let q=(te,xe,Z,he,de)=>{D.fillStyle=he;for(let ye=0;ye<8;ye++)D.beginPath(),D.ellipse(te+Math.cos(ye*.785)*Z*.62,xe+Math.sin(ye*.785)*Z*.62,Z*.5,Z*.26,ye*.785,0,7),D.fill();D.fillStyle=de,D.beginPath(),D.arc(te,xe,Z*.28,0,7),D.fill()};D.strokeStyle="#2fd07c",D.lineWidth=7,D.beginPath();for(let te=40;te<G-40;te+=4)D.lineTo(te,ee/2+Math.sin(te/46)*70);D.stroke(),[110,G-110].forEach(te=>q(te,ee/2,84,"#fff3d6","#ff8a1f")),[230,G-230].forEach(te=>{q(te,80,38,"#4cc9f0","#fff"),q(te,ee-80,38,"#ffd23e","#c81e3a")}),D.font="bold 128px Kalpurush",D.textAlign="center",D.lineWidth=18,D.strokeStyle="#7a0f22",D.strokeText("\u099F\u09C1\u0995\u099F\u09C1\u0995",G/2,ee/2+42),D.fillStyle="#fff",D.fillText("\u099F\u09C1\u0995\u099F\u09C1\u0995",G/2,ee/2+42)}),I=new ni({map:M,roughness:.35,clearcoat:.8,clearcoatRoughness:.15});I.userData.flat="#7d1a24";for(let D of[1,-1])p(new vt(.78,.235),I,[-.9,.79,D*.635],[0,D>0?0:Math.PI,0]);p(new vt(.98,.29),I,[-1.435,1.16,0],[0,-Math.PI/2,0]),p(new En(.5,.14,1.04,3,.05),c,[-.72,.97,0]),p(new En(.12,.5,1.04,3,.05),c,[-1.12,1.24,0]),p(new En(.3,.12,.5,3,.05),c,[.12,.84,0]),p(new ht(.2,.34,.4),h,[.12,.64,0]),p(new xt(.018,.52,4,8),h,[.6,1.1,0],[Math.PI/2,0,0]),p(new st(.02,.02,.3,8),l,[.66,.96,0],[0,0,.4]);let S=new dt;n.add(S),S.userData.skip=1,S.position.set(.13,.9,0);let x=e?null:Qf();x&&(x.g.scale.setScalar(.74),x.g.position.set(.02,-.55,0),S.add(x.g));let E=Xt(i.tread,1,1),w=jf.map(D=>{let G=new dt,ee=new dt;G.add(ee),t.add(G),G.userData.skip=1;let q=D.r*.28;p(new vn(D.r-q,q,16,44),new et({...E,color:"#fff"}),0,0,ee).scale.z=1.25;let te=[new vn(D.r*.62,.016,8,36),new st(.04,.04,.15,16).rotateX(Math.PI/2)];for(let H=0;H<7;H++)for(let J of[-.11,.11])te.push(new ht(.017,D.r*.62,.03).translate(0,D.r*.31,.05).rotateZ(H/7*6.2832+J));let xe=new et({color:"#e7ecf0",metalness:1,roughness:.2,transparent:!0}),Z=Qt(te.map(H=>H.index?H.toNonIndexed():H));p(Z,xe,0,0,ee),D.z<0&&(ee.rotation.y=0),p(new Us(D.r*.6,30),h,[0,0,0],0,ee).material=h.clone(),ee.children.at(-1).material.side=yt,p(new st(D.r*.42,D.r*.42,.02,28),s("#8d949b",{metalness:1,roughness:.35}),[0,0,.03],[Math.PI/2,0,0],ee);let he=p(new Us(D.r*.64,40),new et({color:"#aeb7be",metalness:.9,roughness:.35,transparent:!0,opacity:0,side:yt,alphaMap:Ot(128,128,H=>{let J=H.createRadialGradient(64,64,0,64,64,64);J.addColorStop(0,"#fff"),J.addColorStop(.3,"#888"),J.addColorStop(.85,"#666"),J.addColorStop(.97,"#fff"),J.addColorStop(1,"#000"),H.fillStyle=J,H.fillRect(0,0,128,128)})}),[0,0,D.z<0?-.07:.07],0,G);he.castShadow=!1;let de=new We(new Vn(new class extends fn{getPoint(H){let J=H*Math.PI*2*6;return ua(Math.cos(J)*.05,H,Math.sin(J)*.05)}},110,.011,6),s("#ff5a1f",{metalness:.4,roughness:.35}));de.castShadow=!0,t.add(de);let ye=new We(new st(.02,.02,1,10).translate(0,.5,0),l);t.add(ye),de.userData.skip=ye.userData.skip=1;let pe=ua(D.x,D.r,D.z);return{...D,g:G,sp:ee,sm:xe,blur:he,coil:de,damp:ye,y:D.r,pos:pe}}),b=new dt;t.add(b),p(new vn(.31,.05,10,26,Math.PI*.8),r,0,[0,0,.3],b);for(let D of[-.1,.1])p(new xt(.018,.3,4,8),l,[-.07,.16,D],[0,0,.35],b);let C=[-.8,.5].map(D=>{let G=new Br("#12ffc8",0,4.5,1.7);return G.position.set(D,.2,0),t.add(G),G}),N=new ns("#ffe9bd",0,26,.5,.65,1.4);N.position.set(1.3,.85,0),N.target.position.set(9,.1,0),t.add(N,N.target);let P=new We(new vt(4.6,3).rotateX(-Math.PI/2),new an({transparent:!0,depthWrite:!1,blending:Mi,color:"#12ffc8",opacity:0,map:Ot(256,256,D=>{let G=D.createRadialGradient(128,128,20,128,128,126);G.addColorStop(0,"#fff"),G.addColorStop(.45,"#555"),G.addColorStop(1,"#000"),D.fillStyle=G,D.fillRect(0,0,256,256)})}));P.position.y=.016,P.renderOrder=3,t.add(P);let F={y:0,vy:0,p:0,vp:0,r:0,vr:0},V=null,$=0,k=0;return e&&t.traverse(D=>{D.isMesh&&(D.material===_||D.material===m||D.material===a)&&(D.visible=D.material===a)}),t.traverse(D=>D.isMesh&&D!==P&&D.layers.enable(2)),{root:t,body:n,bot:S,setColor(D){let G=new qe(D);_.emissive.copy(G),C.forEach(ee=>ee.color.copy(G)),P.material.color.copy(G)},update(D,G,ee,q,te,xe){let Z=D?(ee-$)/D:0;$=ee,t.position.x=G;for(let j of w)j.y+=(q(G+j.x)+j.r-j.y)*Math.min(1,D*60);let he=150,de=9,ye=4,pe=D/ye;for(let j=0;j<ye;j++){let z=0,ie=0,re=0;for(let me of w){let be=me.y-me.r-(F.y+F.p*me.x-F.r*me.z*.9),De=-(F.vy+F.vp*me.x-F.vr*me.z*.9),U=he*be+de*De;z+=U/3,ie+=U*me.x/2.4,re+=-U*me.z/1.2}ie+=Math.max(-9,Math.min(9,Z))*1.3,F.vy+=z*pe,F.vp+=ie*pe,F.vr+=re*pe,F.y+=F.vy*pe,F.p+=F.vp*pe,F.r+=F.vr*pe,F.p=Math.max(-.14,Math.min(.14,F.p)),F.y=Math.max(-.08,Math.min(.16,F.y))}let H=Math.sin(xe*43)*.0012;n.position.y=F.y+H,n.rotation.z=F.p,n.rotation.x=F.r+Math.sin(xe*1.3)*.003,k-=ee*D;let J=Math.min(1,Math.max(0,(Math.abs(ee)-1.5)/4));for(let j of w){j.g.position.set(j.x,j.y,j.z),j.sp.rotation.z=k/j.r,j.z<0&&(j.sp.scale.z=-1),j.blur.material.opacity=J*.92,j.sm.opacity=1-J*.85;let z=n.position.y+(j.z?.84:.8)+F.p*j.x,ie=j.z*(j.z?.8:1),re=Math.max(.1,z-j.y);for(let me of[j.coil,j.damp])me.position.set(j.x+(j.z?0:-.1),j.y,j.z?ie:0),me.scale.set(1,re,1)}if(b.position.set(jf[0].x,w[0].y+.01,0),x){let j=Math.abs(ee)<.6&&xe%7<3.2?1:0;x.pose("sit",0,xe,{wave:j,ln:.12+F.p*.5,look:j?-1.15:Math.sin(xe*.7)*.25-.15}),S.position.y=.9+Math.sin(xe*2)*.004,S.rotation.z=-F.p*.8-Z*.012}let Q=.9+.1*Math.sin(xe*2.4),ue=.12+.88*te;_.emissiveIntensity=e?0:ue*7*Q,C.forEach(j=>j.intensity=te*11*Q),P.material.opacity=e?0:te*.34*Q,d.emissiveIntensity=.7+te*8,g.emissiveIntensity=(Z*ee<-1?7:.8)+te*2.2,m.emissiveIntensity=.5+te*3.5,N.intensity=te*55}}}var D_=i=>(i=Math.min(1,Math.max(0,i)),i*i*(3-2*i)),Xn=-16.75,cs=D_((-13-Xn)/10)*.75+.16,$e=(i,e,t)=>new ht(i,e,t),jt=(i,e,t,n=12)=>new st(i,e,t,n);function td(i,e,t,{who:n,lit:s,cells:r}){let a=[],o=mn(),l=[],c=new et({vertexColors:!0,roughness:.7}),h=new Tt,u=(w,b,C,N,P,F,V,$)=>{let k=Ot(1024,Math.round(1024*F/P),(G,ee,q)=>{G.fillStyle=V,G.fillRect(0,0,ee,q),G.fillStyle=$;let te=q*.72;do G.font=`bold ${te-=4}px Kalpurush`;while(G.measureText(w).width>ee*.92);G.textAlign="center",G.textBaseline="middle",G.fillText(w,ee/2,q/2+q*.06)}),D=new We(new vt(P,F),new et({map:k,emissiveMap:k,emissive:"#fff",emissiveIntensity:.08,roughness:.6}));D.position.set(b,C,N),i.add(D)},f=(w,b,C,N=.72,P=.78)=>{l.push(new vt(N,P).translate(w,b,C+.03)),o.a($e(N+.14,.07,.12),"#f4f4ef",[w,b-P/2-.03,C+.05]).a($e(N+.3,.06,.32),"#f4f4ef",[w,b+P/2+.1,C+.14]);for(let F of[-.5,0,.5])o.a($e(.035,P,.035),"#e9ecef",[w+F*N,b,C+.05]);o.a($e(N,.035,.035),"#e9ecef",[w,b,C+.05])},d=(w,b,C,N=2)=>{for(let P=0;P<N;P++){o.a($e(1.05,.05,.72),"#12305c",[w+P*1.14,b+.34,C],[.5,0,0]);for(let F of[-.26,0,.26])o.a($e(.016,.056,.72),"#9db4d0",[w+P*1.14+F,b+.342,C],[.5,0,0]);o.a($e(1.09,.04,.76),"#dfe5ea",[w+P*1.14,b+.325,C],[.5,0,0]),o.a($e(.05,.5,.05),"#adb5bd",[w+P*1.14,b+.15,C-.25])}},g=(w,b,C,N,P,F,V={})=>{let $=Mt(b)+.12,k=V.d||3.2,D=1.72;o.a($e(C+.7,.34,k+.9),"#a5533c",[w,$+.03,b+.1]);for(let ee=0;ee<N;ee++){let q=$+.2+ee*D,te=b+k/2;o.a($e(C,D,k),P,[w,q+D/2,b]).a($e(C+.3,.13,k+.95),F,[w,q+D,b+.3]);let xe=Math.max(2,Math.round(C/1.55));for(let he=0;he<xe;he++){let de=w-C/2+C*(he+.5)/xe;!ee&&he==xe>>1||V.doors&&he%2==0?o.a($e(.74,1.28,.07),"#6b3f22",[de,q+.68,te+.02]).a($e(.84,.07,.1),F,[de,q+1.36,te+.03]):f(de,q+.95,te)}let Z=Math.max(2,Math.round(C/2.2));for(let he=0;he<=Z;he++)o.a($e(.15,D-.1,.15),F,[w-C/2+.07+(C-.14)*he/Z,q+D/2-.05,te+.62]);if(ee){o.a($e(C,.06,.06),F,[w,q+.52,te+.64]);for(let he=0;he<C/.24;he++)o.a($e(.03,.48,.03),F,[w-C/2+.1+he*.24,q+.27,te+.64])}}let G=$+.2+N*D;return o.a($e(C+.3,.3,.09),P,[w,G+.2,b+k/2+.72]).a($e(C+.3,.3,.09),P,[w,G+.2,b-k/2]).a($e(.09,.3,k+.8),P,[w-C/2-.1,G+.2,b+.35]).a($e(.09,.3,k+.8),P,[w+C/2+.1,G+.2,b+.35]),V.plain||(o.a(jt(.42,.42,.85,18),"#22272c",[w+C/2-.65,G+.55,b-.4]).a(jt(.16,.42,.2,18),"#22272c",[w+C/2-.65,G+1.06,b-.4]),d(w-C/2+.8,G+.1,b+.25,C>5?3:2)),G},_=[[-16,-21,4.6,2,"#f0c987","#fff7e6"],[11.4,-21.6,3.5,1,"#e9a6a0","#fff"],[39.8,-21.3,4.6,2,"#a9d5c3","#ffffff"],[64,-21.2,4.8,2,"#f3b27a","#fff6ea"],[-22,-47,5.5,2,"#9fc3e0","#fff"],[3,-47,5.5,3,"#f2d28f","#fff"],[36,-47,5.5,2,"#e8b0a2","#fff"],[53,-47,5,3,"#b7d6a7","#fff"],[76,-47,6,2,"#f0c987","#fff"]];for(let w of _)g(...w);{let w=g(22.4,-21.4,8.4,2,"#f7e3a1","#c0392b",{doors:1,plain:1});u("\u09B8\u09B0\u0995\u09BE\u09B0\u09BF \u09AA\u09CD\u09B0\u09BE\u09A5\u09AE\u09BF\u0995 \u09AC\u09BF\u09A6\u09CD\u09AF\u09BE\u09B2\u09AF\u09BC",22.4,w+.42,-19,6.4,.78,"#0b6b4f","#ffffff"),d(19.4,w,-21.8,3);let b=27.4,C=-18.6,N=Mt(C);o.a(jt(.03,.04,4.4,8),"#dee2e6",[b,N+2.2,C]);let P=new vt(1.3,.78,14,4).translate(.65,0,0),F=new et({side:yt,roughness:.8,map:Ot(200,120,$=>{$.fillStyle="#006a4e",$.fillRect(0,0,200,120),$.fillStyle="#f42a41",$.beginPath(),$.arc(90,60,40,0,7),$.fill()})});F.onBeforeCompile=$=>{$.uniforms.uT=t,$.vertexShader=$.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.z+=sin(position.x*5.-uT*5.)*.1*position.x;transformed.y-=position.x*position.x*.05;`)};let V=new We(P,F);V.position.set(b,N+3.95,C),i.add(V)}{let w=g(52.8,-21.4,5,1,"#f5f7f6","#2b8a5b",{plain:1});u("\u0995\u09AE\u09BF\u0989\u09A8\u09BF\u099F\u09BF \u0995\u09CD\u09B2\u09BF\u09A8\u09BF\u0995",52.8,w+.42,-19,4.2,.74,"#ffffff","#0b6b4f"),d(51.4,w,-22,3)}{let C=Mt(-47)+.1,N="#f8f6ee",P="#1f8f63";o.a($e(6.6,2.7,4),N,[21,C+1.35,-47]).a($e(7,.18,4.4),P,[21,C+2.75,-47]);for(let F of[-2.1,0,2.1])o.a(new it(F?.72:1.1,22,14,0,6.3,0,1.6),P,[21+F,C+2.8,-47]).a(new on(.07,.55,8),"#e7c35a",[21+F,C+(F?3.75:4.1),-47]),o.a($e(1.1,1.7,.1),P,[21+F,C+.95,-45]).a(jt(.55,.55,.1,20),P,[21+F,C+1.75,-45],[Math.PI/2,0,0]),l.push(new vt(.8,1.45).translate(21+F,C+.95,-47+2.07));for(let F of[-3.6,3.6])o.a(jt(.3,.38,6.2,12),N,[21+F,C+3.1,-47+1.6]).a(jt(.5,.5,.14,14),P,[21+F,C+5,-47+1.6]).a(new it(.4,16,10),P,[21+F,C+6.4,-47+1.6],[0,0,0],[1,1.2,1]).a(new on(.05,.5,8),"#e7c35a",[21+F,C+7.05,-47+1.6])}o.a($e(180,.2,2.5),"#a9573f",[14,cs-.13,Xn]).a($e(180,.2,2),"#565b60",[14,cs-.1,Xn]);for(let w of[-.9,.9])o.a($e(180,.01,.06),"#eef0ee",[14,cs+.004,Xn+w]);for(let w=-70;w<100;w+=3)o.a($e(1.2,.01,.06),"#eef0ee",[w,cs+.004,Xn]);let m=[],p=[],v=-18.2,T=Mt(v);for(let w=-58;w<98;w+=12.5){if(w>-9){o.a(jt(.07,.12,6.4,8),"#b9bab4",[w,T+3.2,v]).a($e(1.5,.1,.1),"#8d9197",[w,T+6.05,v]);for(let C of[-.6,0,.6])o.a(jt(.04,.05,.16,8),"#7a3f2a",[w+C,T+6.18,v]);for(let C of[0,1,2])for(let N=0;N<10;N++){let P=F=>[w+12.5*F,T+6.26-C*.24-Math.sin(F*Math.PI)*.42,v+(C-1)*.18];m.push(...P(N/10),...P((N+1)/10))}}let b=w+6.2;o.a(jt(.045,.065,3.5,8),"#e9ecef",[b,T+1.75,v]).a($e(.7,.05,.48),"#12305c",[b,T+3.62,v-.05],[.4,0,0]).a($e(.07,.06,.8),"#e9ecef",[b,T+3.3,v+.4]),p.push($e(.2,.06,.42).translate(b,T+3.26,v+.78))}i.add(new yr(new gt().setAttribute("position",new Ke(m,3)),new xi({color:"#2b3036",transparent:!0,opacity:.75})));let M=new et({color:"#fff",emissive:"#dff1ff",emissiveIntensity:0});i.add(new We(Qt(p),M)),a.push((w,b,C)=>M.emissiveIntensity=C*5);{let P="#d5d3ca",F=V=>1+Math.sin(V*Math.PI)*1.9;for(let V=0;V<18;V++){let $=V/18,k=(V+1)/18,D=-23.4+(-46- -23.4)*$,G=-23.4+(-46- -23.4)*k,ee=F($),q=F(k),te=Math.hypot(D-G,q-ee),xe=Math.atan2(q-ee,D-G);o.a($e(3.2,.28,te+.05),P,[84,(ee+q)/2,(D+G)/2],[xe,0,0]);for(let Z of[-1.5,1.5])o.a($e(.1,.1,te+.05),"#ffffff",[84+Z,(ee+q)/2+.85,(D+G)/2],[xe,0,0]).a($e(.13,.85,.13),V%2?"#ffffff":"#c0392b",[84+Z,ee+.5,D])}for(let V of[.22,.5,.78])for(let $ of[-1.1,1.1])o.a(jt(.24,.28,F(V)+1,12),P,[84+$,(F(V)-1)/2,-23.4+(-46- -23.4)*V])}{let C=Mt(-50),N=13;for(let F=0;F<9;F++){let V=.95-F*.085,$=V-.085,k=C+F*N/9,D=F%2?"#f8f9fa":"#d6342c";for(let[G,ee]of[[1,1],[1,-1],[-1,1],[-1,-1]])o.a($e(.09,N/9+.03,.09),D,[45+G*(V+$)/2,k+N/18,-50+ee*(V+$)/2]);for(let G of[1,-1])o.a($e(.05,Math.hypot(N/9,V*2),.05),D,[45,k+N/18,-50+V],[0,0,G*Math.atan2(V*2,N/9)]);o.a($e(V*2,.06,.06),D,[45,k,-50+V])}for(let F of[-.5,0,.5])o.a($e(.16,1.1,.12),"#fff",[45+F,C+N-.2,-50+.4]);o.a(jt(.4,.4,.12,16),"#fff",[45-.4,C+N-2,-50+.7],[Math.PI/2,0,0]);let P=new We(new it(.12,10,8),new an({color:"#ff3b30"}));P.position.set(45,C+N+.5,-50),i.add(P),a.push((F,V,$)=>P.material.color.setRGB(.5+(Math.sin(F*3)>0?3.5*$+.5:0),.06,.05))}for(let[w,b]of[[7.9,-18.9],[36,-18.9],[48.6,-18.9]]){let C=Mt(b);o.a($e(1.3,.12,1.1),"#c9c7bd",[w,C+.06,b]).a(jt(.07,.07,.95,10),"#2f6d8c",[w,C+.6,b]).a(jt(.1,.1,.22,10),"#2f6d8c",[w,C+1.1,b]).a($e(.3,.07,.07),"#2f6d8c",[w+.2,C+.92,b]).a($e(.75,.05,.05),"#22313a",[w-.3,C+1.32,b],[0,0,.35])}{let w=new We(o.geo(),c);w.castShadow=w.receiveShadow=!0,i.add(w);let b=new We(Qt(l.map(C=>C.toNonIndexed())),s);i.add(b)}let I=(w,b,C)=>((w-b+C)%(2*C)+2*C)%(2*C)-C+b,S=(w,b,C)=>C.map(([N,P])=>{let F=new We(mn().a(jt(b,b,.1,18),"#1b1d20",[0,0,0],[Math.PI/2,0,0]).a(jt(b*.5,b*.5,.12,10),"#ced4da",[0,0,0],[Math.PI/2,0,0]).a($e(b*1.1,.05,.14),"#868e96").geo(),c);return F.position.set(N,b,P),w.add(F),F}),x=(w,b,C,N,P,F,V=36)=>{w.traverse($=>{$.isMesh&&($.castShadow=!0)}),i.add(w),P<0&&(w.rotation.y=Math.PI),a.push(($,k)=>{w.position.set(I(N+$*P,k,V),cs+Math.abs(Math.sin($*9+N))*.012,F),C.forEach(D=>D.rotation.z=-$*Math.abs(P)/b)})},E=(w,b,C,N)=>{let P=new dt,F=mn();F.a($e(2.1,.16,1),w,[-.1,.4,0]).a($e(.12,.62,.92),w,[.9,.75,0],[0,0,.25]).a($e(.06,.5,.84),"#bfe3f2",[.78,1.28,0],[0,0,.25]).a($e(2.1,.09,1.1),w,[-.2,1.72,0]).a($e(2,.05,1),"#f8f9fa",[-.2,1.79,0]);for(let V of[-1.1,-.2,.6])for(let $ of[-.48,.48])F.a($e(.05,1.25,.05),"#e9ecef",[V,1.1,$]);F.a($e(.5,.3,.9),"#8a1c1c",[-.8,.66,0]).a($e(.1,.5,.9),"#8a1c1c",[-1.08,.95,0]).a($e(.4,.28,.9),"#8a1c1c",[.15,.66,0]).a(new it(.09,10,8),"#fff6c9",[1,.72,.3]).a(new it(.09,10,8),"#fff6c9",[1,.72,-.3]);for(let[V,$,k]of[[.3,"#1971c2",0],[-.72,"#c2255c",.22],[-.72,"#f2f2ec",-.22]])F.a(new xt(.15,.3,6,10),$,[V,1,k]).a(new it(.12,12,10),"#a9683f",[V+.02,1.4,k]).a(new it(.127,12,8,0,6.3,0,1.5),"#17140f",[V,1.42,k]);P.add(new We(F.geo(),c)),x(P,.27,S(P,.27,[[.8,0],[-.75,.5],[-.75,-.5]]),b,C,N)};E("#1c7ed6",8,2.3,Xn+.48),E("#e8590c",-22,2.3,Xn+.48),E("#2f9e44",26,-2.1,Xn-.48);{let w=new dt,b=mn();b.a($e(.75,.24,.24),"#c92a2a",[.05,.72,0]).a($e(.6,.1,.26),"#212529",[-.38,.84,0]).a($e(.42,.34,.2),"#495057",[0,.44,0]).a(jt(.03,.03,.7,8),"#ced4da",[.56,.62,0],[0,0,.4]).a($e(.05,.05,.6),"#212529",[.42,1.05,0]).a(new xt(.16,.36,6,12),"#f1f3f5",[-.18,1.22,0],[0,0,-.3]).a(new it(.17,16,12),"#1864ab",[-.02,1.66,0]).a($e(.06,.1,.22),"#0b1a26",[.13,1.66,0]);for(let C of[-.16,.16])b.a(new xt(.065,.42,5,8),"#343a40",[.04,.78,C],[0,0,1.1]).a(new xt(.05,.4,5,8),"#f1f3f5",[.16,1.22,C],[0,0,1.1]);w.add(new We(b.geo(),c)),x(w,.31,S(w,.31,[[.66,0],[-.62,0]]),44,-4.4,Xn-.45,34)}for(let w of r.filter(b=>b[2]>-14&&b[4]==3)){let b=new dt,C=mn(),N=-14.65,P=Mt(N)+.06;C.a($e(.8,.34,.42),"#d6342c",[.2,.68,0]).a($e(.34,.3,.46),"#343a40",[.55,.6,0]).a(jt(.05,.05,.5,8),"#343a40",[.3,1.05,.1]).a($e(.3,.12,.8),"#868e96",[-.4,.28,0]);for(let D of[-.22,.22])C.a($e(1.15,.05,.05),"#343a40",[-.75,.88,D],[0,0,-.28]);b.add(new We(C.geo(),c));let F=S(b,.38,[[.1,.38],[.1,-.38]]),V=n(0,0,{top:"#f2a71b",leg:"#3b4a63",walk:1},1,Math.PI/2);b.add(V.g),V.fix(-1.6,0,0),b.traverse(D=>{D.isMesh&&(D.castShadow=!0)}),i.add(b);let $=w[0]+2.2,k=w[1]-w[0]-3.4;a.push(D=>{let G=D*.5/k+$,ee=G%2,q=ee<1?ee:2-ee,te=Math.sin(Math.min(1,Math.min(Math.abs(ee-1),ee,2-ee)*k*1.2)*Math.PI/2);b.position.set($+q*k,P,N+(ee<1?.25:-.35)),b.rotation.y=ee<1?(ee*k<.8?Math.PI*(1-te):0)*(ee<.5?1:0):Math.PI*((ee-1)*k<.8?te:1),F.forEach(xe=>xe.rotation.z=-D*1.3),V.stride(D*2.6,.5),V.fix(-1.6,Math.abs(Math.sin(D*2.6))*.03,0)})}return a}var Cl=(i,e,t)=>(t=Math.min(1,Math.max(0,(t-i)/(e-i))),t*t*(3-2*t)),Mt=i=>Cl(-13,-23,i)*.75-(Cl(-25.2,-26.6,i)-Cl(-42,-44,i))*.95+Cl(-44,-85,i)*3,fa=.38,nd=()=>Ot(256,256,(i,e)=>{let t=In(3);for(let n=0;n<74;n++){let s=t()*6.283,r=Math.sqrt(t())*88,a=128+Math.cos(s)*r,o=128+Math.sin(s)*r,l=17+t()*14,c=s+(t()-.5)*1.7,h=.62+t()*.38;i.save(),i.translate(a,o),i.rotate(c);let u=i.createLinearGradient(0,-l*.4,0,l*.4);u.addColorStop(0,`rgb(${205*h},${235*h},${150*h})`),u.addColorStop(1,`rgb(${130*h},${175*h},${95*h})`),i.fillStyle=u,i.beginPath(),i.moveTo(-l,0),i.quadraticCurveTo(0,-l*.62,l,0),i.quadraticCurveTo(0,l*.62,-l,0),i.fill(),i.strokeStyle=`rgba(235,250,190,${.35*h})`,i.lineWidth=1.3,i.beginPath(),i.moveTo(-l,0),i.lineTo(l,0),i.stroke(),i.restore()}}),Il=(i,e,t,n={},s="")=>{let r=new et({map:i,alphaTest:.36,side:yt,roughness:.72,...n});return r.onBeforeCompile=a=>{a.uniforms.uT=e,a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;attribute vec3 aN;`).replace("#include <defaultnormal_vertex>",`#include <defaultnormal_vertex>
transformedNormal=normalize(normalMatrix*aN);`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 w=instanceMatrix[3].xyz;transformed.x+=sin(uT*1.6+w.x*.8+w.y+uv.y*2.)*${t};transformed.y+=cos(uT*1.2+w.x+w.z)*${t}*.5;${s}}`),a.fragmentShader=a.fragmentShader.replace("#include <normal_fragment_begin>",ut.normal_fragment_begin.replace("gl_FrontFacing ? 1.0 : - 1.0","1.0"))},r};function Pl(i,e,t,n,s,r,{cast:a=!1,tint:o=()=>[.27,.5,.5]}={}){let l=t.length*n,c=new vt(1,1),h=new Float32Array(l*3),u=new gi(c,e,l),f=new Tt,d=new qe,g=new O,_=0;return t.forEach((m,p)=>{for(let v=0;v<n;v++,_++){let T=1-2*(v+.5)/n,M=v*2.39996+p,I=Math.sqrt(1-T*T);g.set(I*Math.cos(M),T,I*Math.sin(M));let S=m[3]*(.72+r()*.3);f.position.set(m[0]+g.x*S,m[1]+g.y*S*.86,m[2]+g.z*S),f.rotation.set((r()-.5)*1.1,(r()-.5)*1.5,r()*6.3),f.scale.setScalar(s*m[3]*(.75+r()*.5)),f.updateMatrix(),u.setMatrixAt(_,f.matrix),g.y+=.35,g.normalize(),h.set([g.x,g.y,g.z],_*3);let x=o(p,r);d.setHSL(x[0]+r()*.03,x[1],x[2]*(.66+.34*(T+1)/2+r()*.16)),u.setColorAt(_,d)}}),c.setAttribute("aN",new ti(h,3)),u.castShadow=a,u.receiveShadow=a,u.frustumCulled=!1,a&&(u.customDepthMaterial=new _i({depthPacking:ta,map:e.map,alphaTest:.4,side:yt})),i.add(u),u}function id(i,e,t,n,{inst:s,who:r,lit:a,leaf:o,bark:l}){let c=In(77),h=[],u=(H,J={})=>new et({color:H,roughness:.9,...J}),f=new Map,d=new Tt,g=-72,_=100;{let H=new vt(300,130,60,130).rotateX(-Math.PI/2).translate(30,0,-25),J=H.attributes.position;for(let ue=0;ue<J.count;ue++){let j=J.getZ(ue);J.setY(ue,-.03+Mt(j+(j<-24.5&&j>-46?Math.sin(J.getX(ue)*.16)*1.1:0)))}H.computeVertexNormals();let Q=new We(H,new et({...Xt(e.soil,110,48)}));Q.receiveShadow=!0,i.add(Q)}let m=oa(31,6,3),p=bn(t?128:256,{height:(H,J)=>m(H,J*2)+.4*m(J,H),strength:5}).normalMap;p.repeat.set(46,7);let v=new et({color:"#2f7183",roughness:.07,metalness:.12,normalMap:p,normalScale:new Te(.32,.32),envMapIntensity:.85});{let H=new We(new vt(300,20).rotateX(-Math.PI/2),v);H.position.set(30,fa,-34.3),i.add(H),h.push(J=>p.offset.set(J*.02,J*.012))}let T=Ot(128,128,(H,J)=>{let Q=In(8);for(let ue=0;ue<46;ue++){let j=64+(Q()-.5)*52,z=(j-64)*1.1+(Q()-.5)*22,ie=70+Q()*50,re=.6+Q()*.4;if(H.strokeStyle=`rgb(${225*re},${240*re},${165*re})`,H.lineWidth=2.6,H.beginPath(),H.moveTo(j,128),H.quadraticCurveTo(j,128-ie*.6,j+z,128-ie),H.stroke(),ue%3==0){H.fillStyle=`rgb(${255*re},${225*re},${140*re})`;for(let me=0;me<5;me++)H.beginPath(),H.ellipse(j+z+me*2*Math.sign(z),128-ie+me*4,2,3.4,0,0,7),H.fill()}}}),M=[],I=[],S=new et({color:"#6f8f8a",roughness:.07,metalness:.3,normalMap:p,normalScale:new Te(.07,.07)}),x=new et({...Xt(e.soil,6,1),color:"#d8c79a"}),E=[[-13.6,-15.5],[-18,-20.6],[-20.6,-24.4]];for(let H=0;H<3;H++)for(let J=g-H%2*4,Q=0;J<_;Q++){let ue=8+(Q*7+H*5)%5*1.3,j=(Q*3+H*5+(Q>>1))%7,z=j<3?0:j<5?1:2;I.push([J,J+ue,E[H][0],E[H][1],H==0&&z==2?3:z]),J+=ue}let w=(H,J,Q,ue,j,z=0,ie=1,re)=>{J=J.index?J.toNonIndexed():J;for(let me in J.attributes)["position","normal","uv"].includes(me)||J.deleteAttribute(me);d.position.set(Q,ue,j),d.rotation.set(0,z,0),d.scale.setScalar(ie),d.updateMatrix(),J.applyMatrix4(d.matrix),f.has(H)||f.set(H,[]),f.get(H).push(J)},b=[[-16,3.4],[11.4,2.9],[22.4,5.6],[39.8,3.4],[52.8,3.7],[64,3.5]],C=(H,J)=>N.some(Q=>Math.abs(H-Q[0])<Q[3]*3.6&&Math.abs(J-Q[1])<Q[3]*3.3)||J<-17.9&&b.some(Q=>Math.abs(H-Q[0])<Q[1]),N=[[-7.6,-21,0,.95],[4.7,-21.2,0,.95],[33,-21,0,.95],[58.6,-21.2,0,.9],[71,-20.8,0,.95],[11,-46.6,0,1.05],[-9,-46.6,0,1],[44,-46.5,0,1],[62,-46.7,0,1.05],[-30,-46.5,0,1]];for(let[H,J,Q,ue,j]of I){let z=(Q+ue)/2;w(x,new ht(.38,.34,Q-ue),H,Mt(z)+.03,z),w(x,new ht(J-H,.34,.34),(H+J)/2,Mt(Q)+.03,Q),j>=2&&!C((H+J)/2,z)&&w(S,new vt(J-H,Q-ue).rotateX(-Math.PI/2).rotateX(Math.atan2(Mt(ue)-Mt(Q),Q-ue)),(H+J)/2,Mt(z)+.07,z);let ie=j==2?.95:t?.62:.42,re=j==2?.95:t?.7:.5;if(j<3)for(let me=Q-.4;me>ue+.3;me-=re)for(let be=H+.35;be<J-.25;be+=ie)C(be,me)||M.push([be+(c()-.5)*.12,me+(c()-.5)*.1,j])}{let H=new vt(1,1).translate(0,.5,0),J=new Float32Array(M.length*3);M.forEach((Q,ue)=>J.set([(c()-.5)*.3,1,.35],ue*3)),H.setAttribute("aN",new ti(J,3)),s(H,Il(T,n,".05*position.y",{alphaTest:.3},"float q=smoothstep(.1,1.,sin(uT*1.15-w.x*.33+w.z*.28+sin(w.x*.11+uT*.3)*1.6));transformed.x+=q*.3*position.y*position.y;transformed.y-=q*.1*position.y;vColor.rgb*=1.+q*.38*position.y;"),M.length,(Q,ue,j)=>{let[z,ie,re]=M[Q],me=re==2?.45:re==1?.86:.74;return ue.position.set(z,Mt(ie)-.02,ie),ue.rotation.y=(c()-.5)*.7,ue.scale.set(re==2?.5:.85,me*(.85+c()*.3),1),re==1?j.setHSL(.125+c()*.02,.72,.42+c()*.1):re==2?j.setHSL(.25,.62,.42):j.setHSL(.235+c()*.03,.62,.34+c()*.09),1},!1)}let P=bn(t?128:256,{height:(H,J)=>m(H*4,J*.5)+m(H*2.5,J*.3)*.6,color:(H,J,Q)=>{let ue=.62+Q*.45;return[.86*ue,.69*ue,.38*ue].map(j=>Math.min(1,j))},strength:5}),F=new et({...Xt(P,1,1)}),V=["#3f7fc0","#c0473a","#3f9a6d","#c9d1d5"].map(H=>new et({...Xt(e.tin,1,1),color:H,metalness:.55})),$=["#f3dfb4","#bfe0e6","#f0c3ae"].map(H=>new et({...Xt(e.plaster,1,1),color:H})),k=u("#5b3a22"),D=u("#c3a860"),G=u("#fbfaf4"),ee=u("#d8d3c6");for(let[H,J,Q,ue]of N){let j=Mt(J)+.1,z=N.findIndex(we=>we[0]==H),ie=(z*7%5-2)*.09,re=(we,L,fe,Me,se)=>{L=L.index?L.toNonIndexed():L,L.translate(fe,Me,se),w(we,L,H,j,J,ie,ue)},me=Q?F:V[z%4];re(ee,new st(3.4,3.7,.22,26),0,0,1.1),re($[z%3],new ht(4.4,2.1,2.8),0,1.1,0),re(ee,new ht(4.9,.28,4.1),0,.18,.5);let be=Q?1.55:1.15,De=Q?.3:.07,U=Math.hypot(2.15,be)+.25,W=Math.atan2(be,2.15);for(let we of[-1,1]){let L=new ht(5.5,De,U,14,1,6);if(Q){let fe=L.attributes.position;for(let Me=0;Me<fe.count;Me++)fe.setY(Me,fe.getY(Me)+Math.sin(fe.getX(Me)*3+fe.getZ(Me)*4)*.035-Math.abs(fe.getX(Me))*.03)}L.translate(0,0,U/2-.06).rotateX(W),we<0&&L.rotateY(Math.PI),re(me,L,0,2.12+be,.25)}let Y=new $t([new Te(-1.5,0),new Te(1.5,0),new Te(0,be*.8)]);for(let we of[-1,1])re($[z%3],new kn(Y,{depth:.1,bevelEnabled:!1}).rotateY(Math.PI/2),we*2.1-.05,2.12,.05);re(k,new ht(.95,1.65,.06),-.3,1.05,1.42),re(a,new ht(.55,.55,.05),1.25,1.35,1.42),re(k,new ht(.7,.07,.08),1.25,1.35,1.44),re(k,new ht(.07,.7,.08),1.25,1.35,1.44);for(let we of[-2.1,-.95,.95,2.1])re(G,new ht(.13,1.9,.13),we,1.15,2.3)}let q=()=>new Fi([[0,0],[1.15,0],[1.35,.5],[1.25,1.15],[.8,1.9],[.25,2.45],[0,2.55]].map(H=>new Te(...H)),28);for(let[H,J,Q]of[[-11.8,-20.3,.85],[8.2,-22.6,.7],[28,-21,.9],[44.4,-21.8,.85],[48,-21.6,.8],[14,-45.6,1.1],[44,-45.6,1.1],[-20.5,-21,.85]])w(F,q(),H,Mt(J),J,0,Q),w(D,new st(.04,.04,.7,6),H,Mt(J)+2.7*Q,J);let te=new et({vertexColors:!0,side:yt,roughness:.8}),xe=[];te.onBeforeCompile=H=>{H.uniforms.uT=n,H.vertexShader=H.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{float h=clamp(2.6-position.y,0.,1.5);transformed.z+=sin(uT*2.6+position.x*3.+position.y*2.)*.16*h+h*h*.1;}`)};for(let[H,J]of[[1.2,-18.9],[29.6,-18.9],[67.6,-18.9]]){let Q=Mt(J);for(let ue of[-1.8,1.8])w(D,new st(.035,.045,2,6),H+ue,Q+1,J);w(D,new st(.012,.012,3.6,4).rotateZ(Math.PI/2),H,Q+1.85,J),["#d6336c","#f2a71b","#1d7fc4"].forEach((ue,j)=>{let z=new vt(.95,1.35,10,6).toNonIndexed(),ie=z.attributes.position,re=new qe(ue),me=new qe("#ffe7a8"),be=new Float32Array(ie.count*3);for(let De=0;De<ie.count;De++){ie.setZ(De,Math.sin(ie.getX(De)*9+j)*.07*(1-ie.getY(De)));let U=ie.getY(De)<-.44?me:re;be.set([U.r,U.g,U.b],De*3)}z.setAttribute("color",new At(be,3)),z.computeVertexNormals(),xe.push(z.translate(H-1.1+j*1.1,Q+1.17,J))})}i.add(new We(Qt(xe),te));for(let[H,J]of f){let Q=new We(Qt(J),H);Q.castShadow=Q.receiveShadow=!t,i.add(Q)}{let H=[];for(let[j,z]of[[-12.8,-22.6],[.2,-22.8],[29.6,-23],[36,-22.9],[45.8,-23],[52,-22.6],[60,-23],[66.5,-22.4],[5,-45.4],[26,-45.5],[62,-45.4],[35,-45.3]])for(let ie=0;ie<3;ie++)H.push([j+(ie-1)*.8,(z>-30?-24.1:z)+ie%2*.5,.8+c()*.35]);s(new st(.09,.15,2,8).translate(0,1,0),u("#93a860"),H.length,(j,z)=>{let ie=H[j];z.position.set(ie[0],Mt(ie[1]),ie[1]),z.scale.setScalar(ie[2])});let J=new vt(2.1,.62,12,4).rotateX(-Math.PI/2),Q=J.attributes.position;for(let j=0;j<Q.count;j++){let z=Q.getX(j)+1.05,ie=Q.getZ(j),re=Math.sin(Math.min(1,z/2.1*.9+.1)*Math.PI)**.6;Q.setXYZ(j,z*.9,.95*Math.sin(z*1.5)-z*z*.24-Math.abs(ie)*.35,ie*re)}J.computeVertexNormals();let ue=u("#fff",{side:yt,roughness:.45});ue.onBeforeCompile=j=>{j.uniforms.uT=n,j.vertexShader=j.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=sin(uT*1.5+instanceMatrix[3].x*2.+position.x)*.06*position.x;`)},s(J,ue,H.length*8,(j,z,ie)=>{let re=H[j>>3],me=j%8;return z.position.set(re[0],Mt(re[1])+1.95*re[2],re[1]),z.rotation.set(0,me*2.4+re[0],.25+me%3*.17),z.rotation.order="YXZ",z.scale.setScalar(re[2]*(.85+c()*.3)),ie.setHSL(.235+c()*.03,.62,.33+c()*.12),1})}{let H=[[-4.5,-47.5],[16,-47.5],[30.5,-47.5],[50,-47.8],[78,-47.5]],J=t?9:16,Q=new Gn([[0,0,0],[.15,2.6,0],[.7,5,0],[2,6.9,0]].map(j=>new O(...j)));s(new Vn(Q,12,.045,6),u("#8d9c4a",{roughness:.5}),H.length*J,(j,z)=>{let ie=H[j/J|0];z.position.set(ie[0]+(c()-.5)*1.5,Mt(ie[1]),ie[1]+(c()-.5)*1.2),z.rotation.y=c()*6.3,z.scale.setScalar(.66+c()*.16)},!1);let ue=[];for(let j of H)for(let z=0;z<5;z++)ue.push([j[0]+Math.cos(z*1.26)*1.5,Mt(j[1])+4.1+z%2*.9,j[1]+Math.sin(z*1.26)*1,1.15]);Pl(i,o,ue,t?16:34,.7,c,{tint:()=>[.21,.5,.44]})}{let H=[];for(let J=0;J<(t?54:84);J++){let Q=J%3,ue=-85+J*(t?3.9:2.5)+c()*2,j=-51-Q*7-c()*3,z=1.5+c()*1.1;H.push([ue,Mt(j)+1.9*z,j,1.45*z]),H.push([ue+1.2*z,Mt(j)+1.3*z,j+.5,1.05*z])}Pl(i,o,H,t?10:20,.95,c,{tint:J=>[.25+J*7%5*.012,.42,.36]}),s(new Ni(1,2),u("#274a26"),H.length,(J,Q)=>{let ue=H[J];Q.position.set(ue[0],ue[1],ue[2]-.2),Q.scale.set(ue[3]*.85,ue[3]*.75,ue[3]*.7)},!1)}{let H=[[-20,-47],[18.5,-46.5],[19.9,-48],[47,-46.6],[65.5,-47.5],[84,-47]];s(new st(.16,.24,7.5,9).translate(0,3.75,0),u("#5d5146"),H.length,(Q,ue)=>ue.position.set(H[Q][0],Mt(H[Q][1]),H[Q][1]),!1);let J=new $t;J.moveTo(0,0);for(let Q=0;Q<=18;Q++){let ue=-1.25+Q/18*2.5,j=Q%2?1.5:1.05;J.lineTo(Math.sin(ue)*j,Math.cos(ue)*j)}J.lineTo(0,0),s(new Bi(J),u("#fff",{side:yt}),H.length*26,(Q,ue,j)=>{let z=H[Q/26|0],ie=Q%26;return ue.position.set(z[0],Mt(z[1])+7.5,z[1]),ue.rotation.set(c()*6.3,c()*6.3,c()*6.3),j.setHSL(.25,.42,.25+c()*.12),1},!1)}{let H=Ot(128,256,j=>{let z=In(4);for(let ie=0;ie<9;ie++){let re=64+(z()-.5)*30,me=(z()-.5)*70,be=150+z()*80;j.strokeStyle="#9db06a",j.lineWidth=2.5,j.beginPath(),j.moveTo(re,256),j.quadraticCurveTo(re,256-be*.6,re+me,256-be),j.stroke();for(let De=0;De<60;De++){let U=De/60;j.strokeStyle=`rgba(255,250,${238-U*18|0},.95)`,j.lineWidth=2.2;let W=re+me-me*.35*U,Y=256-be+U*68;j.beginPath(),j.moveTo(W,Y),j.lineTo(W+(z()-.5)*24*Math.sin(U*3),Y+9),j.stroke()}}}),J=t?130:300,Q=new vt(.8,1.6).translate(0,.8,0),ue=new Float32Array(J*3).map((j,z)=>[0,.9,.45][z%3]);Q.setAttribute("aN",new ti(ue,3)),s(Q,Il(H,n,".07*position.y",{alphaTest:.25}),J,(j,z)=>{let ie;do ie=-50+c()*140;while(Math.sin(ie*.55)+Math.sin(ie*.23+1)<.55);let re=Math.sin(ie*.55)+Math.sin(ie*.23+1),me=j%2?-24.9-c()*.9:-43.4-c()*1.2;z.position.set(ie,Mt(me)-.1,me),z.rotation.y=(c()-.5)*.8,z.scale.setScalar(j%2?.5+c()*.3:.9+c()*.5)},!1)}let Z=()=>{let H=new ht(7,.62,1.3,36,2,8),J=H.attributes.position;for(let Q=0;Q<J.count;Q++){let ue=J.getX(Q)/3.5,j=J.getY(Q),z=1-Math.abs(ue)**2.6*.94;J.setZ(Q,J.getZ(Q)*z*(j<0?.62:1)),J.setY(Q,j+ue*ue*.78+Math.abs(ue)**6*.5)}return H.computeVertexNormals(),H},he=u("#3b2618",{roughness:.6,normalMap:e.bark.normalMap}),de=new et({...Xt(P,3,2),side:yt,color:"#d9b98a"}),ye=[];for(let[H,J,Q,ue]of[[8,-31,1,.3],[24,-36.5,0,-.2],[37.5,-31.5,2,.26],[53,-34,0,-.24],[68,-31,1,.28],[-9,-33.5,2,.3]]){let j=new dt,z=(re,me,be,De,U)=>{let W=new We(re,me);return W.position.set(be,De,U),j.add(W),W};if(z(Z(),he,0,.2,0),z(new ht(4.6,.05,.95),D,0,.42,0),z(new st(.72,.72,2.2,20,1,!0,-Math.PI/2,Math.PI).rotateZ(Math.PI/2).rotateX(0),de,Q?-1.1:0,.45,0).rotation.x=0,Q){z(new st(.045,.06,4.9,8),D,.9,2.7,0);let re=new vt(3.3,3.3,14,14),me=re.attributes.position;for(let De=0;De<me.count;De++){let U=me.getX(De)/1.45,W=me.getY(De)/1.55;me.setX(De,me.getX(De)*(1-.19*(W+1))+(W+1)*.16),me.setY(De,me.getY(De)-(1-U*U)*(W<0?-.22:0)*-W),me.setZ(De,(1-U*U)*(1-W*W*.55)*.8+.05*Math.sin(U*9))}re.computeVertexNormals();let be=Ot(256,256,De=>{let U=In(H+50|0);De.fillStyle=Q==2?"#e8dcc0":"#c2542c",De.fillRect(0,0,256,256);for(let W=0;W<9;W++)De.fillStyle=Q==2?["#cdb98e","#b9683a","#d8c9a4"][W%3]:["#d98a3a","#a23f22","#e0b070"][W%3],De.fillRect(U()*210,U()*210,26+U()*34,24+U()*34);De.strokeStyle="#0002",De.lineWidth=2;for(let W=1;W<6;W++)De.beginPath(),De.moveTo(W*43,0),De.lineTo(W*43,256),De.stroke()});z(re,new et({map:be,side:yt,roughness:.9}),.9,3.15,.05).rotation.y=.45,z(new st(.035,.035,2.3,6).rotateZ(Math.PI/2),D,1.15,4.82,.05).rotation.y=.45}let ie=r(0,0,{top:Q?"#e9e3d2":"#2f7a5a",lungi:"#3b5fa0",hat:!Q,row:1},.95,1.2);j.add(ie.g),ie.fix(-2.5,.5,0),j.position.set(H,fa,J),ue<0&&(j.rotation.y=Math.PI),i.add(j),ye.push([j,H,ue,c()*9])}h.push(H=>ye.forEach(([J,Q,ue,j])=>{let z=(((ue<0?244-Q-44:Q+44)+Math.abs(ue)*H)%244+244)%244,ie=Math.min(1,Math.min(z,Math.abs(z-122),244-z)/3);J.position.x=-44+(z<122?z:244-z),J.rotation.y=z<122?z<61?(1-ie)*Math.PI/2:-(1-ie)*Math.PI/2:Math.PI+(z<183?(1-ie)*Math.PI/2:-(1-ie)*Math.PI/2),J.position.y=fa+Math.sin(H*.9+j)*.05,J.rotation.z=Math.sin(H*.7+j)*.02}));let pe=(H,J,Q,ue,j)=>{let z=[],ie=[],re=[],De=z,U=(K,Re,Le,Ce,R,y=0,ne=0,Ae=1,_e=1,Se=1)=>{De==ie&&(Le-=.62,Ce-=1.2),De==re&&(Le+=.84,Ce-=1.2),d.position.set(Le,Ce,R),d.rotation.set(y,0,ne),d.scale.set(Ae,_e,Se),d.updateMatrix(),K=(K.index?K.toNonIndexed():K).applyMatrix4(d.matrix);let Ee=new qe(Re),le=new Float32Array(K.attributes.position.count*3);for(let oe=0;oe<le.length;oe+=3)le.set([Ee.r,Ee.g,Ee.b],oe);K.setAttribute("color",new At(le,3)),K.deleteAttribute("uv"),De.push(K)},W="#2a201a",Y=j?.45:1.45,we=j?1.25:1.15;U(new xt(.36,.95,8,18),Q,0,1.05,0,0,Math.PI/2,1,1,.86),U(new it(.24,16,12),Q,.45,1.4,0,0,0,1.1,.8,.7),De=ie,U(new xt(.17,.5,6,12),Q,.9,j?.85:1.25,0,0,j?.75:-.85),U(new xt(.14,.28,6,12),Q,we,Y,0,0,j?.35:1.2),U(new it(.11,12,10),W,we+(j?.06:.24),Y-(j?.22:.1),0);for(let K of[-1,1]){De=ie,U(new on(.035,.22,7),"#e8dcc0",we-.08,Y+.24,K*.1,K*.4,0),U(new it(.09,10,8),Q,we-.12,Y+.1,K*.2,0,0,.5,.6,1.2),De=z;for(let Re of[-.52,.5])U(new st(.085,.06,.8,9),Q,Re,.42,K*.19),U(new st(.065,.07,.09,9),W,Re,.045,K*.19)}De=re,U(new st(.022,.015,.75,6),Q,-.87,.85,0,0,-.12),U(new it(.05,8,6),W,-.92,.45,0);let L=u("#fff",{vertexColors:!0,roughness:.8}),fe=new We(Qt(z),L),Me=new We(Qt(ie),L),se=new We(Qt(re),L);return Me.position.set(.62,1.2,0),se.position.set(-.84,1.2,0),Me.castShadow=!0,fe.add(Me,se),h.push(K=>{let Re=K+H;se.rotation.x=Math.sin(Re*2.1)*.5*(Math.sin(Re*.5)>-.2?1:.15),Me.rotation.z=j?Math.sin(Re*1.9)*.05+Math.max(0,Math.sin(Re*.27)-.75)*2.6:Math.sin(Re*.7)*.09,Me.rotation.y=Math.sin(Re*.43)*.3}),fe.position.set(H,Mt(J)+.05,J),fe.rotation.y=ue,fe.castShadow=!0,i.add(fe),fe};pe(8.6,-11.6,"#a8683c",.35,1),pe(23.6,-12,"#e9e2d4",2.7,0),pe(38.4,-11.6,"#4a342a",.2,1),pe(53.8,-12,"#c79a6b",2.9,1),pe(-8.5,-12.5,"#e9e2d4",.4,1);for(let[H,J,Q,ue]of[[9.2,-15.2,{top:"#d8cdb4",lungi:"#2f6b4a",hat:1},.6],[21.4,-15.6,{top:"#b5472f",lungi:"#31456e",hat:1},-.5],[25,-18.4,{top:"#e6e0cf",lungi:"#7a3b2a",hat:1},1.2],[40.4,-15.4,{top:"#3f7fa6",lungi:"#6b2f45",hat:1},.3],[56,-15.3,{top:"#d8cdb4",lungi:"#284a7a",hat:1},-.3],[-8.5,-15,{top:"#c98a1b",lungi:"#2f6b4a",hat:1},.5],[7.1,-18.5,{top:"#c2255c",sari:1},.5],[36.9,-18.5,{top:"#2b8a3e",sari:1},-.4]])r(H,J,Q,1.02,ue).fix(H,Mt(J)+.04,J);h.push(...td(i,t,n,{who:r,lit:a,cells:I}));{let H=new gt,J=[];for(let ie of[-1,1])J.push(.12,0,0,-.16,0,0,-.05,0,ie*.34,.05,0,ie*.3,-.13,0,ie*.3,-.2,0,ie*.72);J.push(.42,.02,0,-.1,.05,0,-.1,-.04,0,-.1,.03,.03,-.1,.03,-.03,-.42,0,0),H.setAttribute("position",new Ke(J,3)),H.computeVertexNormals();let Q=u("#fff",{side:yt,emissive:"#fff",emissiveIntensity:.18});Q.onBeforeCompile=ie=>{ie.uniforms.uT=n,ie.vertexShader=ie.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed.y+=abs(position.z)*sin(uT*7.+instanceMatrix[3].z*3.)*.75;`)};let ue=11,j=s(H,Q,ue,()=>{},!1),z=new Tt;h.push((ie,re,me)=>{j.visible=me<.5;for(let be=0;be<ue;be++){let De=be%2?1:-1,U=be+1>>1;z.position.set(((re-26+ie*2.1)%60+60)%60+re-34-U*1.15,9.6+Math.sin(ie*.5+be)*.25-U*.12,-30+De*U*.95),z.scale.setScalar(1.25),z.updateMatrix(),j.setMatrixAt(be,z.matrix)}j.instanceMatrix.needsUpdate=!0})}{let H=t?26:60,J=new an({color:"#d8ff5a",transparent:!0}),Q=s(new it(.028,6,5),J,H,()=>{},!1),ue=new Tt,j=Array.from({length:H},()=>[c()*30-15,c(),c(),c()]);h.push((z,ie,re)=>{if(Q.visible=re>.35,!!Q.visible){for(let me=0;me<H;me++){let[be,De,U,W]=j[me];ue.position.set(Math.round(ie/30-be/30)*30+be+Math.sin(z*.5+De*9)*1.2,.5+U*1.9+Math.sin(z*.8+W*9)*.4,-5.4-De*9+Math.cos(z*.4+U*9)),ue.scale.setScalar(Math.max(0,Math.sin(z*1.6+W*40))*(re-.35)*2.4),ue.updateMatrix(),Q.setMatrixAt(me,ue.matrix)}Q.instanceMatrix.needsUpdate=!0}}),J.color.multiplyScalar(3.5)}return h}var $s=i=>new qe(i),dh=(i,e,t=0)=>new O(i,e,t),mn=()=>{let i=[],e=new Tt;return{a(t,n,s=[0,0,0],r=[0,0,0],a=[1,1,1]){e.position.set(...s),e.rotation.set(...r),e.scale.set(...a),e.updateMatrix(),t=(t.index?t.toNonIndexed():t).applyMatrix4(e.matrix);let o=$s(n),l=new Float32Array(t.attributes.position.count*3);for(let c=0;c<l.length;c+=3)l.set([o.r,o.g,o.b],c);return t.setAttribute("color",new At(l,3)),t.deleteAttribute("uv"),i.push(t),this},g(t){return i.push(t),this},geo:()=>Qt(i)}};function sd(i,e,t,{inst:n,who:s,hgt:r,gap:a}){let o=In(401),l=[],c=new et({vertexColors:!0,roughness:.65}),h=(q,te=i,xe=c)=>{let Z=new We(q.geo(),xe);return Z.castShadow=!0,Z.receiveShadow=!0,te.add(Z),Z},u=new Tt,f=(q,te,xe)=>((q-te+xe)%(2*xe)+2*xe)%(2*xe)-xe+te,d=e?90:190,g=new gt,_=new Float32Array(d*3),m=new Float32Array(d*2),p=new Float32Array(d*3);g.setAttribute("position",new At(_,3)),g.setAttribute("a",new At(m,2)),g.setAttribute("color",new At(p,3));let v=new Dt({transparent:!0,depthWrite:!1,uniforms:{h:{value:800},l:{value:$s("#fff")},t:{value:Ot(64,64,q=>{let te=q.createRadialGradient(32,32,0,32,32,31);te.addColorStop(0,"#fff"),te.addColorStop(.5,"#777"),te.addColorStop(1,"#000"),q.fillStyle=te,q.fillRect(0,0,64,64)})}},vertexShader:"attribute vec2 a;attribute vec3 color;uniform float h;varying float o;varying vec3 k;void main(){o=a.y;k=color;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=a.x*h*projectionMatrix[1][1]*.5/-p.z;}",fragmentShader:"uniform sampler2D t;uniform vec3 l;varying float o;varying vec3 k;void main(){gl_FragColor=vec4(k*l,texture2D(t,gl_PointCoord).r*o);}"}),T=new Mr(g,v);T.frustumCulled=!1,T.renderOrder=5,i.add(T);let M=Array.from({length:d},()=>({l:0,m:1})),I=0,S=(q,te,xe,Z,he,de,ye,pe,H,J,Q)=>{Object.assign(M[I=(I+1)%d],{x:q,y:te,z:xe,vx:Z,vy:he,vz:de,l:ye,m:ye,s:pe,g:H,o:J,c:Q})},x=[[-7.6,-21],[4.7,-21.2],[33,-21],[58.6,-21.2],[71,-20.8]],E=$s("#b9a486"),w=$s("#d9dde0"),b=$s("#aeb4b8"),C=0,N=0,P=0,F=0;l.push((q,te,xe,Z=0)=>{let he=Math.min(.05,Math.max(0,q-F));if(F=q,C+=he,N+=he*Math.abs(Z),P+=he,C>(e?.5:.24)){C=0;let de=x[o()*x.length|0];S(de[0]+1.2,Mt(de[1])+3.5,de[1]-.3,.25+o()*.2,.62,.02,7,.55,.34,.3,w)}N>.55&&Math.abs(Z)>2.5&&(N=0,S(te-1-Math.random()*.3,.1+r(te),(Math.random()-.5)*1.3,Z*.1,.35+Math.random()*.3,(Math.random()-.5)*.5,1.3,.3,1.1,.2,E)),P>.3&&Math.abs(Z)<2.5&&(P=0,S(te-1.55,.36,-.27,-.5,.22,0,1.3,.07,.34,.26,b));for(let de=0;de<d;de++){let ye=M[de];if(ye.l>0){ye.l-=he,ye.x+=ye.vx*he,ye.y+=ye.vy*he,ye.z+=ye.vz*he;let pe=1-ye.l/ye.m;_.set([ye.x,ye.y,ye.z],de*3),m[de*2]=ye.s+ye.g*pe*ye.m,m[de*2+1]=ye.o*Math.min(1,pe*6)*(1-pe)*(1-xe*.45),p.set([ye.c.r,ye.c.g,ye.c.b],de*3)}else m[de*2+1]=0}for(let de of["position","a","color"])g.attributes[de].needsUpdate=!0;v.uniforms.l.value.setRGB(1,1,1).lerp(u.c??=$s("#1c2740"),xe)}),l.size=q=>v.uniforms.h.value=q;let V=(q,te,xe,Z,he,de=26,ye=.12)=>{let pe=s(xe,te,{...q,walk:1},he,Z>0?Math.PI/2:-Math.PI/2),H=typeof ye=="function"?ye:()=>ye;l.push((J,Q)=>{let ue=de?f(xe+J*Z,Q,de):xe;pe.fix(ue,H(ue,J)+Math.abs(Math.sin(J*Math.abs(Z)*3.1+xe))*.035,te),pe.stride(J*Math.abs(Z)*3.1+xe,Math.min(1,Math.abs(Z)*.62))})};V({top:"#e2dccb",leg:"#4b5566"},-3.35,6,.95,1.05),V({top:"#8e44ad",sari:1},-3.05,-9,-.72,1),V({top:"#ffffff",leg:"#1f4e8c",bag:"#d9482b"},-3.55,-3,1.2,.74),V({top:"#ffffff",leg:"#1f4e8c",bag:"#f2a71b"},-3.2,-4.3,1.2,.68),V({top:"#3d7f5f",lungi:"#6a4a8c",basket:1},-3.5,17,-.88,1.04),V({top:"#c2255c",sari:1,pot:1},-12.75,12,.55,1,30,()=>Mt(-12.75)+.02),V({top:"#dcd3ba",lungi:"#2f6b4a",hat:1,load:1},-12.95,-6,-.7,1,30,()=>Mt(-12.9)+.02);let $=(q,te="#22262b")=>{let xe=mn();xe.a(new vn(q,.022,6,30),te);for(let Z=0;Z<9;Z++)xe.a(new ht(.008,q*1.96,.008),"#c9d1d6",[0,0,0],[0,0,Z*Math.PI/9]);return xe},k=(q,te,xe,Z,he)=>{let de=dh(...xe).sub(dh(...te)),ye=de.length(),pe=new Rn().setFromUnitVectors(dh(0,1,0),de.clone().normalize()),H=new zn().setFromQuaternion(pe);q.a(new st(Z,Z,ye,7),he,[(te[0]+xe[0])/2,(te[1]+xe[1])/2,(te[2]+xe[2])/2],[H.x,H.y,H.z])},D=(q,te,xe,Z)=>{let he=mn();he.a(new xt(.17,.38,8,16),te,[.1,1.3,0],[0,0,-.42],[1,1,.8]),he.a(new it(.135,18,14),"#a9683f",[.38,1.76,0]),he.a(new it(.142,16,10,0,6.3,0,1.5),"#17140f",[.365,1.79,0],[0,0,.25]),Z&&he.a(new on(.33,.18,20),"#d3b06a",[.37,1.92,0]);for(let ye of[-1,1])k(he,[.2,1.5,ye*.17],[.66,1.17,ye*.2],.042,"#a9683f");h(he,q);let de=[0,1].map(ye=>{let pe=ye?.1:-.1,H=new We(new xt(.07,.36,5,9).translate(0,-.2,0),new et({color:xe,roughness:.8})),J=new We(new xt(.05,.38,5,9).translate(0,-.21,0),new et({color:"#a9683f",roughness:.8}));return H.castShadow=J.castShadow=!0,H.position.set(0,1.02,pe),J.position.set(0,-.42,0),H.add(J),q.add(H),[H,J]});return ye=>de.forEach(([pe,H],J)=>{let Q=ye+J*Math.PI,ue=.24+Math.cos(Q)*.14,j=.38+Math.sin(Q)*.14,z=ue,ie=j-1.02,re=Math.min(.83,Math.hypot(z,ie)),me=Math.atan2(z,-ie),be=Math.acos(Math.min(1,re/2/.42));pe.rotation.z=me+be,H.rotation.z=-2*be})};{let q=new dt,te=mn(),xe="#c92a2a";for(let[pe,H]of[[[.95,.34,0],[.72,1.1,0]],[[.72,.95,0],[0,.9,0]],[[.24,.4,0],[0,.95,0]],[[.24,.4,0],[.74,.9,0]],[[.24,.4,0],[-1.1,.42,0]]])k(te,pe,H,.022,"#1864ab");k(te,[.66,1.16,-.24],[.66,1.16,.24],.016,"#ced4da"),te.a(new xt(.05,.14,5,8),"#2b2b2b",[0,.97,0],[0,0,1.57]),te.a(new ht(.8,.09,.94),xe,[-1,.58,0]).a(new ht(.52,.24,.9),"#f08c00",[-1.15,.74,0]).a(new ht(.5,.1,.86),"#1c7ed6",[-1.14,.9,0]).a(new ht(.09,.5,.88),"#d6336c",[-1.45,1.12,0],[0,0,.14]);for(let pe of[-.48,.48])te.a(new ht(.62,.3,.05),"#f59f00",[-1.16,.78,pe]).a(new ht(.3,.16,.06),"#1971c2",[-1.16,.79,pe]);for(let pe=0;pe<4;pe++)te.a(new st(.66,.66,1,8,1,!0,2.75+pe*.5,.5),["#e03131","#f59f00","#2f9e44","#1971c2"][pe],[-1.02,1.3,0],[Math.PI/2,0,0]);let Z=c.clone();Z.side=yt,h(te,q,Z);let he=[[.95,0],[-1.15,.56],[-1.15,-.56]].map(([pe,H])=>{let J=h($(.34),q);return J.position.set(pe,.34,H),J}),de=D(q,"#495057","#364fc7",0),ye=s(0,0,{top:"#1098ad",sari:1},.8,Math.PI/2);q.add(ye.g),ye.fix(-1.02,.66,0),ye.g.scale.set(.66,.58,.66),i.add(q),l.push((pe,H)=>{let J=f(-11+pe*1.75,H,27),Q=r(J);q.position.set(J,Q,-1.72),q.rotation.z=(r(J+.9)-r(J-1.1))*.42,q.rotation.x=Math.sin(pe*3.4)*.012,he.forEach(ue=>ue.rotation.z=-pe*1.75/.34),de(-pe*2.9)})}{let q=new dt,te=mn();for(let[he,de]of[[[.55,.33,0],[.42,1.02,0]],[[.42,.86,0],[-.1,.86,0]],[[.14,.36,0],[-.1,.92,0]],[[.14,.36,0],[.44,.82,0]],[[.14,.36,0],[-.52,.33,0]],[[-.1,.8,0],[-.52,.33,0]]])k(te,he,de,.018,"#2b8a3e");k(te,[.5,1.1,-.22],[.5,1.1,.22],.014,"#ced4da"),te.a(new xt(.045,.13,5,8),"#222",[-.1,.95,0],[0,0,1.57]),h(te,q);let xe=[.55,-.52].map(he=>{let de=h($(.33),q);return de.position.set(he,.33,0),de}),Z=D(q,"#f1f3f5","#5f3dc4",1);q.rotation.order="YXZ",q.rotation.y=Math.PI,i.add(q),l.push((he,de)=>{let ye=f(19-he*2.5,de,34);q.position.set(ye,cs,Xn-.62),q.rotation.x=Math.sin(he*3)*.03,xe.forEach(pe=>pe.rotation.z=-he*2.5/.33),Z(-he*3.6)})}let G=(q,te,xe,Z)=>mn().a(new it(.13,14,10),q,[0,.19,0],[0,0,.15],[1.25,.95,.85]).a(new on(.075,.2,8),te,[-.17,.28,0],[0,0,.85]).a(new xt(.042,.1,5,8),q,[.13,.3,0],[0,0,-.3]).a(new it(.055,10,8),q,[.16,.39,0]).a(new it(.03,8,6),xe,[.155,.445,0],[0,0,0],[1.3,1,.4]).a(new on(.02,.07,6),Z,[.225,.385,0],[0,0,-1.57]).a(new st(.009,.009,.1,5),"#e0a030",[.02,.05,.045]).a(new st(.009,.009,.1,5),"#e0a030",[.02,.05,-.045]).geo(),ee=(q,te,xe,Z,he)=>{let de=n(q,c,te.length,()=>{});l.push(ye=>{te.forEach(([pe,H,J],Q)=>{let ue=ye*Z+Q*2.3,j=Math.sin(ue*.31+Q)*2.6+Q,z=pe+Math.sin(ue*.23+Q)*1.5,ie=H+Math.cos(ue*.19+Q*2)*.45,re=he?Math.max(0,Math.sin(ue*1.2))**4*(.55+.45*Math.sin(ue*11)):0;u.position.set(z,xe(ie)+(he?0:Math.sin(ye*1.6+Q)*.015),ie),u.rotation.set(0,j,-re*.75),u.scale.setScalar(J),u.updateMatrix(),de.setMatrixAt(Q,u.matrix)}),de.instanceMatrix.needsUpdate=!0})};ee(G("#b5522b","#3a2418","#d62828","#e0a030"),[[5.6,-6,1],[6.5,-6.5,.9],[20.8,-6.2,1],[36.2,-6.1,1],[51,-6.4,.95],[-5.4,-6.2,1],[2.4,-18.6,1]],q=>q<-13?Mt(q):.02,1,1),ee(G("#f4efe2","#d9d2c0","#d62828","#e0a030"),[[6.1,-5.9,.92],[19.6,-6.4,.95],[35.4,-6.5,.9],[66,-6.2,1],[6.9,-6.2,.5],[7.2,-6.4,.48],[7,-5.9,.5]],()=>.02,1.2,1),ee(G("#fbfaf5","#e9e6dc","#f2a71b","#f08c00"),[[11,-27.5,1.7],[12.2,-28,1.7],[13.1,-27.3,1.6],[26,-28,1.7],[27.2,-27.5,1.6],[42,-28,1.7],[56.5,-27.8,1.7],[57.7,-28.3,1.6]],()=>fa-.12,.5,0);{let q="#b98249",te=new dt,xe=new dt,Z=new dt;h(mn().a(new xt(.12,.28,7,14),q,[0,.3,0],[0,0,-.85]).a(new it(.14,14,10),q,[-.1,.15,0],[0,0,0],[1.1,.9,1.1]).a(new st(.03,.026,.32,8),q,[.15,.16,.06]).a(new st(.03,.026,.32,8),q,[.15,.16,-.06]).a(new it(.09,10,8),"#f0dfc4",[.14,.36,0]),te),h(mn().a(new it(.105,16,12),q).a(new xt(.045,.08,5,9),"#e8cfa6",[.11,-.03,0],[0,0,1.57]).a(new it(.02,8,6),"#1b1512",[.19,-.01,0]).a(new on(.04,.1,7),"#7d5129",[-.03,.1,.065]).a(new on(.04,.1,7),"#7d5129",[-.03,.1,-.065]).a(new it(.013,6,5),"#111",[.085,.035,.045]).a(new it(.013,6,5),"#111",[.085,.035,-.045]),xe),xe.position.set(.17,.58,0),h(mn().a(new xt(.022,.24,5,8),q,[-.1,.08,0],[0,0,.9]),Z),Z.position.set(-.2,.12,0),te.add(xe,Z),te.position.set(a-3.4,.12,-3.9),te.rotation.y=-.9,i.add(te),l.push((he,de)=>{let ye=Math.abs(de-te.position.x)<9;Z.rotation.y=Math.sin(he*(ye?15:5))*(ye?.75:.35),xe.rotation.y=Math.max(-.9,Math.min(.9,-Math.atan2(4,de-te.position.x)+1.2))*.6+Math.sin(he*.8)*.1,xe.rotation.x=Math.sin(he*.5)*.15})}{let q=new gt,te=[];for(let de of[-1,1])te.push(.06,0,0,.1,0,de*.13,-.02,0,de*.12,.06,0,0,-.02,0,de*.12,-.09,0,de*.07);q.setAttribute("position",new Ke(te,3)),q.computeVertexNormals();let xe=new et({side:yt,roughness:.6,emissive:"#fff",emissiveIntensity:.06});xe.onBeforeCompile=de=>{de.uniforms.uT=t,de.vertexShader=de.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{float a=sin(uT*17.+float(gl_InstanceID)*2.)*1.1;transformed.y=abs(position.z)*sin(a);transformed.z=position.z*cos(a);}`)};let Z=14,he=n(q,xe,Z,(de,ye,pe)=>(pe.set(["#ffb703","#ff6b6b","#fff3bf","#74c0fc"][de%4]),1),!1);l.push((de,ye,pe)=>{he.visible=pe<.45;for(let H=0;H<Z;H++){let J=de*.5+H*3.7;u.position.set(f(H*4.3+Math.sin(J)*1.3+Math.sin(J*2.7)*.4,ye,15),.75+Math.sin(J*1.9)*.35+Math.sin(J*6)*.08,-6.2+Math.cos(J*.8)*.6),u.rotation.set(0,Math.cos(J)*2+H,.3),u.scale.setScalar(.75),u.updateMatrix(),he.setMatrixAt(H,u.matrix)}he.instanceMatrix.needsUpdate=!0})}for(let[q,te,xe,Z]of[[a*1+8.8,-12.2,"#e03131","#ffd43b"],[a*3+7.2,-12.2,"#1c7ed6","#ff922b"]]){s(q,te,{top:Z,leg:"#274060",kite:1},.72,.5).fix(q,Mt(te)+.02,te);let de=new $t([[0,.62],[.48,0],[0,-.62],[-.48,0]].map(z=>new Te(...z))),ye=new We(new Bi(de),new et({side:yt,color:xe,emissive:xe,emissiveIntensity:.12})),pe=new We(new Bi(new $t([[0,.62],[.48,0],[0,0]].map(z=>new Te(...z)))),new et({side:yt,color:Z}));pe.position.z=.01,ye.add(pe),i.add(ye);let H=22,J=new gt().setAttribute("position",new At(new Float32Array(H*3),3)),Q=new es(J,new xi({color:"#f5f5f5",transparent:!0,opacity:.55})),ue=new gt().setAttribute("position",new At(new Float32Array(36),3)),j=new es(ue,new xi({color:Z}));Q.frustumCulled=j.frustumCulled=!1,i.add(Q,j),l.push(z=>{let ie=q+4.4+Math.sin(z*.6+q)*1.5,re=8.9+Math.sin(z*.93+q)*.7,me=te-7;ye.position.set(ie,re,me),ye.rotation.set(-.35,0,-.5+Math.sin(z*1.4+q)*.35);let be=J.attributes.position;for(let U=0;U<H;U++){let W=U/(H-1);be.setXYZ(U,q+.25+(ie-q-.25)*W,1.75+(re-1.75)*W-Math.sin(W*Math.PI)*.85,te+(me-te)*W)}be.needsUpdate=!0;let De=ue.attributes.position;for(let U=0;U<12;U++)De.setXYZ(U,ie-.3-U*.05+Math.sin(z*5-U*.7)*.05*U*.4,re-.55-U*.11,me);De.needsUpdate=!0})}return l}var Rt=15,da=i=>i*Rt+2.1,ph=[0,1,2,3].map(i=>i*Rt+8.6),mh=i=>{let e=0;for(let t of ph){let n=Math.abs(i-t);n<.55&&(e+=.1*Math.cos(n/.55*Math.PI/2)**2)}return e};function rd(i,e,t,n){let s=In(11),r=new Map,a=new Tt,o=(U,W={})=>new et({color:U,roughness:.8,...W}),l=(U,W,Y=0,we=0,L=0,fe=0)=>{W=W.index?W.toNonIndexed():W,W.rotateY(fe).translate(Y,we,L),r.has(U)||r.set(U,[]),r.get(U).push(W)},c=(U,W,Y)=>{let we=new ht(U,W,Y),L=we.attributes.uv,fe=we.attributes.normal;for(let Me=0;Me<L.count;Me++){let se=Math.abs(fe.getX(Me))>.5?Y:U,K=Math.abs(fe.getY(Me))>.5?Y:W;L.setXY(Me,L.getX(Me)*se/2.4,L.getY(Me)*K/2.4)}return we},h=(U,W,Y,we=.04)=>new En(U,W,Y,2,we),u=(U,W,Y,we,L=!0)=>{let fe=new gi(U,W,Y),Me=new qe;for(let se=0;se<Y;se++){a.position.set(0,0,0),a.rotation.set(0,0,0),a.scale.set(1,1,1);let K=we(se,a,Me);a.updateMatrix(),fe.setMatrixAt(se,a.matrix),K&&fe.setColorAt(se,Me)}return fe.castShadow=L,fe.receiveShadow=!0,fe.frustumCulled=!1,i.add(fe),fe},f=(U,W,Y,we,L,fe)=>{let Me=new We(new vt(U,W).rotateX(-Math.PI/2),Y);return Me.position.set(we,L,fe),Me.receiveShadow=!0,i.add(Me),Me},d=30,g=180,_=f(g,5,new et({...Xt(e.asphalt,45,1.25),normalScale:new Te(.9,.9),envMapIntensity:.9}),d,0,0),m=new et({...Xt(e.paver,1,1)}),p=o("#cfc8b6",{normalMap:e.plaster.normalMap});for(let U of[-3.95,3.35]){let W=U<0?2.5:1.3,Y=c(g,.14,W);l(m,Y,d,.05,U),l(p,c(g,.19,.16),d,.05,U<0?-2.62:2.62)}u(new ht(1.5,.008,.11),o("#efe9d8",{roughness:.7}),46,(U,W)=>{W.position.set(-32+U*2.9,.005,0),ph.some(Y=>Math.abs(W.position.x-Y)<1.3)&&W.scale.setScalar(.001)},!1);{let U=new vt(1.1,5,20,1).rotateX(-Math.PI/2),W=U.attributes.position;for(let Y=0;Y<W.count;Y++)W.setY(Y,.1*Math.cos(Math.min(1,Math.abs(W.getX(Y))/.55)*Math.PI/2)**2+.004);U.computeVertexNormals(),u(U,new et({roughness:.75,normalMap:e.plaster.normalMap,map:Ot(128,512,(Y,we,L)=>{Y.fillStyle="#22252a",Y.fillRect(0,0,we,L),Y.fillStyle="#f4c430";for(let fe=-1;fe<10;fe++)Y.beginPath(),Y.moveTo(0,fe*64),Y.lineTo(we,fe*64+40),Y.lineTo(we,fe*64+72),Y.lineTo(0,fe*64+32),Y.fill()})}),4,(Y,we)=>{we.position.x=ph[Y]})}let v=new et({color:"#9cc9e6",roughness:.12,metalness:.1,emissive:"#ffc46b",emissiveIntensity:0}),T=o("#fff",{roughness:.5}),M=o("#ffdf9a",{emissive:"#ffbf5e",emissiveIntensity:.25}),I=[],S=(U,W,Y,we=1,L=1.15)=>I.push([U,W,Y,we,L]),x=U=>{let W=new et({...Xt(e.plaster,1,1),color:U});return W.onBeforeCompile=Y=>{Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vG;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vG=position;`),Y.fragmentShader=Y.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vG;float hh(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+1.),f.x),f.y);}`).replace("#include <map_fragment>",`#include <map_fragment>
{float q=vG.x+vG.z*.7,a=vn(vec2(q*1.3,vG.y*1.1))*.6+vn(vec2(q*5.,vG.y*4.))*.4;float lo=smoothstep(1.25,.1,vG.y+a*.9-.35);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.16,.17,.09),lo*.55);float st=smoothstep(.52,.85,vn(vec2(q*3.2,vG.y*.22)))*smoothstep(1.2,4.2,vG.y);diffuseColor.rgb*=1.-st*.3;diffuseColor.rgb*=.93+a*.14;}`)},W},E=(U,W={})=>o(U,{metalness:.75,roughness:.35,...W}),w=(U,W,Y,we,L=3.3,fe="#fff")=>{let Me=Ot(1024,256,(K,Re,Le)=>{K.fillStyle=fe,K.fillRect(0,0,Re,Le),K.strokeStyle="#10201a",K.lineWidth=14,K.strokeRect(7,7,Re-14,Le-14),K.fillStyle="#10201a";let Ce=150;do K.font=`bold ${Ce-=4}px Kalpurush`;while(K.measureText(U).width>Re*.86);K.textAlign="center",K.textBaseline="middle",K.fillText(U,Re/2,Le/2+14)}),se=new We(new ht(L,L/4,.1),[0,0,0,0,1,0].map(K=>K?new et({map:Me,roughness:.5,emissive:"#fff",emissiveMap:Me,emissiveIntensity:0}):T));se.position.set(W,Y,we),se.castShadow=!0,i.add(se),b.push(se.material[4])},b=[],C=[],N=-9,P=N+2.6,F=(U,W=1.25,Y=2,we)=>{l(M,c(W,Y,.06),U,Y/2+.1,P+.02);for(let L of[-1,1])l(we,c(.12,Y+.1,.16),U+L*(W/2+.06),Y/2+.1,P+.06);l(we,c(W+.36,.14,.2),U,Y+.17,P+.07),l(p,c(W+1,.16,.9),U,.08,P+.5)},V=(U,W,Y)=>{let we=new $t([new Te(-U/2,0),new Te(U/2,0),new Te(0,W)]);return new kn(we,{depth:Y,bevelEnabled:!1}).translate(0,0,-Y/2)},$=(U,W,Y,we,L,fe)=>{let Me=Math.hypot(W/2,Y)+.35,se=Math.atan2(Y,W/2);for(let K of[-1,1]){let Re=c(Me,.1,we+.7);Re.translate(-Me/2+.06,0,0).rotateZ(se),K<0&&Re.rotateY(Math.PI),l(U,Re,L,fe+Y+.05,N)}};{let W=x("#f6e7c8"),Y=new et({...Xt(e.tile,1.4,1.4)}),we=o("#6d4128",{normalMap:e.bark.normalMap});l(W,c(7.4,3.7,5.2),0,1.85,N),l(W,V(7.4,2,5.1),0,3.7,N),$(Y,7.4,2,5.2,0,3.7),S(0-2.4,1.9,P),S(0+2.4,1.9,P),F(0,1.25,2,we),w("\u098F\u0986\u0987 \u09AA\u09BE\u09A0\u09B6\u09BE\u09B2\u09BE",0,3.35,P+.12),l(E("#9aa3aa"),new st(.035,.045,3,10),0-3.2,6,N+1.5);let L=new et({side:yt,roughness:.7,map:Ot(300,180,(K,Re,Le)=>{K.fillStyle="#006a4e",K.fillRect(0,0,Re,Le),K.fillStyle="#f42a41",K.beginPath(),K.arc(Re*.45,Le/2,Le/3,0,7),K.fill()})}),fe=new vt(1.5,.9,24,8).translate(.75,0,0),Me=new We(fe,L),se=fe.attributes.position.array.slice();Me.position.set(0-3.16,7,N+1.5),Me.castShadow=!0,i.add(Me),C.push(K=>{let Re=fe.attributes.position;for(let Le=0;Le<Re.count;Le++){let Ce=se[Le*3];Re.setZ(Le,Math.sin(Ce*5-K*4)*.11*Ce),Re.setY(Le,se[Le*3+1]-Ce*Ce*.05)}Re.needsUpdate=!0,fe.computeVertexNormals()})}{let U=Rt,W=x("#4b74ad"),Y=E("#22406d",{metalness:.3,roughness:.5});l(W,c(7.2,4.6,5.2),U,2.3,N),l(Y,c(7.7,.5,5.7),U,4.8,N),S(U-2.35,2,P),S(U+2.35,2,P),F(U,1.25,2,Y),w("\u09B8\u09BE\u0987\u09AC\u09BE\u09B0 \u09A8\u09BF\u09B0\u09BE\u09AA\u09A4\u09CD\u09A4\u09BE",U,3.75,P+.12,3.6);let we=new $t;we.moveTo(0,1.1),we.lineTo(.85,.75),we.quadraticCurveTo(.95,-.5,0,-1.1),we.quadraticCurveTo(-.95,-.5,-.85,.75);let L=(Ce,R)=>new kn(we,{depth:Ce,bevelEnabled:!0,bevelSize:R,bevelThickness:.05,bevelSegments:3});l(E("#22406d"),L(.16,.14),U,6.3,N+1.9),l(o("#f4f8fb",{roughness:.3}),L(.14,0),U,6.3,N+2);let fe=new $t([[-.48,.02],[-.14,-.38],[.52,.42],[.38,.54],[-.14,-.1],[-.34,.14]].map(Ce=>new Te(...Ce))),Me=o("#0aa35c",{emissive:"#12e08a",emissiveIntensity:.2});l(Me,new kn(fe,{depth:.12,bevelEnabled:!1}),U,6.3,N+2.2),b.push(Me);let se=new dt,K=new We(h(.28,.24,.6),T);K.castShadow=!0;let Re=new We(new it(.035,8,8),o("#300",{emissive:"#f21",emissiveIntensity:5}));Re.position.set(.08,.07,.31);let Le=new We(new st(.08,.08,.06,16).rotateX(Math.PI/2),o("#111",{roughness:.1}));Le.position.z=.31,se.add(K,Re,Le),se.position.set(U+3.3,4.25,P+.5),se.rotation.order="YXZ",se.rotation.x=.45,i.add(se),C.push(Ce=>se.rotation.y=Math.sin(Ce*.6)*.8)}{let U=Rt*2,W=x("#eaf0d4"),Y=o("#4a7316",{roughness:.6}),we=E("#e7b32a",{metalness:1,roughness:.22});l(W,c(7,4.1,5.2),U,2.05,N),l(Y,c(7.6,.55,5.7),U,4.3,N),S(U-2.3,1.95,P),S(U+2.3,1.95,P),F(U,1.25,2,Y),w("\u0995\u09CB\u09A8\u099F\u09BE \u09A8\u09C7\u09AC?",U,3.45,P+.12,3),l(Y,new st(.08,.14,2.9,16),U,6,N+1.6),l(we,new it(.2,24,16),U,7.5,N+1.6);let L=new dt;L.position.set(U,7.15,N+1.6);let fe=(se,K)=>{let Re=new We(se,K);return Re.castShadow=!0,Re};L.add(fe(h(3.6,.1,.1,.03),Y));let Me=[-1,1].map(se=>{let K=new dt;K.position.x=se*1.7;for(let Ce=0;Ce<3;Ce++){let R=Ce*2.094,y=fe(new st(.012,.012,1.2,5),we);y.position.set(Math.cos(R)*.28,-.58,Math.sin(R)*.28),y.rotation.set(-Math.sin(R)*.48,0,Math.cos(R)*.48),K.add(y)}let Re=fe(new it(.6,28,12,0,6.3,Math.PI*.62,Math.PI*.38),we.clone());Re.material.side=2,Re.position.y=-.95,K.add(Re);let Le=fe(se<0?new Ni(.25,1):h(.4,.4,.4,.05),o(se<0?"#c2410c":"#14b8a6",{roughness:.3}));return Le.position.y=-1.22,K.add(Le),L.add(K),K});i.add(L),C.push(se=>{let K=Math.sin(se*.9)*.13;L.rotation.z=K,Me.forEach(Re=>Re.rotation.z=-K)})}{let U=Rt*3,W=x("#eef4ef"),Y=o("#0f6b50",{roughness:.55});l(W,c(8,3.9,4.4),U,1.95,N-.4),l(p,c(9,.3,1.9),U,.15,P+.3),l(W,c(8.8,.4,6.6),U,4.1,N+.5);let we=V(8.8,1.9,6.4);l(W,we,U,4.3,N+.5),$(new et({...Xt(e.tin,1,1),color:"#1b8a67",metalness:.35}),8.8,1.9,6.8,U,4.3);let L=new st(.24,.29,3.6,28,1),fe=L.attributes.position;for(let Me=0;Me<fe.count;Me++){let se=Math.atan2(fe.getZ(Me),fe.getX(Me)),K=1-.05*(Math.cos(se*14)>0?1:0);fe.setX(Me,fe.getX(Me)*K),fe.setZ(Me,fe.getZ(Me)*K)}L.computeVertexNormals(),u(L,W,6,(Me,se)=>se.position.set(U-3.6+[0,1.35,2.7,4.5,5.85,7.2][Me],2.05,P+.75)),u(h(.72,.18,.72),W,12,(Me,se)=>se.position.set(U-3.6+[0,1.35,2.7,4.5,5.85,7.2][Me%6],Me<6?.38:3.82,P+.75)),l(M,c(1.5,2.3,.06),U,1.4,N+1.84),l(Y,c(1.8,.16,.2),U,2.65,N+1.85),S(U-2.7,1.9,N+1.82,1.1,1.3),S(U+2.7,1.9,N+1.82,1.1,1.3),w("\u09B8\u09C7\u09AC\u09BE \u0995\u09C7\u09A8\u09CD\u09A6\u09CD\u09B0",U,4.12,P+1.42,2.9)}{let U=Rt*4,W=x("#6d808f"),Y=E("#33424d",{roughness:.5,metalness:.5});l(W,c(7.6,5,5.2),U,2.5,N),l(Y,c(8.1,.5,5.7),U,5.2,N),F(U,1.35,2.1,Y),w("\u09A4\u09A5\u09CD\u09AF \u09AD\u09BE\u09A3\u09CD\u09A1\u09BE\u09B0",U,4.2,P+.12,3.4);let we=o("#1b242b",{roughness:.35,metalness:.6});u(h(1.5,.4,.16,.03),we,12,(Ce,R)=>R.position.set(U+(Ce%2?2.4:-2.4),.75+(Ce>>1)*.47,P+.06));let L=new et({color:"#000",emissive:"#fff",emissiveIntensity:4}),fe=96,Me=u(new ht(.07,.07,.03),L,fe,(Ce,R,y)=>(R.position.set(U+(Ce%2?2.4:-2.4)-.6+(Ce>>1)%8*.13,.75+Math.floor(Ce/16)*.47,P+.155),y.set("#7df0a8"),1),!1);L.onBeforeCompile=Ce=>{Ce.fragmentShader=Ce.fragmentShader.replace("#include <emissivemap_fragment>","totalEmissiveRadiance*=vColor.rgb;")};let se=new qe,K=0;C.push(Ce=>{if(!(Ce-K<.14)){K=Ce;for(let R=0;R<fe;R++)Me.setColorAt(R,se.set(s()<.25?"#06140c":s()<.15?"#ffb020":"#4dff9a"));Me.instanceColor.needsUpdate=!0}});let Re=u(h(.24,.24,.24,.04),o("#fff",{roughness:.35}),14,(Ce,R,y)=>(y.set(["#facc15","#7df0a8","#fb923c"][Ce%3]),1)),Le=new Tt;C.push(Ce=>{for(let R=0;R<14;R++){let y=(Ce*.16+R/14)%1;Le.position.set(U-3+R*5%14*.46,5.5+y*2.3,N+1.6),Le.rotation.set(Ce+R,Ce*.7+R,0),Le.scale.setScalar(Math.sin(y*Math.PI)),Le.updateMatrix(),Re.setMatrixAt(R,Le.matrix)}Re.instanceMatrix.needsUpdate=!0})}u(new ht(1,1,.05),v,I.length,(U,W)=>{let[Y,we,L,fe,Me]=I[U];W.position.set(Y,we,L+.03),W.scale.set(fe,Me,1)},!1),u(new ht(1,1,1),T,I.length*6,(U,W)=>{let[Y,we,L,fe,Me]=I[U/6|0],se=U%6;se<2?(W.position.set(Y+(se?1:-1)*fe/2,we,L+.06),W.scale.set(.1,Me+.1,.14)):se<4?(W.position.set(Y,we+(se==3?1:-1)*Me/2,L+.06),W.scale.set(fe+.1,.1,.14)):se==4?(W.position.set(Y,we,L+.06),W.scale.set(.05,Me,.08)):(W.position.set(Y,we-Me/2-.09,L+.12),W.scale.set(fe+.34,.07,.28))});for(let[U,W]of r){let Y=new We(Qt(W.map(we=>{for(let L in we.attributes)["position","normal","uv"].includes(L)||we.deleteAttribute(L);return we})),U);Y.castShadow=Y.receiveShadow=!0,i.add(Y)}let k=[];for(let[U,W,Y]of[[-22,-12,.8],[-11.5,-12.6,.7],[5,-11.2,.74],[20,-11.4,.72],[34.8,-11,.76],[50,-11.2,.72],[65.6,-9.6,1],[72,-11,1.1],[84,-10,1]])k.push([U,W,Y]);let D=new st(.13,.24,2.8,10,5),G=D.attributes.position;for(let U=0;U<G.count;U++)G.setX(U,G.getX(U)+Math.sin(G.getY(U)*1.4)*.08);D.computeVertexNormals(),u(D,new et({...Xt(e.bark,2,2)}),k.length,(U,W)=>{let Y=k[U];W.position.set(Y[0],1.35*Y[2],Y[1]),W.scale.setScalar(Y[2]),W.rotation.y=s()*6});let ee=(U,W)=>(U.onBeforeCompile=Y=>{Y.uniforms.uT=q,Y.vertexShader=Y.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 w=instanceMatrix[3].xyz;transformed.x+=sin(uT*1.7+w.x*.9+w.z*.5+position.y*2.)*${W};transformed.z+=cos(uT*1.3+w.x*.5)*${W}*.6;}`)},U),q={value:0},te=Il(nd(),q,".05"),xe=new Ni(1,3);{let U=xe.attributes.position;for(let W=0;W<U.count;W++){let Y=U.getX(W),we=U.getY(W),L=U.getZ(W),fe=1+.13*Math.sin(Y*6+we*3)+.1*Math.cos(L*7-we*5);U.setXYZ(W,Y*fe,we*fe,L*fe)}xe.computeVertexNormals()}let Z=[[0,3.9,0,1.3],[-.95,3.3,.25,.95],[.95,3.35,-.2,1],[.15,3.2,.75,.85]],he=[];k.forEach(U=>[...Z,[-.5,4.5,-.3,.8],[.6,4.35,.35,.85]].forEach(W=>he.push([U[0]+W[0]*U[2],W[1]*U[2],U[1]+W[2]*U[2],W[3]*U[2]]))),u(xe,o("#1f3d1a"),he.length,(U,W)=>{let Y=he[U];W.position.set(Y[0],Y[1],Y[2]),W.scale.setScalar(Y[3]*.74),W.rotation.y=U}),Pl(i,te,he,t?40:95,.62,s,{cast:!0,tint:U=>[.235+(U/6|0)%4*.014,.5,.5]});let de=[[-6.3,-14.6,1.05],[Rt*2+10.6,-12.4,1],[Rt*4+9,-13,1.05],[Rt-4.6,-12.8,.98],[Rt*3+10.4,-12.6,1]];{let U=new Gn([[0,0,0],[.25,2,0],[.45,4,0],[.95,6.2,0]].map(fe=>new O(...fe)));u(new Vn(U,24,.14,10),new et({...Xt(e.bark,12,1),color:"#c9b79c"}),de.length,(fe,Me)=>{Me.position.set(de[fe][0],0,de[fe][1]),Me.scale.setScalar(de[fe][2])});let W=[],Y=(fe,Me,se)=>W.push(...fe,...Me,...se),we=fe=>[fe*2.5,.75*Math.sin(fe*2.2)-fe*fe*1.15,0];for(let fe=1;fe<26;fe++){let Me=fe/26,se=we(Me),K=.62*Math.sin(Math.min(1,Me*1.25+.12)*Math.PI*.86)+.08;for(let Re of[-1,1])Y(se,[se[0]+.1,se[1]+.02,0],[se[0]+.28,se[1]-.24*K-.06,Re*K])}for(let fe=0;fe<12;fe++){let Me=we(fe/12),se=we((fe+1)/12);Y([Me[0],Me[1],-.02],[Me[0],Me[1],.02],[se[0],se[1],0])}let L=new gt;L.setAttribute("position",new Ke(W,3)),L.computeVertexNormals(),u(L,ee(o("#4f8f35",{side:yt,roughness:.55}),".06*position.x"),de.length*15,(fe,Me,se)=>{let K=de[fe/15|0],Re=fe%15;return Me.position.set(K[0]+.95*K[2],6.2*K[2],K[1]),Me.rotation.set(0,Re*2.4,Re%3*.28-.2),Me.scale.setScalar(K[2]*(.9+s()*.2)),se.setHSL(.25+s()*.05,.55,.55+s()*.2),1}),u(new it(.17,12,10),o("#8aa83a",{roughness:.5}),de.length*4,(fe,Me)=>{let se=de[fe/4|0];Me.position.set(se[0]+.95*se[2]+Math.cos(fe*1.6)*.22,6*se[2],se[1]+Math.sin(fe*1.6)*.22)})}let ye=new gt;ye.setAttribute("position",new Ke([-.022,0,0,.022,0,0,-.015,.15,.02,.015,.15,.02,0,.3,.07],3)),ye.setIndex([0,1,2,2,1,3,2,3,4]),ye.setAttribute("normal",new Ke([0,1,.3,0,1,.3,0,1,.3,0,1,.3,0,1,.3],3));let pe=t?7e3:3e4,H=ee(o("#fff",{side:yt,roughness:.75}),".25*position.y");u(ye,H,pe,(U,W,Y)=>{let we,L;do we=-26+s()*114,L=s()<.22?4.05+s()*1.5:-5.3-s()*s()*12;while(L<P+1.1&&L>N-3&&Math.abs((we+Rt/2+150)%Rt-Rt/2)<4.7||L>P&&L<-5&&Math.abs((we+Rt/2+150)%Rt-Rt/2)<1.3);let fe=.7+s()*.9;return W.position.set(we,-.03,L),W.rotation.set(0,s()*6.3,0),W.scale.set(fe*(t?1.7:1),fe,fe),Y.setHSL(.24+s()*.07,.5+s()*.15,.25+s()*.16),1},!1);let J=Array.from({length:8},(U,W)=>W*Rt-4.9),Q=Qt([new st(.045,.08,4.6,12).translate(0,2.3,0),new st(.13,.16,.35,16).translate(0,.17,0),new Vn(new Gn([[0,4.5,0],[0,4.95,.15],[0,5.1,.7],[0,5.05,1.15]].map(U=>new O(...U))),14,.04,8)].map(U=>U.toNonIndexed()));u(Q,E("#2d3a42",{roughness:.45}),J.length,(U,W)=>W.position.set(J[U],.1,-3));let ue=new et({color:"#fff6e0",emissive:"#ffcf87",emissiveIntensity:0});u(h(.26,.07,.55,.03),E("#2d3a42"),J.length,(U,W)=>W.position.set(J[U],5.16,-1.75)),u(h(.2,.04,.46,.015),ue,J.length,(U,W)=>W.position.set(J[U],5.11,-1.75),!1);let j=t?[]:[0,1].map(()=>{let U=new ns("#ffca80",0,13,.95,.7,1.3);return i.add(U,U.target),U}),z=u(new vt(6,4.4).rotateX(-Math.PI/2),new an({transparent:!0,depthWrite:!1,blending:Mi,color:"#ffb65c",opacity:0,map:Ot(128,128,U=>{let W=U.createRadialGradient(64,64,0,64,64,63);W.addColorStop(0,"#fff"),W.addColorStop(.5,"#444"),W.addColorStop(1,"#000"),U.fillStyle=W,U.fillRect(0,0,128,128)})}),J.length,(U,W)=>W.position.set(J[U],.014,-1.2),!1);z.receiveShadow=!1;let ie=[],re=o("#fff",{vertexColors:!0,roughness:.7}),me=(U,W,Y,we=1,L=0)=>{let fe=new dt,Me=[],se=(Se,Ee,le,oe,Ne,Be)=>{let B=new Tt;return B.position.set(le,oe,Ne),Be&&B.rotation.set(...Be),Me.push([Se,Ee,B]),B},K="#b9764a";if(Y.sari){let Se=[[0,0],[.27,0],[.25,.3],[.19,.75],[.17,.95],[.21,1.2],[.12,1.38],[0,1.4]].map(Ee=>new Te(...Ee));se(new Fi(Se,24),Y.top,0,0,0),se(new vn(.215,.022,8,24),"#f5b72e",0,1.08,0,[1.2,.5,0]),se(new vn(.265,.018,8,28),"#f5b72e",0,.05,0,[1.57,0,0])}else if(Y.lungi){se(new Fi([[0,.12],[.2,.12],[.21,.5],[.17,.95],[0,1]].map(Se=>new Te(...Se)),22),Y.lungi,0,0,0);for(let Se of[-1,1])se(new xt(.05,.1,5,8),K,Se*.09,.1,.02);se(new xt(.18,.34,8,18),Y.top,0,1.08,0).scale.z=.72}else{if(!Y.walk)for(let Se of[-1,1])se(new xt(.075,.6,6,12),Y.leg,Se*.1,.42,0),se(h(.13,.09,.26,.03),"#1d1f24",Se*.1,.05,.04);se(new xt(.185,.36,8,18),Y.top,0,1.08,0).scale.z=.72}let Re=new dt;Re.position.y=.96,fe.add(Re);let Le=Y.walk&&!Y.sari?[-1,1].map(Se=>{let Ee=new dt;Ee.position.set(Se*.1,.86,0);let le=new We(new xt(Y.lungi?.055:.075,.56,6,10),o(Y.lungi?K:Y.leg));le.position.y=-.4;let oe=new We(h(.12,.08,.25,.03),o(Y.lungi?K:"#1d1f24"));return oe.position.set(0,-.79,.04),le.castShadow=oe.castShadow=!0,Ee.add(le,oe),fe.add(Ee),Ee}):[];if(Y.bag&&se(h(.3,.38,.15,.05),Y.bag,0,1.14,-.2),Y.basket){se(new st(.34,.2,.2,20),"#b98a4b",0,1.86,0);for(let Se=0;Se<7;Se++)se(new it(.09,10,8),Se%2?"#e8590c":"#74b816",Math.cos(Se)*.18,1.99,Math.sin(Se)*.18)}Y.load&&se(new st(.24,.24,1.25,14),"#c9a84c",0,2.02,0,[0,0,1.57]),Y.pot&&(se(new it(.17,18,14),"#b5652f",-.3,1.06,.06),se(new st(.08,.06,.1,14),"#b5652f",-.3,1.23,.06));let Ce=[-1,1].map(Se=>{let Ee=new dt;Ee.position.set(Se*.22,1.3,0),Ee.rotation.z=Se*.13;let le=new We(new xt(.05,.42,5,10),o(Y.top));le.position.y=-.24;let oe=new We(new it(.055,12,10),o(K));return oe.position.y=-.52,le.castShadow=oe.castShadow=!0,Ee.add(le,oe),Ee.position.y-=.96,Re.add(Ee),Ee});se(new st(.055,.06,.12,12),K,0,1.44,0),se(new it(.145,24,18),K,0,1.62,0).scale.set(.93,1.08,.96),se(new it(.155,24,14,0,6.3,0,1.6),Y.hair||"#17140f",0,1.645,-.022,[-.32,0,0]),Y.sari&&se(new it(.085,14,12),"#17140f",0,1.6,-.17),Y.cap&&se(new st(.16,.165,.09,22),Y.cap,0,1.74,0),Y.hat&&se(new on(.36,.2,24),"#d3b06a",0,1.8,0),Y.beard&&se(new it(.1,16,12),"#f2efe8",0,1.53,.07).scale.set(.95,.9,.7);for(let Se of[-1,1])se(new it(.017,8,8),"#15110d",Se*.05,1.635,.133);for(let Se of[0,1]){let Ee=Me.filter(Ne=>Ne[2].position.y>=1==!!Se);if(!Ee.length)continue;let le=Ee.map(([Ne,Be,B])=>{B.updateMatrix();let ve=(Ne.index?Ne.toNonIndexed():Ne.clone()).applyMatrix4(B.matrix),Ie=new qe(Be),Ue=ve.attributes.position.count,Fe=new Float32Array(Ue*3);for(let Oe=0;Oe<Ue;Oe++)Fe.set([Ie.r,Ie.g,Ie.b],Oe*3);return ve.setAttribute("color",new At(Fe,3)),ve.deleteAttribute("uv"),ve}),oe=new We(Qt(le),re);oe.castShadow=!0,Se?(oe.position.y=-.96,Re.add(oe)):fe.add(oe)}fe.position.set(U,.12,W),fe.rotation.y=L,fe.scale.setScalar(we),i.add(fe);let R=U,y=.12,ne=0,Ae=0,_e={g:fe,c:Y,tor:Re,poke(){Ae=1},stride(Se,Ee){Le.forEach((le,oe)=>le.rotation.x=Math.sin(Se+oe*Math.PI)*.62*Ee),Ce.forEach((le,oe)=>le.rotation.x=Y.pot&&!oe||Y.load||Y.basket&&oe?Y.pot?-.5:-2.75:-Math.sin(Se+oe*Math.PI)*.5*Ee),Re.rotation.y=Math.sin(Se)*.07,Re.rotation.z=Y.sari?Math.sin(Se)*.03:0},fix(Se,Ee,le){y=Ee,fe.position.set(Se,Ee,le)}};return Y.walk||C.push((Se,Ee)=>{Ae=Math.max(0,Ae-.03),fe.position.y=y+Math.abs(Math.sin(Se*1.1+R))*.008+Math.abs(Math.sin(Ae*6.28))*.22;let le=Math.sin(Se*1.5+R);if(Y.hat&&!Y.row){let Be=(Se*.32+R)%1,B=Be<.72?1:Math.cos((Be-.72)/.28*6.283)*.5+.5;Re.rotation.x=.2+B*.85,Ce[0].rotation.x=-1.1-B*.35+Math.sin(Se*5+R)*.28*B,Ce[1].rotation.x=-1-B*.5-Math.sin(Se*5+R)*.3*B;return}if(Y.row){let Be=Se*1.5+R;Re.rotation.x=.18+Math.sin(Be)*.24,Ce.forEach((B,ve)=>{B.rotation.x=-1.25+Math.sin(Be-.6)*.5,B.rotation.z=(ve?-1:1)*.25});return}if(Y.kite){Re.rotation.x=-.12+le*.04,Ce.forEach((Be,B)=>Be.rotation.x=-2.1+Math.sin(Se*3.2+B*2)*.35);return}let oe=Ee-fe.position.x,Ne=Y.wave!==void 0&&Math.abs(oe)<8?1:0;ne+=(Ne-ne)*.07,Re.rotation.y=Math.max(-.9,Math.min(.9,Math.atan2(oe,4.3)-fe.rotation.y))*.8*ne+Math.sin(Se*.45+R*3)*.16*(1-ne),Re.rotation.z=Math.sin(Se*.6+R)*.025,Re.scale.y=1+le*.006,Ce[0].rotation.x=le*.07,Ce[1].rotation.x=Y.wave?-.05-ne*2.5+Math.sin(Se*7+R)*.28*ne:-le*.07,Ce[1].rotation.z=.13+ne*(Y.wave?.25:0)}),ie.push(_e),_e};me(-1.9,-4.3,{top:"#2f6fc1",leg:"#33415a",wave:1},1.06,.3),me(-2.9,-4.5,{top:"#0f8f74",sari:1,wave:0},1,.5),me(Rt-2.1,-4.4,{top:"#3f6b3c",leg:"#33452f",cap:"#2f4a2c",wave:1},1.08,.3),me(Rt*2-2,-4.3,{top:"#f4f4f0",leg:"#3a4658",wave:1},1.05,.3),me(Rt*3-1.7,-4.3,{top:"#b3261e",sari:1,wave:1},1,.3),me(Rt*3-2.7,-4.6,{top:"#efe9db",leg:"#8a7a5c",beard:1,hair:"#e9e6df",wave:0},1,.5),me(Rt*4-2.2,-4.3,{top:"#c98a1b",leg:"#333",wave:1},1.05,.3),C.push(...id(i,e,t,q,{inst:u,who:me,lit:v,leaf:te}));let be=sd(i,t,q,{inst:u,who:me,hgt:mh,gap:Rt});C.push(...be);let De={"#0f8f74":"rina","#3f6b3c":"guard","#f4f4f0":"vendor","#efe9db":"citizen"};return{folk:ie.filter(U=>U.c.wave!==void 0).map(U=>({f:U,key:De[U.c.top]||""})),size:be.size,tick(U,W,Y,we){q.value=U,C.forEach(fe=>fe(U,W,Y,we)),v.emissiveIntensity=Y*1.5,M.emissiveIntensity=.12+Y*.75,b.forEach(fe=>fe.emissiveIntensity=Y*.75),ue.emissiveIntensity=Y*11,z.material.opacity=Y*.3;let L=[...J].sort((fe,Me)=>Math.abs(fe-W)-Math.abs(Me-W));j.forEach((fe,Me)=>{fe.position.set(L[Me],5,-1.7),fe.target.position.set(L[Me],0,-1.5),fe.intensity=Y*90*Math.max(0,1-Math.abs(L[Me]-W)/Rt)})}}}var qn=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),ci=(i,e,t)=>(t=qn((t-i)/(e-i)),t*t*(3-2*t)),qt=(i,e,t)=>i+(e-i)*t,U_="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",gh=class extends Sn{constructor(e,t,n){super(),this.scene=e,this.cam=t,this.rt=new Bt(4,4,{type:kt,samples:2}),this.rt.depthTexture=new Hn(4,4,Mn),this.m=new Dt({vertexShader:U_,depthTest:!1,depthWrite:!1,defines:{DOF:n?8:14,MB:n?6:8},uniforms:{c:{value:this.rt.texture},d:{value:this.rt.depthTexture},inv:{value:new at},prev:{value:new at},eye:{value:new O},car:{value:new O},focus:{value:10},ap:{value:0},T:{value:0},day:{value:1},mb:{value:0},px:{value:new Te},far:{value:200}},fragmentShader:`varying vec2 vUv;uniform sampler2D c,d;uniform mat4 inv,prev;uniform vec3 eye,car;uniform float focus,ap,mb,far,T,day;float h2(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}uniform vec2 px;
      vec3 wp(vec2 u){vec4 p=inv*vec4(vec3(u,texture2D(d,u).r)*2.-1.,1.);return p.xyz/p.w;}
      bool inCar(vec3 p){vec3 q=abs(p-car-vec3(-.1,1.,0.));return q.x<1.75&&q.y<1.02&&q.z<.9&&p.y>.03;}
      float coc(vec3 p){float l=distance(p,eye);return l>90.?0.:clamp(ap*abs(1./focus-1./l),0.,1.);}
      vec3 tap(vec2 u){return min(texture2D(c,u).rgb,vec3(14.));}
      void main(){vec3 w=wp(vUv);bool me=inCar(w);float k=coc(w);vec3 s=tap(vUv);float n=1.;
        float j=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
        if(ap>0.){for(int i=0;i<DOF;i++){float r=sqrt((float(i)+.5)/float(DOF)),a=float(i)*2.39996+j*6.283;vec2 o=vec2(cos(a),sin(a))*r*px*22.;vec3 q=wp(vUv+o*k);float kk=coc(q);float g=distance(q,eye)>distance(w,eye)-.5?1.:smoothstep(r*.8,r,kk);s+=tap(vUv+o*k)*g;n+=g;}s/=n;}
        if(mb>0.&&!me){vec4 q=prev*vec4(w,1.);vec2 v=(vUv-(q.xy/q.w*.5+.5))*mb;float l=length(v);v*=min(1.,.045/max(l,1e-5));if(l>.0006){n=1.;for(int i=0;i<MB;i++){vec2 u=vUv+v*((float(i)+j)/float(MB)-.5);if(!inCar(wp(u))){s+=tap(u);n+=1.;}}s/=n;}}
        {float l=distance(w,eye);if(l<120.&&day>0.){vec2 q=w.xz*vec2(.055,.085)+vec2(T*.055,T*.02);s*=1.-.34*day*smoothstep(.5,.72,n2(q)*.72+n2(q*2.7)*.28)*smoothstep(120.,70.,l);}}vec2 e=vUv-.5;s*=1.-dot(e,e)*.28;gl_FragColor=vec4(s,1.);}`}),this.q=new Wn(this.m),this.pv=new at,this.first=!0}setSize(e,t){this.rt.setSize(e,t),this.m.uniforms.px.value.set(1/e*(t/900),1/t*(t/900))}render(e,t){let n=this.m.uniforms,s=new at().multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse);e.setRenderTarget(this.rt),e.clear(),e.render(this.scene,this.cam),this.calls=e.info.render.calls,this.tri=e.info.render.triangles,s.multiplyMatrices(this.cam.projectionMatrix,this.cam.matrixWorldInverse),n.inv.value.copy(s).invert(),n.prev.value.copy(this.first?s:this.pv),this.first=!1,this.pv.copy(s),n.eye.value.copy(this.cam.position),e.setRenderTarget(this.renderToScreen?null:t),this.q.render(e)}},Ll=()=>new Promise(i=>setTimeout(i,0));async function GM(i,{progress:e,onStop:t,onPoke:n,onHouse:s,still:r=()=>!1}){await document.fonts.load("bold 60px Kalpurush","\u099F\u09C1\u0995\u099F\u09C1\u0995");let a=matchMedia("(pointer:coarse)").matches,o=new URLSearchParams(location.search).has("lite")||a||innerWidth<700||(navigator.hardwareConcurrency||8)<=4,l=new Sl({powerPreference:"high-performance",antialias:!1,stencil:!1});l.shadowMap.enabled=!0,l.shadowMap.type=is,l.toneMapping=rs,l.domElement.setAttribute("aria-hidden","true");let c=Math.min(devicePixelRatio||1,o?1.5:1.75),h=new ji,u=new Zt(34,1,.3,220),f={sun:{value:new O},n:{value:0},g:{value:0},T:{value:0},hdr:{value:1}},d=new Dt({side:Kt,depthWrite:!1,uniforms:f,vertexShader:"varying vec3 p;void main(){p=normalize(position);vec4 q=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=q.xyww;}",fragmentShader:`varying vec3 p;uniform vec3 sun;uniform float n,g,T,hdr;float h(vec2 a){return fract(sin(dot(a,vec2(41.3,289.1)))*43758.5);}float v(vec2 a){vec2 i=floor(a),f=fract(a);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}float fb(vec2 a){return v(a)*.5+v(a*2.1)*.27+v(a*4.3)*.15+v(a*8.7)*.08;}
    void main(){vec3 d=normalize(p);float y=max(d.y,0.),m=pow(1.-y,4.);vec3 day=mix(vec3(.3,.6,.95),vec3(.82,.93,1.),m),dusk=mix(vec3(.2,.36,.6),vec3(1.3,.66,.26),pow(1.-y,5.)),ni=mix(vec3(.012,.022,.06),vec3(.07,.1,.2),m);
      vec3 c=mix(mix(day,dusk,g),ni,n);float s=max(dot(d,sun),0.);c+=(1.-n)*(mix(vec3(1.,.95,.8),vec3(1.5,.55,.18),g)*(pow(s,8.)*.25*(.4+g)+pow(s,90.)*.5)+vec3(1.,.85,.6)*smoothstep(.9992,.9997,s)*mix(10.,hdr*60.,step(1.5,hdr)));
      if(d.y>.02){vec2 q=d.xz/(d.y+.18)*1.15+T*.016;float k=smoothstep(.5,.78,fb(q+fb(q*1.7)*.4))*smoothstep(.02,.16,d.y);c=mix(c,mix(mix(vec3(1.06),vec3(1.25,.74,.45),g),vec3(.05,.07,.13),n),k*.8);if(hdr<1.5){vec2 e=vec2(atan(d.x,-d.z)*90.,d.y*95.),a=floor(e);float t=fract(sin(dot(a,vec2(127.1,311.7)))*43758.5453),r1=fract(t*917.3),r2=fract(t*371.9);c+=n*(1.-k)*step(.955,t)*smoothstep(.1,.02,length(fract(e)-.2-.6*vec2(r1,r2)))*(.5+.5*sin(T*(1.+r1*2.)+r2*50.))*(.5+r1);}
        vec3 mo=normalize(vec3(.32,.36,-.88));float r=dot(d,mo);c+=n*(vec3(1.,.96,.82)*2.2*smoothstep(.99925,.9994,r)*(1.-.35*fb(d.xy*60.))+vec3(.3,.36,.5)*pow(max(r,0.),60.)*.25);}
      if(d.y<0.)c=mix(c,mix(mix(vec3(.3,.36,.22),vec3(.28,.2,.14),g),vec3(.02,.03,.04),n),smoothstep(0.,-.12,d.y));gl_FragColor=vec4(c,1.);}`}),g=new We(new it(100,48,24),d);g.frustumCulled=!1,g.renderOrder=-1,h.add(g),h.fog=new gr("#dcecf5",42,165);let _=new ji,m=new We(g.geometry,d.clone());m.material.uniforms={...f,hdr:{value:2}},_.add(m);let p=new Xs(l),v=null,T=-9,M=new Or("#fff",3);M.castShadow=!0,M.shadow.mapSize.setScalar(o?1024:2048),Object.assign(M.shadow.camera,{left:-15,right:15,top:13,bottom:-9,near:1,far:60}),M.shadow.bias=-4e-4,M.shadow.normalBias=.03,M.shadow.radius=3,h.add(M,M.target),await Ll();let I=Zf(o?256:512);await Ll();let S=rd(h,I,o),x=ed(I);h.add(x.root);let E=(()=>{let Re=new Bt(256,256),Le=Re.clone(),Ce=new vi(-3.9/2,3.9/2,2.5/2,-2.5/2,0,.75);Ce.rotation.x=Math.PI/2,Ce.layers.set(2);let R=new _i;R.onBeforeCompile=Ee=>{Ee.fragmentShader=Ee.fragmentShader.replace("vec4( vec3( 1.0 - fragCoordZ ), opacity )","vec4( vec3( 0.0 ), ( 1.0 - fragCoordZ ) * 1.5 )")},R.depthTest=R.depthWrite=!1;let y=new Dt(qf),ne=new Dt(Yf),Ae=new Wn(y),_e=new dt,Se=new We(new vt(3.9,2.5).rotateX(Math.PI/2),new an({map:Re.texture,transparent:!0,depthWrite:!1,opacity:.85}));return Se.scale.y=-1,Se.position.y=.012,Se.renderOrder=2,_e.add(Se,Ce),h.add(_e),y.depthTest=ne.depthTest=!1,Ee=>{_e.position.x=Ee,_e.updateMatrixWorld(!0);let le=l.getClearAlpha(),oe=h.fog;h.fog=null,h.overrideMaterial=R;let Ne=l.shadowMap.autoUpdate;l.shadowMap.autoUpdate=!1,l.setClearAlpha(0),l.setRenderTarget(Re),l.clear(),l.render(h,Ce),h.overrideMaterial=null;for(let Be of[2.2,1])y.uniforms.tDiffuse.value=Re.texture,y.uniforms.h.value=Be/256,Ae.material=y,l.setRenderTarget(Le),l.clear(),Ae.render(l),ne.uniforms.tDiffuse.value=Le.texture,ne.uniforms.v.value=Be/256,Ae.material=ne,l.setRenderTarget(Re),l.clear(),Ae.render(l);l.setRenderTarget(null),l.setClearAlpha(le),h.fog=oe,l.shadowMap.autoUpdate=Ne}})(),w=new Al(l),b=new gh(h,u,o),C=new Js(new Te(256,256),.3,.55,1);{let se=C.setSize.bind(C);C.setSize=(K,Re)=>se(K>>2,Re>>2)}w.addPass(b),w.addPass(C),w.addPass(new Rl);let N=0,P=0,F=()=>{N=i.clientWidth,P=i.clientHeight,!(!N||!P)&&(l.setPixelRatio(c),l.setSize(N,P),w.setPixelRatio(c),w.setSize(N,P),u.aspect=N/P,b.first=!0,V=!0)},V=!0,$=da(0)-7,k=0,D=0,G=0,ee=!0,q=-1,te=null,xe=0,Z=0,he=0,de=new O,ye=new O,pe=new O,H=new O,J=!1,Q=["#12ffc8","#3b8bff","#a6ff2b","#ff3da8","#19d3ff"].map(se=>new qe(se)),ue=new qe;function j(se,K,Re){let Le=qn(e()),Ce=qn(Le/.1),R=qn((Le-.06)/.9)*4,y=Math.floor(Math.min(3.999,R)),ne=ci(.22,.78,R-y),Ae=qt(da(0)-2.6*(1-Ce),da(0),Ce)+(Le<.06?0:(y+ne)*Rt);if(K)$=Ae,k=0;else if(se){let lt=qn((Ae-$)*9-k*5.2,-16,16);k=qn(k+lt*se,-17,17),$+=k*se,Math.abs(Ae-$)<.002&&Math.abs(k)<.01&&(k=0)}let _e=te??Le,Se=ci(.3,.62,_e)*(1-ci(.66,.84,_e)),Ee=ci(.6,.86,_e);f.g.value=ci(.3,.62,_e),f.n.value=Ee,f.T.value=D;let le=qt(-.75,-1.05,_e),oe=qt(.95,.07,ci(0,.68,_e));f.sun.value.set(Math.sin(le)*Math.cos(oe),Math.sin(oe),_e<.3?Math.cos(le)*Math.cos(oe):qt(Math.cos(le)*Math.cos(oe),-.55,ci(.3,.55,_e))).normalize();let Ne=Math.round(_e*28);if(Ne!=T){T=Ne;let lt=p.fromScene(_,0,.1,200);h.environment=lt.texture,v?.dispose(),v=lt}h.environmentIntensity=qt(.5,2.1,Ee)+Se*.12;let Be=pe.copy(f.sun.value);Be.z=Math.max(Be.z,.42),Be.y=Math.max(Be.y,.2),Ee>.5&&Be.set(.5,.8,.55),Be.normalize(),M.position.set($,0,-3).addScaledVector(Be,30),M.target.position.set($+1,0,-4),M.color.set("#fff3df").lerp(ue.set("#ff9a55"),f.g.value).lerp(ue.set("#8fb0ff"),Ee),M.intensity=Ee<.5?qt(4.6,3.2,f.g.value)*(1-Ee*1.9):(Ee-.5)*2.2,h.fog.color.setRGB(.8,.9,.98).lerp(ue.setRGB(.86,.55,.32),f.g.value).lerp(ue.setRGB(.035,.055,.12),Ee);let B=qn(($-da(0))/Rt,0,4),ve=Math.floor(Math.min(3.999,B));x.setColor(ue.copy(Q[ve]).lerp(Q[ve+1],ci(.3,.7,B-ve))),x.update(se||1/60,$,k,mh,Ee,D),S.tick(D,$,Ee,k),S.size(P*c);let Ie=u.aspect,Ue=qn((1.45-Ie)/.9),Fe=qn(Math.abs(k)/9),Oe=1-ci(0,.1,Le),nt=Math.abs(R-Math.round(R))*2;pe.set(qt(3.4,5.1,Fe)+Ue*-1.2-Oe*(1-Ue)*3.2,qt(qt(4.9,2.2,Fe),2.5,Oe)+Ue*.9*(1-Oe),qt(13.3,8.8,Fe)+Oe*7+Ue*7).add(H.set($,0,0)),re+=(z-re)*.05,me+=(ie-me)*.05,pe.x+=re*.9,pe.y-=me*.35,r()||(pe.x+=Math.sin(D*.31)*.12,pe.y+=Math.sin(D*.43)*.05+Fe*Math.sin(D*31)*.006),H.set($-qt(1.5,.1,Fe)+Ue*.1-Oe*(1-Ue)*3.6,qt(qt(2.75,1.5,Fe),3.1,Oe)+Ue*.3,qt(-3,0,Fe));let Pe=K||!J?1:1-Math.exp(-se*3.4);ye.x+=(pe.x-ye.x)*(K||!J?1:1-Math.exp(-se*9)),ye.y+=(pe.y-ye.y)*Pe,ye.z+=(pe.z-ye.z)*Pe,de.x+=(H.x-de.x)*(K||!J?1:1-Math.exp(-se*9)),de.y+=(H.y-de.y)*Pe,de.z+=(H.z-de.z)*Pe,J=!0,u.position.copy(ye),u.lookAt(de),u.fov=qt(34,42,Fe*.8);let ct=Oe*qt(.2,.17,Ue)+Ue*.13;u.setViewOffset(N,P,0,-ct*P,N,P),u.updateProjectionMatrix(),u.updateMatrixWorld(),g.position.copy(u.position),g.updateMatrixWorld();let Xe=b.m.uniforms;Xe.car.value.set($,0,0),Xe.T.value=D,Xe.day.value=1-ci(.25,.6,_e),Xe.focus.value=qt(ye.distanceTo(H.set($,1,0))*1.14,ye.distanceTo(H),Fe),Xe.ap.value=we?0:qt(3,16,Fe),Xe.mb.value=se&&!r()?qn(.9*(1/60)/se,.2,1.6):0,C.strength=.06+Ee*.3+Se*.08,l.toneMappingExposure=qt(.92,1.25,Ee);let Ge=Le<.05?-1:Math.round(R);Ge!=q&&t?.(q=Ge),i.dataset.night=Ee>.5?1:"",!Re&&(M.shadow.autoUpdate=!1,(K||(fe++&1)==0)&&(M.shadow.needsUpdate=!0),E($),w.render(se),L={calls:b.calls,tri:b.tri})}let z=0,ie=0,re=0,me=0;a||addEventListener("pointermove",se=>{z=se.clientX/innerWidth*2-1,ie=se.clientY/innerHeight*2-1},{passive:!0});let be=new O,De=se=>{let K=i.getBoundingClientRect(),Re=se.clientX-K.left,Le=se.clientY-K.top,Ce=null,R=46;for(let y of S.folk){if(be.copy(y.f.g.position),be.y+=1,be.project(u),be.z>1)continue;let ne=Math.hypot((be.x+1)/2*N-Re,((1-be.y)/2*P-Le)*.6);ne<R&&(R=ne,Ce=y)}return Ce},U=new Hr,W=[0,1,2,3,4].map(se=>new _n(new O(se*Rt-4,0,-12),new O(se*Rt+4,6.2,-5.6))),Y=se=>{let K=i.getBoundingClientRect();U.setFromCamera(new Te((se.clientX-K.left)/K.width*2-1,1-(se.clientY-K.top)/K.height*2),u);let Re=-1,Le=1e9;return W.forEach((Ce,R)=>{let y=U.ray.intersectBox(Ce,be);y&&y.distanceTo(u.position)<Le&&(Le=y.distanceTo(u.position),Re=R)}),Re};i.addEventListener("click",se=>{let K=De(se),Re=Y(se);K?(K.f.poke(),K.key&&n?.(K.key)):Re>=0&&s?.(Re)}),i.addEventListener("pointermove",se=>i.style.cursor=De(se)||Y(se)>=0?"pointer":"",{passive:!0});let we=!1,L,fe=0,Me=se=>{if(requestAnimationFrame(Me),!ee||document.hidden||!N||!i.closest(".g3")){G=se;return}let K=(se-G)/1e3;if(G=se,r()){V&&(V=!1,j(0,!0));return}let Re=qn(K,.001,.05);D+=Re,j(Re),K<.5&&(he+=K,++Z==45&&(he/45>.023&&xe<4&&(xe++,xe==1?c=Math.min(c,1):xe==2?c=.82:xe==3?we=!0:c=.68,F()),Z=he=0))};new ResizeObserver(F).observe(i),F(),new IntersectionObserver(se=>ee=se[0].isIntersecting).observe(i),addEventListener("scroll",()=>V=!0,{passive:!0}),await Ll(),j(0,!0,!0);{let se=[b.q,C._fsQuad,w.passes[2]._fsQuad].filter(Boolean).map(R=>R._mesh),K=new dt;for(let R of[...C.separableBlurMaterials||[],C.materialHighPassFilter,C.compositeMaterial,C.blendMaterial].filter(Boolean))K.add(new We(se[0].geometry,R));let Re=new ji,Le=new Set;h.traverse(R=>{if(!R.isMesh||!R.castShadow)return;let y=R.customDepthMaterial,ne=[!!y,!!R.isInstancedMesh,!!R.instanceColor,R.material.side].join();if(Le.has(ne))return;Le.add(ne);let Ae=y||new _i({depthPacking:ta,side:{0:1,1:0,2:2}[R.material.side]}),_e=R.isInstancedMesh?new gi(R.geometry,Ae,1):new We(R.geometry,Ae);R.instanceColor&&(_e.instanceColor=R.instanceColor),Re.add(_e)}),l.setRenderTarget(b.rt);let Ce=[l.compileAsync(h,u),l.compileAsync(Re,u),l.compileAsync(K,u),...se.slice(0,1).map(R=>l.compileAsync(R,u))];l.setRenderTarget(null),await Promise.all(Ce),await Ll()}return j(0,!0),i.prepend(l.domElement),new URLSearchParams(location.search).has("shot")?window.__s3={step(se,K,Re=1){for(let Le=0;Le<Re;Le++)D+=se,j(se,K)},dbg:{lens:b,bloom:C,sun:M,R:l,scene:h,cam:u,comp:w,cs:E},info:()=>({cnt:L,gl:(se=>se.getParameter(se.getExtension("WEBGL_debug_renderer_info").UNMASKED_RENDERER_WEBGL))(l.getContext()),x:$,v:k,lite:o}),hold(){ee=!1}}:requestAnimationFrame(Me),{set sky(se){te=se,V=!0},get sky(){return te}}}export{GM as start};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
