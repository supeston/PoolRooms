(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ki="170",_u=0,al=1,Tu=2,Rc=1,Pc=2,Kn=3,si=0,Pt=1,kt=2,Yt=0,fs=1,Xr=2,ol=3,ll=4,Eu=5,Ui=100,bu=101,Cu=102,Du=103,Ru=104,Pu=200,Iu=201,Lu=202,Bu=203,Xa=204,Za=205,Uu=206,Fu=207,Nu=208,Ou=209,zu=210,Gu=211,Hu=212,ku=213,Vu=214,qa=0,Zr=1,Qa=2,gs=3,Ka=4,ja=5,Ja=6,$a=7,Ic=0,Wu=1,Yu=2,ni=0,Xu=1,Zu=2,qu=3,Qu=4,Ku=5,ju=6,Ju=7,Lc=300,vs=301,xs=302,eo=303,to=304,Jr=306,Oi=1e3,vn=1001,no=1002,Xt=1003,$u=1004,ir=1005,At=1006,aa=1007,$n=1008,Wt=1009,Bc=1010,Uc=1011,qs=1012,Ho=1013,Mi=1014,Cn=1015,Dn=1016,ko=1017,Vo=1018,zi=1020,Fc=35902,Nc=1021,Oc=1022,Vt=1023,zc=1024,Gc=1025,Ni=1026,Gi=1027,Wo=1028,Yo=1029,Hc=1030,Xo=1031,Zo=1033,zr=33776,Gr=33777,Hr=33778,kr=33779,io=35840,so=35841,ro=35842,ao=35843,oo=36196,lo=37492,co=37496,uo=37808,ho=37809,fo=37810,po=37811,mo=37812,go=37813,vo=37814,xo=37815,Mo=37816,Ao=37817,wo=37818,yo=37819,So=37820,_o=37821,Vr=36492,To=36494,Eo=36495,kc=36283,bo=36284,Co=36285,Do=36286,Vi=3200,eh=3201,Vc=0,th=1,Fn="",ht="srgb",Ai="srgb-linear",$r="linear",mt="srgb",Xi=7680,cl=519,nh=512,ih=513,sh=514,Wc=515,rh=516,ah=517,oh=518,lh=519,ul=35044,hl="300 es",ei=2e3,qr=2001;class ri{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const qt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let dl=1234567;const Vs=Math.PI/180,Ms=180/Math.PI;function Wi(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(qt[n&255]+qt[n>>8&255]+qt[n>>16&255]+qt[n>>24&255]+"-"+qt[e&255]+qt[e>>8&255]+"-"+qt[e>>16&15|64]+qt[e>>24&255]+"-"+qt[t&63|128]+qt[t>>8&255]+"-"+qt[t>>16&255]+qt[t>>24&255]+qt[i&255]+qt[i>>8&255]+qt[i>>16&255]+qt[i>>24&255]).toLowerCase()}function Ut(n,e,t){return Math.max(e,Math.min(t,n))}function qo(n,e){return(n%e+e)%e}function ch(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function uh(n,e,t){return n!==e?(t-n)/(e-n):0}function Ws(n,e,t){return(1-t)*n+t*e}function hh(n,e,t,i){return Ws(n,e,1-Math.exp(-t*i))}function dh(n,e=1){return e-Math.abs(qo(n,e*2)-e)}function fh(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ph(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function mh(n,e){return n+Math.floor(Math.random()*(e-n+1))}function gh(n,e){return n+Math.random()*(e-n)}function vh(n){return n*(.5-Math.random())}function xh(n){n!==void 0&&(dl=n);let e=dl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Mh(n){return n*Vs}function Ah(n){return n*Ms}function wh(n){return(n&n-1)===0&&n!==0}function yh(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Sh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function _h(n,e,t,i,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),d=a((e-i)/2),p=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*m,l*p,o*c);break;case"YXY":n.set(l*p,o*h,l*m,o*c);break;case"ZYZ":n.set(l*m,l*p,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function ls(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function $t(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const se={DEG2RAD:Vs,RAD2DEG:Ms,generateUUID:Wi,clamp:Ut,euclideanModulo:qo,mapLinear:ch,inverseLerp:uh,lerp:Ws,damp:hh,pingpong:dh,smoothstep:fh,smootherstep:ph,randInt:mh,randFloat:gh,randFloatSpread:vh,seededRandom:xh,degToRad:Mh,radToDeg:Ah,isPowerOfTwo:wh,ceilPowerOfTwo:yh,floorPowerOfTwo:Sh,setQuaternionFromProperEuler:_h,normalize:$t,denormalize:ls};class me{constructor(e=0,t=0){me.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class et{constructor(e,t,i,s,r,a,o,l,c){et.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],x=s[0],g=s[3],f=s[6],A=s[1],M=s[4],v=s[7],_=s[2],w=s[5],T=s[8];return r[0]=a*x+o*A+l*_,r[3]=a*g+o*M+l*w,r[6]=a*f+o*v+l*T,r[1]=c*x+h*A+u*_,r[4]=c*g+h*M+u*w,r[7]=c*f+h*v+u*T,r[2]=d*x+p*A+m*_,r[5]=d*g+p*M+m*w,r[8]=d*f+p*v+m*T,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,m=t*u+i*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/m;return e[0]=u*x,e[1]=(s*c-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=d*x,e[4]=(h*t-s*l)*x,e[5]=(s*r-o*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(oa.makeScale(e,t)),this}rotate(e){return this.premultiply(oa.makeRotation(-e)),this}translate(e,t){return this.premultiply(oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const oa=new et;function Yc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Qr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Th(){const n=Qr("canvas");return n.style.display="block",n}const fl={};function Hs(n){n in fl||(fl[n]=!0,console.warn(n))}function Eh(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function bh(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Ch(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const lt={enabled:!0,workingColorSpace:Ai,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===mt&&(n.r=ii(n.r),n.g=ii(n.g),n.b=ii(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===mt&&(n.r=ps(n.r),n.g=ps(n.g),n.b=ps(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Fn?$r:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ps(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const pl=[.64,.33,.3,.6,.15,.06],ml=[.2126,.7152,.0722],gl=[.3127,.329],vl=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xl=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);lt.define({[Ai]:{primaries:pl,whitePoint:gl,transfer:$r,toXYZ:vl,fromXYZ:xl,luminanceCoefficients:ml,workingColorSpaceConfig:{unpackColorSpace:ht},outputColorSpaceConfig:{drawingBufferColorSpace:ht}},[ht]:{primaries:pl,whitePoint:gl,transfer:mt,toXYZ:vl,fromXYZ:xl,luminanceCoefficients:ml,outputColorSpaceConfig:{drawingBufferColorSpace:ht}}});let Zi;class Dh{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Zi===void 0&&(Zi=Qr("canvas")),Zi.width=e.width,Zi.height=e.height;const i=Zi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Zi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Qr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ii(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ii(t[i]/255)*255):t[i]=ii(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rh=0;class Xc{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rh++}),this.uuid=Wi(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(la(s[a].image)):r.push(la(s[a]))}else r=la(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function la(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Dh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Ph=0;class Ft extends ri{constructor(e=Ft.DEFAULT_IMAGE,t=Ft.DEFAULT_MAPPING,i=vn,s=vn,r=At,a=$n,o=Vt,l=Wt,c=Ft.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ph++}),this.uuid=Wi(),this.name="",this.source=new Xc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new me(0,0),this.repeat=new me(1,1),this.center=new me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Oi:e.x=e.x-Math.floor(e.x);break;case vn:e.x=e.x<0?0:1;break;case no:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Oi:e.y=e.y-Math.floor(e.y);break;case vn:e.y=e.y<0?0:1;break;case no:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=Lc;Ft.DEFAULT_ANISOTROPY=1;class ft{constructor(e=0,t=0,i=0,s=1){ft.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],x=l[2],g=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const M=(c+1)/2,v=(p+1)/2,_=(f+1)/2,w=(h+d)/4,T=(u+x)/4,E=(m+g)/4;return M>v&&M>_?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=w/i,r=T/i):v>_?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=E/s):_<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(_),i=T/r,s=E/r),this.set(i,s,r,t),this}let A=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(A)<.001&&(A=1),this.x=(g-m)/A,this.y=(u-x)/A,this.z=(d-h)/A,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ih extends ri{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);const s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:At,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Ft(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Xc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class bt extends Ih{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Zc extends Ft{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lh extends Ft{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tr{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const d=r[a+0],p=r[a+1],m=r[a+2],x=r[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=d,e[t+1]=p,e[t+2]=m,e[t+3]=x;return}if(u!==x||l!==d||c!==p||h!==m){let g=1-o;const f=l*d+c*p+h*m+u*x,A=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const _=Math.sqrt(M),w=Math.atan2(_,f*A);g=Math.sin(g*w)/_,o=Math.sin(o*w)/_}const v=o*A;if(l=l*g+d*v,c=c*g+p*v,h=h*g+m*v,u=u*g+x*v,g===1-o){const _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return e[t]=o*m+h*u+l*p-c*d,e[t+1]=l*m+h*d+c*u-o*p,e[t+2]=c*m+h*p+o*d-l*u,e[t+3]=h*m-o*u-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=i+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-t;return this._w=p*a+t*this._w,this._x=p*i+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-t)*h)/c,d=Math.sin(t*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,i=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ml.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ml.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ca.copy(this).projectOnVector(e),this.sub(ca)}reflect(e){return this.sub(ca.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ca=new N,Ml=new tr;class ai{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sr.copy(i.boundingBox)),sr.applyMatrix4(e.matrixWorld),this.union(sr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cs),rr.subVectors(this.max,Cs),qi.subVectors(e.a,Cs),Qi.subVectors(e.b,Cs),Ki.subVectors(e.c,Cs),ui.subVectors(Qi,qi),hi.subVectors(Ki,Qi),yi.subVectors(qi,Ki);let t=[0,-ui.z,ui.y,0,-hi.z,hi.y,0,-yi.z,yi.y,ui.z,0,-ui.x,hi.z,0,-hi.x,yi.z,0,-yi.x,-ui.y,ui.x,0,-hi.y,hi.x,0,-yi.y,yi.x,0];return!ua(t,qi,Qi,Ki,rr)||(t=[1,0,0,0,1,0,0,0,1],!ua(t,qi,Qi,Ki,rr))?!1:(ar.crossVectors(ui,hi),t=[ar.x,ar.y,ar.z],ua(t,qi,Qi,Ki,rr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Yn=[new N,new N,new N,new N,new N,new N,new N,new N],_n=new N,sr=new ai,qi=new N,Qi=new N,Ki=new N,ui=new N,hi=new N,yi=new N,Cs=new N,rr=new N,ar=new N,Si=new N;function ua(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Si.fromArray(n,r);const o=s.x*Math.abs(Si.x)+s.y*Math.abs(Si.y)+s.z*Math.abs(Si.z),l=e.dot(Si),c=t.dot(Si),h=i.dot(Si);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Bh=new ai,Ds=new N,ha=new N;class Ss{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Bh.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ds.subVectors(e,this.center);const t=Ds.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ds,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ds.copy(e.center).add(ha)),this.expandByPoint(Ds.copy(e.center).sub(ha))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Xn=new N,da=new N,or=new N,di=new N,fa=new N,lr=new N,pa=new N;class qc{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Xn.copy(this.origin).addScaledVector(this.direction,t),Xn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){da.copy(e).add(t).multiplyScalar(.5),or.copy(t).sub(e).normalize(),di.copy(this.origin).sub(da);const r=e.distanceTo(t)*.5,a=-this.direction.dot(or),o=di.dot(this.direction),l=-di.dot(or),c=di.lengthSq(),h=Math.abs(1-a*a);let u,d,p,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){const x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(da).addScaledVector(or,d),p}intersectSphere(e,t){Xn.subVectors(e.center,this.origin);const i=Xn.dot(this.direction),s=Xn.dot(Xn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Xn)!==null}intersectTriangle(e,t,i,s,r){fa.subVectors(t,e),lr.subVectors(i,e),pa.crossVectors(fa,lr);let a=this.direction.dot(pa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;di.subVectors(this.origin,e);const l=o*this.direction.dot(lr.crossVectors(di,lr));if(l<0)return null;const c=o*this.direction.dot(fa.cross(di));if(c<0||l+c>a)return null;const h=-o*di.dot(pa);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ot{constructor(e,t,i,s,r,a,o,l,c,h,u,d,p,m,x,g){ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,h,u,d,p,m,x,g)}set(e,t,i,s,r,a,o,l,c,h,u,d,p,m,x,g){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=x,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ot().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,s=1/ji.setFromMatrixColumn(e,0).length(),r=1/ji.setFromMatrixColumn(e,1).length(),a=1/ji.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,p=a*u,m=o*h,x=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=d-x*c,t[9]=-o*l,t[2]=x-d*c,t[6]=m+p*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,p=l*u,m=c*h,x=c*u;t[0]=d+x*o,t[4]=m*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-m,t[6]=x+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,p=l*u,m=c*h,x=c*u;t[0]=d-x*o,t[4]=-a*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=a*h,t[9]=x-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,p=a*u,m=o*h,x=o*u;t[0]=l*h,t[4]=m*c-p,t[8]=d*c+x,t[1]=l*u,t[5]=x*c+d,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=x-d*u,t[8]=m*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+m,t[10]=d-x*u}else if(e.order==="XZY"){const d=a*l,p=a*c,m=o*l,x=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+x,t[5]=a*h,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*h,t[10]=x*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uh,e,Fh)}lookAt(e,t,i){const s=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),fi.crossVectors(i,hn),fi.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),fi.crossVectors(i,hn)),fi.normalize(),cr.crossVectors(hn,fi),s[0]=fi.x,s[4]=cr.x,s[8]=hn.x,s[1]=fi.y,s[5]=cr.y,s[9]=hn.y,s[2]=fi.z,s[6]=cr.z,s[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],x=i[6],g=i[10],f=i[14],A=i[3],M=i[7],v=i[11],_=i[15],w=s[0],T=s[4],E=s[8],S=s[12],y=s[1],b=s[5],B=s[9],R=s[13],P=s[2],I=s[6],F=s[10],z=s[14],O=s[3],H=s[7],Q=s[11],oe=s[15];return r[0]=a*w+o*y+l*P+c*O,r[4]=a*T+o*b+l*I+c*H,r[8]=a*E+o*B+l*F+c*Q,r[12]=a*S+o*R+l*z+c*oe,r[1]=h*w+u*y+d*P+p*O,r[5]=h*T+u*b+d*I+p*H,r[9]=h*E+u*B+d*F+p*Q,r[13]=h*S+u*R+d*z+p*oe,r[2]=m*w+x*y+g*P+f*O,r[6]=m*T+x*b+g*I+f*H,r[10]=m*E+x*B+g*F+f*Q,r[14]=m*S+x*R+g*z+f*oe,r[3]=A*w+M*y+v*P+_*O,r[7]=A*T+M*b+v*I+_*H,r[11]=A*E+M*B+v*F+_*Q,r[15]=A*S+M*R+v*z+_*oe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],p=e[14],m=e[3],x=e[7],g=e[11],f=e[15];return m*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*p-i*l*p)+x*(+t*l*p-t*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+g*(+t*c*u-t*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+f*(-s*o*h-t*l*u+t*o*d+s*a*u-i*a*d+i*l*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],p=e[11],m=e[12],x=e[13],g=e[14],f=e[15],A=u*g*c-x*d*c+x*l*p-o*g*p-u*l*f+o*d*f,M=m*d*c-h*g*c-m*l*p+a*g*p+h*l*f-a*d*f,v=h*x*c-m*u*c+m*o*p-a*x*p-h*o*f+a*u*f,_=m*u*l-h*x*l-m*o*d+a*x*d+h*o*g-a*u*g,w=t*A+i*M+s*v+r*_;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/w;return e[0]=A*T,e[1]=(x*d*r-u*g*r-x*s*p+i*g*p+u*s*f-i*d*f)*T,e[2]=(o*g*r-x*l*r+x*s*c-i*g*c-o*s*f+i*l*f)*T,e[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*p-i*l*p)*T,e[4]=M*T,e[5]=(h*g*r-m*d*r+m*s*p-t*g*p-h*s*f+t*d*f)*T,e[6]=(m*l*r-a*g*r-m*s*c+t*g*c+a*s*f-t*l*f)*T,e[7]=(a*d*r-h*l*r+h*s*c-t*d*c-a*s*p+t*l*p)*T,e[8]=v*T,e[9]=(m*u*r-h*x*r-m*i*p+t*x*p+h*i*f-t*u*f)*T,e[10]=(a*x*r-m*o*r+m*i*c-t*x*c-a*i*f+t*o*f)*T,e[11]=(h*o*r-a*u*r-h*i*c+t*u*c+a*i*p-t*o*p)*T,e[12]=_*T,e[13]=(h*x*s-m*u*s+m*i*d-t*x*d-h*i*g+t*u*g)*T,e[14]=(m*o*s-a*x*s-m*i*l+t*x*l+a*i*g-t*o*g)*T,e[15]=(a*u*s-h*o*s+h*i*l-t*u*l-a*i*d+t*o*d)*T,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,m=r*u,x=a*h,g=a*u,f=o*u,A=l*c,M=l*h,v=l*u,_=i.x,w=i.y,T=i.z;return s[0]=(1-(x+f))*_,s[1]=(p+v)*_,s[2]=(m-M)*_,s[3]=0,s[4]=(p-v)*w,s[5]=(1-(d+f))*w,s[6]=(g+A)*w,s[7]=0,s[8]=(m+M)*T,s[9]=(g-A)*T,s[10]=(1-(d+x))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;let r=ji.set(s[0],s[1],s[2]).length();const a=ji.set(s[4],s[5],s[6]).length(),o=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],Tn.copy(this);const c=1/r,h=1/a,u=1/o;return Tn.elements[0]*=c,Tn.elements[1]*=c,Tn.elements[2]*=c,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=u,Tn.elements[9]*=u,Tn.elements[10]*=u,t.setFromRotationMatrix(Tn),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=ei){const l=this.elements,c=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),d=(i+s)/(i-s);let p,m;if(o===ei)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===qr)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=ei){const l=this.elements,c=1/(t-e),h=1/(i-s),u=1/(a-r),d=(t+e)*c,p=(i+s)*h;let m,x;if(o===ei)m=(a+r)*u,x=-2*u;else if(o===qr)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ji=new N,Tn=new ot,Uh=new N(0,0,0),Fh=new N(1,1,1),fi=new N,cr=new N,hn=new N,Al=new ot,wl=new tr;class Hn{constructor(e=0,t=0,i=0,s=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ut(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Al.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Al,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wl.setFromEuler(this),this.setFromQuaternion(wl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class Qc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Nh=0;const yl=new N,Ji=new tr,Zn=new ot,ur=new N,Rs=new N,Oh=new N,zh=new tr,Sl=new N(1,0,0),_l=new N(0,1,0),Tl=new N(0,0,1),El={type:"added"},Gh={type:"removed"},$i={type:"childadded",child:null},ma={type:"childremoved",child:null};class Mt extends ri{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Mt.DEFAULT_UP.clone();const e=new N,t=new Hn,i=new tr,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ot},normalMatrix:{value:new et}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Mt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(e,t){return Ji.setFromAxisAngle(e,t),this.quaternion.premultiply(Ji),this}rotateX(e){return this.rotateOnAxis(Sl,e)}rotateY(e){return this.rotateOnAxis(_l,e)}rotateZ(e){return this.rotateOnAxis(Tl,e)}translateOnAxis(e,t){return yl.copy(e).applyQuaternion(this.quaternion),this.position.add(yl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Sl,e)}translateY(e){return this.translateOnAxis(_l,e)}translateZ(e){return this.translateOnAxis(Tl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ur.copy(e):ur.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Rs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zn.lookAt(Rs,ur,this.up):Zn.lookAt(ur,Rs,this.up),this.quaternion.setFromRotationMatrix(Zn),s&&(Zn.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(Zn),this.quaternion.premultiply(Ji.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(El),$i.child=e,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Gh),ma.child=e,this.dispatchEvent(ma),ma.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(El),$i.child=e,this.dispatchEvent($i),$i.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,e,Oh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rs,zh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),p=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}}Mt.DEFAULT_UP=new N(0,1,0);Mt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Mt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const En=new N,qn=new N,ga=new N,Qn=new N,es=new N,ts=new N,bl=new N,va=new N,xa=new N,Ma=new N,Aa=new ft,wa=new ft,ya=new ft;class bn{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),En.subVectors(e,t),s.cross(En);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){En.subVectors(s,t),qn.subVectors(i,t),ga.subVectors(e,t);const a=En.dot(En),o=En.dot(qn),l=En.dot(ga),c=qn.dot(qn),h=qn.dot(ga),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qn.x),l.addScaledVector(a,Qn.y),l.addScaledVector(o,Qn.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return Aa.setScalar(0),wa.setScalar(0),ya.setScalar(0),Aa.fromBufferAttribute(e,t),wa.fromBufferAttribute(e,i),ya.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Aa,r.x),a.addScaledVector(wa,r.y),a.addScaledVector(ya,r.z),a}static isFrontFacing(e,t,i,s){return En.subVectors(i,t),qn.subVectors(e,t),En.cross(qn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return En.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),En.cross(qn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return bn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return bn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return bn.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return bn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return bn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;es.subVectors(s,i),ts.subVectors(r,i),va.subVectors(e,i);const l=es.dot(va),c=ts.dot(va);if(l<=0&&c<=0)return t.copy(i);xa.subVectors(e,s);const h=es.dot(xa),u=ts.dot(xa);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),t.copy(i).addScaledVector(es,a);Ma.subVectors(e,r);const p=es.dot(Ma),m=ts.dot(Ma);if(m>=0&&p<=m)return t.copy(r);const x=p*c-l*m;if(x<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(ts,o);const g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return bl.subVectors(r,s),o=(u-h)/(u-h+(p-m)),t.copy(s).addScaledVector(bl,o);const f=1/(g+x+d);return a=x*f,o=d*f,t.copy(i).addScaledVector(es,a).addScaledVector(ts,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Kc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},hr={h:0,s:0,l:0};function Sa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class ze{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=qo(e,1),t=Ut(t,0,1),i=Ut(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Sa(a,r,e+1/3),this.g=Sa(a,r,e),this.b=Sa(a,r,e-1/3)}return lt.toWorkingColorSpace(this,s),this}setStyle(e,t=ht){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ht){const i=Kc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ii(e.r),this.g=ii(e.g),this.b=ii(e.b),this}copyLinearToSRGB(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ht){return lt.fromWorkingColorSpace(Qt.copy(this),e),Math.round(Ut(Qt.r*255,0,255))*65536+Math.round(Ut(Qt.g*255,0,255))*256+Math.round(Ut(Qt.b*255,0,255))}getHexString(e=ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.fromWorkingColorSpace(Qt.copy(this),t);const i=Qt.r,s=Qt.g,r=Qt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=lt.workingColorSpace){return lt.fromWorkingColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=ht){lt.fromWorkingColorSpace(Qt.copy(this),e);const t=Qt.r,i=Qt.g,s=Qt.b;return e!==ht?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(pi),this.setHSL(pi.h+e,pi.s+t,pi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(pi),e.getHSL(hr);const i=Ws(pi.h,hr.h,t),s=Ws(pi.s,hr.s,t),r=Ws(pi.l,hr.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Qt=new ze;ze.NAMES=Kc;let Hh=0;class wi extends ri{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=Wi(),this.name="",this.blending=fs,this.side=si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xa,this.blendDst=Za,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(i.blending=this.blending),this.side!==si&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xa&&(i.blendSrc=this.blendSrc),this.blendDst!==Za&&(i.blendDst=this.blendDst),this.blendEquation!==Ui&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==gs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==cl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class tn extends wi{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Jn=kh();function kh(){const n=new ArrayBuffer(4),e=new Float32Array(n),t=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){const c=l-127;c<-27?(i[l]=0,i[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(i[l]=1024>>-c-14,i[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(i[l]=c+15<<10,i[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(i[l]=31744,i[l|256]=64512,s[l]=24,s[l|256]=24):(i[l]=31744,i[l|256]=64512,s[l]=13,s[l|256]=13)}const r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function Vh(n){Math.abs(n)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),n=Ut(n,-65504,65504),Jn.floatView[0]=n;const e=Jn.uint32View[0],t=e>>23&511;return Jn.baseTable[t]+((e&8388607)>>Jn.shiftTable[t])}function Wh(n){const e=n>>10;return Jn.uint32View[0]=Jn.mantissaTable[Jn.offsetTable[e]+(n&1023)]+Jn.exponentTable[e],Jn.floatView[0]}const _a={toHalfFloat:Vh,fromHalfFloat:Wh},It=new N,dr=new me;class xt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ul,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXY(t,dr.x,dr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=ls(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=$t(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ls(t,this.array)),t}setX(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ls(t,this.array)),t}setY(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ls(t,this.array)),t}setZ(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ls(t,this.array)),t}setW(e,t){return this.normalized&&(t=$t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),s=$t(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=$t(t,this.array),i=$t(i,this.array),s=$t(s,this.array),r=$t(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ul&&(e.usage=this.usage),e}}class jc extends xt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Jc extends xt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class je extends xt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Yh=0;const An=new ot,Ta=new Mt,ns=new N,dn=new ai,Ps=new ai,Ht=new N;class wt extends ri{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Yh++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Yc(e)?Jc:jc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new et().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,i){return An.makeTranslation(e,t,i),this.applyMatrix4(An),this}scale(e,t,i){return An.makeScale(e,t,i),this.applyMatrix4(An),this}lookAt(e){return Ta.lookAt(e),Ta.updateMatrix(),this.applyMatrix4(Ta.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new je(i,3))}else{for(let i=0,s=t.count;i<s;i++){const r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ps.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(dn.min,Ps.min),dn.expandByPoint(Ht),Ht.addVectors(dn.max,Ps.max),dn.expandByPoint(Ht)):(dn.expandByPoint(Ps.min),dn.expandByPoint(Ps.max))}dn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ht));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ht.fromBufferAttribute(o,c),l&&(ns.fromBufferAttribute(e,c),Ht.add(ns)),s=Math.max(s,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let E=0;E<i.count;E++)o[E]=new N,l[E]=new N;const c=new N,h=new N,u=new N,d=new me,p=new me,m=new me,x=new N,g=new N;function f(E,S,y){c.fromBufferAttribute(i,E),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,E),p.fromBufferAttribute(r,S),m.fromBufferAttribute(r,y),h.sub(c),u.sub(c),p.sub(d),m.sub(d);const b=1/(p.x*m.y-m.x*p.y);isFinite(b)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(b),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(b),o[E].add(x),o[S].add(x),o[y].add(x),l[E].add(g),l[S].add(g),l[y].add(g))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let E=0,S=A.length;E<S;++E){const y=A[E],b=y.start,B=y.count;for(let R=b,P=b+B;R<P;R+=3)f(e.getX(R+0),e.getX(R+1),e.getX(R+2))}const M=new N,v=new N,_=new N,w=new N;function T(E){_.fromBufferAttribute(s,E),w.copy(_);const S=o[E];M.copy(S),M.sub(_.multiplyScalar(_.dot(S))).normalize(),v.crossVectors(w,S);const b=v.dot(l[E])<0?-1:1;a.setXYZW(E,M.x,M.y,M.z,b)}for(let E=0,S=A.length;E<S;++E){const y=A[E],b=y.start,B=y.count;for(let R=b,P=b+B;R<P;R+=3)T(e.getX(R+0)),T(e.getX(R+1)),T(e.getX(R+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new xt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(e)for(let d=0,p=e.count;d<p;d+=3){const m=e.getX(d+0),x=e.getX(d+1),g=e.getX(d+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let p=0,m=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let f=0;f<h;f++)d[m++]=c[p++]}return new xt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new wt,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cl=new ot,_i=new qc,fr=new Ss,Dl=new N,pr=new N,mr=new N,gr=new N,Ea=new N,vr=new N,Rl=new N,xr=new N;class Ne extends Mt{constructor(e=new wt,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){vr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Ea.fromBufferAttribute(u,e),a?vr.addScaledVector(Ea,h):vr.addScaledVector(Ea.sub(t),h))}t.add(vr)}return t}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fr.copy(i.boundingSphere),fr.applyMatrix4(r),_i.copy(e.ray).recast(e.near),!(fr.containsPoint(_i.origin)===!1&&(_i.intersectSphere(fr,Dl)===null||_i.origin.distanceToSquared(Dl)>(e.far-e.near)**2))&&(Cl.copy(r).invert(),_i.copy(e.ray).applyMatrix4(Cl),!(i.boundingBox!==null&&_i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_i)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){const g=d[m],f=a[g.materialIndex],A=Math.max(g.start,p.start),M=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let v=A,_=M;v<_;v+=3){const w=o.getX(v),T=o.getX(v+1),E=o.getX(v+2);s=Mr(this,f,e,i,c,h,u,w,T,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){const A=o.getX(g),M=o.getX(g+1),v=o.getX(g+2);s=Mr(this,a,e,i,c,h,u,A,M,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,x=d.length;m<x;m++){const g=d[m],f=a[g.materialIndex],A=Math.max(g.start,p.start),M=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let v=A,_=M;v<_;v+=3){const w=v,T=v+1,E=v+2;s=Mr(this,f,e,i,c,h,u,w,T,E),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let g=m,f=x;g<f;g+=3){const A=g,M=g+1,v=g+2;s=Mr(this,a,e,i,c,h,u,A,M,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Xh(n,e,t,i,s,r,a,o){let l;if(e.side===Pt?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===si,o),l===null)return null;xr.copy(o),xr.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(xr);return c<t.near||c>t.far?null:{distance:c,point:xr.clone(),object:n}}function Mr(n,e,t,i,s,r,a,o,l,c){n.getVertexPosition(o,pr),n.getVertexPosition(l,mr),n.getVertexPosition(c,gr);const h=Xh(n,e,t,i,pr,mr,gr,Rl);if(h){const u=new N;bn.getBarycoord(Rl,pr,mr,gr,u),s&&(h.uv=bn.getInterpolatedAttribute(s,o,l,c,u,new me)),r&&(h.uv1=bn.getInterpolatedAttribute(r,o,l,c,u,new me)),a&&(h.normal=bn.getInterpolatedAttribute(a,o,l,c,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new N,materialIndex:0};bn.getNormal(pr,mr,gr,d.normal),h.face=d,h.barycoord=u}return h}class Kt extends wt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,p=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new je(c,3)),this.setAttribute("normal",new je(h,3)),this.setAttribute("uv",new je(u,2));function m(x,g,f,A,M,v,_,w,T,E,S){const y=v/T,b=_/E,B=v/2,R=_/2,P=w/2,I=T+1,F=E+1;let z=0,O=0;const H=new N;for(let Q=0;Q<F;Q++){const oe=Q*b-R;for(let ee=0;ee<I;ee++){const ve=ee*y-B;H[x]=ve*A,H[g]=oe*M,H[f]=P,c.push(H.x,H.y,H.z),H[x]=0,H[g]=0,H[f]=w>0?1:-1,h.push(H.x,H.y,H.z),u.push(ee/T),u.push(1-Q/E),z+=1}}for(let Q=0;Q<E;Q++)for(let oe=0;oe<T;oe++){const ee=d+oe+I*Q,ve=d+oe+I*(Q+1),W=d+(oe+1)+I*(Q+1),Y=d+(oe+1)+I*Q;l.push(ee,ve,Y),l.push(ve,W,Y),O+=6}o.addGroup(p,O,S),p+=O,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function As(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function en(n){const e={};for(let t=0;t<n.length;t++){const i=As(n[t]);for(const s in i)e[s]=i[s]}return e}function Zh(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function $c(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}const qh={clone:As,merge:en};var Qh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class yt extends wi{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qh,this.fragmentShader=Kh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=As(e.uniforms),this.uniformsGroups=Zh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class eu extends Mt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=ei}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mi=new N,Pl=new me,Il=new me;class jt extends eu{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ms*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Vs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ms*2*Math.atan(Math.tan(Vs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(mi.x,mi.y).multiplyScalar(-e/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(mi.x,mi.y).multiplyScalar(-e/mi.z)}getViewSize(e,t){return this.getViewBounds(e,Pl,Il),t.subVectors(Il,Pl)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Vs*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const is=-90,ss=1;class jh extends Mt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new jt(is,ss,e,t);s.layers=this.layers,this.add(s);const r=new jt(is,ss,e,t);r.layers=this.layers,this.add(r);const a=new jt(is,ss,e,t);a.layers=this.layers,this.add(a);const o=new jt(is,ss,e,t);o.layers=this.layers,this.add(o);const l=new jt(is,ss,e,t);l.layers=this.layers,this.add(l);const c=new jt(is,ss,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===ei)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===qr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,l),e.setRenderTarget(i,4,s),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class tu extends Ft{constructor(e,t,i,s,r,a,o,l,c,h){e=e!==void 0?e:[],t=t!==void 0?t:vs,super(e,t,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Jh extends bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new tu(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:At}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Kt(5,5,5),r=new yt({name:"CubemapFromEquirect",uniforms:As(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pt,blending:Yt});r.uniforms.tEquirect.value=t;const a=new Ne(s,r),o=t.minFilter;return t.minFilter===$n&&(t.minFilter=At),new jh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const ba=new N,$h=new N,ed=new et;class jn{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=ba.subVectors(i,t).cross($h.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ba),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||ed.getNormalMatrix(e),s=this.coplanarPoint(ba).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ti=new Ss,Ar=new N;class ea{constructor(e=new jn,t=new jn,i=new jn,s=new jn,r=new jn,a=new jn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ei){const i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],m=s[9],x=s[10],g=s[11],f=s[12],A=s[13],M=s[14],v=s[15];if(i[0].setComponents(l-r,d-c,g-p,v-f).normalize(),i[1].setComponents(l+r,d+c,g+p,v+f).normalize(),i[2].setComponents(l+a,d+h,g+m,v+A).normalize(),i[3].setComponents(l-a,d-h,g-m,v-A).normalize(),i[4].setComponents(l-o,d-u,g-x,v-M).normalize(),t===ei)i[5].setComponents(l+o,d+u,g+x,v+M).normalize();else if(t===qr)i[5].setComponents(o,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ti)}intersectsSprite(e){return Ti.center.set(0,0,0),Ti.radius=.7071067811865476,Ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ti)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(Ar.x=s.normal.x>0?e.max.x:e.min.x,Ar.y=s.normal.y>0?e.max.y:e.min.y,Ar.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ar)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function nu(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function td(n){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){const m=u[d],x=u[p];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){const x=u[p];n.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Lt extends wt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,p=[],m=[],x=[],g=[];for(let f=0;f<h;f++){const A=f*d-a;for(let M=0;M<c;M++){const v=M*u-r;m.push(v,-A,0),x.push(0,0,1),g.push(M/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let A=0;A<o;A++){const M=A+c*f,v=A+c*(f+1),_=A+1+c*(f+1),w=A+1+c*f;p.push(M,v,w),p.push(v,_,w)}this.setIndex(p),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Lt(e.width,e.height,e.widthSegments,e.heightSegments)}}var nd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,id=`#ifdef USE_ALPHAHASH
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
#endif`,sd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ad=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,od=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ld=`#ifdef USE_AOMAP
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
#endif`,cd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ud=`#ifdef USE_BATCHING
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
#endif`,hd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,md=`#ifdef USE_IRIDESCENCE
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
#endif`,gd=`#ifdef USE_BUMPMAP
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
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Td=`#define PI 3.141592653589793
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
} // validated`,Ed=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bd=`vec3 transformedNormal = objectNormal;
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
#endif`,Cd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Id="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ld=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bd=`#ifdef USE_ENVMAP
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
#endif`,Ud=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fd=`#ifdef USE_ENVMAP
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
#endif`,Nd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Od=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Gd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vd=`#ifdef USE_GRADIENTMAP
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
}`,Wd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zd=`uniform bool receiveShadow;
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
#endif`,qd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Kd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$d=`PhysicalMaterial material;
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
#endif`,ef=`struct PhysicalMaterial {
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
}`,tf=`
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
#endif`,nf=`#if defined( RE_IndirectDiffuse )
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
#endif`,sf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,af=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,of=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,df=`#if defined( USE_POINTS_UV )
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
#endif`,ff=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xf=`#ifdef USE_MORPHTARGETS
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
#endif`,Mf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_f=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Tf=`#ifdef USE_NORMALMAP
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
#endif`,Ef=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,bf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Cf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Df=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Pf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,If=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Uf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ff=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Of=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hf=`float getShadowMask() {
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
}`,kf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vf=`#ifdef USE_SKINNING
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
#endif`,Wf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Yf=`#ifdef USE_SKINNING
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
#endif`,Xf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,qf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kf=`#ifdef USE_TRANSMISSION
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
#endif`,jf=`#ifdef USE_TRANSMISSION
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
#endif`,Jf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ep=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const np=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ip=`uniform sampler2D t2D;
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,op=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lp=`#include <common>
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
}`,cp=`#if DEPTH_PACKING == 3200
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
}`,up=`#define DISTANCE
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
}`,hp=`#define DISTANCE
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
}`,dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pp=`uniform float scale;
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
}`,mp=`uniform vec3 diffuse;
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
}`,gp=`#include <common>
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
}`,xp=`#define LAMBERT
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
}`,Mp=`#define LAMBERT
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
}`,Ap=`#define MATCAP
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
}`,wp=`#define MATCAP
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
}`,yp=`#define NORMAL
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
}`,Sp=`#define NORMAL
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
}`,_p=`#define PHONG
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
}`,Tp=`#define PHONG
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
}`,Ep=`#define STANDARD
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
}`,Cp=`#define TOON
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
}`,Dp=`#define TOON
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
}`,Rp=`uniform float size;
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
}`,Pp=`uniform vec3 diffuse;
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
}`,Ip=`#include <common>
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
}`,Lp=`uniform vec3 color;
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
}`,Bp=`uniform float rotation;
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
}`,Up=`uniform vec3 diffuse;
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
}`,tt={alphahash_fragment:nd,alphahash_pars_fragment:id,alphamap_fragment:sd,alphamap_pars_fragment:rd,alphatest_fragment:ad,alphatest_pars_fragment:od,aomap_fragment:ld,aomap_pars_fragment:cd,batching_pars_vertex:ud,batching_vertex:hd,begin_vertex:dd,beginnormal_vertex:fd,bsdfs:pd,iridescence_fragment:md,bumpmap_pars_fragment:gd,clipping_planes_fragment:vd,clipping_planes_pars_fragment:xd,clipping_planes_pars_vertex:Md,clipping_planes_vertex:Ad,color_fragment:wd,color_pars_fragment:yd,color_pars_vertex:Sd,color_vertex:_d,common:Td,cube_uv_reflection_fragment:Ed,defaultnormal_vertex:bd,displacementmap_pars_vertex:Cd,displacementmap_vertex:Dd,emissivemap_fragment:Rd,emissivemap_pars_fragment:Pd,colorspace_fragment:Id,colorspace_pars_fragment:Ld,envmap_fragment:Bd,envmap_common_pars_fragment:Ud,envmap_pars_fragment:Fd,envmap_pars_vertex:Nd,envmap_physical_pars_fragment:qd,envmap_vertex:Od,fog_vertex:zd,fog_pars_vertex:Gd,fog_fragment:Hd,fog_pars_fragment:kd,gradientmap_pars_fragment:Vd,lightmap_pars_fragment:Wd,lights_lambert_fragment:Yd,lights_lambert_pars_fragment:Xd,lights_pars_begin:Zd,lights_toon_fragment:Qd,lights_toon_pars_fragment:Kd,lights_phong_fragment:jd,lights_phong_pars_fragment:Jd,lights_physical_fragment:$d,lights_physical_pars_fragment:ef,lights_fragment_begin:tf,lights_fragment_maps:nf,lights_fragment_end:sf,logdepthbuf_fragment:rf,logdepthbuf_pars_fragment:af,logdepthbuf_pars_vertex:of,logdepthbuf_vertex:lf,map_fragment:cf,map_pars_fragment:uf,map_particle_fragment:hf,map_particle_pars_fragment:df,metalnessmap_fragment:ff,metalnessmap_pars_fragment:pf,morphinstance_vertex:mf,morphcolor_vertex:gf,morphnormal_vertex:vf,morphtarget_pars_vertex:xf,morphtarget_vertex:Mf,normal_fragment_begin:Af,normal_fragment_maps:wf,normal_pars_fragment:yf,normal_pars_vertex:Sf,normal_vertex:_f,normalmap_pars_fragment:Tf,clearcoat_normal_fragment_begin:Ef,clearcoat_normal_fragment_maps:bf,clearcoat_pars_fragment:Cf,iridescence_pars_fragment:Df,opaque_fragment:Rf,packing:Pf,premultiplied_alpha_fragment:If,project_vertex:Lf,dithering_fragment:Bf,dithering_pars_fragment:Uf,roughnessmap_fragment:Ff,roughnessmap_pars_fragment:Nf,shadowmap_pars_fragment:Of,shadowmap_pars_vertex:zf,shadowmap_vertex:Gf,shadowmask_pars_fragment:Hf,skinbase_vertex:kf,skinning_pars_vertex:Vf,skinning_vertex:Wf,skinnormal_vertex:Yf,specularmap_fragment:Xf,specularmap_pars_fragment:Zf,tonemapping_fragment:qf,tonemapping_pars_fragment:Qf,transmission_fragment:Kf,transmission_pars_fragment:jf,uv_pars_fragment:Jf,uv_pars_vertex:$f,uv_vertex:ep,worldpos_vertex:tp,background_vert:np,background_frag:ip,backgroundCube_vert:sp,backgroundCube_frag:rp,cube_vert:ap,cube_frag:op,depth_vert:lp,depth_frag:cp,distanceRGBA_vert:up,distanceRGBA_frag:hp,equirect_vert:dp,equirect_frag:fp,linedashed_vert:pp,linedashed_frag:mp,meshbasic_vert:gp,meshbasic_frag:vp,meshlambert_vert:xp,meshlambert_frag:Mp,meshmatcap_vert:Ap,meshmatcap_frag:wp,meshnormal_vert:yp,meshnormal_frag:Sp,meshphong_vert:_p,meshphong_frag:Tp,meshphysical_vert:Ep,meshphysical_frag:bp,meshtoon_vert:Cp,meshtoon_frag:Dp,points_vert:Rp,points_frag:Pp,shadow_vert:Ip,shadow_frag:Lp,sprite_vert:Bp,sprite_frag:Up},Ge={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Un={basic:{uniforms:en([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:tt.meshbasic_vert,fragmentShader:tt.meshbasic_frag},lambert:{uniforms:en([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ze(0)}}]),vertexShader:tt.meshlambert_vert,fragmentShader:tt.meshlambert_frag},phong:{uniforms:en([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:tt.meshphong_vert,fragmentShader:tt.meshphong_frag},standard:{uniforms:en([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag},toon:{uniforms:en([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new ze(0)}}]),vertexShader:tt.meshtoon_vert,fragmentShader:tt.meshtoon_frag},matcap:{uniforms:en([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:tt.meshmatcap_vert,fragmentShader:tt.meshmatcap_frag},points:{uniforms:en([Ge.points,Ge.fog]),vertexShader:tt.points_vert,fragmentShader:tt.points_frag},dashed:{uniforms:en([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:tt.linedashed_vert,fragmentShader:tt.linedashed_frag},depth:{uniforms:en([Ge.common,Ge.displacementmap]),vertexShader:tt.depth_vert,fragmentShader:tt.depth_frag},normal:{uniforms:en([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:tt.meshnormal_vert,fragmentShader:tt.meshnormal_frag},sprite:{uniforms:en([Ge.sprite,Ge.fog]),vertexShader:tt.sprite_vert,fragmentShader:tt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:tt.background_vert,fragmentShader:tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:tt.backgroundCube_vert,fragmentShader:tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:tt.cube_vert,fragmentShader:tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:tt.equirect_vert,fragmentShader:tt.equirect_frag},distanceRGBA:{uniforms:en([Ge.common,Ge.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:tt.distanceRGBA_vert,fragmentShader:tt.distanceRGBA_frag},shadow:{uniforms:en([Ge.lights,Ge.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:tt.shadow_vert,fragmentShader:tt.shadow_frag}};Un.physical={uniforms:en([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:tt.meshphysical_vert,fragmentShader:tt.meshphysical_frag};const wr={r:0,b:0,g:0},Ei=new Hn,Fp=new ot;function Np(n,e,t,i,s,r,a){const o=new ze(0);let l=r===!0?0:1,c,h,u=null,d=0,p=null;function m(A){let M=A.isScene===!0?A.background:null;return M&&M.isTexture&&(M=(A.backgroundBlurriness>0?t:e).get(M)),M}function x(A){let M=!1;const v=m(A);v===null?f(o,l):v&&v.isColor&&(f(v,1),M=!0);const _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,a):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(A,M){const v=m(M);v&&(v.isCubeTexture||v.mapping===Jr)?(h===void 0&&(h=new Ne(new Kt(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:As(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Pt,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ei.copy(M.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Fp.makeRotationFromEuler(Ei)),h.material.toneMapped=lt.getTransfer(v.colorSpace)!==mt,(u!==v||d!==v.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,p=n.toneMapping),h.layers.enableAll(),A.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ne(new Lt(2,2),new yt({name:"BackgroundMaterial",uniforms:As(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:si,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=lt.getTransfer(v.colorSpace)!==mt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,d=v.version,p=n.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null))}function f(A,M){A.getRGB(wr,$c(n)),i.buffers.color.setClear(wr.r,wr.g,wr.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(A,M=1){o.set(A),l=M,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(A){l=A,f(o,l)},render:x,addToRenderList:g}}function Op(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null);let r=s,a=!1;function o(y,b,B,R,P){let I=!1;const F=u(R,B,b);r!==F&&(r=F,c(r.object)),I=p(y,R,B,P),I&&m(y,R,B,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(I||a)&&(a=!1,v(y,b,B,R),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,b,B){const R=B.wireframe===!0;let P=i[y.id];P===void 0&&(P={},i[y.id]=P);let I=P[b.id];I===void 0&&(I={},P[b.id]=I);let F=I[R];return F===void 0&&(F=d(l()),I[R]=F),F}function d(y){const b=[],B=[],R=[];for(let P=0;P<t;P++)b[P]=0,B[P]=0,R[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:B,attributeDivisors:R,object:y,attributes:{},index:null}}function p(y,b,B,R){const P=r.attributes,I=b.attributes;let F=0;const z=B.getAttributes();for(const O in z)if(z[O].location>=0){const Q=P[O];let oe=I[O];if(oe===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(oe=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(oe=y.instanceColor)),Q===void 0||Q.attribute!==oe||oe&&Q.data!==oe.data)return!0;F++}return r.attributesNum!==F||r.index!==R}function m(y,b,B,R){const P={},I=b.attributes;let F=0;const z=B.getAttributes();for(const O in z)if(z[O].location>=0){let Q=I[O];Q===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(Q=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(Q=y.instanceColor));const oe={};oe.attribute=Q,Q&&Q.data&&(oe.data=Q.data),P[O]=oe,F++}r.attributes=P,r.attributesNum=F,r.index=R}function x(){const y=r.newAttributes;for(let b=0,B=y.length;b<B;b++)y[b]=0}function g(y){f(y,0)}function f(y,b){const B=r.newAttributes,R=r.enabledAttributes,P=r.attributeDivisors;B[y]=1,R[y]===0&&(n.enableVertexAttribArray(y),R[y]=1),P[y]!==b&&(n.vertexAttribDivisor(y,b),P[y]=b)}function A(){const y=r.newAttributes,b=r.enabledAttributes;for(let B=0,R=b.length;B<R;B++)b[B]!==y[B]&&(n.disableVertexAttribArray(B),b[B]=0)}function M(y,b,B,R,P,I,F){F===!0?n.vertexAttribIPointer(y,b,B,P,I):n.vertexAttribPointer(y,b,B,R,P,I)}function v(y,b,B,R){x();const P=R.attributes,I=B.getAttributes(),F=b.defaultAttributeValues;for(const z in I){const O=I[z];if(O.location>=0){let H=P[z];if(H===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(H=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(H=y.instanceColor)),H!==void 0){const Q=H.normalized,oe=H.itemSize,ee=e.get(H);if(ee===void 0)continue;const ve=ee.buffer,W=ee.type,Y=ee.bytesPerElement,he=W===n.INT||W===n.UNSIGNED_INT||H.gpuType===Ho;if(H.isInterleavedBufferAttribute){const de=H.data,De=de.stride,Ae=H.offset;if(de.isInstancedInterleavedBuffer){for(let Ce=0;Ce<O.locationSize;Ce++)f(O.location+Ce,de.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ce=0;Ce<O.locationSize;Ce++)g(O.location+Ce);n.bindBuffer(n.ARRAY_BUFFER,ve);for(let Ce=0;Ce<O.locationSize;Ce++)M(O.location+Ce,oe/O.locationSize,W,Q,De*Y,(Ae+oe/O.locationSize*Ce)*Y,he)}else{if(H.isInstancedBufferAttribute){for(let de=0;de<O.locationSize;de++)f(O.location+de,H.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let de=0;de<O.locationSize;de++)g(O.location+de);n.bindBuffer(n.ARRAY_BUFFER,ve);for(let de=0;de<O.locationSize;de++)M(O.location+de,oe/O.locationSize,W,Q,oe*Y,oe/O.locationSize*de*Y,he)}}else if(F!==void 0){const Q=F[z];if(Q!==void 0)switch(Q.length){case 2:n.vertexAttrib2fv(O.location,Q);break;case 3:n.vertexAttrib3fv(O.location,Q);break;case 4:n.vertexAttrib4fv(O.location,Q);break;default:n.vertexAttrib1fv(O.location,Q)}}}}A()}function _(){E();for(const y in i){const b=i[y];for(const B in b){const R=b[B];for(const P in R)h(R[P].object),delete R[P];delete b[B]}delete i[y]}}function w(y){if(i[y.id]===void 0)return;const b=i[y.id];for(const B in b){const R=b[B];for(const P in R)h(R[P].object),delete R[P];delete b[B]}delete i[y.id]}function T(y){for(const b in i){const B=i[b];if(B[y.id]===void 0)continue;const R=B[y.id];for(const P in R)h(R[P].object),delete R[P];delete B[y.id]}}function E(){S(),a=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:E,resetDefaultState:S,dispose:_,releaseStatesOfGeometry:w,releaseStatesOfProgram:T,initAttributes:x,enableAttribute:g,disableUnusedAttributes:A}}function zp(n,e,t){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),t.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),t.update(h,i,u))}function o(c,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];t.update(p,i,1)}function l(c,h,u,d){if(u===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*d[x];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Gp(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const T=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==Vt&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){const E=T===Dn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Wt&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Cn&&!E)}function l(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),A=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=m>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:A,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:_,maxSamples:w}}function Hp(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new jn,o=new et,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){const m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,f=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{const A=r?0:i,M=A*4;let v=f.clippingState||null;l.value=v,v=h(m,d,M,p);for(let _=0;_!==M;++_)v[_]=t[_];f.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=A}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,m){const x=u!==null?u.length:0;let g=null;if(x!==0){if(g=l.value,m!==!0||g===null){const f=p+x*4,A=d.matrixWorldInverse;o.getNormalMatrix(A),(g===null||g.length<f)&&(g=new Float32Array(f));for(let M=0,v=p;M!==x;++M,v+=4)a.copy(u[M]).applyMatrix4(A,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function kp(n){let e=new WeakMap;function t(a,o){return o===eo?a.mapping=vs:o===to&&(a.mapping=xs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===eo||o===to)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Jh(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",s),t(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}class Qo extends eu{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const us=4,Ll=[.125,.215,.35,.446,.526,.582],Fi=20,Ca=new Qo,Bl=new ze;let Da=null,Ra=0,Pa=0,Ia=!1;const Li=(1+Math.sqrt(5))/2,rs=1/Li,Ul=[new N(-Li,rs,0),new N(Li,rs,0),new N(-rs,0,Li),new N(rs,0,Li),new N(0,Li,-rs),new N(0,Li,rs),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class Ro{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Da=this._renderer.getRenderTarget(),Ra=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ol(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Da,Ra,Pa),this._renderer.xr.enabled=Ia,e.scissorTest=!1,yr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===vs||e.mapping===xs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Da=this._renderer.getRenderTarget(),Ra=this._renderer.getActiveCubeFace(),Pa=this._renderer.getActiveMipmapLevel(),Ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:At,minFilter:At,generateMipmaps:!1,type:Dn,format:Vt,colorSpace:Ai,depthBuffer:!1},s=Fl(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fl(e,t,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Vp(r)),this._blurMaterial=Wp(r,e,t)}return s}_compileMaterial(e){const t=new Ne(this._lodPlanes[0],e);this._renderer.compile(t,Ca)}_sceneToCubeUV(e,t,i,s){const o=new jt(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Bl),h.toneMapping=ni,h.autoClear=!1;const p=new tn({name:"PMREM.Background",side:Pt,depthWrite:!1,depthTest:!1}),m=new Ne(new Kt,p);let x=!1;const g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,x=!0):(p.color.copy(Bl),x=!0);for(let f=0;f<6;f++){const A=f%3;A===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):A===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const M=this._cubeSize;yr(s,A*M,f>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(m,o),h.render(e,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){const i=this._renderer,s=e.mapping===vs||e.mapping===xs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ol()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Nl());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ne(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;const l=this._cubeSize;yr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Ca)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Ul[(s-r-1)%Ul.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ne(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Fi-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):Fi;g>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Fi}`);const f=[];let A=0;for(let T=0;T<Fi;++T){const E=T/x,S=Math.exp(-E*E/2);f.push(S),T===0?A+=S:T<g&&(A+=2*S)}for(let T=0;T<f.length;T++)f[T]=f[T]/A;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=m,d.mipInt.value=M-i;const v=this._sizeLods[s],_=3*v*(s>M-us?s-M+us:0),w=4*(this._cubeSize-v);yr(t,_,w,3*v,2*v),l.setRenderTarget(t),l.render(u,Ca)}}function Vp(n){const e=[],t=[],i=[];let s=n;const r=n-us+1+Ll.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);t.push(o);let l=1/o;a>n-us?l=Ll[a-n+us-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,x=3,g=2,f=1,A=new Float32Array(x*m*p),M=new Float32Array(g*m*p),v=new Float32Array(f*m*p);for(let w=0;w<p;w++){const T=w%3*2/3-1,E=w>2?0:-1,S=[T,E,0,T+2/3,E,0,T+2/3,E+1,0,T,E,0,T+2/3,E+1,0,T,E+1,0];A.set(S,x*m*w),M.set(d,g*m*w);const y=[w,w,w,w,w,w];v.set(y,f*m*w)}const _=new wt;_.setAttribute("position",new xt(A,x)),_.setAttribute("uv",new xt(M,g)),_.setAttribute("faceIndex",new xt(v,f)),e.push(_),s>us&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Fl(n,e,t){const i=new bt(n,e,t);return i.texture.mapping=Jr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yr(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function Wp(n,e,t){const i=new Float32Array(Fi),s=new N(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ko(),fragmentShader:`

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
		`,blending:Yt,depthTest:!1,depthWrite:!1})}function Nl(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ko(),fragmentShader:`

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
		`,blending:Yt,depthTest:!1,depthWrite:!1})}function Ol(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ko(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yt,depthTest:!1,depthWrite:!1})}function Ko(){return`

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
	`}function Yp(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===eo||l===to,h=l===vs||l===xs;if(c||h){let u=e.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return t===null&&(t=new Ro(n)),u=c?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(t===null&&(t=new Ro(n)),u=c?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Xp(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&Hs("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Zp(n,e,t,i){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);for(const m in d.morphAttributes){const x=d.morphAttributes[m];for(let g=0,f=x.length;g<f;g++)e.remove(x[g])}d.removeEventListener("dispose",a),delete s[d.id];const p=r.get(d);p&&(e.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,t.memory.geometries++),d}function l(u){const d=u.attributes;for(const m in d)e.update(d[m],n.ARRAY_BUFFER);const p=u.morphAttributes;for(const m in p){const x=p[m];for(let g=0,f=x.length;g<f;g++)e.update(x[g],n.ARRAY_BUFFER)}}function c(u){const d=[],p=u.index,m=u.attributes.position;let x=0;if(p!==null){const A=p.array;x=p.version;for(let M=0,v=A.length;M<v;M+=3){const _=A[M+0],w=A[M+1],T=A[M+2];d.push(_,w,w,T,T,_)}}else if(m!==void 0){const A=m.array;x=m.version;for(let M=0,v=A.length/3-1;M<v;M+=3){const _=M+0,w=M+1,T=M+2;d.push(_,w,w,T,T,_)}}else return;const g=new(Yc(d)?Jc:jc)(d,1);g.version=x;const f=r.get(u);f&&e.remove(f),r.set(u,g)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function qp(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*a),t.update(p,i,1)}function c(d,p,m){m!==0&&(n.drawElementsInstanced(i,p,r,d*a,m),t.update(p,i,m))}function h(d,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];t.update(g,i,1)}function u(d,p,m,x){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],x[f]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,x,0,m);let f=0;for(let A=0;A<m;A++)f+=p[A]*x[A];t.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Qp(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Kp(n,e,t){const i=new WeakMap,s=new ft;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let S=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],A=o.morphAttributes.color||[];let M=0;p===!0&&(M=1),m===!0&&(M=2),x===!0&&(M=3);let v=o.attributes.position.count*M,_=1;v>e.maxTextureSize&&(_=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const w=new Float32Array(v*_*4*u),T=new Zc(w,v,_,u);T.type=Cn,T.needsUpdate=!0;const E=M*4;for(let y=0;y<u;y++){const b=g[y],B=f[y],R=A[y],P=v*_*4*y;for(let I=0;I<b.count;I++){const F=I*E;p===!0&&(s.fromBufferAttribute(b,I),w[P+F+0]=s.x,w[P+F+1]=s.y,w[P+F+2]=s.z,w[P+F+3]=0),m===!0&&(s.fromBufferAttribute(B,I),w[P+F+4]=s.x,w[P+F+5]=s.y,w[P+F+6]=s.z,w[P+F+7]=0),x===!0&&(s.fromBufferAttribute(R,I),w[P+F+8]=s.x,w[P+F+9]=s.y,w[P+F+10]=s.z,w[P+F+11]=R.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new me(v,_)},i.set(o,d),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];const m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function jp(n,e,t,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==c&&(e.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:a}}class ms extends Ft{constructor(e,t,i,s,r,a,o,l,c,h=Ni){if(h!==Ni&&h!==Gi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ni&&(i=Mi),i===void 0&&h===Gi&&(i=zi),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Xt,this.minFilter=l!==void 0?l:Xt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const iu=new Ft,zl=new ms(1,1),su=new Zc,ru=new Lh,au=new tu,Gl=[],Hl=[],kl=new Float32Array(16),Vl=new Float32Array(9),Wl=new Float32Array(4);function _s(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Gl[s];if(r===void 0&&(r=new Float32Array(s),Gl[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ot(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function zt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ta(n,e){let t=Hl[e];t===void 0&&(t=new Int32Array(e),Hl[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Jp(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function $p(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2fv(this.addr,e),zt(t,e)}}function em(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ot(t,e))return;n.uniform3fv(this.addr,e),zt(t,e)}}function tm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4fv(this.addr,e),zt(t,e)}}function nm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,i))return;Wl.set(i),n.uniformMatrix2fv(this.addr,!1,Wl),zt(t,i)}}function im(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,i))return;Vl.set(i),n.uniformMatrix3fv(this.addr,!1,Vl),zt(t,i)}}function sm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ot(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),zt(t,e)}else{if(Ot(t,i))return;kl.set(i),n.uniformMatrix4fv(this.addr,!1,kl),zt(t,i)}}function rm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function am(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2iv(this.addr,e),zt(t,e)}}function om(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3iv(this.addr,e),zt(t,e)}}function lm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4iv(this.addr,e),zt(t,e)}}function cm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function um(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ot(t,e))return;n.uniform2uiv(this.addr,e),zt(t,e)}}function hm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ot(t,e))return;n.uniform3uiv(this.addr,e),zt(t,e)}}function dm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ot(t,e))return;n.uniform4uiv(this.addr,e),zt(t,e)}}function fm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(zl.compareFunction=Wc,r=zl):r=iu,t.setTexture2D(e||r,s)}function pm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||ru,s)}function mm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||au,s)}function gm(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||su,s)}function vm(n){switch(n){case 5126:return Jp;case 35664:return $p;case 35665:return em;case 35666:return tm;case 35674:return nm;case 35675:return im;case 35676:return sm;case 5124:case 35670:return rm;case 35667:case 35671:return am;case 35668:case 35672:return om;case 35669:case 35673:return lm;case 5125:return cm;case 36294:return um;case 36295:return hm;case 36296:return dm;case 35678:case 36198:case 36298:case 36306:case 35682:return fm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return gm}}function xm(n,e){n.uniform1fv(this.addr,e)}function Mm(n,e){const t=_s(e,this.size,2);n.uniform2fv(this.addr,t)}function Am(n,e){const t=_s(e,this.size,3);n.uniform3fv(this.addr,t)}function wm(n,e){const t=_s(e,this.size,4);n.uniform4fv(this.addr,t)}function ym(n,e){const t=_s(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Sm(n,e){const t=_s(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function _m(n,e){const t=_s(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Tm(n,e){n.uniform1iv(this.addr,e)}function Em(n,e){n.uniform2iv(this.addr,e)}function bm(n,e){n.uniform3iv(this.addr,e)}function Cm(n,e){n.uniform4iv(this.addr,e)}function Dm(n,e){n.uniform1uiv(this.addr,e)}function Rm(n,e){n.uniform2uiv(this.addr,e)}function Pm(n,e){n.uniform3uiv(this.addr,e)}function Im(n,e){n.uniform4uiv(this.addr,e)}function Lm(n,e,t){const i=this.cache,s=e.length,r=ta(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||iu,r[a])}function Bm(n,e,t){const i=this.cache,s=e.length,r=ta(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||ru,r[a])}function Um(n,e,t){const i=this.cache,s=e.length,r=ta(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||au,r[a])}function Fm(n,e,t){const i=this.cache,s=e.length,r=ta(t,s);Ot(i,r)||(n.uniform1iv(this.addr,r),zt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||su,r[a])}function Nm(n){switch(n){case 5126:return xm;case 35664:return Mm;case 35665:return Am;case 35666:return wm;case 35674:return ym;case 35675:return Sm;case 35676:return _m;case 5124:case 35670:return Tm;case 35667:case 35671:return Em;case 35668:case 35672:return bm;case 35669:case 35673:return Cm;case 5125:return Dm;case 36294:return Rm;case 36295:return Pm;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Lm;case 35679:case 36299:case 36307:return Bm;case 35680:case 36300:case 36308:case 36293:return Um;case 36289:case 36303:case 36311:case 36292:return Fm}}class Om{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=vm(t.type)}}class zm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Nm(t.type)}}class Gm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const La=/(\w+)(\])?(\[|\.)?/g;function Yl(n,e){n.seq.push(e),n.map[e.id]=e}function Hm(n,e,t){const i=n.name,s=i.length;for(La.lastIndex=0;;){const r=La.exec(i),a=La.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Yl(t,c===void 0?new Om(o,n,e):new zm(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Gm(o),Yl(t,u)),t=u}}}class Wr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);Hm(r,a,this)}}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Xl(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const km=37297;let Vm=0;function Wm(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Zl=new et;function Ym(n){lt._getMatrix(Zl,lt.workingColorSpace,n);const e=`mat3( ${Zl.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case $r:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ql(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Wm(n.getShaderSource(e),a)}else return s}function Xm(n,e){const t=Ym(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Zm(n,e){let t;switch(e){case Xu:t="Linear";break;case Zu:t="Reinhard";break;case qu:t="Cineon";break;case Qu:t="ACESFilmic";break;case ju:t="AgX";break;case Ju:t="Neutral";break;case Ku:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Sr=new N;function qm(){lt.getLuminanceCoefficients(Sr);const n=Sr.x.toFixed(4),e=Sr.y.toFixed(4),t=Sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Qm(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ks).join(`
`)}function Km(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function jm(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function ks(n){return n!==""}function Ql(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Kl(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Jm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Po(n){return n.replace(Jm,e0)}const $m=new Map;function e0(n,e){let t=tt[e];if(t===void 0){const i=$m.get(e);if(i!==void 0)t=tt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Po(t)}const t0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jl(n){return n.replace(t0,n0)}function n0(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Jl(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function i0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Rc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Pc?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Kn&&(e="SHADOWMAP_TYPE_VSM"),e}function s0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case vs:case xs:e="ENVMAP_TYPE_CUBE";break;case Jr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function r0(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case xs:e="ENVMAP_MODE_REFRACTION";break}return e}function a0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Ic:e="ENVMAP_BLENDING_MULTIPLY";break;case Wu:e="ENVMAP_BLENDING_MIX";break;case Yu:e="ENVMAP_BLENDING_ADD";break}return e}function o0(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function l0(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=i0(t),c=s0(t),h=r0(t),u=a0(t),d=o0(t),p=Qm(t),m=Km(r),x=s.createProgram();let g,f,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ks).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ks).join(`
`),f.length>0&&(f+=`
`)):(g=[Jl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),f=[Jl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?tt.tonemapping_pars_fragment:"",t.toneMapping!==ni?Zm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",tt.colorspace_pars_fragment,Xm("linearToOutputTexel",t.outputColorSpace),qm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ks).join(`
`)),a=Po(a),a=Ql(a,t),a=Kl(a,t),o=Po(o),o=Ql(o,t),o=Kl(o,t),a=jl(a),o=jl(o),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=A+g+a,v=A+f+o,_=Xl(s,s.VERTEX_SHADER,M),w=Xl(s,s.FRAGMENT_SHADER,v);s.attachShader(x,_),s.attachShader(x,w),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function T(b){if(n.debug.checkShaderErrors){const B=s.getProgramInfoLog(x).trim(),R=s.getShaderInfoLog(_).trim(),P=s.getShaderInfoLog(w).trim();let I=!0,F=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(I=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,_,w);else{const z=ql(s,_,"vertex"),O=ql(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+B+`
`+z+`
`+O)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(R===""||P==="")&&(F=!1);F&&(b.diagnostics={runnable:I,programLog:B,vertexShader:{log:R,prefix:g},fragmentShader:{log:P,prefix:f}})}s.deleteShader(_),s.deleteShader(w),E=new Wr(s,x),S=jm(s,x)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(x,km)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Vm++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=_,this.fragmentShader=w,this}let c0=0;class u0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new h0(e),t.set(e,i)),i}}class h0{constructor(e){this.id=c0++,this.code=e,this.usedTimes=0}}function d0(n,e,t,i,s,r,a){const o=new Qc,l=new u0,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,y,b,B,R){const P=B.fog,I=R.geometry,F=S.isMeshStandardMaterial?B.environment:null,z=(S.isMeshStandardMaterial?t:e).get(S.envMap||F),O=z&&z.mapping===Jr?z.image.height:null,H=m[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const Q=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,oe=Q!==void 0?Q.length:0;let ee=0;I.morphAttributes.position!==void 0&&(ee=1),I.morphAttributes.normal!==void 0&&(ee=2),I.morphAttributes.color!==void 0&&(ee=3);let ve,W,Y,he;if(H){const Je=Un[H];ve=Je.vertexShader,W=Je.fragmentShader}else ve=S.vertexShader,W=S.fragmentShader,l.update(S),Y=l.getVertexShaderID(S),he=l.getFragmentShaderID(S);const de=n.getRenderTarget(),De=n.state.buffers.depth.getReversed(),Ae=R.isInstancedMesh===!0,Ce=R.isBatchedMesh===!0,He=!!S.map,le=!!S.matcap,$=!!z,U=!!S.aoMap,Z=!!S.lightMap,j=!!S.bumpMap,ue=!!S.normalMap,Me=!!S.displacementMap,Fe=!!S.emissiveMap,ye=!!S.metalnessMap,L=!!S.roughnessMap,D=S.anisotropy>0,q=S.clearcoat>0,re=S.dispersion>0,ce=S.iridescence>0,ae=S.sheen>0,Re=S.transmission>0,ne=D&&!!S.anisotropyMap,te=q&&!!S.clearcoatMap,Le=q&&!!S.clearcoatNormalMap,pe=q&&!!S.clearcoatRoughnessMap,Pe=ce&&!!S.iridescenceMap,Ve=ce&&!!S.iridescenceThicknessMap,Qe=ae&&!!S.sheenColorMap,Oe=ae&&!!S.sheenRoughnessMap,Ke=!!S.specularMap,ge=!!S.specularColorMap,Ze=!!S.specularIntensityMap,k=Re&&!!S.transmissionMap,Se=Re&&!!S.thicknessMap,ie=!!S.gradientMap,fe=!!S.alphaMap,Ie=S.alphaTest>0,Ee=!!S.alphaHash,We=!!S.extensions;let rt=ni;S.toneMapped&&(de===null||de.isXRRenderTarget===!0)&&(rt=n.toneMapping);const gt={shaderID:H,shaderType:S.type,shaderName:S.name,vertexShader:ve,fragmentShader:W,defines:S.defines,customVertexShaderID:Y,customFragmentShaderID:he,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Ce,batchingColor:Ce&&R._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&R.instanceColor!==null,instancingMorph:Ae&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:de===null?n.outputColorSpace:de.isXRRenderTarget===!0?de.texture.colorSpace:Ai,alphaToCoverage:!!S.alphaToCoverage,map:He,matcap:le,envMap:$,envMapMode:$&&z.mapping,envMapCubeUVHeight:O,aoMap:U,lightMap:Z,bumpMap:j,normalMap:ue,displacementMap:d&&Me,emissiveMap:Fe,normalMapObjectSpace:ue&&S.normalMapType===th,normalMapTangentSpace:ue&&S.normalMapType===Vc,metalnessMap:ye,roughnessMap:L,anisotropy:D,anisotropyMap:ne,clearcoat:q,clearcoatMap:te,clearcoatNormalMap:Le,clearcoatRoughnessMap:pe,dispersion:re,iridescence:ce,iridescenceMap:Pe,iridescenceThicknessMap:Ve,sheen:ae,sheenColorMap:Qe,sheenRoughnessMap:Oe,specularMap:Ke,specularColorMap:ge,specularIntensityMap:Ze,transmission:Re,transmissionMap:k,thicknessMap:Se,gradientMap:ie,opaque:S.transparent===!1&&S.blending===fs&&S.alphaToCoverage===!1,alphaMap:fe,alphaTest:Ie,alphaHash:Ee,combine:S.combine,mapUv:He&&x(S.map.channel),aoMapUv:U&&x(S.aoMap.channel),lightMapUv:Z&&x(S.lightMap.channel),bumpMapUv:j&&x(S.bumpMap.channel),normalMapUv:ue&&x(S.normalMap.channel),displacementMapUv:Me&&x(S.displacementMap.channel),emissiveMapUv:Fe&&x(S.emissiveMap.channel),metalnessMapUv:ye&&x(S.metalnessMap.channel),roughnessMapUv:L&&x(S.roughnessMap.channel),anisotropyMapUv:ne&&x(S.anisotropyMap.channel),clearcoatMapUv:te&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Le&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pe&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Pe&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ve&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Qe&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&x(S.sheenRoughnessMap.channel),specularMapUv:Ke&&x(S.specularMap.channel),specularColorMapUv:ge&&x(S.specularColorMap.channel),specularIntensityMapUv:Ze&&x(S.specularIntensityMap.channel),transmissionMapUv:k&&x(S.transmissionMap.channel),thicknessMapUv:Se&&x(S.thicknessMap.channel),alphaMapUv:fe&&x(S.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(ue||D),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!I.attributes.uv&&(He||fe),fog:!!P,useFog:S.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:De,skinning:R.isSkinnedMesh===!0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:oe,morphTextureStride:ee,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:He&&S.map.isVideoTexture===!0&&lt.getTransfer(S.map.colorSpace)===mt,decodeVideoTextureEmissive:Fe&&S.emissiveMap.isVideoTexture===!0&&lt.getTransfer(S.emissiveMap.colorSpace)===mt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===kt,flipSided:S.side===Pt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:We&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(We&&S.extensions.multiDraw===!0||Ce)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt}function f(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const b in S.defines)y.push(b),y.push(S.defines[b]);return S.isRawShaderMaterial===!1&&(A(y,S),M(y,S),y.push(n.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function A(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function M(S,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){const y=m[S.type];let b;if(y){const B=Un[y];b=qh.clone(B.uniforms)}else b=S.uniforms;return b}function _(S,y){let b;for(let B=0,R=h.length;B<R;B++){const P=h[B];if(P.cacheKey===y){b=P,++b.usedTimes;break}}return b===void 0&&(b=new l0(n,y,S,r),h.push(b)),b}function w(S){if(--S.usedTimes===0){const y=h.indexOf(S);h[y]=h[h.length-1],h.pop(),S.destroy()}}function T(S){l.remove(S)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:v,acquireProgram:_,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:E}}function f0(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function p0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function $l(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function ec(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,d,p,m,x,g){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=x,f.group=g),e++,f}function o(u,d,p,m,x,g){const f=a(u,d,p,m,x,g);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):t.push(f)}function l(u,d,p,m,x,g){const f=a(u,d,p,m,x,g);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function c(u,d){t.length>1&&t.sort(u||p0),i.length>1&&i.sort(d||$l),s.length>1&&s.sort(d||$l)}function h(){for(let u=e,d=n.length;u<d;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function m0(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new ec,n.set(i,[a])):s>=r.length?(a=new ec,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function g0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new ze};break;case"SpotLight":t={position:new N,direction:new N,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function v0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let x0=0;function M0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function A0(n){const e=new g0,t=v0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const s=new N,r=new ot,a=new ot;function o(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,m=0,x=0,g=0,f=0,A=0,M=0,v=0,_=0,w=0,T=0;c.sort(M0);for(let S=0,y=c.length;S<y;S++){const b=c[S],B=b.color,R=b.intensity,P=b.distance,I=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=B.r*R,u+=B.g*R,d+=B.b*R;else if(b.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(b.sh.coefficients[F],R);T++}else if(b.isDirectionalLight){const F=e.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const z=b.shadow,O=t.get(b);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.directionalShadow[p]=O,i.directionalShadowMap[p]=I,i.directionalShadowMatrix[p]=b.shadow.matrix,A++}i.directional[p]=F,p++}else if(b.isSpotLight){const F=e.get(b);F.position.setFromMatrixPosition(b.matrixWorld),F.color.copy(B).multiplyScalar(R),F.distance=P,F.coneCos=Math.cos(b.angle),F.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),F.decay=b.decay,i.spot[x]=F;const z=b.shadow;if(b.map&&(i.spotLightMap[_]=b.map,_++,z.updateMatrices(b),b.castShadow&&w++),i.spotLightMatrix[x]=z.matrix,b.castShadow){const O=t.get(b);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.spotShadow[x]=O,i.spotShadowMap[x]=I,v++}x++}else if(b.isRectAreaLight){const F=e.get(b);F.color.copy(B).multiplyScalar(R),F.halfWidth.set(b.width*.5,0,0),F.halfHeight.set(0,b.height*.5,0),i.rectArea[g]=F,g++}else if(b.isPointLight){const F=e.get(b);if(F.color.copy(b.color).multiplyScalar(b.intensity),F.distance=b.distance,F.decay=b.decay,b.castShadow){const z=b.shadow,O=t.get(b);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,i.pointShadow[m]=O,i.pointShadowMap[m]=I,i.pointShadowMatrix[m]=b.shadow.matrix,M++}i.point[m]=F,m++}else if(b.isHemisphereLight){const F=e.get(b);F.skyColor.copy(b.color).multiplyScalar(R),F.groundColor.copy(b.groundColor).multiplyScalar(R),i.hemi[f]=F,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ge.LTC_FLOAT_1,i.rectAreaLTC2=Ge.LTC_FLOAT_2):(i.rectAreaLTC1=Ge.LTC_HALF_1,i.rectAreaLTC2=Ge.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const E=i.hash;(E.directionalLength!==p||E.pointLength!==m||E.spotLength!==x||E.rectAreaLength!==g||E.hemiLength!==f||E.numDirectionalShadows!==A||E.numPointShadows!==M||E.numSpotShadows!==v||E.numSpotMaps!==_||E.numLightProbes!==T)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=f,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=A,i.pointShadowMatrix.length=M,i.spotLightMatrix.length=v+_-w,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=T,E.directionalLength=p,E.pointLength=m,E.spotLength=x,E.rectAreaLength=g,E.hemiLength=f,E.numDirectionalShadows=A,E.numPointShadows=M,E.numSpotShadows=v,E.numSpotMaps=_,E.numLightProbes=T,i.version=x0++)}function l(c,h){let u=0,d=0,p=0,m=0,x=0;const g=h.matrixWorldInverse;for(let f=0,A=c.length;f<A;f++){const M=c[f];if(M.isDirectionalLight){const v=i.directional[u];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(M.isSpotLight){const v=i.spot[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),p++}else if(M.isRectAreaLight){const v=i.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(M.isPointLight){const v=i.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){const v=i.hemi[x];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),x++}}}return{setup:o,setupView:l,state:i}}function tc(n){const e=new A0(n),t=[],i=[];function s(h){c.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function l(h){e.setupView(t,h)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function w0(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new tc(n),e.set(s,[o])):r>=a.length?(o=new tc(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class y0 extends wi{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Vi,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class S0 extends wi{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const _0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,T0=`uniform sampler2D shadow_pass;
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
}`;function E0(n,e,t){let i=new ea;const s=new me,r=new me,a=new ft,o=new y0({depthPacking:eh}),l=new S0,c={},h=t.maxTextureSize,u={[si]:Pt,[Pt]:si,[kt]:kt},d=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new me},radius:{value:4}},vertexShader:_0,fragmentShader:T0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const m=new wt;m.setAttribute("position",new xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Ne(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rc;let f=this.type;this.render=function(w,T,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const S=n.getRenderTarget(),y=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Yt),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const R=f!==Kn&&this.type===Kn,P=f===Kn&&this.type!==Kn;for(let I=0,F=w.length;I<F;I++){const z=w[I],O=z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);const H=O.getFrameExtents();if(s.multiply(H),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/H.x),s.x=r.x*H.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/H.y),s.y=r.y*H.y,O.mapSize.y=r.y)),O.map===null||R===!0||P===!0){const oe=this.type!==Kn?{minFilter:Xt,magFilter:Xt}:{};O.map!==null&&O.map.dispose(),O.map=new bt(s.x,s.y,oe),O.map.texture.name=z.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();const Q=O.getViewportCount();for(let oe=0;oe<Q;oe++){const ee=O.getViewport(oe);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),B.viewport(a),O.updateMatrices(z,oe),i=O.getFrustum(),v(T,E,O.camera,z,this.type)}O.isPointLightShadow!==!0&&this.type===Kn&&A(O,E),O.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(S,y,b)};function A(w,T){const E=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,p.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new bt(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(T,null,E,d,x,null),p.uniforms.shadow_pass.value=w.mapPass.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(T,null,E,p,x,null)}function M(w,T,E,S){let y=null;const b=E.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(b!==void 0)y=b;else if(y=E.isPointLight===!0?l:o,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const B=y.uuid,R=T.uuid;let P=c[B];P===void 0&&(P={},c[B]=P);let I=P[R];I===void 0&&(I=y.clone(),P[R]=I,T.addEventListener("dispose",_)),y=I}if(y.visible=T.visible,y.wireframe=T.wireframe,S===Kn?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:u[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,E.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const B=n.properties.get(y);B.light=E}return y}function v(w,T,E,S,y){if(w.visible===!1)return;if(w.layers.test(T.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===Kn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,w.matrixWorld);const R=e.update(w),P=w.material;if(Array.isArray(P)){const I=R.groups;for(let F=0,z=I.length;F<z;F++){const O=I[F],H=P[O.materialIndex];if(H&&H.visible){const Q=M(w,H,S,y);w.onBeforeShadow(n,w,T,E,R,Q,O),n.renderBufferDirect(E,null,R,Q,w,O),w.onAfterShadow(n,w,T,E,R,Q,O)}}}else if(P.visible){const I=M(w,P,S,y);w.onBeforeShadow(n,w,T,E,R,I,null),n.renderBufferDirect(E,null,R,I,w,null),w.onAfterShadow(n,w,T,E,R,I,null)}}const B=w.children;for(let R=0,P=B.length;R<P;R++)v(B[R],T,E,S,y)}function _(w){w.target.removeEventListener("dispose",_);for(const E in c){const S=c[E],y=w.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const b0={[qa]:Zr,[Qa]:Ja,[Ka]:$a,[gs]:ja,[Zr]:qa,[Ja]:Qa,[$a]:Ka,[ja]:gs};function C0(n,e){function t(){let k=!1;const Se=new ft;let ie=null;const fe=new ft(0,0,0,0);return{setMask:function(Ie){ie!==Ie&&!k&&(n.colorMask(Ie,Ie,Ie,Ie),ie=Ie)},setLocked:function(Ie){k=Ie},setClear:function(Ie,Ee,We,rt,gt){gt===!0&&(Ie*=rt,Ee*=rt,We*=rt),Se.set(Ie,Ee,We,rt),fe.equals(Se)===!1&&(n.clearColor(Ie,Ee,We,rt),fe.copy(Se))},reset:function(){k=!1,ie=null,fe.set(-1,0,0,0)}}}function i(){let k=!1,Se=!1,ie=null,fe=null,Ie=null;return{setReversed:function(Ee){if(Se!==Ee){const We=e.get("EXT_clip_control");Se?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT);const rt=Ie;Ie=null,this.setClear(rt)}Se=Ee},getReversed:function(){return Se},setTest:function(Ee){Ee?de(n.DEPTH_TEST):De(n.DEPTH_TEST)},setMask:function(Ee){ie!==Ee&&!k&&(n.depthMask(Ee),ie=Ee)},setFunc:function(Ee){if(Se&&(Ee=b0[Ee]),fe!==Ee){switch(Ee){case qa:n.depthFunc(n.NEVER);break;case Zr:n.depthFunc(n.ALWAYS);break;case Qa:n.depthFunc(n.LESS);break;case gs:n.depthFunc(n.LEQUAL);break;case Ka:n.depthFunc(n.EQUAL);break;case ja:n.depthFunc(n.GEQUAL);break;case Ja:n.depthFunc(n.GREATER);break;case $a:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}fe=Ee}},setLocked:function(Ee){k=Ee},setClear:function(Ee){Ie!==Ee&&(Se&&(Ee=1-Ee),n.clearDepth(Ee),Ie=Ee)},reset:function(){k=!1,ie=null,fe=null,Ie=null,Se=!1}}}function s(){let k=!1,Se=null,ie=null,fe=null,Ie=null,Ee=null,We=null,rt=null,gt=null;return{setTest:function(Je){k||(Je?de(n.STENCIL_TEST):De(n.STENCIL_TEST))},setMask:function(Je){Se!==Je&&!k&&(n.stencilMask(Je),Se=Je)},setFunc:function(Je,St,vt){(ie!==Je||fe!==St||Ie!==vt)&&(n.stencilFunc(Je,St,vt),ie=Je,fe=St,Ie=vt)},setOp:function(Je,St,vt){(Ee!==Je||We!==St||rt!==vt)&&(n.stencilOp(Je,St,vt),Ee=Je,We=St,rt=vt)},setLocked:function(Je){k=Je},setClear:function(Je){gt!==Je&&(n.clearStencil(Je),gt=Je)},reset:function(){k=!1,Se=null,ie=null,fe=null,Ie=null,Ee=null,We=null,rt=null,gt=null}}}const r=new t,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],m=null,x=!1,g=null,f=null,A=null,M=null,v=null,_=null,w=null,T=new ze(0,0,0),E=0,S=!1,y=null,b=null,B=null,R=null,P=null;const I=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,z=0;const O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(O)[1]),F=z>=1):O.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),F=z>=2);let H=null,Q={};const oe=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),ve=new ft().fromArray(oe),W=new ft().fromArray(ee);function Y(k,Se,ie,fe){const Ie=new Uint8Array(4),Ee=n.createTexture();n.bindTexture(k,Ee),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<ie;We++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(Se,0,n.RGBA,1,1,fe,0,n.RGBA,n.UNSIGNED_BYTE,Ie):n.texImage2D(Se+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ie);return Ee}const he={};he[n.TEXTURE_2D]=Y(n.TEXTURE_2D,n.TEXTURE_2D,1),he[n.TEXTURE_CUBE_MAP]=Y(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),he[n.TEXTURE_2D_ARRAY]=Y(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),he[n.TEXTURE_3D]=Y(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),de(n.DEPTH_TEST),a.setFunc(gs),j(!1),ue(al),de(n.CULL_FACE),U(Yt);function de(k){h[k]!==!0&&(n.enable(k),h[k]=!0)}function De(k){h[k]!==!1&&(n.disable(k),h[k]=!1)}function Ae(k,Se){return u[k]!==Se?(n.bindFramebuffer(k,Se),u[k]=Se,k===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=Se),k===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=Se),!0):!1}function Ce(k,Se){let ie=p,fe=!1;if(k){ie=d.get(Se),ie===void 0&&(ie=[],d.set(Se,ie));const Ie=k.textures;if(ie.length!==Ie.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let Ee=0,We=Ie.length;Ee<We;Ee++)ie[Ee]=n.COLOR_ATTACHMENT0+Ee;ie.length=Ie.length,fe=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,fe=!0);fe&&n.drawBuffers(ie)}function He(k){return m!==k?(n.useProgram(k),m=k,!0):!1}const le={[Ui]:n.FUNC_ADD,[bu]:n.FUNC_SUBTRACT,[Cu]:n.FUNC_REVERSE_SUBTRACT};le[Du]=n.MIN,le[Ru]=n.MAX;const $={[Pu]:n.ZERO,[Iu]:n.ONE,[Lu]:n.SRC_COLOR,[Xa]:n.SRC_ALPHA,[zu]:n.SRC_ALPHA_SATURATE,[Nu]:n.DST_COLOR,[Uu]:n.DST_ALPHA,[Bu]:n.ONE_MINUS_SRC_COLOR,[Za]:n.ONE_MINUS_SRC_ALPHA,[Ou]:n.ONE_MINUS_DST_COLOR,[Fu]:n.ONE_MINUS_DST_ALPHA,[Gu]:n.CONSTANT_COLOR,[Hu]:n.ONE_MINUS_CONSTANT_COLOR,[ku]:n.CONSTANT_ALPHA,[Vu]:n.ONE_MINUS_CONSTANT_ALPHA};function U(k,Se,ie,fe,Ie,Ee,We,rt,gt,Je){if(k===Yt){x===!0&&(De(n.BLEND),x=!1);return}if(x===!1&&(de(n.BLEND),x=!0),k!==Eu){if(k!==g||Je!==S){if((f!==Ui||v!==Ui)&&(n.blendEquation(n.FUNC_ADD),f=Ui,v=Ui),Je)switch(k){case fs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xr:n.blendFunc(n.ONE,n.ONE);break;case ol:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ll:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Xr:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case ol:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ll:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}A=null,M=null,_=null,w=null,T.set(0,0,0),E=0,g=k,S=Je}return}Ie=Ie||Se,Ee=Ee||ie,We=We||fe,(Se!==f||Ie!==v)&&(n.blendEquationSeparate(le[Se],le[Ie]),f=Se,v=Ie),(ie!==A||fe!==M||Ee!==_||We!==w)&&(n.blendFuncSeparate($[ie],$[fe],$[Ee],$[We]),A=ie,M=fe,_=Ee,w=We),(rt.equals(T)===!1||gt!==E)&&(n.blendColor(rt.r,rt.g,rt.b,gt),T.copy(rt),E=gt),g=k,S=!1}function Z(k,Se){k.side===kt?De(n.CULL_FACE):de(n.CULL_FACE);let ie=k.side===Pt;Se&&(ie=!ie),j(ie),k.blending===fs&&k.transparent===!1?U(Yt):U(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);const fe=k.stencilWrite;o.setTest(fe),fe&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Fe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?de(n.SAMPLE_ALPHA_TO_COVERAGE):De(n.SAMPLE_ALPHA_TO_COVERAGE)}function j(k){y!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),y=k)}function ue(k){k!==_u?(de(n.CULL_FACE),k!==b&&(k===al?n.cullFace(n.BACK):k===Tu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):De(n.CULL_FACE),b=k}function Me(k){k!==B&&(F&&n.lineWidth(k),B=k)}function Fe(k,Se,ie){k?(de(n.POLYGON_OFFSET_FILL),(R!==Se||P!==ie)&&(n.polygonOffset(Se,ie),R=Se,P=ie)):De(n.POLYGON_OFFSET_FILL)}function ye(k){k?de(n.SCISSOR_TEST):De(n.SCISSOR_TEST)}function L(k){k===void 0&&(k=n.TEXTURE0+I-1),H!==k&&(n.activeTexture(k),H=k)}function D(k,Se,ie){ie===void 0&&(H===null?ie=n.TEXTURE0+I-1:ie=H);let fe=Q[ie];fe===void 0&&(fe={type:void 0,texture:void 0},Q[ie]=fe),(fe.type!==k||fe.texture!==Se)&&(H!==ie&&(n.activeTexture(ie),H=ie),n.bindTexture(k,Se||he[k]),fe.type=k,fe.texture=Se)}function q(){const k=Q[H];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function re(){try{n.compressedTexImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ce(){try{n.compressedTexImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ae(){try{n.texSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Re(){try{n.texSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ne(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function te(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Le(){try{n.texStorage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(){try{n.texStorage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Pe(){try{n.texImage2D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ve(){try{n.texImage3D.apply(n,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Qe(k){ve.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),ve.copy(k))}function Oe(k){W.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),W.copy(k))}function Ke(k,Se){let ie=c.get(Se);ie===void 0&&(ie=new WeakMap,c.set(Se,ie));let fe=ie.get(k);fe===void 0&&(fe=n.getUniformBlockIndex(Se,k.name),ie.set(k,fe))}function ge(k,Se){const fe=c.get(Se).get(k);l.get(Se)!==fe&&(n.uniformBlockBinding(Se,fe,k.__bindingPointIndex),l.set(Se,fe))}function Ze(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},H=null,Q={},u={},d=new WeakMap,p=[],m=null,x=!1,g=null,f=null,A=null,M=null,v=null,_=null,w=null,T=new ze(0,0,0),E=0,S=!1,y=null,b=null,B=null,R=null,P=null,ve.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:de,disable:De,bindFramebuffer:Ae,drawBuffers:Ce,useProgram:He,setBlending:U,setMaterial:Z,setFlipSided:j,setCullFace:ue,setLineWidth:Me,setPolygonOffset:Fe,setScissorTest:ye,activeTexture:L,bindTexture:D,unbindTexture:q,compressedTexImage2D:re,compressedTexImage3D:ce,texImage2D:Pe,texImage3D:Ve,updateUBOMapping:Ke,uniformBlockBinding:ge,texStorage2D:Le,texStorage3D:pe,texSubImage2D:ae,texSubImage3D:Re,compressedTexSubImage2D:ne,compressedTexSubImage3D:te,scissor:Qe,viewport:Oe,reset:Ze}}function nc(n,e,t,i){const s=D0(i);switch(t){case Nc:return n*e;case zc:return n*e;case Gc:return n*e*2;case Wo:return n*e/s.components*s.byteLength;case Yo:return n*e/s.components*s.byteLength;case Hc:return n*e*2/s.components*s.byteLength;case Xo:return n*e*2/s.components*s.byteLength;case Oc:return n*e*3/s.components*s.byteLength;case Vt:return n*e*4/s.components*s.byteLength;case Zo:return n*e*4/s.components*s.byteLength;case zr:case Gr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Hr:case kr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case so:case ao:return Math.max(n,16)*Math.max(e,8)/4;case io:case ro:return Math.max(n,8)*Math.max(e,8)/2;case oo:case lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case co:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ho:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case po:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case mo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case go:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Mo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ao:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case wo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case yo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case So:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case _o:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Vr:case To:case Eo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case kc:case bo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Co:case Do:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function D0(n){switch(n){case Wt:case Bc:return{byteLength:1,components:1};case qs:case Uc:case Dn:return{byteLength:2,components:1};case ko:case Vo:return{byteLength:2,components:4};case Mi:case Ho:case Cn:return{byteLength:4,components:1};case Fc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function R0(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new me,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,D){return p?new OffscreenCanvas(L,D):Qr("canvas")}function x(L,D,q){let re=1;const ce=ye(L);if((ce.width>q||ce.height>q)&&(re=q/Math.max(ce.width,ce.height)),re<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const ae=Math.floor(re*ce.width),Re=Math.floor(re*ce.height);u===void 0&&(u=m(ae,Re));const ne=D?m(ae,Re):u;return ne.width=ae,ne.height=Re,ne.getContext("2d").drawImage(L,0,0,ae,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ce.width+"x"+ce.height+") to ("+ae+"x"+Re+")."),ne}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ce.width+"x"+ce.height+")."),L;return L}function g(L){return L.generateMipmaps}function f(L){n.generateMipmap(L)}function A(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(L,D,q,re,ce=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ae=D;if(D===n.RED&&(q===n.FLOAT&&(ae=n.R32F),q===n.HALF_FLOAT&&(ae=n.R16F),q===n.UNSIGNED_BYTE&&(ae=n.R8)),D===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(ae=n.R8UI),q===n.UNSIGNED_SHORT&&(ae=n.R16UI),q===n.UNSIGNED_INT&&(ae=n.R32UI),q===n.BYTE&&(ae=n.R8I),q===n.SHORT&&(ae=n.R16I),q===n.INT&&(ae=n.R32I)),D===n.RG&&(q===n.FLOAT&&(ae=n.RG32F),q===n.HALF_FLOAT&&(ae=n.RG16F),q===n.UNSIGNED_BYTE&&(ae=n.RG8)),D===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(ae=n.RG8UI),q===n.UNSIGNED_SHORT&&(ae=n.RG16UI),q===n.UNSIGNED_INT&&(ae=n.RG32UI),q===n.BYTE&&(ae=n.RG8I),q===n.SHORT&&(ae=n.RG16I),q===n.INT&&(ae=n.RG32I)),D===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(ae=n.RGB8UI),q===n.UNSIGNED_SHORT&&(ae=n.RGB16UI),q===n.UNSIGNED_INT&&(ae=n.RGB32UI),q===n.BYTE&&(ae=n.RGB8I),q===n.SHORT&&(ae=n.RGB16I),q===n.INT&&(ae=n.RGB32I)),D===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(ae=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(ae=n.RGBA16UI),q===n.UNSIGNED_INT&&(ae=n.RGBA32UI),q===n.BYTE&&(ae=n.RGBA8I),q===n.SHORT&&(ae=n.RGBA16I),q===n.INT&&(ae=n.RGBA32I)),D===n.RGB&&q===n.UNSIGNED_INT_5_9_9_9_REV&&(ae=n.RGB9_E5),D===n.RGBA){const Re=ce?$r:lt.getTransfer(re);q===n.FLOAT&&(ae=n.RGBA32F),q===n.HALF_FLOAT&&(ae=n.RGBA16F),q===n.UNSIGNED_BYTE&&(ae=Re===mt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(ae=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(ae=n.RGB5_A1)}return(ae===n.R16F||ae===n.R32F||ae===n.RG16F||ae===n.RG32F||ae===n.RGBA16F||ae===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ae}function v(L,D){let q;return L?D===null||D===Mi||D===zi?q=n.DEPTH24_STENCIL8:D===Cn?q=n.DEPTH32F_STENCIL8:D===qs&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===Mi||D===zi?q=n.DEPTH_COMPONENT24:D===Cn?q=n.DEPTH_COMPONENT32F:D===qs&&(q=n.DEPTH_COMPONENT16),q}function _(L,D){return g(L)===!0||L.isFramebufferTexture&&L.minFilter!==Xt&&L.minFilter!==At?Math.log2(Math.max(D.width,D.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?D.mipmaps.length:1}function w(L){const D=L.target;D.removeEventListener("dispose",w),E(D),D.isVideoTexture&&h.delete(D)}function T(L){const D=L.target;D.removeEventListener("dispose",T),y(D)}function E(L){const D=i.get(L);if(D.__webglInit===void 0)return;const q=L.source,re=d.get(q);if(re){const ce=re[D.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&S(L),Object.keys(re).length===0&&d.delete(q)}i.remove(L)}function S(L){const D=i.get(L);n.deleteTexture(D.__webglTexture);const q=L.source,re=d.get(q);delete re[D.__cacheKey],a.memory.textures--}function y(L){const D=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let re=0;re<6;re++){if(Array.isArray(D.__webglFramebuffer[re]))for(let ce=0;ce<D.__webglFramebuffer[re].length;ce++)n.deleteFramebuffer(D.__webglFramebuffer[re][ce]);else n.deleteFramebuffer(D.__webglFramebuffer[re]);D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer[re])}else{if(Array.isArray(D.__webglFramebuffer))for(let re=0;re<D.__webglFramebuffer.length;re++)n.deleteFramebuffer(D.__webglFramebuffer[re]);else n.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&n.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&n.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let re=0;re<D.__webglColorRenderbuffer.length;re++)D.__webglColorRenderbuffer[re]&&n.deleteRenderbuffer(D.__webglColorRenderbuffer[re]);D.__webglDepthRenderbuffer&&n.deleteRenderbuffer(D.__webglDepthRenderbuffer)}const q=L.textures;for(let re=0,ce=q.length;re<ce;re++){const ae=i.get(q[re]);ae.__webglTexture&&(n.deleteTexture(ae.__webglTexture),a.memory.textures--),i.remove(q[re])}i.remove(L)}let b=0;function B(){b=0}function R(){const L=b;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),b+=1,L}function P(L){const D=[];return D.push(L.wrapS),D.push(L.wrapT),D.push(L.wrapR||0),D.push(L.magFilter),D.push(L.minFilter),D.push(L.anisotropy),D.push(L.internalFormat),D.push(L.format),D.push(L.type),D.push(L.generateMipmaps),D.push(L.premultiplyAlpha),D.push(L.flipY),D.push(L.unpackAlignment),D.push(L.colorSpace),D.join()}function I(L,D){const q=i.get(L);if(L.isVideoTexture&&Me(L),L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){const re=L.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(q,L,D);return}}t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+D)}function F(L,D){const q=i.get(L);if(L.version>0&&q.__version!==L.version){W(q,L,D);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+D)}function z(L,D){const q=i.get(L);if(L.version>0&&q.__version!==L.version){W(q,L,D);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+D)}function O(L,D){const q=i.get(L);if(L.version>0&&q.__version!==L.version){Y(q,L,D);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+D)}const H={[Oi]:n.REPEAT,[vn]:n.CLAMP_TO_EDGE,[no]:n.MIRRORED_REPEAT},Q={[Xt]:n.NEAREST,[$u]:n.NEAREST_MIPMAP_NEAREST,[ir]:n.NEAREST_MIPMAP_LINEAR,[At]:n.LINEAR,[aa]:n.LINEAR_MIPMAP_NEAREST,[$n]:n.LINEAR_MIPMAP_LINEAR},oe={[nh]:n.NEVER,[lh]:n.ALWAYS,[ih]:n.LESS,[Wc]:n.LEQUAL,[sh]:n.EQUAL,[oh]:n.GEQUAL,[rh]:n.GREATER,[ah]:n.NOTEQUAL};function ee(L,D){if(D.type===Cn&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===At||D.magFilter===aa||D.magFilter===ir||D.magFilter===$n||D.minFilter===At||D.minFilter===aa||D.minFilter===ir||D.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,H[D.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,H[D.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,H[D.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,Q[D.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,Q[D.minFilter]),D.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,oe[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===Xt||D.minFilter!==ir&&D.minFilter!==$n||D.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||i.get(D).__currentAnisotropy){const q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,s.getMaxAnisotropy())),i.get(D).__currentAnisotropy=D.anisotropy}}}function ve(L,D){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,D.addEventListener("dispose",w));const re=D.source;let ce=d.get(re);ce===void 0&&(ce={},d.set(re,ce));const ae=P(D);if(ae!==L.__cacheKey){ce[ae]===void 0&&(ce[ae]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ce[ae].usedTimes++;const Re=ce[L.__cacheKey];Re!==void 0&&(ce[L.__cacheKey].usedTimes--,Re.usedTimes===0&&S(D)),L.__cacheKey=ae,L.__webglTexture=ce[ae].texture}return q}function W(L,D,q){let re=n.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(re=n.TEXTURE_2D_ARRAY),D.isData3DTexture&&(re=n.TEXTURE_3D);const ce=ve(L,D),ae=D.source;t.bindTexture(re,L.__webglTexture,n.TEXTURE0+q);const Re=i.get(ae);if(ae.version!==Re.__version||ce===!0){t.activeTexture(n.TEXTURE0+q);const ne=lt.getPrimaries(lt.workingColorSpace),te=D.colorSpace===Fn?null:lt.getPrimaries(D.colorSpace),Le=D.colorSpace===Fn||ne===te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let pe=x(D.image,!1,s.maxTextureSize);pe=Fe(D,pe);const Pe=r.convert(D.format,D.colorSpace),Ve=r.convert(D.type);let Qe=M(D.internalFormat,Pe,Ve,D.colorSpace,D.isVideoTexture);ee(re,D);let Oe;const Ke=D.mipmaps,ge=D.isVideoTexture!==!0,Ze=Re.__version===void 0||ce===!0,k=ae.dataReady,Se=_(D,pe);if(D.isDepthTexture)Qe=v(D.format===Gi,D.type),Ze&&(ge?t.texStorage2D(n.TEXTURE_2D,1,Qe,pe.width,pe.height):t.texImage2D(n.TEXTURE_2D,0,Qe,pe.width,pe.height,0,Pe,Ve,null));else if(D.isDataTexture)if(Ke.length>0){ge&&Ze&&t.texStorage2D(n.TEXTURE_2D,Se,Qe,Ke[0].width,Ke[0].height);for(let ie=0,fe=Ke.length;ie<fe;ie++)Oe=Ke[ie],ge?k&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Oe.width,Oe.height,Pe,Ve,Oe.data):t.texImage2D(n.TEXTURE_2D,ie,Qe,Oe.width,Oe.height,0,Pe,Ve,Oe.data);D.generateMipmaps=!1}else ge?(Ze&&t.texStorage2D(n.TEXTURE_2D,Se,Qe,pe.width,pe.height),k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe.width,pe.height,Pe,Ve,pe.data)):t.texImage2D(n.TEXTURE_2D,0,Qe,pe.width,pe.height,0,Pe,Ve,pe.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){ge&&Ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,Qe,Ke[0].width,Ke[0].height,pe.depth);for(let ie=0,fe=Ke.length;ie<fe;ie++)if(Oe=Ke[ie],D.format!==Vt)if(Pe!==null)if(ge){if(k)if(D.layerUpdates.size>0){const Ie=nc(Oe.width,Oe.height,D.format,D.type);for(const Ee of D.layerUpdates){const We=Oe.data.subarray(Ee*Ie/Oe.data.BYTES_PER_ELEMENT,(Ee+1)*Ie/Oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,Ee,Oe.width,Oe.height,1,Pe,We)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Oe.width,Oe.height,pe.depth,Pe,Oe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ie,Qe,Oe.width,Oe.height,pe.depth,0,Oe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ge?k&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ie,0,0,0,Oe.width,Oe.height,pe.depth,Pe,Ve,Oe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ie,Qe,Oe.width,Oe.height,pe.depth,0,Pe,Ve,Oe.data)}else{ge&&Ze&&t.texStorage2D(n.TEXTURE_2D,Se,Qe,Ke[0].width,Ke[0].height);for(let ie=0,fe=Ke.length;ie<fe;ie++)Oe=Ke[ie],D.format!==Vt?Pe!==null?ge?k&&t.compressedTexSubImage2D(n.TEXTURE_2D,ie,0,0,Oe.width,Oe.height,Pe,Oe.data):t.compressedTexImage2D(n.TEXTURE_2D,ie,Qe,Oe.width,Oe.height,0,Oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ge?k&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Oe.width,Oe.height,Pe,Ve,Oe.data):t.texImage2D(n.TEXTURE_2D,ie,Qe,Oe.width,Oe.height,0,Pe,Ve,Oe.data)}else if(D.isDataArrayTexture)if(ge){if(Ze&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,Qe,pe.width,pe.height,pe.depth),k)if(D.layerUpdates.size>0){const ie=nc(pe.width,pe.height,D.format,D.type);for(const fe of D.layerUpdates){const Ie=pe.data.subarray(fe*ie/pe.data.BYTES_PER_ELEMENT,(fe+1)*ie/pe.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,fe,pe.width,pe.height,1,Pe,Ve,Ie)}D.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,pe.width,pe.height,pe.depth,Pe,Ve,pe.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Qe,pe.width,pe.height,pe.depth,0,Pe,Ve,pe.data);else if(D.isData3DTexture)ge?(Ze&&t.texStorage3D(n.TEXTURE_3D,Se,Qe,pe.width,pe.height,pe.depth),k&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,pe.width,pe.height,pe.depth,Pe,Ve,pe.data)):t.texImage3D(n.TEXTURE_3D,0,Qe,pe.width,pe.height,pe.depth,0,Pe,Ve,pe.data);else if(D.isFramebufferTexture){if(Ze)if(ge)t.texStorage2D(n.TEXTURE_2D,Se,Qe,pe.width,pe.height);else{let ie=pe.width,fe=pe.height;for(let Ie=0;Ie<Se;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,Qe,ie,fe,0,Pe,Ve,null),ie>>=1,fe>>=1}}else if(Ke.length>0){if(ge&&Ze){const ie=ye(Ke[0]);t.texStorage2D(n.TEXTURE_2D,Se,Qe,ie.width,ie.height)}for(let ie=0,fe=Ke.length;ie<fe;ie++)Oe=Ke[ie],ge?k&&t.texSubImage2D(n.TEXTURE_2D,ie,0,0,Pe,Ve,Oe):t.texImage2D(n.TEXTURE_2D,ie,Qe,Pe,Ve,Oe);D.generateMipmaps=!1}else if(ge){if(Ze){const ie=ye(pe);t.texStorage2D(n.TEXTURE_2D,Se,Qe,ie.width,ie.height)}k&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Pe,Ve,pe)}else t.texImage2D(n.TEXTURE_2D,0,Qe,Pe,Ve,pe);g(D)&&f(re),Re.__version=ae.version,D.onUpdate&&D.onUpdate(D)}L.__version=D.version}function Y(L,D,q){if(D.image.length!==6)return;const re=ve(L,D),ce=D.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+q);const ae=i.get(ce);if(ce.version!==ae.__version||re===!0){t.activeTexture(n.TEXTURE0+q);const Re=lt.getPrimaries(lt.workingColorSpace),ne=D.colorSpace===Fn?null:lt.getPrimaries(D.colorSpace),te=D.colorSpace===Fn||Re===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,D.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,D.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);const Le=D.isCompressedTexture||D.image[0].isCompressedTexture,pe=D.image[0]&&D.image[0].isDataTexture,Pe=[];for(let fe=0;fe<6;fe++)!Le&&!pe?Pe[fe]=x(D.image[fe],!0,s.maxCubemapSize):Pe[fe]=pe?D.image[fe].image:D.image[fe],Pe[fe]=Fe(D,Pe[fe]);const Ve=Pe[0],Qe=r.convert(D.format,D.colorSpace),Oe=r.convert(D.type),Ke=M(D.internalFormat,Qe,Oe,D.colorSpace),ge=D.isVideoTexture!==!0,Ze=ae.__version===void 0||re===!0,k=ce.dataReady;let Se=_(D,Ve);ee(n.TEXTURE_CUBE_MAP,D);let ie;if(Le){ge&&Ze&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Ke,Ve.width,Ve.height);for(let fe=0;fe<6;fe++){ie=Pe[fe].mipmaps;for(let Ie=0;Ie<ie.length;Ie++){const Ee=ie[Ie];D.format!==Vt?Qe!==null?ge?k&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,0,0,Ee.width,Ee.height,Qe,Ee.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,Ke,Ee.width,Ee.height,0,Ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ge?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,0,0,Ee.width,Ee.height,Qe,Oe,Ee.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie,Ke,Ee.width,Ee.height,0,Qe,Oe,Ee.data)}}}else{if(ie=D.mipmaps,ge&&Ze){ie.length>0&&Se++;const fe=ye(Pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Se,Ke,fe.width,fe.height)}for(let fe=0;fe<6;fe++)if(pe){ge?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Pe[fe].width,Pe[fe].height,Qe,Oe,Pe[fe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Ke,Pe[fe].width,Pe[fe].height,0,Qe,Oe,Pe[fe].data);for(let Ie=0;Ie<ie.length;Ie++){const We=ie[Ie].image[fe].image;ge?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,0,0,We.width,We.height,Qe,Oe,We.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,Ke,We.width,We.height,0,Qe,Oe,We.data)}}else{ge?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,0,0,Qe,Oe,Pe[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0,Ke,Qe,Oe,Pe[fe]);for(let Ie=0;Ie<ie.length;Ie++){const Ee=ie[Ie];ge?k&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,0,0,Qe,Oe,Ee.image[fe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Ie+1,Ke,Qe,Oe,Ee.image[fe])}}}g(D)&&f(n.TEXTURE_CUBE_MAP),ae.__version=ce.version,D.onUpdate&&D.onUpdate(D)}L.__version=D.version}function he(L,D,q,re,ce,ae){const Re=r.convert(q.format,q.colorSpace),ne=r.convert(q.type),te=M(q.internalFormat,Re,ne,q.colorSpace),Le=i.get(D),pe=i.get(q);if(pe.__renderTarget=D,!Le.__hasExternalTextures){const Pe=Math.max(1,D.width>>ae),Ve=Math.max(1,D.height>>ae);ce===n.TEXTURE_3D||ce===n.TEXTURE_2D_ARRAY?t.texImage3D(ce,ae,te,Pe,Ve,D.depth,0,Re,ne,null):t.texImage2D(ce,ae,te,Pe,Ve,0,Re,ne,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),ue(D)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,re,ce,pe.__webglTexture,0,j(D)):(ce===n.TEXTURE_2D||ce>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ce<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,re,ce,pe.__webglTexture,ae),t.bindFramebuffer(n.FRAMEBUFFER,null)}function de(L,D,q){if(n.bindRenderbuffer(n.RENDERBUFFER,L),D.depthBuffer){const re=D.depthTexture,ce=re&&re.isDepthTexture?re.type:null,ae=v(D.stencilBuffer,ce),Re=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=j(D);ue(D)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne,ae,D.width,D.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,ae,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,ae,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,L)}else{const re=D.textures;for(let ce=0;ce<re.length;ce++){const ae=re[ce],Re=r.convert(ae.format,ae.colorSpace),ne=r.convert(ae.type),te=M(ae.internalFormat,Re,ne,ae.colorSpace),Le=j(D);q&&ue(D)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,te,D.width,D.height):ue(D)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,te,D.width,D.height):n.renderbufferStorage(n.RENDERBUFFER,te,D.width,D.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function De(L,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const re=i.get(D.depthTexture);re.__renderTarget=D,(!re.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),I(D.depthTexture,0);const ce=re.__webglTexture,ae=j(D);if(D.depthTexture.format===Ni)ue(D)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ce,0);else if(D.depthTexture.format===Gi)ue(D)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0,ae):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ce,0);else throw new Error("Unknown depthTexture format")}function Ae(L){const D=i.get(L),q=L.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==L.depthTexture){const re=L.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),re){const ce=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,re.removeEventListener("dispose",ce)};re.addEventListener("dispose",ce),D.__depthDisposeCallback=ce}D.__boundDepthTexture=re}if(L.depthTexture&&!D.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");De(D.__webglFramebuffer,L)}else if(q){D.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(t.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer[re]),D.__webglDepthbuffer[re]===void 0)D.__webglDepthbuffer[re]=n.createRenderbuffer(),de(D.__webglDepthbuffer[re],L,!1);else{const ce=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=D.__webglDepthbuffer[re];n.bindRenderbuffer(n.RENDERBUFFER,ae),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,ae)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=n.createRenderbuffer(),de(D.__webglDepthbuffer,L,!1);else{const re=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=D.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ce),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,ce)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ce(L,D,q){const re=i.get(L);D!==void 0&&he(re.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Ae(L)}function He(L){const D=L.texture,q=i.get(L),re=i.get(D);L.addEventListener("dispose",T);const ce=L.textures,ae=L.isWebGLCubeRenderTarget===!0,Re=ce.length>1;if(Re||(re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture()),re.__version=D.version,a.memory.textures++),ae){q.__webglFramebuffer=[];for(let ne=0;ne<6;ne++)if(D.mipmaps&&D.mipmaps.length>0){q.__webglFramebuffer[ne]=[];for(let te=0;te<D.mipmaps.length;te++)q.__webglFramebuffer[ne][te]=n.createFramebuffer()}else q.__webglFramebuffer[ne]=n.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){q.__webglFramebuffer=[];for(let ne=0;ne<D.mipmaps.length;ne++)q.__webglFramebuffer[ne]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(Re)for(let ne=0,te=ce.length;ne<te;ne++){const Le=i.get(ce[ne]);Le.__webglTexture===void 0&&(Le.__webglTexture=n.createTexture(),a.memory.textures++)}if(L.samples>0&&ue(L)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ne=0;ne<ce.length;ne++){const te=ce[ne];q.__webglColorRenderbuffer[ne]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[ne]);const Le=r.convert(te.format,te.colorSpace),pe=r.convert(te.type),Pe=M(te.internalFormat,Le,pe,te.colorSpace,L.isXRRenderTarget===!0),Ve=j(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,Pe,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,q.__webglColorRenderbuffer[ne])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),de(q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ae){t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture),ee(n.TEXTURE_CUBE_MAP,D);for(let ne=0;ne<6;ne++)if(D.mipmaps&&D.mipmaps.length>0)for(let te=0;te<D.mipmaps.length;te++)he(q.__webglFramebuffer[ne][te],L,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,te);else he(q.__webglFramebuffer[ne],L,D,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0);g(D)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let ne=0,te=ce.length;ne<te;ne++){const Le=ce[ne],pe=i.get(Le);t.bindTexture(n.TEXTURE_2D,pe.__webglTexture),ee(n.TEXTURE_2D,Le),he(q.__webglFramebuffer,L,Le,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,0),g(Le)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let ne=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ne=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ne,re.__webglTexture),ee(ne,D),D.mipmaps&&D.mipmaps.length>0)for(let te=0;te<D.mipmaps.length;te++)he(q.__webglFramebuffer[te],L,D,n.COLOR_ATTACHMENT0,ne,te);else he(q.__webglFramebuffer,L,D,n.COLOR_ATTACHMENT0,ne,0);g(D)&&f(ne),t.unbindTexture()}L.depthBuffer&&Ae(L)}function le(L){const D=L.textures;for(let q=0,re=D.length;q<re;q++){const ce=D[q];if(g(ce)){const ae=A(L),Re=i.get(ce).__webglTexture;t.bindTexture(ae,Re),f(ae),t.unbindTexture()}}}const $=[],U=[];function Z(L){if(L.samples>0){if(ue(L)===!1){const D=L.textures,q=L.width,re=L.height;let ce=n.COLOR_BUFFER_BIT;const ae=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(L),ne=D.length>1;if(ne)for(let te=0;te<D.length;te++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let te=0;te<D.length;te++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(ce|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(ce|=n.STENCIL_BUFFER_BIT)),ne){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[te]);const Le=i.get(D[te]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Le,0)}n.blitFramebuffer(0,0,q,re,0,0,q,re,ce,n.NEAREST),l===!0&&($.length=0,U.length=0,$.push(n.COLOR_ATTACHMENT0+te),L.depthBuffer&&L.resolveDepthBuffer===!1&&($.push(ae),U.push(ae),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,U)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ne)for(let te=0;te<D.length;te++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.RENDERBUFFER,Re.__webglColorRenderbuffer[te]);const Le=i.get(D[te]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+te,n.TEXTURE_2D,Le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&l){const D=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[D])}}}function j(L){return Math.min(s.maxSamples,L.samples)}function ue(L){const D=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Me(L){const D=a.render.frame;h.get(L)!==D&&(h.set(L,D),L.update())}function Fe(L,D){const q=L.colorSpace,re=L.format,ce=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Ai&&q!==Fn&&(lt.getTransfer(q)===mt?(re!==Vt||ce!==Wt)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),D}function ye(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=B,this.setTexture2D=I,this.setTexture2DArray=F,this.setTexture3D=z,this.setTextureCube=O,this.rebindTextures=Ce,this.setupRenderTarget=He,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=he,this.useMultisampledRTT=ue}function P0(n,e){function t(i,s=Fn){let r;const a=lt.getTransfer(s);if(i===Wt)return n.UNSIGNED_BYTE;if(i===ko)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Fc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bc)return n.BYTE;if(i===Uc)return n.SHORT;if(i===qs)return n.UNSIGNED_SHORT;if(i===Ho)return n.INT;if(i===Mi)return n.UNSIGNED_INT;if(i===Cn)return n.FLOAT;if(i===Dn)return n.HALF_FLOAT;if(i===Nc)return n.ALPHA;if(i===Oc)return n.RGB;if(i===Vt)return n.RGBA;if(i===zc)return n.LUMINANCE;if(i===Gc)return n.LUMINANCE_ALPHA;if(i===Ni)return n.DEPTH_COMPONENT;if(i===Gi)return n.DEPTH_STENCIL;if(i===Wo)return n.RED;if(i===Yo)return n.RED_INTEGER;if(i===Hc)return n.RG;if(i===Xo)return n.RG_INTEGER;if(i===Zo)return n.RGBA_INTEGER;if(i===zr||i===Gr||i===Hr||i===kr)if(a===mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===io||i===so||i===ro||i===ao)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===io)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===so)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ao)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===oo||i===lo||i===co)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===oo||i===lo)return a===mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===co)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===uo||i===ho||i===fo||i===po||i===mo||i===go||i===vo||i===xo||i===Mo||i===Ao||i===wo||i===yo||i===So||i===_o)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===uo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ho)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===po)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===go)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Mo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ao)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===yo)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===So)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===_o)return a===mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vr||i===To||i===Eo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Vr)return a===mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===To)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kc||i===bo||i===Co||i===Do)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Vr)return r.COMPRESSED_RED_RGTC1_EXT;if(i===bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Co)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Do)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class I0 extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Nn extends Mt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const L0={type:"move"};class Ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const x of e.hand.values()){const g=t.getJointPose(x,i),f=this._getHandJoint(c,x);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(L0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Nn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const B0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,U0=`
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

}`;class F0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const s=new Ft,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new yt({vertexShader:B0,fragmentShader:U0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ne(new Lt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class N0 extends ri{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null;const x=new F0,g=t.getContextAttributes();let f=null,A=null;const M=[],v=[],_=new me;let w=null;const T=new jt;T.viewport=new ft;const E=new jt;E.viewport=new ft;const S=[T,E],y=new I0;let b=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Y=M[W];return Y===void 0&&(Y=new Ba,M[W]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(W){let Y=M[W];return Y===void 0&&(Y=new Ba,M[W]=Y),Y.getGripSpace()},this.getHand=function(W){let Y=M[W];return Y===void 0&&(Y=new Ba,M[W]=Y),Y.getHandSpace()};function R(W){const Y=v.indexOf(W.inputSource);if(Y===-1)return;const he=M[Y];he!==void 0&&(he.update(W.inputSource,W.frame,c||a),he.dispatchEvent({type:W.type,data:W.inputSource}))}function P(){s.removeEventListener("select",R),s.removeEventListener("selectstart",R),s.removeEventListener("selectend",R),s.removeEventListener("squeeze",R),s.removeEventListener("squeezestart",R),s.removeEventListener("squeezeend",R),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",I);for(let W=0;W<M.length;W++){const Y=v[W];Y!==null&&(v[W]=null,M[W].disconnect(Y))}b=null,B=null,x.reset(),e.setRenderTarget(f),p=null,d=null,u=null,s=null,A=null,ve.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",R),s.addEventListener("selectstart",R),s.addEventListener("selectend",R),s.addEventListener("squeeze",R),s.addEventListener("squeezestart",R),s.addEventListener("squeezeend",R),s.addEventListener("end",P),s.addEventListener("inputsourceschange",I),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),s.renderState.layers===void 0){const Y={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,Y),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),A=new bt(p.framebufferWidth,p.framebufferHeight,{format:Vt,type:Wt,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let Y=null,he=null,de=null;g.depth&&(de=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Y=g.stencil?Gi:Ni,he=g.stencil?zi:Mi);const De={colorFormat:t.RGBA8,depthFormat:de,scaleFactor:r};u=new XRWebGLBinding(s,t),d=u.createProjectionLayer(De),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),A=new bt(d.textureWidth,d.textureHeight,{format:Vt,type:Wt,depthTexture:new ms(d.textureWidth,d.textureHeight,he,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ve.setContext(s),ve.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function I(W){for(let Y=0;Y<W.removed.length;Y++){const he=W.removed[Y],de=v.indexOf(he);de>=0&&(v[de]=null,M[de].disconnect(he))}for(let Y=0;Y<W.added.length;Y++){const he=W.added[Y];let de=v.indexOf(he);if(de===-1){for(let Ae=0;Ae<M.length;Ae++)if(Ae>=v.length){v.push(he),de=Ae;break}else if(v[Ae]===null){v[Ae]=he,de=Ae;break}if(de===-1)break}const De=M[de];De&&De.connect(he)}}const F=new N,z=new N;function O(W,Y,he){F.setFromMatrixPosition(Y.matrixWorld),z.setFromMatrixPosition(he.matrixWorld);const de=F.distanceTo(z),De=Y.projectionMatrix.elements,Ae=he.projectionMatrix.elements,Ce=De[14]/(De[10]-1),He=De[14]/(De[10]+1),le=(De[9]+1)/De[5],$=(De[9]-1)/De[5],U=(De[8]-1)/De[0],Z=(Ae[8]+1)/Ae[0],j=Ce*U,ue=Ce*Z,Me=de/(-U+Z),Fe=Me*-U;if(Y.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Fe),W.translateZ(Me),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),De[10]===-1)W.projectionMatrix.copy(Y.projectionMatrix),W.projectionMatrixInverse.copy(Y.projectionMatrixInverse);else{const ye=Ce+Me,L=He+Me,D=j-Fe,q=ue+(de-Fe),re=le*He/L*ye,ce=$*He/L*ye;W.projectionMatrix.makePerspective(D,q,re,ce,ye,L),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function H(W,Y){Y===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Y.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Y=W.near,he=W.far;x.texture!==null&&(x.depthNear>0&&(Y=x.depthNear),x.depthFar>0&&(he=x.depthFar)),y.near=E.near=T.near=Y,y.far=E.far=T.far=he,(b!==y.near||B!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),b=y.near,B=y.far),T.layers.mask=W.layers.mask|2,E.layers.mask=W.layers.mask|4,y.layers.mask=T.layers.mask|E.layers.mask;const de=W.parent,De=y.cameras;H(y,de);for(let Ae=0;Ae<De.length;Ae++)H(De[Ae],de);De.length===2?O(y,T,E):y.projectionMatrix.copy(T.projectionMatrix),Q(W,y,de)};function Q(W,Y,he){he===null?W.matrix.copy(Y.matrixWorld):(W.matrix.copy(he.matrixWorld),W.matrix.invert(),W.matrix.multiply(Y.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Y.projectionMatrix),W.projectionMatrixInverse.copy(Y.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Ms*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(y)};let oe=null;function ee(W,Y){if(h=Y.getViewerPose(c||a),m=Y,h!==null){const he=h.views;p!==null&&(e.setRenderTargetFramebuffer(A,p.framebuffer),e.setRenderTarget(A));let de=!1;he.length!==y.cameras.length&&(y.cameras.length=0,de=!0);for(let Ae=0;Ae<he.length;Ae++){const Ce=he[Ae];let He=null;if(p!==null)He=p.getViewport(Ce);else{const $=u.getViewSubImage(d,Ce);He=$.viewport,Ae===0&&(e.setRenderTargetTextures(A,$.colorTexture,d.ignoreDepthValues?void 0:$.depthStencilTexture),e.setRenderTarget(A))}let le=S[Ae];le===void 0&&(le=new jt,le.layers.enable(Ae),le.viewport=new ft,S[Ae]=le),le.matrix.fromArray(Ce.transform.matrix),le.matrix.decompose(le.position,le.quaternion,le.scale),le.projectionMatrix.fromArray(Ce.projectionMatrix),le.projectionMatrixInverse.copy(le.projectionMatrix).invert(),le.viewport.set(He.x,He.y,He.width,He.height),Ae===0&&(y.matrix.copy(le.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),de===!0&&y.cameras.push(le)}const De=s.enabledFeatures;if(De&&De.includes("depth-sensing")){const Ae=u.getDepthInformation(he[0]);Ae&&Ae.isValid&&Ae.texture&&x.init(e,Ae,s.renderState)}}for(let he=0;he<M.length;he++){const de=v[he],De=M[he];de!==null&&De!==void 0&&De.update(de,Y,c||a)}oe&&oe(W,Y),Y.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Y}),m=null}const ve=new nu;ve.setAnimationLoop(ee),this.setAnimationLoop=function(W){oe=W},this.dispose=function(){}}}const bi=new Hn,O0=new ot;function z0(n,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,$c(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,A,M,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,v)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),x(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,A,M):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Pt&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Pt&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const A=e.get(f),M=A.envMap,v=A.envMapRotation;M&&(g.envMap.value=M,bi.copy(v),bi.x*=-1,bi.y*=-1,bi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),g.envMapRotation.value.setFromMatrix4(O0.makeRotationFromEuler(bi)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,A,M){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*A,g.scale.value=M*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,A){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Pt&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=A.texture,g.transmissionSamplerSize.value.set(A.width,A.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function x(g,f){const A=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(A.matrixWorld),g.nearDistance.value=A.shadow.camera.near,g.farDistance.value=A.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function G0(n,e,t,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(A,M){const v=M.program;i.uniformBlockBinding(A,v)}function c(A,M){let v=s[A.id];v===void 0&&(m(A),v=h(A),s[A.id]=v,A.addEventListener("dispose",g));const _=M.program;i.updateUBOMapping(A,_);const w=e.render.frame;r[A.id]!==w&&(d(A),r[A.id]=w)}function h(A){const M=u();A.__bindingPointIndex=M;const v=n.createBuffer(),_=A.__size,w=A.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,_,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,v),v}function u(){for(let A=0;A<o;A++)if(a.indexOf(A)===-1)return a.push(A),A;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(A){const M=s[A.id],v=A.uniforms,_=A.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let w=0,T=v.length;w<T;w++){const E=Array.isArray(v[w])?v[w]:[v[w]];for(let S=0,y=E.length;S<y;S++){const b=E[S];if(p(b,w,S,_)===!0){const B=b.__offset,R=Array.isArray(b.value)?b.value:[b.value];let P=0;for(let I=0;I<R.length;I++){const F=R[I],z=x(F);typeof F=="number"||typeof F=="boolean"?(b.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,B+P,b.__data)):F.isMatrix3?(b.__data[0]=F.elements[0],b.__data[1]=F.elements[1],b.__data[2]=F.elements[2],b.__data[3]=0,b.__data[4]=F.elements[3],b.__data[5]=F.elements[4],b.__data[6]=F.elements[5],b.__data[7]=0,b.__data[8]=F.elements[6],b.__data[9]=F.elements[7],b.__data[10]=F.elements[8],b.__data[11]=0):(F.toArray(b.__data,P),P+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(A,M,v,_){const w=A.value,T=M+"_"+v;if(_[T]===void 0)return typeof w=="number"||typeof w=="boolean"?_[T]=w:_[T]=w.clone(),!0;{const E=_[T];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return _[T]=w,!0}else if(E.equals(w)===!1)return E.copy(w),!0}return!1}function m(A){const M=A.uniforms;let v=0;const _=16;for(let T=0,E=M.length;T<E;T++){const S=Array.isArray(M[T])?M[T]:[M[T]];for(let y=0,b=S.length;y<b;y++){const B=S[y],R=Array.isArray(B.value)?B.value:[B.value];for(let P=0,I=R.length;P<I;P++){const F=R[P],z=x(F),O=v%_,H=O%z.boundary,Q=O+H;v+=H,Q!==0&&_-Q<z.storage&&(v+=_-Q),B.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=v,v+=z.storage}}}const w=v%_;return w>0&&(v+=_-w),A.__size=v,A.__cache={},this}function x(A){const M={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(M.boundary=4,M.storage=4):A.isVector2?(M.boundary=8,M.storage=8):A.isVector3||A.isColor?(M.boundary=16,M.storage=12):A.isVector4?(M.boundary=16,M.storage=16):A.isMatrix3?(M.boundary=48,M.storage=48):A.isMatrix4?(M.boundary=64,M.storage=64):A.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",A),M}function g(A){const M=A.target;M.removeEventListener("dispose",g);const v=a.indexOf(M.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(const A in s)n.deleteBuffer(s[A]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class H0{constructor(e={}){const{canvas:t=Th(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const m=new Uint32Array(4),x=new Int32Array(4);let g=null,f=null;const A=[],M=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ht,this.toneMapping=ni,this.toneMappingExposure=1;const v=this;let _=!1,w=0,T=0,E=null,S=-1,y=null;const b=new ft,B=new ft;let R=null;const P=new ze(0);let I=0,F=t.width,z=t.height,O=1,H=null,Q=null;const oe=new ft(0,0,F,z),ee=new ft(0,0,F,z);let ve=!1;const W=new ea;let Y=!1,he=!1;const de=new ot,De=new ot,Ae=new N,Ce=new ft,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function $(){return E===null?O:1}let U=i;function Z(C,G){return t.getContext(C,G)}try{const C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${ki}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),U===null){const G="webgl2";if(U=Z(G,C),U===null)throw Z(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let j,ue,Me,Fe,ye,L,D,q,re,ce,ae,Re,ne,te,Le,pe,Pe,Ve,Qe,Oe,Ke,ge,Ze,k;function Se(){j=new Xp(U),j.init(),ge=new P0(U,j),ue=new Gp(U,j,e,ge),Me=new C0(U,j),ue.reverseDepthBuffer&&d&&Me.buffers.depth.setReversed(!0),Fe=new Qp(U),ye=new f0,L=new R0(U,j,Me,ye,ue,ge,Fe),D=new kp(v),q=new Yp(v),re=new td(U),Ze=new Op(U,re),ce=new Zp(U,re,Fe,Ze),ae=new jp(U,ce,re,Fe),Qe=new Kp(U,ue,L),pe=new Hp(ye),Re=new d0(v,D,q,j,ue,Ze,pe),ne=new z0(v,ye),te=new m0,Le=new w0(j),Ve=new Np(v,D,q,Me,ae,p,l),Pe=new E0(v,ae,ue),k=new G0(U,Fe,ue,Me),Oe=new zp(U,j,Fe),Ke=new qp(U,j,Fe),Fe.programs=Re.programs,v.capabilities=ue,v.extensions=j,v.properties=ye,v.renderLists=te,v.shadowMap=Pe,v.state=Me,v.info=Fe}Se();const ie=new N0(v,U);this.xr=ie,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const C=j.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=j.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(C){C!==void 0&&(O=C,this.setSize(F,z,!1))},this.getSize=function(C){return C.set(F,z)},this.setSize=function(C,G,X=!0){if(ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,z=G,t.width=Math.floor(C*O),t.height=Math.floor(G*O),X===!0&&(t.style.width=C+"px",t.style.height=G+"px"),this.setViewport(0,0,C,G)},this.getDrawingBufferSize=function(C){return C.set(F*O,z*O).floor()},this.setDrawingBufferSize=function(C,G,X){F=C,z=G,O=X,t.width=Math.floor(C*X),t.height=Math.floor(G*X),this.setViewport(0,0,C,G)},this.getCurrentViewport=function(C){return C.copy(b)},this.getViewport=function(C){return C.copy(oe)},this.setViewport=function(C,G,X,J){C.isVector4?oe.set(C.x,C.y,C.z,C.w):oe.set(C,G,X,J),Me.viewport(b.copy(oe).multiplyScalar(O).round())},this.getScissor=function(C){return C.copy(ee)},this.setScissor=function(C,G,X,J){C.isVector4?ee.set(C.x,C.y,C.z,C.w):ee.set(C,G,X,J),Me.scissor(B.copy(ee).multiplyScalar(O).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(C){Me.setScissorTest(ve=C)},this.setOpaqueSort=function(C){H=C},this.setTransparentSort=function(C){Q=C},this.getClearColor=function(C){return C.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor.apply(Ve,arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha.apply(Ve,arguments)},this.clear=function(C=!0,G=!0,X=!0){let J=0;if(C){let V=!1;if(E!==null){const xe=E.texture.format;V=xe===Zo||xe===Xo||xe===Yo}if(V){const xe=E.texture.type,_e=xe===Wt||xe===Mi||xe===qs||xe===zi||xe===ko||xe===Vo,Te=Ve.getClearColor(),Be=Ve.getClearAlpha(),Ye=Te.r,qe=Te.g,ke=Te.b;_e?(m[0]=Ye,m[1]=qe,m[2]=ke,m[3]=Be,U.clearBufferuiv(U.COLOR,0,m)):(x[0]=Ye,x[1]=qe,x[2]=ke,x[3]=Be,U.clearBufferiv(U.COLOR,0,x))}else J|=U.COLOR_BUFFER_BIT}G&&(J|=U.DEPTH_BUFFER_BIT),X&&(J|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),te.dispose(),Le.dispose(),ye.dispose(),D.dispose(),q.dispose(),ae.dispose(),Ze.dispose(),k.dispose(),Re.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",ln),ie.removeEventListener("sessionend",Dt),Tt.stop()};function fe(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;const C=Fe.autoReset,G=Pe.enabled,X=Pe.autoUpdate,J=Pe.needsUpdate,V=Pe.type;Se(),Fe.autoReset=C,Pe.enabled=G,Pe.autoUpdate=X,Pe.needsUpdate=J,Pe.type=V}function Ee(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function We(C){const G=C.target;G.removeEventListener("dispose",We),rt(G)}function rt(C){gt(C),ye.remove(C)}function gt(C){const G=ye.get(C).programs;G!==void 0&&(G.forEach(function(X){Re.releaseProgram(X)}),C.isShaderMaterial&&Re.releaseShaderCache(C))}this.renderBufferDirect=function(C,G,X,J,V,xe){G===null&&(G=He);const _e=V.isMesh&&V.matrixWorld.determinant()<0,Te=K(C,G,X,J,V);Me.setMaterial(J,_e);let Be=X.index,Ye=1;if(J.wireframe===!0){if(Be=ce.getWireframeAttribute(X),Be===void 0)return;Ye=2}const qe=X.drawRange,ke=X.attributes.position;let $e=qe.start*Ye,pt=(qe.start+qe.count)*Ye;xe!==null&&($e=Math.max($e,xe.start*Ye),pt=Math.min(pt,(xe.start+xe.count)*Ye)),Be!==null?($e=Math.max($e,0),pt=Math.min(pt,Be.count)):ke!=null&&($e=Math.max($e,0),pt=Math.min(pt,ke.count));const ct=pt-$e;if(ct<0||ct===1/0)return;Ze.setup(V,J,Te,X,Be);let Gt,at=Oe;if(Be!==null&&(Gt=re.get(Be),at=Ke,at.setIndex(Gt)),V.isMesh)J.wireframe===!0?(Me.setLineWidth(J.wireframeLinewidth*$()),at.setMode(U.LINES)):at.setMode(U.TRIANGLES);else if(V.isLine){let Xe=J.linewidth;Xe===void 0&&(Xe=1),Me.setLineWidth(Xe*$()),V.isLineSegments?at.setMode(U.LINES):V.isLineLoop?at.setMode(U.LINE_LOOP):at.setMode(U.LINE_STRIP)}else V.isPoints?at.setMode(U.POINTS):V.isSprite&&at.setMode(U.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)at.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))at.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Xe=V._multiDrawStarts,Wn=V._multiDrawCounts,dt=V._multiDrawCount,Sn=Be?re.get(Be).bytesPerElement:1,Yi=ye.get(J).currentProgram.getUniforms();for(let un=0;un<dt;un++)Yi.setValue(U,"_gl_DrawID",un),at.render(Xe[un]/Sn,Wn[un])}else if(V.isInstancedMesh)at.renderInstances($e,ct,V.count);else if(X.isInstancedBufferGeometry){const Xe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Wn=Math.min(X.instanceCount,Xe);at.renderInstances($e,ct,Wn)}else at.render($e,ct)};function Je(C,G,X){C.transparent===!0&&C.side===kt&&C.forceSinglePass===!1?(C.side=Pt,C.needsUpdate=!0,xn(C,G,X),C.side=si,C.needsUpdate=!0,xn(C,G,X),C.side=kt):xn(C,G,X)}this.compile=function(C,G,X=null){X===null&&(X=C),f=Le.get(X),f.init(G),M.push(f),X.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(f.pushLight(V),V.castShadow&&f.pushShadow(V))}),C!==X&&C.traverseVisible(function(V){V.isLight&&V.layers.test(G.layers)&&(f.pushLight(V),V.castShadow&&f.pushShadow(V))}),f.setupLights();const J=new Set;return C.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const xe=V.material;if(xe)if(Array.isArray(xe))for(let _e=0;_e<xe.length;_e++){const Te=xe[_e];Je(Te,X,V),J.add(Te)}else Je(xe,X,V),J.add(xe)}),M.pop(),f=null,J},this.compileAsync=function(C,G,X=null){const J=this.compile(C,G,X);return new Promise(V=>{function xe(){if(J.forEach(function(_e){ye.get(_e).currentProgram.isReady()&&J.delete(_e)}),J.size===0){V(C);return}setTimeout(xe,10)}j.get("KHR_parallel_shader_compile")!==null?xe():setTimeout(xe,10)})};let St=null;function vt(C){St&&St(C)}function ln(){Tt.stop()}function Dt(){Tt.start()}const Tt=new nu;Tt.setAnimationLoop(vt),typeof self<"u"&&Tt.setContext(self),this.setAnimationLoop=function(C){St=C,ie.setAnimationLoop(C),C===null?Tt.stop():Tt.start()},ie.addEventListener("sessionstart",ln),ie.addEventListener("sessionend",Dt),this.render=function(C,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(G),G=ie.getCamera()),C.isScene===!0&&C.onBeforeRender(v,C,G,E),f=Le.get(C,M.length),f.init(G),M.push(f),De.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),W.setFromProjectionMatrix(De),he=this.localClippingEnabled,Y=pe.init(this.clippingPlanes,he),g=te.get(C,A.length),g.init(),A.push(g),ie.enabled===!0&&ie.isPresenting===!0){const xe=v.xr.getDepthSensingMesh();xe!==null&&Zt(xe,G,-1/0,v.sortObjects)}Zt(C,G,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(H,Q),le=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,le&&Ve.addToRenderList(g,C),this.info.render.frame++,Y===!0&&pe.beginShadows();const X=f.state.shadowsArray;Pe.render(X,C,G),Y===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=g.opaque,V=g.transmissive;if(f.setupLights(),G.isArrayCamera){const xe=G.cameras;if(V.length>0)for(let _e=0,Te=xe.length;_e<Te;_e++){const Be=xe[_e];cn(J,V,C,Be)}le&&Ve.render(C);for(let _e=0,Te=xe.length;_e<Te;_e++){const Be=xe[_e];nn(g,C,Be,Be.viewport)}}else V.length>0&&cn(J,V,C,G),le&&Ve.render(C),nn(g,C,G);E!==null&&(L.updateMultisampleRenderTarget(E),L.updateRenderTargetMipmap(E)),C.isScene===!0&&C.onAfterRender(v,C,G),Ze.resetDefaultState(),S=-1,y=null,M.pop(),M.length>0?(f=M[M.length-1],Y===!0&&pe.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,A.pop(),A.length>0?g=A[A.length-1]:g=null};function Zt(C,G,X,J){if(C.visible===!1)return;if(C.layers.test(G.layers)){if(C.isGroup)X=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(G);else if(C.isLight)f.pushLight(C),C.castShadow&&f.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||W.intersectsSprite(C)){J&&Ce.setFromMatrixPosition(C.matrixWorld).applyMatrix4(De);const _e=ae.update(C),Te=C.material;Te.visible&&g.push(C,_e,Te,X,Ce.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||W.intersectsObject(C))){const _e=ae.update(C),Te=C.material;if(J&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ce.copy(C.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),Ce.copy(_e.boundingSphere.center)),Ce.applyMatrix4(C.matrixWorld).applyMatrix4(De)),Array.isArray(Te)){const Be=_e.groups;for(let Ye=0,qe=Be.length;Ye<qe;Ye++){const ke=Be[Ye],$e=Te[ke.materialIndex];$e&&$e.visible&&g.push(C,_e,$e,X,Ce.z,ke)}}else Te.visible&&g.push(C,_e,Te,X,Ce.z,null)}}const xe=C.children;for(let _e=0,Te=xe.length;_e<Te;_e++)Zt(xe[_e],G,X,J)}function nn(C,G,X,J){const V=C.opaque,xe=C.transmissive,_e=C.transparent;f.setupLightsView(X),Y===!0&&pe.setGlobalState(v.clippingPlanes,X),J&&Me.viewport(b.copy(J)),V.length>0&&sn(V,G,X),xe.length>0&&sn(xe,G,X),_e.length>0&&sn(_e,G,X),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function cn(C,G,X,J){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[J.id]===void 0&&(f.state.transmissionRenderTarget[J.id]=new bt(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?Dn:Wt,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));const xe=f.state.transmissionRenderTarget[J.id],_e=J.viewport||b;xe.setSize(_e.z,_e.w);const Te=v.getRenderTarget();v.setRenderTarget(xe),v.getClearColor(P),I=v.getClearAlpha(),I<1&&v.setClearColor(16777215,.5),v.clear(),le&&Ve.render(X);const Be=v.toneMapping;v.toneMapping=ni;const Ye=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),f.setupLightsView(J),Y===!0&&pe.setGlobalState(v.clippingPlanes,J),sn(C,X,J),L.updateMultisampleRenderTarget(xe),L.updateRenderTargetMipmap(xe),j.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let ke=0,$e=G.length;ke<$e;ke++){const pt=G[ke],ct=pt.object,Gt=pt.geometry,at=pt.material,Xe=pt.group;if(at.side===kt&&ct.layers.test(J.layers)){const Wn=at.side;at.side=Pt,at.needsUpdate=!0,rn(ct,X,J,Gt,at,Xe),at.side=Wn,at.needsUpdate=!0,qe=!0}}qe===!0&&(L.updateMultisampleRenderTarget(xe),L.updateRenderTargetMipmap(xe))}v.setRenderTarget(Te),v.setClearColor(P,I),Ye!==void 0&&(J.viewport=Ye),v.toneMapping=Be}function sn(C,G,X){const J=G.isScene===!0?G.overrideMaterial:null;for(let V=0,xe=C.length;V<xe;V++){const _e=C[V],Te=_e.object,Be=_e.geometry,Ye=J===null?_e.material:J,qe=_e.group;Te.layers.test(X.layers)&&rn(Te,G,X,Be,Ye,qe)}}function rn(C,G,X,J,V,xe){C.onBeforeRender(v,G,X,J,V,xe),C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),V.onBeforeRender(v,G,X,J,C,xe),V.transparent===!0&&V.side===kt&&V.forceSinglePass===!1?(V.side=Pt,V.needsUpdate=!0,v.renderBufferDirect(X,G,J,V,C,xe),V.side=si,V.needsUpdate=!0,v.renderBufferDirect(X,G,J,V,C,xe),V.side=kt):v.renderBufferDirect(X,G,J,V,C,xe),C.onAfterRender(v,G,X,J,V,xe)}function xn(C,G,X){G.isScene!==!0&&(G=He);const J=ye.get(C),V=f.state.lights,xe=f.state.shadowsArray,_e=V.state.version,Te=Re.getParameters(C,V.state,xe,G,X),Be=Re.getProgramCacheKey(Te);let Ye=J.programs;J.environment=C.isMeshStandardMaterial?G.environment:null,J.fog=G.fog,J.envMap=(C.isMeshStandardMaterial?q:D).get(C.envMap||J.environment),J.envMapRotation=J.environment!==null&&C.envMap===null?G.environmentRotation:C.envMapRotation,Ye===void 0&&(C.addEventListener("dispose",We),Ye=new Map,J.programs=Ye);let qe=Ye.get(Be);if(qe!==void 0){if(J.currentProgram===qe&&J.lightsStateVersion===_e)return oi(C,Te),qe}else Te.uniforms=Re.getUniforms(C),C.onBeforeCompile(Te,v),qe=Re.acquireProgram(Te,Be),Ye.set(Be,qe),J.uniforms=Te.uniforms;const ke=J.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ke.clippingPlanes=pe.uniform),oi(C,Te),J.needsLights=Ue(C),J.lightsStateVersion=_e,J.needsLights&&(ke.ambientLightColor.value=V.state.ambient,ke.lightProbe.value=V.state.probe,ke.directionalLights.value=V.state.directional,ke.directionalLightShadows.value=V.state.directionalShadow,ke.spotLights.value=V.state.spot,ke.spotLightShadows.value=V.state.spotShadow,ke.rectAreaLights.value=V.state.rectArea,ke.ltc_1.value=V.state.rectAreaLTC1,ke.ltc_2.value=V.state.rectAreaLTC2,ke.pointLights.value=V.state.point,ke.pointLightShadows.value=V.state.pointShadow,ke.hemisphereLights.value=V.state.hemi,ke.directionalShadowMap.value=V.state.directionalShadowMap,ke.directionalShadowMatrix.value=V.state.directionalShadowMatrix,ke.spotShadowMap.value=V.state.spotShadowMap,ke.spotLightMatrix.value=V.state.spotLightMatrix,ke.spotLightMap.value=V.state.spotLightMap,ke.pointShadowMap.value=V.state.pointShadowMap,ke.pointShadowMatrix.value=V.state.pointShadowMatrix),J.currentProgram=qe,J.uniformsList=null,qe}function Vn(C){if(C.uniformsList===null){const G=C.currentProgram.getUniforms();C.uniformsList=Wr.seqWithValue(G.seq,C.uniforms)}return C.uniformsList}function oi(C,G){const X=ye.get(C);X.outputColorSpace=G.outputColorSpace,X.batching=G.batching,X.batchingColor=G.batchingColor,X.instancing=G.instancing,X.instancingColor=G.instancingColor,X.instancingMorph=G.instancingMorph,X.skinning=G.skinning,X.morphTargets=G.morphTargets,X.morphNormals=G.morphNormals,X.morphColors=G.morphColors,X.morphTargetsCount=G.morphTargetsCount,X.numClippingPlanes=G.numClippingPlanes,X.numIntersection=G.numClipIntersection,X.vertexAlphas=G.vertexAlphas,X.vertexTangents=G.vertexTangents,X.toneMapping=G.toneMapping}function K(C,G,X,J,V){G.isScene!==!0&&(G=He),L.resetTextureUnits();const xe=G.fog,_e=J.isMeshStandardMaterial?G.environment:null,Te=E===null?v.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:Ai,Be=(J.isMeshStandardMaterial?q:D).get(J.envMap||_e),Ye=J.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,qe=!!X.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),ke=!!X.morphAttributes.position,$e=!!X.morphAttributes.normal,pt=!!X.morphAttributes.color;let ct=ni;J.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(ct=v.toneMapping);const Gt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,at=Gt!==void 0?Gt.length:0,Xe=ye.get(J),Wn=f.state.lights;if(Y===!0&&(he===!0||C!==y)){const Mn=C===y&&J.id===S;pe.setState(J,C,Mn)}let dt=!1;J.version===Xe.__version?(Xe.needsLights&&Xe.lightsStateVersion!==Wn.state.version||Xe.outputColorSpace!==Te||V.isBatchedMesh&&Xe.batching===!1||!V.isBatchedMesh&&Xe.batching===!0||V.isBatchedMesh&&Xe.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Xe.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Xe.instancing===!1||!V.isInstancedMesh&&Xe.instancing===!0||V.isSkinnedMesh&&Xe.skinning===!1||!V.isSkinnedMesh&&Xe.skinning===!0||V.isInstancedMesh&&Xe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Xe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Xe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Xe.instancingMorph===!1&&V.morphTexture!==null||Xe.envMap!==Be||J.fog===!0&&Xe.fog!==xe||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==pe.numPlanes||Xe.numIntersection!==pe.numIntersection)||Xe.vertexAlphas!==Ye||Xe.vertexTangents!==qe||Xe.morphTargets!==ke||Xe.morphNormals!==$e||Xe.morphColors!==pt||Xe.toneMapping!==ct||Xe.morphTargetsCount!==at)&&(dt=!0):(dt=!0,Xe.__version=J.version);let Sn=Xe.currentProgram;dt===!0&&(Sn=xn(J,G,V));let Yi=!1,un=!1,Es=!1;const _t=Sn.getUniforms(),Rn=Xe.uniforms;if(Me.useProgram(Sn.program)&&(Yi=!0,un=!0,Es=!0),J.id!==S&&(S=J.id,un=!0),Yi||y!==C){Me.buffers.depth.getReversed()?(de.copy(C.projectionMatrix),bh(de),Ch(de),_t.setValue(U,"projectionMatrix",de)):_t.setValue(U,"projectionMatrix",C.projectionMatrix),_t.setValue(U,"viewMatrix",C.matrixWorldInverse);const li=_t.map.cameraPosition;li!==void 0&&li.setValue(U,Ae.setFromMatrixPosition(C.matrixWorld)),ue.logarithmicDepthBuffer&&_t.setValue(U,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&_t.setValue(U,"isOrthographic",C.isOrthographicCamera===!0),y!==C&&(y=C,un=!0,Es=!0)}if(V.isSkinnedMesh){_t.setOptional(U,V,"bindMatrix"),_t.setOptional(U,V,"bindMatrixInverse");const Mn=V.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),_t.setValue(U,"boneTexture",Mn.boneTexture,L))}V.isBatchedMesh&&(_t.setOptional(U,V,"batchingTexture"),_t.setValue(U,"batchingTexture",V._matricesTexture,L),_t.setOptional(U,V,"batchingIdTexture"),_t.setValue(U,"batchingIdTexture",V._indirectTexture,L),_t.setOptional(U,V,"batchingColorTexture"),V._colorsTexture!==null&&_t.setValue(U,"batchingColorTexture",V._colorsTexture,L));const bs=X.morphAttributes;if((bs.position!==void 0||bs.normal!==void 0||bs.color!==void 0)&&Qe.update(V,X,Sn),(un||Xe.receiveShadow!==V.receiveShadow)&&(Xe.receiveShadow=V.receiveShadow,_t.setValue(U,"receiveShadow",V.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Rn.envMap.value=Be,Rn.flipEnvMap.value=Be.isCubeTexture&&Be.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&G.environment!==null&&(Rn.envMapIntensity.value=G.environmentIntensity),un&&(_t.setValue(U,"toneMappingExposure",v.toneMappingExposure),Xe.needsLights&&we(Rn,Es),xe&&J.fog===!0&&ne.refreshFogUniforms(Rn,xe),ne.refreshMaterialUniforms(Rn,J,O,z,f.state.transmissionRenderTarget[C.id]),Wr.upload(U,Vn(Xe),Rn,L)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Wr.upload(U,Vn(Xe),Rn,L),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&_t.setValue(U,"center",V.center),_t.setValue(U,"modelViewMatrix",V.modelViewMatrix),_t.setValue(U,"normalMatrix",V.normalMatrix),_t.setValue(U,"modelMatrix",V.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const Mn=J.uniformsGroups;for(let li=0,ci=Mn.length;li<ci;li++){const rl=Mn[li];k.update(rl,Sn),k.bind(rl,Sn)}}return Sn}function we(C,G){C.ambientLightColor.needsUpdate=G,C.lightProbe.needsUpdate=G,C.directionalLights.needsUpdate=G,C.directionalLightShadows.needsUpdate=G,C.pointLights.needsUpdate=G,C.pointLightShadows.needsUpdate=G,C.spotLights.needsUpdate=G,C.spotLightShadows.needsUpdate=G,C.rectAreaLights.needsUpdate=G,C.hemisphereLights.needsUpdate=G}function Ue(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(C,G,X){ye.get(C.texture).__webglTexture=G,ye.get(C.depthTexture).__webglTexture=X;const J=ye.get(C);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=X===void 0,J.__autoAllocateDepthBuffer||j.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,G){const X=ye.get(C);X.__webglFramebuffer=G,X.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(C,G=0,X=0){E=C,w=G,T=X;let J=!0,V=null,xe=!1,_e=!1;if(C){const Be=ye.get(C);if(Be.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(U.FRAMEBUFFER,null),J=!1;else if(Be.__webglFramebuffer===void 0)L.setupRenderTarget(C);else if(Be.__hasExternalTextures)L.rebindTextures(C,ye.get(C.texture).__webglTexture,ye.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ke=C.depthTexture;if(Be.__boundDepthTexture!==ke){if(ke!==null&&ye.has(ke)&&(C.width!==ke.image.width||C.height!==ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");L.setupDepthRenderbuffer(C)}}const Ye=C.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(_e=!0);const qe=ye.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(qe[G])?V=qe[G][X]:V=qe[G],xe=!0):C.samples>0&&L.useMultisampledRTT(C)===!1?V=ye.get(C).__webglMultisampledFramebuffer:Array.isArray(qe)?V=qe[X]:V=qe,b.copy(C.viewport),B.copy(C.scissor),R=C.scissorTest}else b.copy(oe).multiplyScalar(O).floor(),B.copy(ee).multiplyScalar(O).floor(),R=ve;if(Me.bindFramebuffer(U.FRAMEBUFFER,V)&&J&&Me.drawBuffers(C,V),Me.viewport(b),Me.scissor(B),Me.setScissorTest(R),xe){const Be=ye.get(C.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+G,Be.__webglTexture,X)}else if(_e){const Be=ye.get(C.texture),Ye=G||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Be.__webglTexture,X||0,Ye)}S=-1},this.readRenderTargetPixels=function(C,G,X,J,V,xe,_e){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=ye.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_e!==void 0&&(Te=Te[_e]),Te){Me.bindFramebuffer(U.FRAMEBUFFER,Te);try{const Be=C.texture,Ye=Be.format,qe=Be.type;if(!ue.textureFormatReadable(Ye)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ue.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=C.width-J&&X>=0&&X<=C.height-V&&U.readPixels(G,X,J,V,ge.convert(Ye),ge.convert(qe),xe)}finally{const Be=E!==null?ye.get(E).__webglFramebuffer:null;Me.bindFramebuffer(U.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(C,G,X,J,V,xe,_e){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=ye.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&_e!==void 0&&(Te=Te[_e]),Te){const Be=C.texture,Ye=Be.format,qe=Be.type;if(!ue.textureFormatReadable(Ye))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ue.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=C.width-J&&X>=0&&X<=C.height-V){Me.bindFramebuffer(U.FRAMEBUFFER,Te);const ke=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,ke),U.bufferData(U.PIXEL_PACK_BUFFER,xe.byteLength,U.STREAM_READ),U.readPixels(G,X,J,V,ge.convert(Ye),ge.convert(qe),0);const $e=E!==null?ye.get(E).__webglFramebuffer:null;Me.bindFramebuffer(U.FRAMEBUFFER,$e);const pt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Eh(U,pt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,ke),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,xe),U.deleteBuffer(ke),U.deleteSync(pt),xe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,G=null,X=0){C.isTexture!==!0&&(Hs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,C=arguments[1]);const J=Math.pow(2,-X),V=Math.floor(C.image.width*J),xe=Math.floor(C.image.height*J),_e=G!==null?G.x:0,Te=G!==null?G.y:0;L.setTexture2D(C,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,_e,Te,V,xe),Me.unbindTexture()},this.copyTextureToTexture=function(C,G,X=null,J=null,V=0){C.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,C=arguments[1],G=arguments[2],V=arguments[3]||0,X=null);let xe,_e,Te,Be,Ye,qe,ke,$e,pt;const ct=C.isCompressedTexture?C.mipmaps[V]:C.image;X!==null?(xe=X.max.x-X.min.x,_e=X.max.y-X.min.y,Te=X.isBox3?X.max.z-X.min.z:1,Be=X.min.x,Ye=X.min.y,qe=X.isBox3?X.min.z:0):(xe=ct.width,_e=ct.height,Te=ct.depth||1,Be=0,Ye=0,qe=0),J!==null?(ke=J.x,$e=J.y,pt=J.z):(ke=0,$e=0,pt=0);const Gt=ge.convert(G.format),at=ge.convert(G.type);let Xe;G.isData3DTexture?(L.setTexture3D(G,0),Xe=U.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(L.setTexture2DArray(G,0),Xe=U.TEXTURE_2D_ARRAY):(L.setTexture2D(G,0),Xe=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,G.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,G.unpackAlignment);const Wn=U.getParameter(U.UNPACK_ROW_LENGTH),dt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Sn=U.getParameter(U.UNPACK_SKIP_PIXELS),Yi=U.getParameter(U.UNPACK_SKIP_ROWS),un=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ct.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ct.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Be),U.pixelStorei(U.UNPACK_SKIP_ROWS,Ye),U.pixelStorei(U.UNPACK_SKIP_IMAGES,qe);const Es=C.isDataArrayTexture||C.isData3DTexture,_t=G.isDataArrayTexture||G.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const Rn=ye.get(C),bs=ye.get(G),Mn=ye.get(Rn.__renderTarget),li=ye.get(bs.__renderTarget);Me.bindFramebuffer(U.READ_FRAMEBUFFER,Mn.__webglFramebuffer),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,li.__webglFramebuffer);for(let ci=0;ci<Te;ci++)Es&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ye.get(C).__webglTexture,V,qe+ci),C.isDepthTexture?(_t&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ye.get(G).__webglTexture,V,pt+ci),U.blitFramebuffer(Be,Ye,xe,_e,ke,$e,xe,_e,U.DEPTH_BUFFER_BIT,U.NEAREST)):_t?U.copyTexSubImage3D(Xe,V,ke,$e,pt+ci,Be,Ye,xe,_e):U.copyTexSubImage2D(Xe,V,ke,$e,pt+ci,Be,Ye,xe,_e);Me.bindFramebuffer(U.READ_FRAMEBUFFER,null),Me.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else _t?C.isDataTexture||C.isData3DTexture?U.texSubImage3D(Xe,V,ke,$e,pt,xe,_e,Te,Gt,at,ct.data):G.isCompressedArrayTexture?U.compressedTexSubImage3D(Xe,V,ke,$e,pt,xe,_e,Te,Gt,ct.data):U.texSubImage3D(Xe,V,ke,$e,pt,xe,_e,Te,Gt,at,ct):C.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,V,ke,$e,xe,_e,Gt,at,ct.data):C.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,V,ke,$e,ct.width,ct.height,Gt,ct.data):U.texSubImage2D(U.TEXTURE_2D,V,ke,$e,xe,_e,Gt,at,ct);U.pixelStorei(U.UNPACK_ROW_LENGTH,Wn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,dt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Sn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Yi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,un),V===0&&G.generateMipmaps&&U.generateMipmap(Xe),Me.unbindTexture()},this.copyTextureToTexture3D=function(C,G,X=null,J=null,V=0){return C.isTexture!==!0&&(Hs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,J=arguments[1]||null,C=arguments[2],G=arguments[3],V=arguments[4]||0),Hs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,G,X,J,V)},this.initRenderTarget=function(C){ye.get(C).__webglFramebuffer===void 0&&L.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?L.setTextureCube(C,0):C.isData3DTexture?L.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?L.setTexture2DArray(C,0):L.setTexture2D(C,0),Me.unbindTexture()},this.resetState=function(){w=0,T=0,E=null,Me.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}}class na{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(e),this.density=t}clone(){return new na(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Qs extends Mt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Ts extends Ft{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Xt,h=Xt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ic extends xt{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const as=new ot,sc=new ot,_r=[],rc=new ai,k0=new ot,Is=new Ne,Ls=new Ss;class Nt extends Ne{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ic(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,k0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ai),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,as),rc.copy(e.boundingBox).applyMatrix4(as),this.boundingBox.union(rc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,as),Ls.copy(e.boundingSphere).applyMatrix4(as),this.boundingSphere.union(Ls)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(Is.geometry=this.geometry,Is.material=this.material,Is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ls.copy(this.boundingSphere),Ls.applyMatrix4(i),e.ray.intersectsSphere(Ls)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,as),sc.multiplyMatrices(i,as),Is.matrixWorld=sc,Is.raycast(e,_r);for(let a=0,o=_r.length;a<o;a++){const l=_r[a];l.instanceId=r,l.object=this,t.push(l)}_r.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ic(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ts(new Float32Array(s*this.count),s,this.count,Wo,Cn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ou extends wi{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const ac=new ot,Io=new qc,Tr=new Ss,Er=new N;class V0 extends Mt{constructor(e=new wt,t=new ou){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Tr.copy(i.boundingSphere),Tr.applyMatrix4(s),Tr.radius+=r,e.ray.intersectsSphere(Tr)===!1)return;ac.copy(s).invert(),Io.copy(e.ray).applyMatrix4(ac);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=d,x=p;m<x;m++){const g=c.getX(m);Er.fromBufferAttribute(u,g),oc(Er,g,l,s,e,t,this)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=d,x=p;m<x;m++)Er.fromBufferAttribute(u,m),oc(Er,m,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function oc(n,e,t,i,s,r,a){const o=Io.distanceSqToPoint(n);if(o<t){const l=new N;Io.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class ia extends Ft{constructor(e,t,i,s,r,a,o,l,c){super(e,t,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class kn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],d=i[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new me:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new N,s=[],r=[],a=[],o=new N,l=new ot;for(let p=0;p<=e;p++){const m=p/e;s[p]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Ut(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ut(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let m=1;m<=e;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class jo extends kn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new me){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class W0 extends jo{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Jo(){let n=0,e=0,t=0,i=0;function s(r,a,o,l){n=r,e=o,t=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const br=new N,Ua=new Jo,Fa=new Jo,Na=new Jo;class Y0 extends kn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(br.subVectors(s[0],s[1]).add(s[0]),c=br);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(br.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=br),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Ua.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,x,g),Fa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,x,g),Na.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Ua.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Fa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Na.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(Ua.calc(l),Fa.calc(l),Na.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function lc(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,l=n*o;return(2*t-2*i+r+a)*l+(-3*t+3*i-2*r-a)*o+r*n+t}function X0(n,e){const t=1-n;return t*t*e}function Z0(n,e){return 2*(1-n)*n*e}function q0(n,e){return n*n*e}function Ys(n,e,t,i){return X0(n,e)+Z0(n,t)+q0(n,i)}function Q0(n,e){const t=1-n;return t*t*t*e}function K0(n,e){const t=1-n;return 3*t*t*n*e}function j0(n,e){return 3*(1-n)*n*n*e}function J0(n,e){return n*n*n*e}function Xs(n,e,t,i,s){return Q0(n,e)+K0(n,t)+j0(n,i)+J0(n,s)}class lu extends kn{constructor(e=new me,t=new me,i=new me,s=new me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new me){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Xs(e,s.x,r.x,a.x,o.x),Xs(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class $0 extends kn{constructor(e=new N,t=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new N){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(Xs(e,s.x,r.x,a.x,o.x),Xs(e,s.y,r.y,a.y,o.y),Xs(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class cu extends kn{constructor(e=new me,t=new me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new me){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class eg extends kn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class uu extends kn{constructor(e=new me,t=new me,i=new me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new me){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ys(e,s.x,r.x,a.x),Ys(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class tg extends kn{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Ys(e,s.x,r.x,a.x),Ys(e,s.y,r.y,a.y),Ys(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class hu extends kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new me){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(lc(o,l.x,c.x,h.x,u.x),lc(o,l.y,c.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new me().fromArray(s))}return this}}var Lo=Object.freeze({__proto__:null,ArcCurve:W0,CatmullRomCurve3:Y0,CubicBezierCurve:lu,CubicBezierCurve3:$0,EllipseCurve:jo,LineCurve:cu,LineCurve3:eg,QuadraticBezierCurve:uu,QuadraticBezierCurve3:tg,SplineCurve:hu});class ng extends kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lo[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new Lo[s.type]().fromJSON(s))}return this}}class cc extends ng{constructor(e){super(),this.type="Path",this.currentPoint=new me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new cu(this.currentPoint.clone(),new me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new uu(this.currentPoint.clone(),new me(e,t),new me(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new lu(this.currentPoint.clone(),new me(e,t),new me(i,s),new me(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new hu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,i,s,r,a,o,l),this}absellipse(e,t,i,s,r,a,o,l){const c=new jo(e,t,i,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class $o extends wt{constructor(e=[new me(0,-.5),new me(.5,0),new me(0,.5)],t=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:s},t=Math.floor(t),s=Ut(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],c=[],h=1/t,u=new N,d=new me,p=new N,m=new N,x=new N;let g=0,f=0;for(let A=0;A<=e.length-1;A++)switch(A){case 0:g=e[A+1].x-e[A].x,f=e[A+1].y-e[A].y,p.x=f*1,p.y=-g,p.z=f*0,x.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:g=e[A+1].x-e[A].x,f=e[A+1].y-e[A].y,p.x=f*1,p.y=-g,p.z=f*0,m.copy(p),p.x+=x.x,p.y+=x.y,p.z+=x.z,p.normalize(),l.push(p.x,p.y,p.z),x.copy(m)}for(let A=0;A<=t;A++){const M=i+A*h*s,v=Math.sin(M),_=Math.cos(M);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*v,u.y=e[w].y,u.z=e[w].x*_,a.push(u.x,u.y,u.z),d.x=A/t,d.y=w/(e.length-1),o.push(d.x,d.y);const T=l[3*w+0]*v,E=l[3*w+1],S=l[3*w+0]*_;c.push(T,E,S)}}for(let A=0;A<t;A++)for(let M=0;M<e.length-1;M++){const v=M+A*e.length,_=v,w=v+e.length,T=v+e.length+1,E=v+1;r.push(_,w,E),r.push(T,E,w)}this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("uv",new je(o,2)),this.setAttribute("normal",new je(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $o(e.points,e.segments,e.phiStart,e.phiLength)}}class Kr extends wt{constructor(e=1,t=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:s},t=Math.max(3,t);const r=[],a=[],o=[],l=[],c=new N,h=new me;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){const p=i+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new je(a,3)),this.setAttribute("normal",new je(o,3)),this.setAttribute("uv",new je(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Kr(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Et extends wt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],p=[];let m=0;const x=[],g=i/2;let f=0;A(),a===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new je(u,3)),this.setAttribute("normal",new je(d,3)),this.setAttribute("uv",new je(p,2));function A(){const v=new N,_=new N;let w=0;const T=(t-e)/i;for(let E=0;E<=r;E++){const S=[],y=E/r,b=y*(t-e)+e;for(let B=0;B<=s;B++){const R=B/s,P=R*l+o,I=Math.sin(P),F=Math.cos(P);_.x=b*I,_.y=-y*i+g,_.z=b*F,u.push(_.x,_.y,_.z),v.set(I,T,F).normalize(),d.push(v.x,v.y,v.z),p.push(R,1-y),S.push(m++)}x.push(S)}for(let E=0;E<s;E++)for(let S=0;S<r;S++){const y=x[S][E],b=x[S+1][E],B=x[S+1][E+1],R=x[S][E+1];(e>0||S!==0)&&(h.push(y,b,R),w+=3),(t>0||S!==r-1)&&(h.push(b,B,R),w+=3)}c.addGroup(f,w,0),f+=w}function M(v){const _=m,w=new me,T=new N;let E=0;const S=v===!0?e:t,y=v===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,g*y,0),d.push(0,y,0),p.push(.5,.5),m++;const b=m;for(let B=0;B<=s;B++){const P=B/s*l+o,I=Math.cos(P),F=Math.sin(P);T.x=S*F,T.y=g*y,T.z=S*I,u.push(T.x,T.y,T.z),d.push(0,y,0),w.x=I*.5+.5,w.y=F*.5*y+.5,p.push(w.x,w.y),m++}for(let B=0;B<s;B++){const R=_+B,P=b+B;v===!0?h.push(P,P+1,R):h.push(P+1,P,R),E+=3}c.addGroup(f,E,v===!0?1:2),f+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Et(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ks extends cc{constructor(e){super(e),this.uuid=Wi(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new cc().fromJSON(s))}return this}}const ig={triangulate:function(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=du(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,p;if(i&&(r=lg(n,e,r,t)),n.length>80*t){o=c=n[0],l=h=n[1];for(let m=t;m<s;m+=t)u=n[m],d=n[m+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return js(r,a,t,o,l,p,0),a}};function du(n,e,t,i,s){let r,a;if(s===Mg(n,e,t,i)>0)for(r=e;r<t;r+=i)a=uc(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=uc(r,n[r],n[r+1],a);return a&&sa(a,a.next)&&($s(a),a=a.next),a}function Hi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(sa(t,t.next)||Ct(t.prev,t,t.next)===0)){if($s(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function js(n,e,t,i,s,r,a){if(!n)return;!a&&r&&fg(n,i,s,r);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,r?rg(n,i,s,r):sg(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),$s(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=ag(Hi(n),e,t),js(n,e,t,i,s,r,2)):a===2&&og(n,e,t,i,s,r):js(Hi(n),e,t,i,s,r,1);break}}}function sg(n){const e=n.prev,t=n,i=n.next;if(Ct(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,l=t.y,c=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c;let m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=p&&hs(s,o,r,l,a,c,m.x,m.y)&&Ct(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function rg(n,e,t,i){const s=n.prev,r=n,a=n.next;if(Ct(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,m=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,g=h>u?h>d?h:d:u>d?u:d,f=Bo(p,m,e,t,i),A=Bo(x,g,e,t,i);let M=n.prevZ,v=n.nextZ;for(;M&&M.z>=f&&v&&v.z<=A;){if(M.x>=p&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&hs(o,h,l,u,c,d,M.x,M.y)&&Ct(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=p&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&hs(o,h,l,u,c,d,v.x,v.y)&&Ct(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=f;){if(M.x>=p&&M.x<=x&&M.y>=m&&M.y<=g&&M!==s&&M!==a&&hs(o,h,l,u,c,d,M.x,M.y)&&Ct(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=A;){if(v.x>=p&&v.x<=x&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&hs(o,h,l,u,c,d,v.x,v.y)&&Ct(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ag(n,e,t){let i=n;do{const s=i.prev,r=i.next.next;!sa(s,r)&&fu(s,i,i.next,r)&&Js(s,r)&&Js(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),$s(i),$s(i.next),i=n=r),i=i.next}while(i!==n);return Hi(i)}function og(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&gg(a,o)){let l=pu(a,o);a=Hi(a,a.next),l=Hi(l,l.next),js(a,e,t,i,s,r,0),js(l,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function lg(n,e,t,i){const s=[];let r,a,o,l,c;for(r=0,a=e.length;r<a;r++)o=e[r]*i,l=r<a-1?e[r+1]*i:n.length,c=du(n,o,l,i,!1),c===c.next&&(c.steiner=!0),s.push(mg(c));for(s.sort(cg),r=0;r<s.length;r++)t=ug(s[r],t);return t}function cg(n,e){return n.x-e.x}function ug(n,e){const t=hg(n,e);if(!t)return e;const i=pu(t,n);return Hi(i,i.next),Hi(t,t.next)}function hg(n,e){let t=e,i=-1/0,s;const r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const d=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>i&&(i=d,s=t.x<t.next.x?t:t.next,d===r))return s}t=t.next}while(t!==e);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,u;t=s;do r>=t.x&&t.x>=l&&r!==t.x&&hs(a<c?r:i,a,l,c,a<c?i:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),Js(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&dg(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function dg(n,e){return Ct(n.prev,n,e.prev)<0&&Ct(e.next,n,n.next)<0}function fg(n,e,t,i){let s=n;do s.z===0&&(s.z=Bo(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,pg(s)}function pg(n){let e,t,i,s,r,a,o,l,c=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,c*=2}while(a>1);return n}function Bo(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function mg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function hs(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function gg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!vg(n,e)&&(Js(n,e)&&Js(e,n)&&xg(n,e)&&(Ct(n.prev,n,e.prev)||Ct(n,e.prev,e))||sa(n,e)&&Ct(n.prev,n,n.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function sa(n,e){return n.x===e.x&&n.y===e.y}function fu(n,e,t,i){const s=Dr(Ct(n,e,t)),r=Dr(Ct(n,e,i)),a=Dr(Ct(t,i,n)),o=Dr(Ct(t,i,e));return!!(s!==r&&a!==o||s===0&&Cr(n,t,e)||r===0&&Cr(n,i,e)||a===0&&Cr(t,n,i)||o===0&&Cr(t,e,i))}function Cr(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Dr(n){return n>0?1:n<0?-1:0}function vg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&fu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Js(n,e){return Ct(n.prev,n,n.next)<0?Ct(n,e,n.next)>=0&&Ct(n,n.prev,e)>=0:Ct(n,e,n.prev)<0||Ct(n,n.next,e)<0}function xg(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function pu(n,e){const t=new Uo(n.i,n.x,n.y),i=new Uo(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function uc(n,e,t,i){const s=new Uo(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function $s(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Uo(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Mg(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class Zs{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return Zs.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];hc(e),dc(i,e);let a=e.length;t.forEach(hc);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,dc(i,t[l]);const o=ig.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function hc(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function dc(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class ws extends wt{constructor(e=new Ks([new me(.5,.5),new me(-.5,.5),new me(-.5,-.5),new me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new je(s,3)),this.setAttribute("uv",new je(r,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1;let d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:p-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const f=t.extrudePath,A=t.UVGenerator!==void 0?t.UVGenerator:Ag;let M,v=!1,_,w,T,E;f&&(M=f.getSpacedPoints(h),v=!0,d=!1,_=f.computeFrenetFrames(h,!1),w=new N,T=new N,E=new N),d||(g=0,p=0,m=0,x=0);const S=o.extractPoints(c);let y=S.shape;const b=S.holes;if(!Zs.isClockWise(y)){y=y.reverse();for(let le=0,$=b.length;le<$;le++){const U=b[le];Zs.isClockWise(U)&&(b[le]=U.reverse())}}const R=Zs.triangulateShape(y,b),P=y;for(let le=0,$=b.length;le<$;le++){const U=b[le];y=y.concat(U)}function I(le,$,U){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),le.clone().addScaledVector($,U)}const F=y.length,z=R.length;function O(le,$,U){let Z,j,ue;const Me=le.x-$.x,Fe=le.y-$.y,ye=U.x-le.x,L=U.y-le.y,D=Me*Me+Fe*Fe,q=Me*L-Fe*ye;if(Math.abs(q)>Number.EPSILON){const re=Math.sqrt(D),ce=Math.sqrt(ye*ye+L*L),ae=$.x-Fe/re,Re=$.y+Me/re,ne=U.x-L/ce,te=U.y+ye/ce,Le=((ne-ae)*L-(te-Re)*ye)/(Me*L-Fe*ye);Z=ae+Me*Le-le.x,j=Re+Fe*Le-le.y;const pe=Z*Z+j*j;if(pe<=2)return new me(Z,j);ue=Math.sqrt(pe/2)}else{let re=!1;Me>Number.EPSILON?ye>Number.EPSILON&&(re=!0):Me<-Number.EPSILON?ye<-Number.EPSILON&&(re=!0):Math.sign(Fe)===Math.sign(L)&&(re=!0),re?(Z=-Fe,j=Me,ue=Math.sqrt(D)):(Z=Me,j=Fe,ue=Math.sqrt(D/2))}return new me(Z/ue,j/ue)}const H=[];for(let le=0,$=P.length,U=$-1,Z=le+1;le<$;le++,U++,Z++)U===$&&(U=0),Z===$&&(Z=0),H[le]=O(P[le],P[U],P[Z]);const Q=[];let oe,ee=H.concat();for(let le=0,$=b.length;le<$;le++){const U=b[le];oe=[];for(let Z=0,j=U.length,ue=j-1,Me=Z+1;Z<j;Z++,ue++,Me++)ue===j&&(ue=0),Me===j&&(Me=0),oe[Z]=O(U[Z],U[ue],U[Me]);Q.push(oe),ee=ee.concat(oe)}for(let le=0;le<g;le++){const $=le/g,U=p*Math.cos($*Math.PI/2),Z=m*Math.sin($*Math.PI/2)+x;for(let j=0,ue=P.length;j<ue;j++){const Me=I(P[j],H[j],Z);de(Me.x,Me.y,-U)}for(let j=0,ue=b.length;j<ue;j++){const Me=b[j];oe=Q[j];for(let Fe=0,ye=Me.length;Fe<ye;Fe++){const L=I(Me[Fe],oe[Fe],Z);de(L.x,L.y,-U)}}}const ve=m+x;for(let le=0;le<F;le++){const $=d?I(y[le],ee[le],ve):y[le];v?(T.copy(_.normals[0]).multiplyScalar($.x),w.copy(_.binormals[0]).multiplyScalar($.y),E.copy(M[0]).add(T).add(w),de(E.x,E.y,E.z)):de($.x,$.y,0)}for(let le=1;le<=h;le++)for(let $=0;$<F;$++){const U=d?I(y[$],ee[$],ve):y[$];v?(T.copy(_.normals[le]).multiplyScalar(U.x),w.copy(_.binormals[le]).multiplyScalar(U.y),E.copy(M[le]).add(T).add(w),de(E.x,E.y,E.z)):de(U.x,U.y,u/h*le)}for(let le=g-1;le>=0;le--){const $=le/g,U=p*Math.cos($*Math.PI/2),Z=m*Math.sin($*Math.PI/2)+x;for(let j=0,ue=P.length;j<ue;j++){const Me=I(P[j],H[j],Z);de(Me.x,Me.y,u+U)}for(let j=0,ue=b.length;j<ue;j++){const Me=b[j];oe=Q[j];for(let Fe=0,ye=Me.length;Fe<ye;Fe++){const L=I(Me[Fe],oe[Fe],Z);v?de(L.x,L.y+M[h-1].y,M[h-1].x+U):de(L.x,L.y,u+U)}}}W(),Y();function W(){const le=s.length/3;if(d){let $=0,U=F*$;for(let Z=0;Z<z;Z++){const j=R[Z];De(j[2]+U,j[1]+U,j[0]+U)}$=h+g*2,U=F*$;for(let Z=0;Z<z;Z++){const j=R[Z];De(j[0]+U,j[1]+U,j[2]+U)}}else{for(let $=0;$<z;$++){const U=R[$];De(U[2],U[1],U[0])}for(let $=0;$<z;$++){const U=R[$];De(U[0]+F*h,U[1]+F*h,U[2]+F*h)}}i.addGroup(le,s.length/3-le,0)}function Y(){const le=s.length/3;let $=0;he(P,$),$+=P.length;for(let U=0,Z=b.length;U<Z;U++){const j=b[U];he(j,$),$+=j.length}i.addGroup(le,s.length/3-le,1)}function he(le,$){let U=le.length;for(;--U>=0;){const Z=U;let j=U-1;j<0&&(j=le.length-1);for(let ue=0,Me=h+g*2;ue<Me;ue++){const Fe=F*ue,ye=F*(ue+1),L=$+Z+Fe,D=$+j+Fe,q=$+j+ye,re=$+Z+ye;Ae(L,D,q,re)}}}function de(le,$,U){l.push(le),l.push($),l.push(U)}function De(le,$,U){Ce(le),Ce($),Ce(U);const Z=s.length/3,j=A.generateTopUV(i,s,Z-3,Z-2,Z-1);He(j[0]),He(j[1]),He(j[2])}function Ae(le,$,U,Z){Ce(le),Ce($),Ce(Z),Ce($),Ce(U),Ce(Z);const j=s.length/3,ue=A.generateSideWallUV(i,s,j-6,j-3,j-2,j-1);He(ue[0]),He(ue[1]),He(ue[3]),He(ue[1]),He(ue[2]),He(ue[3])}function Ce(le){s.push(l[le*3+0]),s.push(l[le*3+1]),s.push(l[le*3+2])}function He(le){r.push(le.x),r.push(le.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return wg(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Lo[s.type]().fromJSON(s)),new ws(i,e.options)}}const Ag={generateTopUV:function(n,e,t,i,s){const r=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[s*3],h=e[s*3+1];return[new me(r,a),new me(o,l),new me(c,h)]},generateSideWallUV:function(n,e,t,i,s,r){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[s*3],p=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],f=e[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new me(a,1-l),new me(c,1-u),new me(d,1-m),new me(x,1-f)]:[new me(o,1-l),new me(h,1-u),new me(p,1-m),new me(g,1-f)]}};function wg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class jr extends wt{constructor(e=.5,t=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let u=e;const d=(t-e)/s,p=new N,m=new me;for(let x=0;x<=s;x++){for(let g=0;g<=i;g++){const f=r+g/i*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),l.push(p.x,p.y,p.z),c.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,h.push(m.x,m.y)}u+=d}for(let x=0;x<s;x++){const g=x*(i+1);for(let f=0;f<i;f++){const A=f+g,M=A,v=A+i+1,_=A+i+2,w=A+1;o.push(M,v,w),o.push(v,_,w)}}this.setIndex(o),this.setAttribute("position",new je(l,3)),this.setAttribute("normal",new je(c,3)),this.setAttribute("uv",new je(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new jr(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class er extends wt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new N,d=new N,p=[],m=[],x=[],g=[];for(let f=0;f<=i;f++){const A=[],M=f/i;let v=0;f===0&&a===0?v=.5/t:f===i&&l===Math.PI&&(v=-.5/t);for(let _=0;_<=t;_++){const w=_/t;u.x=-e*Math.cos(s+w*r)*Math.sin(a+M*o),u.y=e*Math.cos(a+M*o),u.z=e*Math.sin(s+w*r)*Math.sin(a+M*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),g.push(w+v,1-M),A.push(c++)}h.push(A)}for(let f=0;f<i;f++)for(let A=0;A<t;A++){const M=h[f][A+1],v=h[f][A],_=h[f+1][A],w=h[f+1][A+1];(f!==0||a>0)&&p.push(M,v,w),(f!==i-1||l<Math.PI)&&p.push(v,_,w)}this.setIndex(p),this.setAttribute("position",new je(m,3)),this.setAttribute("normal",new je(x,3)),this.setAttribute("uv",new je(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new er(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class el extends wt{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const a=[],o=[],l=[],c=[],h=new N,u=new N,d=new N;for(let p=0;p<=i;p++)for(let m=0;m<=s;m++){const x=m/s*r,g=p/i*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(x),u.y=(e+t*Math.cos(g))*Math.sin(x),u.z=t*Math.sin(g),o.push(u.x,u.y,u.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=s;m++){const x=(s+1)*p+m-1,g=(s+1)*(p-1)+m-1,f=(s+1)*(p-1)+m,A=(s+1)*p+m;a.push(x,g,A),a.push(g,f,A)}this.setIndex(a),this.setAttribute("position",new je(o,3)),this.setAttribute("normal",new je(l,3)),this.setAttribute("uv",new je(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new el(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Bi extends wi{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vc,this.normalScale=new me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Bs extends Bi{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new me(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ut(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class yg{constructor(e,t,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}}class ra extends Mt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Oa=new ot,fc=new N,pc=new N;class tl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new me(512,512),this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ea,this._frameExtents=new me(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;fc.setFromMatrixPosition(e.matrixWorld),t.position.copy(fc),pc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pc),t.updateMatrixWorld(),Oa.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Oa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Sg extends tl{constructor(){super(new jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){const t=this.camera,i=Ms*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}}class Fo extends ra{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Sg}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}const mc=new ot,Us=new N,za=new N;class _g extends tl{constructor(){super(new jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new me(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),Us.setFromMatrixPosition(e.matrixWorld),i.position.copy(Us),za.copy(i.position),za.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(za),i.updateMatrixWorld(),s.makeTranslation(-Us.x,-Us.y,-Us.z),mc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(mc)}}class pn extends ra{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new _g}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class Tg extends tl{constructor(){super(new Qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Eg extends ra{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mt.DEFAULT_UP),this.updateMatrix(),this.target=new Mt,this.shadow=new Tg}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class bg extends ra{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class Cg{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=gc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=gc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function gc(){return performance.now()}class be{constructor(e){this.value=e}clone(){return new be(this.value.clone===void 0?this.value:this.value.clone())}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ki}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ki);const st=0,Dg="modulepreload",Rg=function(n){return"/PoolRooms/"+n},vc={},Pg=function(e,t,i){let s=Promise.resolve();if(t&&t.length>0){let a=function(c){return Promise.all(c.map(h=>Promise.resolve(h).then(u=>({status:"fulfilled",value:u}),u=>({status:"rejected",reason:u}))))};document.getElementsByTagName("link");const o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");s=a(t.map(c=>{if(c=Rg(c),c in vc)return;vc[c]=!0;const h=c.endsWith(".css"),u=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${u}`))return;const d=document.createElement("link");if(d.rel=h?"stylesheet":Dg,h||(d.as="script"),d.crossOrigin="",d.href=c,l&&d.setAttribute("nonce",l),document.head.appendChild(d),h)return new Promise((p,m)=>{d.addEventListener("load",p),d.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};async function Rr(n){if(typeof Worker<"u")try{const e=new Worker(new URL("/PoolRooms/assets/tileWorker-CLL-WGun.js",import.meta.url),{type:"module"});try{return await new Promise((t,i)=>{e.onmessage=({data:s})=>t(s),e.onerror=s=>i(s),e.postMessage(n)})}finally{e.terminate()}}catch(e){console.warn("Tile worker unavailable, computing on main thread",e)}return(await Pg(async()=>{const{generateTilePixels:e}=await import("./tilePixels-BQALh7Dc.js");return{generateTilePixels:e}},[])).generateTilePixels(n)}function Ig(){return Promise.all([Rr("white"),Rr("accent"),Rr("cobalt"),Rr("glass")])}function Pr({size:n,aData:e,rData:t,normalData:i},s=!1){const r=c=>{const h=document.createElement("canvas");h.width=h.height=n,h.getContext("2d").putImageData(new ImageData(c,n,n),0,0);const u=new ia(h);return u.wrapS=u.wrapT=Oi,u},a=r(e);a.colorSpace=ht,a.anisotropy=s?8:16;const o=r(t),l=new Ts(i,n,n,Vt);return l.wrapS=l.wrapT=Oi,s||(o.anisotropy=l.anisotropy=16,l.magFilter=At),l.generateMipmaps=!0,l.minFilter=$n,l.needsUpdate=!0,{albedoMap:a,normalMap:l,roughnessMap:o}}function Lg(n=256){const e=document.createElement("canvas");e.width=n,e.height=n;const t=e.getContext("2d");t.fillStyle="#adb8be",t.fillRect(0,0,n,n),t.strokeStyle="#7c888f",t.lineWidth=16,t.strokeRect(8,8,n-16,n-16),t.fillStyle="#0b1216";const i=2,s=9,r=28,a=30,o=20,l=(n-a*2-o)/i,c=(n-r*2)/s;for(let u=0;u<i;u++){const d=a+u*(l+o);for(let p=0;p<s;p++){const m=r+p*c+4,x=c-8;t.beginPath(),t.roundRect(m,d,x,l,4),t.fill()}}t.fillStyle="#5e6a70";for(const[u,d]of[[16,16],[n-16,16],[16,n-16],[n-16,n-16]])t.beginPath(),t.arc(u,d,5,0,Math.PI*2),t.fill();const h=new ia(e);return h.colorSpace=ht,h.wrapS=Oi,h.wrapT=Oi,h.anisotropy=8,h}function Bg(n,e,t,i){const a=document.createElement("canvas");a.width=512,a.height=1024;const o=a.getContext("2d"),l=o.createLinearGradient(0,0,512,1024);l.addColorStop(0,n),l.addColorStop(1,e),o.fillStyle=l,o.fillRect(0,0,512,1024);const c=(u,d,p,m)=>{o.strokeStyle=t,o.lineWidth=11,o.strokeRect(u,d,p,m),o.strokeStyle=i,o.lineWidth=4,o.strokeRect(u+9,d+9,p-18,m-18)};c(68,82,376,356),c(68,508,376,424);const h=new ia(a);return h.colorSpace=ht,h.anisotropy=8,h}function Ug(){const n=new Uint8Array(64);for(let t=0;t<16;t++)n[t*4]=255,n[t*4+1]=180,n[t*4+2]=255,n[t*4+3]=128;const e=new Ts(n,4,4,Vt);return e.minFilter=At,e.magFilter=At,e.wrapS=vn,e.wrapT=vn,e.needsUpdate=!0,{texture:e,centerX:0,centerZ:0,sizeX:400,sizeZ:400}}function Fg(n,e){return new yt({uniforms:{uTime:n,uLightDir:e,uAquaTint:{value:new ze(1882308)},uSpecColor:{value:new ze(14481663)}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        vWorldNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uLightDir;
      uniform vec3 uAquaTint;
      uniform vec3 uSpecColor;
      varying vec2 vUv;
      varying vec3 vWorldNormal;
      varying vec3 vWorldPos;

      void main() {
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 baseN = dot(vWorldNormal, V) >= 0.0 ? vWorldNormal : -vWorldNormal;

        // Multi-frequency vertical falling liquid sheet flutes (zero white foam!)
        float fallY = vUv.y * 22.0 + uTime * 5.8;
        float flute1 = sin(vUv.x * 38.0 + sin(fallY * 0.45) * 1.35);
        float flute2 = sin(vUv.x * 84.0 - uTime * 1.6 + cos(fallY * 0.85) * 1.1);
        float rippleY = cos(fallY * 1.9 + flute1 * 1.4);

        vec3 tangX = normalize(cross(vec3(0.0, 1.0, 0.0), baseN) + vec3(1e-4, 0.0, 0.0));
        vec3 N = normalize(baseN + tangX * (flute1 * 0.24 + flute2 * 0.14) + vec3(0.0, rippleY * 0.16, 0.0));

        float NdotV = clamp(dot(N, V), 0.0, 1.0);
        float fresnel = 0.0204 + 0.9796 * pow(1.0 - NdotV, 5.0);

        vec3 L = normalize(uLightDir);
        vec3 H = normalize(L + V);
        float specSharp = pow(max(dot(N, H), 0.0), 160.0) * 1.85;
        float specRibbon = pow(max(dot(N, H), 0.0), 26.0) * 0.22;

        // Overhead skylight glint
        vec3 Hup = normalize(vec3(0.0, 1.0, 0.0) + V);
        float skyGlint = pow(max(dot(N, Hup), 0.0), 42.0) * 0.32;

        float edgeMask = smoothstep(0.0, 0.08, vUv.x) * smoothstep(1.0, 0.92, vUv.x);
        float endFade = smoothstep(0.0, 0.09, vUv.y) * smoothstep(1.0, 0.91, vUv.y);

        // Pure optical transmission tint + crisp specular glints (never milky/opaque!)
        float opticalGlint = specSharp + specRibbon + skyGlint;
        vec3 col = uAquaTint * (0.28 + fresnel * 0.55) + uSpecColor * opticalGlint;
        float alpha = clamp((0.055 + fresnel * 0.26 + opticalGlint * 0.34) * edgeMask * endFade, 0.0, 0.62);
        gl_FragColor = vec4(col, alpha);
      }
    `,transparent:!0,depthWrite:!1,side:kt})}const Ng=tt.lights_fragment_begin.replace(/#pragma unroll_loop_start\s+for \( int i = 0; i < NUM_POINT_LIGHTS;[\s\S]*?#pragma unroll_loop_end/,`#if NUM_POINT_LIGHT_SHADOWS > 0
    $&
  #else
    for (int i = 0; i < NUM_POINT_LIGHTS; ++i) {
      pointLight = pointLights[i];
      vec3 d = pointLight.position - geometryPosition;
      if (pointLight.distance > 0.0 && dot(d,d) >= pointLight.distance * pointLight.distance) continue;
      getPointLightInfo(pointLight, geometryPosition, directLight);
      RE_Direct(directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight);
    }
  #endif`),Og=`
uniform float uTilePitch;
uniform float uTileScale;
uniform float uTilesPerRepeat;
uniform float uPomDepth;
uniform float uGroutHalf;
uniform float uBevel;
uniform float uNormalBoost;
uniform float uCausticGain;
uniform vec3 uGroutColor;
uniform float uPoolTime;
uniform float uWaterLevel;
uniform float uWetBandHeight;
uniform sampler2D uContactMap;
uniform vec3 uContactGrid;
uniform sampler2D uWetMirror;
uniform mat4 uWetProjection;
uniform float uWetDetail;
uniform float uCausticStrength;
uniform float uWallBounceCaustic;
uniform float uWaveSplashScale;
uniform float uWaterAgitation;
uniform float uGrimeStrength;
uniform vec3 uCausticColor;
uniform vec3 uKeyLightDir;
uniform vec3 uHeightMistColor;
uniform float uHeightMistStartY;
uniform float uHeightMistEndY;
uniform float uHeightMistStrength;
uniform sampler2D uFieldMap;
uniform vec2 uFieldCenter;
uniform vec2 uFieldSize;

varying vec3 vPoolWorldPos;
varying vec3 vPoolWorldNormal;
varying vec4 vPoolEdgeDist;

vec4 poolTileHash4(vec2 p) {
  vec4 p4 = fract(vec4(p.xyxy) * vec4(0.1031, 0.1030, 0.0973, 0.1099));
  p4 += dot(p4, p4.wzxy + 33.33);
  return fract((p4.xxyz + p4.yzzw) * p4.zywx);
}

vec2 poolHash22(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453123);
}

float poolValueNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = fract(sin(dot(i + vec2(0.0, 0.0), vec2(127.1, 311.7))) * 43758.5453);
  float b = fract(sin(dot(i + vec2(1.0, 0.0), vec2(127.1, 311.7))) * 43758.5453);
  float c = fract(sin(dot(i + vec2(0.0, 1.0), vec2(127.1, 311.7))) * 43758.5453);
  float d = fract(sin(dot(i + vec2(1.0, 1.0), vec2(127.1, 311.7))) * 43758.5453);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

float poolSmin(float a, float b, float k, out float outH) {
  float h = clamp(0.5 + 0.5 * (b - a) / max(k, 1e-5), 0.0, 1.0);
  outH = h;
  return mix(b, a, h) - k * h * (1.0 - h);
}

// Steep architectural ceramic edge wall + tight quarter-ellipse glazed shoulder (C1 smooth onto planar face)
float evalCeramicArc(float u) {
  const float S0 = 0.2236068; // sqrt(0.05)
  const float INV_DEN = 1.288006; // 1 / (1 - sqrt(0.05))
  return (sqrt(0.05 + 0.95 * u * (2.0 - u)) - S0) * INV_DEN;
}

float evalCeramicArcDeriv(float u) {
  const float INV_DEN = 1.288006;
  return (0.95 * (1.0 - u) / sqrt(0.05 + 0.95 * u * (2.0 - u))) * INV_DEN;
}

// 1D cross-section profile for orthogonal tile joints crossing an open 90-deg edge
float evalTileHeight1D(float s, float groutHalf, float bevelW, float isGlass) {
  float loc = fract(s);
  float ed = min(loc, 1.0 - loc);
  float gBlend = smoothstep(groutHalf * 0.72, groutHalf * 1.18, ed);
  float uTile = clamp((ed - groutHalf) / max(bevelW, 1e-4), 0.0, 1.0);
  float result = 0.0;
  if (isGlass > 0.5) {
    float pillow = uTile * uTile * (3.0 - 2.0 * uTile);
    result = mix(0.05, 0.26 + 0.70 * pillow, gBlend);
  } else {
    float gU = clamp(ed / max(groutHalf, 1e-4), 0.0, 1.0);
    float groutH = 0.045 + 0.105 * gU * gU;
    float arc = evalCeramicArc(uTile);
    float tileH = 0.16 + 0.80 * arc;
    result = mix(groutH, tileH, gBlend);
  }
  return result;
}

// Fast pure-algebraic tile heightfield for POM raymarch & self-shadow loops (zero trig/exp, zero axis branching)
float evalTileHeight2DCore(vec2 tc, vec2 edgeLift, float groutHalf, float bevelW, float isGlass) {
  vec2 cell = floor(tc);
  vec2 loc = tc - cell;
  vec4 rnd = poolTileHash4(cell);

  vec2 ed2 = min(loc, 1.0 - loc);
  if (edgeLift.x > 0.001 && ed2.x < groutHalf * 1.35) {
    ed2.x = mix(ed2.x, groutHalf + bevelW, edgeLift.x);
  }
  if (edgeLift.y > 0.001 && ed2.y < groutHalf * 1.35) {
    ed2.y = mix(ed2.y, groutHalf + bevelW, edgeLift.y);
  }

  float zoneW = groutHalf + bevelW;
  vec2 dIn = max(vec2(0.0), vec2(zoneW) - ed2);
  float rimDist = zoneW - length(dIn);

  float gBlend = smoothstep(groutHalf * 0.72, groutHalf * 1.18, rimDist);
  float uTile = clamp((rimDist - groutHalf) / max(bevelW, 1e-4), 0.0, 1.0);

  vec2 centered = loc - 0.5;
  float result = 0.0;
  if (isGlass > 0.5) {
    float pillow = uTile * uTile * (3.0 - 2.0 * uTile);
    float blockH = clamp(0.28 + 0.66 * pillow, 0.14, 1.0);
    result = mix(0.05, blockH, gBlend);
  } else {
    float gU = clamp(rimDist / max(groutHalf, 1e-4), 0.0, 1.0);
    float groutH = 0.045 + 0.105 * gU * gU;
    float arc = evalCeramicArc(uTile);

    float tilt = ((rnd.x - 0.5) * 0.050 * centered.x + (rnd.y - 0.5) * 0.050 * centered.y) * arc;
    float seat = (rnd.z - 0.5) * 0.032 * arc;
    float tileH = clamp(0.16 + 0.80 * arc + tilt + seat, 0.14, 1.0);
    result = mix(groutH, tileH, gBlend);
  }
  return result;
}

float evalTileHeight2D(vec2 tc, float groutHalf, float bevelW, float isGlass) {
  return evalTileHeight2DCore(tc, vec2(0.0), groutHalf, bevelW, isGlass);
}

int dominantTriAxis(vec3 tw) {
  int a = -1;
  if (tw.x > 0.78) a = 0;
  else if (tw.y > 0.78) a = 1;
  else if (tw.z > 0.78) a = 2;
  return a;
}

int maxTriAxis(vec3 tw) {
  int a = 2;
  if (tw.x >= tw.y && tw.x >= tw.z) a = 0;
  else if (tw.y >= tw.z) a = 1;
  return a;
}

vec2 projectFaceUV(vec3 p, int axis) {
  vec2 uv = p.xy;
  if (axis == 0) uv = p.zy;
  else if (axis == 1) uv = p.xz;
  return uv;
}

struct PomMarchResult {
  vec3 hitWp;
  float hitDepth;      // 0..1 normalized below geometric plane
  bool clipped;        // true only when ray exited an open box boundary into air
  vec3 adjNormal;      // outward world normal of adjacent carved corner face
  float adjBlend;      // 0 = pure current face, 1 = pure adjacent face, 0..1 = bullnose fillet
  vec4 hitEdgeDist;    // remaining edge distances at hitWp
};

// Signed solid function (>0 solid, <0 empty carved groove/corner) strictly for the 2cm open-edge corner zone
float evalCornerCarvedSolid(
  vec2 tc,
  float dCurr,
  vec4 eDist,
  float effPomDepth,
  float cornerR,
  float tilePitch,
  float groutHalf,
  float bevelW,
  float isGlass,
  out float outAdjBlend,
  out int outAdjEdgeId
) {
  outAdjBlend = 0.0;
  outAdjEdgeId = -1;

  float groutHalfM = groutHalf / max(tilePitch, 1e-4);
  float eU = min(eDist.x, eDist.y);
  float eV = min(eDist.z, eDist.w);
  vec2 edgeLift = vec2(
    1.0 - smoothstep(0.0, groutHalfM * 1.35, eU),
    1.0 - smoothstep(0.0, groutHalfM * 1.35, eV)
  );
  float hCurr = evalTileHeight2DCore(tc, edgeLift, groutHalf, bevelW, isGlass);
  float s = dCurr - (1.0 - hCurr) * effPomDepth;

  float reach = effPomDepth + cornerR;
  if (eU < reach) {
    float hAdjU = evalTileHeight1D(tc.y, groutHalf, bevelW, isGlass);
    float sAdjU = eU - (1.0 - hAdjU) * effPomDepth;
    float hBlend = 1.0;
    s = poolSmin(s, sAdjU, cornerR, hBlend);
    float wAdj = 1.0 - hBlend;
    if (wAdj > outAdjBlend) {
      outAdjBlend = wAdj;
      outAdjEdgeId = eDist.x <= eDist.y ? 0 : 1;
    }
  }

  if (eV < reach) {
    float hAdjV = evalTileHeight1D(tc.x, groutHalf, bevelW, isGlass);
    float sAdjV = eV - (1.0 - hAdjV) * effPomDepth;
    float hBlend = 1.0;
    s = poolSmin(s, sAdjV, cornerR, hBlend);
    float wAdj = 1.0 - hBlend;
    if (wAdj > outAdjBlend) {
      outAdjBlend = wAdj;
      outAdjEdgeId = eDist.z <= eDist.w ? 2 : 3;
    }
  }

  return s;
}

vec3 getAdjEdgeWorldNormal(int axis, int edgeId) {
  vec3 n = vec3(0.0, 1.0, 0.0);
  if (axis == 0) {
    if (edgeId == 0) n = vec3(0.0, 0.0, -1.0);
    else if (edgeId == 1) n = vec3(0.0, 0.0, 1.0);
    else if (edgeId == 2) n = vec3(0.0, -1.0, 0.0);
    else n = vec3(0.0, 1.0, 0.0);
  } else if (axis == 1) {
    if (edgeId == 0) n = vec3(-1.0, 0.0, 0.0);
    else if (edgeId == 1) n = vec3(1.0, 0.0, 0.0);
    else if (edgeId == 2) n = vec3(0.0, 0.0, -1.0);
    else n = vec3(0.0, 0.0, 1.0);
  } else {
    if (edgeId == 0) n = vec3(-1.0, 0.0, 0.0);
    else if (edgeId == 1) n = vec3(1.0, 0.0, 0.0);
    else if (edgeId == 2) n = vec3(0.0, -1.0, 0.0);
    else n = vec3(0.0, 1.0, 0.0);
  }
  return n;
}

// Fast-compiling 2D-hoisted 3D Silhouette & Corner-Carved POM with binary refinement
PomMarchResult marchTriplanarTilePOM(
  vec3 wp,
  vec3 nFace,
  vec3 V,
  vec3 tw,
  vec4 e0,
  float pomDepthMeters,
  float pomFade,
  float tilePitch,
  float groutHalf,
  float bevelW,
  float isGlass
) {
  PomMarchResult res;
  res.hitWp = wp;
  res.hitDepth = 0.0;
  res.clipped = false;
  res.adjNormal = nFace;
  res.adjBlend = 0.0;
  res.hitEdgeDist = e0;

  float effPomDepth = pomDepthMeters * pomFade;
  if (pomFade > 0.015 && effPomDepth > 0.0004) {
    int axis = dominantTriAxis(tw);
    int sampleAxis = axis >= 0 ? axis : maxTriAxis(tw);
    vec3 D = -V;
    float cosTheta = clamp(dot(nFace, V), 0.08, 1.0);
    float cornerR = 0.0022 * pomFade;

    vec2 tc0 = projectFaceUV(wp, sampleAxis) * tilePitch;
    vec2 rayDUV = projectFaceUV(D, sampleAxis);
    vec2 dTc = rayDUV * tilePitch;
    vec4 edgeRates = vec4(rayDUV.x, -rayDUV.x, rayDUV.y, -rayDUV.y);

    float eMin0 = min(min(e0.x, e0.y), min(e0.z, e0.w));
    bool hasOpenEdge = (axis >= 0) && (eMin0 < 8.5);

    float tExit = 1e6;
    if (hasOpenEdge) {
      if (e0.x < 8.5 && edgeRates.x < -1e-5) tExit = min(tExit, max(0.0, e0.x / (-edgeRates.x)));
      if (e0.y < 8.5 && edgeRates.y < -1e-5) tExit = min(tExit, max(0.0, e0.y / (-edgeRates.y)));
      if (e0.z < 8.5 && edgeRates.z < -1e-5) tExit = min(tExit, max(0.0, e0.z / (-edgeRates.z)));
      if (e0.w < 8.5 && edgeRates.w < -1e-5) tExit = min(tExit, max(0.0, e0.w / (-edgeRates.w)));
    }

    float tFaceMax = effPomDepth / max(cosTheta, 0.12);
    bool checkCorner = hasOpenEdge && (eMin0 < effPomDepth + cornerR + 0.002 || tExit < tFaceMax * 1.12);

    // Dynamic bounds prevent FXC loop unrolling -> fast shader compile & high GPU occupancy
    float stepFloat = mix(14.0, 5.0, smoothstep(0.12, 0.85, cosTheta)) * mix(1.0, 0.50, 1.0 - pomFade);
    int numSteps = clamp(int(stepFloat), 5, 14);
    int binSteps = clamp(int(mix(4.0, 2.0, cosTheta)), 2, 4);

    if (!checkCorner) {
      // Lean 2D-hoisted interior path (~98% of close pixels): single vec2 MAD per step
      float h0 = evalTileHeight2D(tc0, groutHalf, bevelW, isGlass);
      if (h0 < 0.996) {
        float dt = tFaceMax / float(numSteps);
        float tPrev = 0.0;
        float tCurr = 0.0;
        bool hit = false;

        for (int i = 1; i <= numSteps; i++) {
          tCurr = float(i) * dt;
          float hCurr = evalTileHeight2D(tc0 + dTc * tCurr, groutHalf, bevelW, isGlass);
          if (tCurr * cosTheta >= (1.0 - hCurr) * effPomDepth) {
            hit = true;
            break;
          }
          tPrev = tCurr;
        }

        if (!hit) {
          tCurr = tFaceMax;
        } else {
          float lo = tPrev;
          float hi = tCurr;
          for (int b = 0; b < binSteps; b++) {
            float mid = 0.5 * (lo + hi);
            float hMid = evalTileHeight2D(tc0 + dTc * mid, groutHalf, bevelW, isGlass);
            if (mid * cosTheta >= (1.0 - hMid) * effPomDepth) hi = mid;
            else lo = mid;
          }
          tCurr = hi;
        }

        res.hitWp = wp + D * tCurr;
        res.hitDepth = clamp((tCurr * cosTheta) / max(effPomDepth, 1e-5), 0.0, 1.0);
        res.hitEdgeDist = e0 + edgeRates * tCurr;
      }
    } else {
      // Open-edge 3D corner CSG & silhouette-clipping path (~2% of close pixels)
      float tMarchMax = min(tExit, effPomDepth * 4.8);
      float adjB = 0.0;
      int adjId = -1;
      float s0 = evalCornerCarvedSolid(
        tc0, 0.0, e0, effPomDepth, cornerR, tilePitch, groutHalf, bevelW, isGlass, adjB, adjId
      );

      if (s0 < 0.0) {
        int cornerSteps = clamp(numSteps + 2, 6, 16);
        float dt = tMarchMax / float(cornerSteps);
        float tPrev = 0.0;
        float tCurr = 0.0;
        bool hit = false;

        for (int i = 1; i <= cornerSteps; i++) {
          tCurr = float(i) * dt;
          float sCurr = evalCornerCarvedSolid(
            tc0 + dTc * tCurr, tCurr * cosTheta, e0 + edgeRates * tCurr,
            effPomDepth, cornerR, tilePitch, groutHalf, bevelW, isGlass, adjB, adjId
          );
          if (sCurr >= 0.0) {
            hit = true;
            break;
          }
          tPrev = tCurr;
        }

        if (!hit && tExit <= tMarchMax + 1e-5) {
          res.clipped = true;
        } else {
          if (!hit) {
            tCurr = tMarchMax;
          } else {
            float lo = tPrev;
            float hi = tCurr;
            int cornerBin = clamp(binSteps + 1, 3, 4);
            for (int b = 0; b < cornerBin; b++) {
              float mid = 0.5 * (lo + hi);
              float sMid = evalCornerCarvedSolid(
                tc0 + dTc * mid, mid * cosTheta, e0 + edgeRates * mid,
                effPomDepth, cornerR, tilePitch, groutHalf, bevelW, isGlass, adjB, adjId
              );
              if (sMid >= 0.0) hi = mid;
              else lo = mid;
            }
            tCurr = hi;
          }

          vec4 eHit = e0 + edgeRates * tCurr;
          evalCornerCarvedSolid(
            tc0 + dTc * tCurr, tCurr * cosTheta, eHit, effPomDepth, cornerR, tilePitch, groutHalf, bevelW, isGlass, adjB, adjId
          );

          res.hitWp = wp + D * tCurr;
          res.hitDepth = clamp((tCurr * cosTheta) / max(effPomDepth, 1e-5), 0.0, 1.0);
          res.hitEdgeDist = eHit;
          if (adjId >= 0 && adjB > 0.01) {
            res.adjBlend = clamp(adjB, 0.0, 1.0);
            res.adjNormal = getAdjEdgeWorldNormal(axis, adjId);
          }
        }
      }
    }
  }
  return res;
}

// Physical 3D POM Self-Shadowing inside recessed mortar grooves and ceramic bevel shoulders (2D-hoisted)
float computeTilePomSelfShadow(
  vec3 pomWp,
  vec3 nFace,
  vec3 tw,
  float hitDepth,
  float pomDepthMeters,
  float pomFade,
  float tilePitch,
  float groutHalf,
  float bevelW,
  float isGlass
) {
  float shadow = 1.0;
  if (pomFade > 0.02 && hitDepth > 0.05) {
    vec3 L = normalize(uKeyLightDir);
    float NdotL = dot(nFace, L);
    if (NdotL > 0.04) {
      int sampleAxis = maxTriAxis(tw);
      vec3 lightTang = (L / max(NdotL, 0.18) - nFace) * (pomDepthMeters * pomFade * hitDepth);
      vec2 tc0 = projectFaceUV(pomWp, sampleAxis) * tilePitch;
      vec2 dTcL = projectFaceUV(lightTang, sampleAxis) * tilePitch;
      float h0 = 1.0 - hitDepth;
      float occ = 0.0;
      int shadowSteps = clamp(int(2.0 + pomFade * 2.1), 2, 4);

      for (int i = 1; i <= shadowSteps; i++) {
        float frac = float(i) / float(shadowSteps);
        float rayH = h0 + hitDepth * frac;
        float sampleH = evalTileHeight2D(tc0 + dTcL * frac, groutHalf, bevelW, isGlass);
        occ = max(occ, (sampleH - rayH) * (1.26 - 0.34 * frac));
      }

      float grazeFade = smoothstep(0.04, 0.22, NdotL);
      shadow = 1.0 - clamp(occ * 3.10, 0.0, 0.72) * pomFade * grazeFade;
    }
  }
  return shadow;
}

struct AnalyticalTileDetail {
  vec3 worldNormal;
  vec3 glazeNormal;    // distinct vitreous glaze topcoat normal with organic kiln-fired ripples
  float groutMask;     // 0.0 in recessed grout, 1.0 on glazed ceramic face
  float bevelProfile;  // 0.0 at steep ceramic wall, 1.0 on flat glazed plateau
  float cavityAO;      // 3D mortar joint & 4-way corner ambient cavity occlusion
  float roughVar;      // per-tile roughness variation
  float toneVar;       // per-tile subtle porcelain tone variation
  float mortarGrain;   // multi-scale mineral sand grain inside grout
  float filterWidth;   // screen-space derivative footprint for AA
  vec2 tileCenterUv;   // uncontaminated tile-center UV for palette preservation up close
};

// Exact zero-tap analytical ceramic & mortar derivative evaluation (replaces 4x finite-difference height taps)
void evalPlaneTileMetrics(
  vec2 tc,
  vec4 eDist,
  float tilePitch,
  float fw,
  float groutHalf,
  float bevelW,
  float isGlass,
  bool isBoxFace,
  out vec2 outGrad,
  out vec2 outGlazeGrad,
  out float outGroutMask,
  out float outBevel,
  out float outCavityAO,
  out float outRoughVar,
  out float outToneVar,
  out float outMortarGrain,
  out vec2 outTileCenterUv
) {
  vec2 cell = floor(tc);
  vec2 loc = tc - cell;
  vec4 rnd = poolTileHash4(cell);
  outTileCenterUv = (cell + 0.5) / max(uTilesPerRepeat, 1.0);

  vec2 ed2 = min(loc, 1.0 - loc);
  vec2 edgeSign = mix(vec2(1.0), vec2(-1.0), step(vec2(0.5), loc));
  vec2 liftMask = vec2(1.0);
  if (isBoxFace) {
    float groutHalfM = groutHalf / max(tilePitch, 1e-4);
    float eU = min(eDist.x, eDist.y);
    float eV = min(eDist.z, eDist.w);
    if (eU < groutHalfM * 1.35 && ed2.x < groutHalf * 1.35) {
      float liftU = 1.0 - smoothstep(0.0, groutHalfM * 1.35, eU);
      ed2.x = mix(ed2.x, groutHalf + bevelW, liftU);
      liftMask.x = 1.0 - liftU;
    }
    if (eV < groutHalfM * 1.35 && ed2.y < groutHalf * 1.35) {
      float liftV = 1.0 - smoothstep(0.0, groutHalfM * 1.35, eV);
      ed2.y = mix(ed2.y, groutHalf + bevelW, liftV);
      liftMask.y = 1.0 - liftV;
    }
  }

  float zoneW = groutHalf + bevelW;
  vec2 dIn = max(vec2(0.0), vec2(zoneW) - ed2);
  float dInLen = length(dIn);
  float rimDist = zoneW - dInLen;

  // Derivative-filtered AA transitions so distant 1,000-story walls never shimmer or moire
  float aa = max(fw * 1.15, 0.0012);
  outGroutMask = smoothstep(groutHalf - aa * 0.45, groutHalf + groutHalf * 0.24 + aa, rimDist);

  float uTile = clamp((rimDist - groutHalf) / max(bevelW, 1e-4), 0.0, 1.0);
  outBevel = evalCeramicArc(uTile);

  // Deeper ambient occlusion inside recessed mortar trough & 4-tile '+' corner intersections
  float groutDepthU = clamp(rimDist / max(groutHalf, 1e-4), 0.0, 1.0);
  float crossPit = (1.0 - smoothstep(0.0, groutHalf * 2.4, ed2.x)) * (1.0 - smoothstep(0.0, groutHalf * 2.4, ed2.y));
  float rawGroutAO = (0.50 + 0.24 * groutDepthU) * (1.0 - 0.16 * crossPit);
  float rawTileAO = 0.89 + 0.11 * outBevel;
  float rawCavity = mix(rawGroutAO, rawTileAO, outGroutMask);

  float distantBlend = clamp(fw * 2.2, 0.0, 1.0);
  outCavityAO = mix(rawCavity, 0.96, distantBlend);
  outRoughVar = (rnd.x - 0.5) * 0.036 * (1.0 - distantBlend);
  outToneVar = (rnd.y - 0.5) * 0.036 * (1.0 - distantBlend);
  outMortarGrain = 0.0;

  float detailAtten = 1.0 / (1.0 + fw * fw * 28.0);
  outGlazeGrad = vec2(0.0);

  if (detailAtten > 0.02) {
    vec2 gradRim = (dInLen > 1e-5) ? (dIn / dInLen) * edgeSign * liftMask : vec2(0.0);
    vec2 centered = loc - 0.5;
    vec2 baseGrad = vec2(0.0);

    if (isGlass > 0.5) {
      float dPillow = 6.0 * uTile * (1.0 - uTile) / max(bevelW, 1e-4);
      float gDeriv = smoothstep(groutHalf * 0.72, groutHalf * 1.18, rimDist);
      float dStep = (rimDist > groutHalf * 0.72 && rimDist < groutHalf * 1.18)
        ? 0.23 / max(groutHalf * 0.46, 1e-4)
        : 0.0;
      float pillow = uTile * uTile * (3.0 - 2.0 * uTile);
      vec2 waveG = vec2(
        9.4 * cos(centered.x * 9.4 + rnd.w * 6.2831) * cos(centered.y * 9.4 - rnd.x * 6.2831),
        -9.4 * sin(centered.x * 9.4 + rnd.w * 6.2831) * sin(centered.y * 9.4 - rnd.x * 6.2831)
      ) * (0.13 * pillow * gDeriv);
      baseGrad = (gradRim * (dStep + 0.62 * dPillow * gDeriv) + waveG) * detailAtten;
    } else {
      // Exact analytical derivative of grout meniscus + ceramic wall transition + quarter-ellipse shoulder + kiln wave
      float dGrout = (rimDist < groutHalf) ? (0.21 * groutDepthU / max(groutHalf, 1e-4)) : 0.0;
      float gLo = groutHalf * 0.72;
      float gHi = groutHalf * 1.18;
      float gT = clamp((rimDist - gLo) / max(gHi - gLo, 1e-4), 0.0, 1.0);
      float gBlend = gT * gT * (3.0 - 2.0 * gT);
      float dgBlend = (rimDist > gLo && rimDist < gHi) ? (6.0 * gT * (1.0 - gT) / max(gHi - gLo, 1e-4)) : 0.0;

      float dArc = (uTile > 0.0 && uTile < 1.0) ? (evalCeramicArcDeriv(uTile) / max(bevelW, 1e-4)) : 0.0;
      float dRimTotal = mix(dGrout, 0.79 * dArc, gBlend) + dgBlend * (0.16 + 0.79 * outBevel - (0.045 + 0.105 * groutDepthU * groutDepthU));

      // Subtle tile micro-tilt + hand-fired kiln glaze wave derivative on plateau
      vec2 tiltG = vec2((rnd.x - 0.5) * 0.054, (rnd.y - 0.5) * 0.054) * outBevel * gBlend;
      vec2 waveG = vec2(
        5.8 * cos(centered.x * 5.8 + rnd.w * 6.2831) * cos(centered.y * 5.4 - rnd.z * 6.2831),
        -5.4 * sin(centered.x * 5.8 + rnd.w * 6.2831) * sin(centered.y * 5.4 - rnd.z * 6.2831)
      ) * (0.011 * outBevel * gBlend);

      baseGrad = (gradRim * dRimTotal + tiltG + waveG) * detailAtten;
    }

    // Smooth rational soft-knee slope compression -> crisp delicate ceramic edge highlight with zero glowing halo
    float gLen = length(baseGrad);
    baseGrad *= 1.0 / (1.0 + gLen * 0.115);

    // Multi-scale porous cement mineral sand grain strictly inside recessed mortar up close
    if (fw < 0.030 && outGroutMask < 0.88) {
      float closeMortar = (1.0 - outGroutMask) * (1.0 - smoothstep(0.008, 0.030, fw));
      float n1 = poolValueNoise(tc * 115.0 + vec2(1.7, 3.1));
      float n2 = poolValueNoise(tc * 275.0 + vec2(5.3, 2.7));
      outMortarGrain = ((n1 * 0.62 + n2 * 0.38) - 0.5) * closeMortar;

      float gNx = poolValueNoise(tc * 128.0 + vec2(0.32, 0.0)) - poolValueNoise(tc * 128.0 - vec2(0.32, 0.0));
      float gNy = poolValueNoise(tc * 128.0 + vec2(0.0, 0.32)) - poolValueNoise(tc * 128.0 - vec2(0.0, 0.32));
      outGrad = baseGrad + vec2(gNx, gNy) * (closeMortar * 1.15);
    } else {
      outGrad = baseGrad;
    }

    // Organic kiln-fired vitreous enamel surface ripples on glazed face (gives genuine glass-like reflection warp!)
    if (fw < 0.065 && outGroutMask > 0.15) {
      float glazeClose = outGroutMask * (1.0 - smoothstep(0.016, 0.065, fw));
      vec2 wP = tc * 2.6 + rnd.zw * 6.2831;
      vec2 microWave = vec2(
        cos(wP.x * 2.2 + sin(wP.y * 1.8)) * 0.42 + cos(tc.x * 16.0 + rnd.x * 6.28) * 0.11,
        cos(wP.y * 2.4 + sin(wP.x * 1.6)) * 0.42 + cos(tc.y * 16.0 + rnd.y * 6.28) * 0.11
      );
      outGlazeGrad = baseGrad * 0.78 + microWave * (glazeClose * 0.68);
    } else {
      outGlazeGrad = baseGrad * 0.78;
    }
  } else {
    outGrad = vec2(0.0);
  }
}

AnalyticalTileDetail evaluateAnalyticalTriplanarTile(
  PomMarchResult pom,
  vec3 wn,
  vec3 tw,
  vec2 fwX,
  vec2 fwY,
  vec2 fwZ,
  float tilePitch,
  float pomDepthMeters,
  float groutHalf,
  float bevelW,
  float normalStrength,
  float isGlass
) {
  float fw = max(fwX.x, fwX.y) * tw.x + max(fwY.x, fwY.y) * tw.y + max(fwZ.x, fwZ.y) * tw.z;
  int axis = dominantTriAxis(tw);
  bool isBoxFace = axis >= 0 && min(min(pom.hitEdgeDist.x, pom.hitEdgeDist.y), min(pom.hitEdgeDist.z, pom.hitEdgeDist.w)) < 8.5;

  vec2 gX = vec2(0.0), gY = vec2(0.0), gZ = vec2(0.0);
  vec2 gzX = vec2(0.0), gzY = vec2(0.0), gzZ = vec2(0.0);
  float gm = 0.0, bv = 0.0, ao = 0.0, rv = 0.0, tv = 0.0, mg = 0.0;
  vec2 tcCenter = vec2(0.5);

  if (axis == 0) {
    evalPlaneTileMetrics(pom.hitWp.zy * tilePitch, pom.hitEdgeDist, tilePitch, max(fwX.x, fwX.y), groutHalf, bevelW, isGlass, isBoxFace, gX, gzX, gm, bv, ao, rv, tv, mg, tcCenter);
  } else if (axis == 1) {
    evalPlaneTileMetrics(pom.hitWp.xz * tilePitch, pom.hitEdgeDist, tilePitch, max(fwY.x, fwY.y), groutHalf, bevelW, isGlass, isBoxFace, gY, gzY, gm, bv, ao, rv, tv, mg, tcCenter);
  } else if (axis == 2) {
    evalPlaneTileMetrics(pom.hitWp.xy * tilePitch, pom.hitEdgeDist, tilePitch, max(fwZ.x, fwZ.y), groutHalf, bevelW, isGlass, isBoxFace, gZ, gzZ, gm, bv, ao, rv, tv, mg, tcCenter);
  } else {
    float gmT, bvT, aoT, rvT, tvT, mgT;
    vec2 tcT;
    if (tw.x > 0.02) {
      evalPlaneTileMetrics(pom.hitWp.zy * tilePitch, vec4(10.0), tilePitch, max(fwX.x, fwX.y), groutHalf, bevelW, isGlass, false, gX, gzX, gmT, bvT, aoT, rvT, tvT, mgT, tcT);
      gm += gmT * tw.x; bv += bvT * tw.x; ao += aoT * tw.x; rv += rvT * tw.x; tv += tvT * tw.x; mg += mgT * tw.x;
      if (tw.x >= tw.y && tw.x >= tw.z) tcCenter = tcT;
    }
    if (tw.y > 0.02) {
      evalPlaneTileMetrics(pom.hitWp.xz * tilePitch, vec4(10.0), tilePitch, max(fwY.x, fwY.y), groutHalf, bevelW, isGlass, false, gY, gzY, gmT, bvT, aoT, rvT, tvT, mgT, tcT);
      gm += gmT * tw.y; bv += bvT * tw.y; ao += aoT * tw.y; rv += rvT * tw.y; tv += tvT * tw.y; mg += mgT * tw.y;
      if (tw.y >= tw.x && tw.y >= tw.z) tcCenter = tcT;
    }
    if (tw.z > 0.02) {
      evalPlaneTileMetrics(pom.hitWp.xy * tilePitch, vec4(10.0), tilePitch, max(fwZ.x, fwZ.y), groutHalf, bevelW, isGlass, false, gZ, gzZ, gmT, bvT, aoT, rvT, tvT, mgT, tcT);
      gm += gmT * tw.z; bv += bvT * tw.z; ao += aoT * tw.z; rv += rvT * tw.z; tv += tvT * tw.z; mg += mgT * tw.z;
      if (tw.z >= tw.x && tw.z >= tw.y) tcCenter = tcT;
    }
  }

  // Physically grounded world slope: dH/dx = (dh/du) * tilePitch * pomDepthMeters
  // Outward normal is always normalize(wn - grad_T(H)) across ALL 6 faces (±X, ±Y, ±Z)
  float nScale = pomDepthMeters * tilePitch * 1.65 * normalStrength;
  vec2 tnX = -gX * nScale;
  vec2 tnY = -gY * nScale;
  vec2 tnZ = -gZ * nScale;

  vec3 wX = vec3(wn.x, wn.y + tnX.y, wn.z + tnX.x);
  vec3 wY = vec3(wn.x + tnY.x, wn.y, wn.z + tnY.y);
  vec3 wZ = vec3(wn.x + tnZ.x, wn.y + tnZ.y, wn.z);
  vec3 baseWorldN = normalize(wX * tw.x + wY * tw.y + wZ * tw.z);

  vec2 gnX = -gzX * nScale;
  vec2 gnY = -gzY * nScale;
  vec2 gnZ = -gzZ * nScale;
  vec3 gWX = vec3(wn.x, wn.y + gnX.y, wn.z + gnX.x);
  vec3 gWY = vec3(wn.x + gnY.x, wn.y, wn.z + gnY.y);
  vec3 gWZ = vec3(wn.x + gnZ.x, wn.y + gnZ.y, wn.z);
  vec3 glazeWorldN = normalize(gWX * tw.x + gWY * tw.y + gWZ * tw.z);

  // Smooth 3D corner bullnose & carved adjacent notch normal blending
  if (pom.adjBlend > 0.01) {
    vec3 adjTangN = normalize(pom.adjNormal + (baseWorldN - wn) * 0.45);
    baseWorldN = normalize(mix(baseWorldN, adjTangN, pom.adjBlend * 0.78));
    glazeWorldN = normalize(mix(glazeWorldN, pom.adjNormal, pom.adjBlend * 0.58));
  }

  AnalyticalTileDetail res;
  res.worldNormal = baseWorldN;
  res.glazeNormal = glazeWorldN;
  res.groutMask = clamp(gm, 0.0, 1.0);
  res.bevelProfile = clamp(bv, 0.0, 1.0);
  res.cavityAO = clamp(ao, 0.42, 1.0);
  res.roughVar = rv;
  res.toneVar = tv;
  res.mortarGrain = mg;
  res.filterWidth = fw;
  res.tileCenterUv = tcCenter;
  return res;
}

// R, G and B see the same moving Voronoi sites. Only the ray offsets differ.
vec3 poolCausticLayer(vec2 uv, vec2 disp, float t) {
  vec2 n = floor(uv);
  vec2 f = fract(uv);
  vec3 md1 = vec3(8.), md2 = vec3(8.);
  float spread = dot(disp, disp);
  for (int j = -1; j <= 1; j++) {
    for (int i = -1; i <= 1; i++) {
      vec2 g = vec2(float(i), float(j));
      vec2 o = .5 + .43 * sin(t * .88 + 6.28318 * poolHash22(n + g));
      vec2 r = g + o - f;
      float offset = 2. * dot(r, disp);
      vec3 d = dot(r, r) + vec3(spread - offset, 0., spread + offset);
      md2 = min(md2, max(md1, d));
      md1 = min(md1, d);
    }
  }
  vec3 edge = sqrt(md2) - sqrt(max(md1, vec3(0.)));
  vec3 focus = max(vec3(0.), 1. - edge * 2.52);
  return focus * focus * focus * focus;
}

vec3 computeChromaticPoolCaustics(vec3 wp, vec3 wn, float t) {
  float tt = t * (.72 + uWaterAgitation * .30);
  vec2 proj = wp.xz * .58 + wp.y * .21;
  vec2 disp = normalize(uKeyLightDir.xz + vec2(.35, .25)) * (.022 + uWaterAgitation * .008);
  vec3 c1 = poolCausticLayer(proj + tt * vec2(.058, -.044), disp, tt);
  vec3 c2 = poolCausticLayer(proj * 1.54 + tt * vec2(-.048, -.070) + 4.3, disp * 1.1, tt * 1.12);
  float upMask = clamp(wn.y * .58 + .44, .12, 1.);
  return (c1 * .64 + c2 * .56) * (upMask * (.86 + uWaterAgitation * .14));
}

vec4 sampleLevelField(vec2 xz) {
  vec2 uv = (xz - uFieldCenter) / max(uFieldSize, vec2(1.0)) + 0.5;
  return texture2D(uFieldMap, clamp(uv, 0.002, 0.998));
}

struct WetSurface {
  float height;
  float damp;
  float film;
  float rim;
  vec3 normal;
};

WetSurface waterOnTile(vec3 wp, vec3 face, AnalyticalTileDetail tile, float presence, float dist) {
  WetSurface wet = WetSurface(uWaterLevel, 0., 0., 0., tile.glazeNormal);
  float y = wp.y - uWaterLevel;
  if (presence < .015 || y > max(.95, uWetBandHeight * 1.4)) return wet;

  float seam = 1. - tile.groutMask;
  float lip = (1. - tile.bevelProfile) * tile.groutMask;
  float supply = smoothstep(.045, .68, presence);
  float band = max(.04, uWetBandHeight + uWaveSplashScale * .4);
  float base = (1. - smoothstep(0., band, y)) * presence;
  wet.damp = base;
  wet.film = base * .36;
  vec2 uv = (wp.xz - uContactGrid.xy) * uContactGrid.z + .5;
  float nearMask = 1. - smoothstep(5.5, 7.8, dist);
  if (nearMask <= 0. || uContactGrid.z <= 0. || y < -.95) return wet;

  vec4 levels = texture2D(uContactMap, uv);
  wet.height = mix(uWaterLevel, levels.r, nearMask);
  float h = wp.y - levels.r;
  float aa = clamp(tile.filterWidth / uTilePitch, .00045, .013);
  float wick = .003 + .031 * seam + .008 * lip;
  float soaked = 1. - smoothstep(levels.a + wick, levels.a + wick + .016 + .042 * seam, wp.y);
  float wall = 1. - smoothstep(.12, .84, abs(face.y));
  float detail = uWetDetail * wall * (1. - smoothstep(.0018, .006, aa));
  float front = mix(levels.g, levels.b, seam * .8 + lip * .32) + wick;
  float drops = 0.;
  vec2 slope = vec2(0.);
  if (detail > .001 && h > -.012 && wp.y < levels.a + wick + .06) {
    // Gravity runs down fixed paths on the wall. The head tracks the draining
    // film, leaving narrower threads attached to the previous crest.
    float s = abs(face.x) > abs(face.z) ? wp.z : wp.x;
    float drift = poolValueNoise(vec2(s * 41., wp.y * 9.)) - .5;
    float lane = (s + .007 * drift + .0008 * sin(85. * wp.y + s * 46.)) * 27.;
    vec4 seed = poolTileHash4(vec2(floor(lane), 13.));
    float dx = (fract(lane) - .5 - (seed.x - .5) * .56) / 27.;
    float retention = smoothstep(.31, .84, seed.y);
    float r = .0011 + .0022 * seed.z;
    float tail = 1. - smoothstep(r * .22, r * .74 + aa, abs(dx));
    float head = mix(levels.a, levels.b, .21 + .79 * seed.w);
    float lengthWet = levels.a - head;
    float dy = wp.y - head;
    vec2 q = vec2(dx, dy * (.53 + .4 * seed.x)) / r;
    q.x *= 1. + .23 * clamp(q.y, -1., 1.);
    float bead = (1. - smoothstep(.68, 1. + aa / r, length(q)))
               * smoothstep(.004, .018, lengthWet) * retention;
    float thread = tail * smoothstep(0., .006, dy) * (1. - smoothstep(.003, .058, dy))
                 * (1. - smoothstep(-.004, .001, wp.y - levels.a)) * retention;
    drops = max(bead, thread * (.46 + .40 * seed.y));
    float fingers = poolValueNoise(vec2(s * 53., wp.y * 6.));
    front += detail * (min(.14, levels.b - levels.g) * (.09 + .48 * fingers) * (1. - seam)
                      + drift * .011 + .006 * (seed.w - .5) * tail);
    slope = q * (.52 * bead) + vec2(dx / r * thread * .22, 0.);
    slope += vec2(drift, fingers - .5) * .057;
    // Small pinned beads persist between rivulets after the continuous sheet breaks.
    vec2 cell = vec2(s, wp.y) * 68.;
    vec4 pin = poolTileHash4(floor(cell));
    float radius = .045 + .113 * pin.z * pin.z;
    vec2 d = (fract(cell) - .5 + (pin.xy - .5) * .6) / radius;
    float micro = (1. - smoothstep(.52, 1. + aa * 68. / radius, length(d)))
                * smoothstep(.52, .92, pin.w) * smoothstep(.0, .009, levels.a - wp.y)
                * smoothstep(.0, .007, wp.y - front) * (1. - seam);
    drops = max(drops, micro);
    slope += d * (.61 * micro);
    drops *= detail;
  }

  float coverage = 1. - smoothstep(-.004 - aa, .002 + aa, wp.y - front);
  float meniscus = 1. - smoothstep(.0004, .0026 + aa, abs(h - wick * .45));
  float edge = 4. * coverage * (1. - coverage);
  float exposed = smoothstep(-.006, .001, h);
  float gloss = max(coverage, max(drops, meniscus)) * exposed;
  wet.damp = mix(base, supply * max(soaked, max(gloss, base * (.16 + .43 * seam))), nearMask);
  wet.film = mix(wet.film, gloss * supply, nearMask);
  wet.rim = (meniscus * .44 + edge * .22) * wall * supply * nearMask;
  vec3 tangent = abs(face.x) > abs(face.z) ? vec3(0.,0.,1.) : vec3(1.,0.,0.);
  vec3 waterN = mix(tile.glazeNormal, face, .38 + .51 * seam);
  waterN += tangent * slope.x * detail;
  waterN.y += slope.y * detail + wall * (.28 * meniscus + .095 * edge);
  wet.normal = normalize(mix(tile.glazeNormal, waterN, wet.film));
  return wet;
}

vec3 computeTriplanarWeights(vec3 wn) {
  vec3 w = pow(abs(wn), vec3(8.0));
  return w / max(w.x + w.y + w.z, 1e-5);
}
`;function Ir(n,e,t){const{invTileScale:i,tilesPerRepeat:s,pomDepthMeters:r,groutHalfFrac:a,bevelFrac:o,normalBoost:l,causticMultiplier:c,groutRgb:h,isGlassBlock:u=!1}=t,d=i*s,p=new ze(h[0]/255,h[1]/255,h[2]/255).convertSRGBToLinear();n.onBeforeCompile=m=>{m.uniforms.uTilePitch={value:d},m.uniforms.uTileScale={value:i},m.uniforms.uTilesPerRepeat={value:s},m.uniforms.uPomDepth={value:r},m.uniforms.uGroutHalf={value:a},m.uniforms.uBevel={value:o},m.uniforms.uNormalBoost={value:l},m.uniforms.uCausticGain={value:c},m.uniforms.uGroutColor={value:p},m.uniforms.uPoolTime=e.uPoolTime,m.uniforms.uWaterLevel=e.uWaterLevel,m.uniforms.uWetBandHeight=e.uWetBandHeight,m.uniforms.uContactMap=e.uContactMap,m.uniforms.uContactGrid=e.uContactGrid,m.uniforms.uWetMirror=e.uWetMirror,m.uniforms.uWetProjection=e.uWetProjection,m.uniforms.uWetDetail=e.uWetDetail,m.uniforms.uCausticStrength=e.uCausticStrength,m.uniforms.uWallBounceCaustic=e.uWallBounceCaustic,m.uniforms.uWaveSplashScale=e.uWaveSplashScale,m.uniforms.uWaterAgitation=e.uWaterAgitation,m.uniforms.uGrimeStrength=e.uGrimeStrength,m.uniforms.uCausticColor=e.uCausticColor,m.uniforms.uKeyLightDir=e.uKeyLightDir,m.uniforms.uHeightMistColor=e.uHeightMistColor,m.uniforms.uHeightMistStartY=e.uHeightMistStartY,m.uniforms.uHeightMistEndY=e.uHeightMistEndY,m.uniforms.uHeightMistStrength=e.uHeightMistStrength,m.uniforms.uFieldMap=e.uFieldMap,m.uniforms.uFieldCenter=e.uFieldCenter,m.uniforms.uFieldSize=e.uFieldSize,m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 aEdgeDist;
        varying vec3 vPoolWorldPos;
        varying vec3 vPoolWorldNormal;
        varying vec4 vPoolEdgeDist;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
        vec4 poolWp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          poolWp = instanceMatrix * poolWp;
        #endif
        poolWp = modelMatrix * poolWp;
        vPoolWorldPos = poolWp.xyz;
        mat3 poolNormMat = mat3(modelMatrix);
        #ifdef USE_INSTANCING
          poolNormMat = poolNormMat * mat3(instanceMatrix);
        #endif
        vPoolWorldNormal = normalize(poolNormMat * objectNormal);
        vPoolEdgeDist = (aEdgeDist.x + aEdgeDist.y < 0.005) ? vec4(10.0) : aEdgeDist;`);const x=u?"1.0":"0.0";m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
        ${Og}`).replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
        vec3 triWn = normalize(vPoolWorldNormal);
        vec3 triW = computeTriplanarWeights(triWn);

        // Compute screen-space derivatives strictly BEFORE any silhouette discard
        vec2 poolFwX = fwidth(vPoolWorldPos.zy * uTilePitch);
        vec2 poolFwY = fwidth(vPoolWorldPos.xz * uTilePitch);
        vec2 poolFwZ = fwidth(vPoolWorldPos.xy * uTilePitch);
        float poolFwBase = max(poolFwX.x, poolFwX.y) * triW.x
                         + max(poolFwY.x, poolFwY.y) * triW.y
                         + max(poolFwZ.x, poolFwZ.y) * triW.z;

        vec3 poolCamVec = cameraPosition - vPoolWorldPos;
        float poolViewDist = length(poolCamVec);
        vec3 poolViewDirW = poolCamVec / max(poolViewDist, 1e-4);
        vec3 poolFaceN = dot(triWn, poolViewDirW) >= 0.0 ? triWn : -triWn;

        // Fade POM with both distance and grazing screen-space footprint to eliminate far grazing sparkle & save GPU work
        float poolPomFade = (1.0 - smoothstep(6.5, 15.5, poolViewDist))
                          * (1.0 - smoothstep(0.12, 0.36, poolFwBase));
        PomMarchResult poolPom = marchTriplanarTilePOM(
          vPoolWorldPos,
          poolFaceN,
          poolViewDirW,
          triW,
          vPoolEdgeDist,
          uPomDepth,
          poolPomFade,
          uTilePitch,
          uGroutHalf,
          uBevel,
          ${x}
        );

        if (poolPom.clipped) discard;

        vec3 poolPomWp = poolPom.hitWp;
        float poolPomHitDepth = poolPom.hitDepth;

        float poolPomShadow = computeTilePomSelfShadow(
          poolPomWp,
          poolFaceN,
          triW,
          poolPomHitDepth,
          uPomDepth,
          poolPomFade,
          uTilePitch,
          uGroutHalf,
          uBevel,
          ${x}
        );

        AnalyticalTileDetail poolTile = evaluateAnalyticalTriplanarTile(
          poolPom,
          triWn,
          triW,
          poolFwX,
          poolFwY,
          poolFwZ,
          uTilePitch,
          uPomDepth,
          uGroutHalf,
          uBevel,
          uNormalBoost,
          ${x}
        );

        vec4 poolField = sampleLevelField(vPoolWorldPos.xz + triWn.xz * 0.68);
        vec4 poolFieldSelf = sampleLevelField(vPoolWorldPos.xz);
        float poolWaterNear = max(poolField.r, poolFieldSelf.r * 0.85);
        float poolSunlitWater = max(poolField.g, poolFieldSelf.g * 0.65);
        WetSurface poolFilm = waterOnTile(poolPomWp, poolFaceN, poolTile, poolWaterNear, poolViewDist);
        float poolWet = poolFilm.damp;
        vec3 poolPerturbedWorldN = poolTile.worldNormal;
        float poolKernelRoughness = 0.0;`),i>0&&(m.fragmentShader=m.fragmentShader.replace("#include <map_fragment>",`#ifdef USE_MAP
            float poolInvTile = uTileScale;
            vec4 triCol;
            if (triW.x > 0.98) {
              triCol = texture2D(map, poolPomWp.zy * poolInvTile);
            } else if (triW.y > 0.98) {
              triCol = texture2D(map, poolPomWp.xz * poolInvTile);
            } else if (triW.z > 0.98) {
              triCol = texture2D(map, poolPomWp.xy * poolInvTile);
            } else {
              triCol =
                texture2D(map, poolPomWp.zy * poolInvTile) * triW.x +
                texture2D(map, poolPomWp.xz * poolInvTile) * triW.y +
                texture2D(map, poolPomWp.xy * poolInvTile) * triW.z;
            }

            // Up close, eliminate 170px-per-tile texture magnification blur with infinite-res analytical ceramic + gritty mortar
            float closeSharp = 1.0 - smoothstep(0.012, 0.088, poolTile.filterWidth);
            if (closeSharp > 0.005) {
              // Mip-0 tap at tile interior center (zero grout blur, zero cell-boundary mip jump, preserves mosaic palettes)
              vec3 pureTileBody = textureLod(map, poolTile.tileCenterUv, 0.0).rgb;

              // Snell's law sub-glaze optical refraction parallax (~1.5mm vitreous enamel thickness, IOR 1.54)
              vec3 refrDir = refract(-poolViewDirW, poolTile.glazeNormal, 1.0 / 1.54);
              vec3 subGlazeWp = poolPomWp + refrDir * 0.0026;
              float bodyMottle = (poolValueNoise(subGlazeWp.xz * 12.0 + subGlazeWp.y * 12.0) - 0.5) * 0.022
                               + (poolValueNoise(subGlazeWp.xz * 34.0 - subGlazeWp.y * 34.0) - 0.5) * 0.010;

              // Subtle cool vitreous glaze pooling along the curved ceramic bevel shoulder
              float glazePool = smoothstep(0.08, 0.45, poolTile.bevelProfile) * (1.0 - smoothstep(0.55, 0.98, poolTile.bevelProfile));
              vec3 glazeTint = mix(vec3(1.0), vec3(0.955, 0.988, 0.996), glazePool * 0.65);
              vec3 crispTileCol = pureTileBody * (1.015 + poolTile.toneVar + bodyMottle) * glazeTint;

              // Gritty recessed porous cement mortar with fine mineral sand variation
              vec3 crispGroutCol = uGroutColor * (1.0 + poolTile.mortarGrain * 0.44);

              vec3 analyticalCol = mix(crispGroutCol, crispTileCol, poolTile.groutMask);
              triCol.rgb = mix(triCol.rgb, analyticalCol, closeSharp * 0.92);
            }
            diffuseColor *= triCol;
          #endif`).replace("#include <roughnessmap_fragment>",`float roughnessFactor = roughness;
          #ifdef USE_ROUGHNESSMAP
            float poolInvTileR = uTileScale;
            float triRough;
            if (triW.x > 0.98) {
              triRough = texture2D(roughnessMap, poolPomWp.zy * poolInvTileR).g;
            } else if (triW.y > 0.98) {
              triRough = texture2D(roughnessMap, poolPomWp.xz * poolInvTileR).g;
            } else if (triW.z > 0.98) {
              triRough = texture2D(roughnessMap, poolPomWp.xy * poolInvTileR).g;
            } else {
              triRough =
                texture2D(roughnessMap, poolPomWp.zy * poolInvTileR).g * triW.x +
                texture2D(roughnessMap, poolPomWp.xz * poolInvTileR).g * triW.y +
                texture2D(roughnessMap, poolPomWp.xy * poolInvTileR).g * triW.z;
            }
            roughnessFactor *= triRough;
          #endif

          // Crisp dual-material separation: porous matte cement mortar (0.92) vs ceramic body under vitreous glaze (0.165)
          float analyticalRough = mix(
            0.92,
            clamp(0.165 + poolTile.roughVar + (1.0 - poolTile.bevelProfile) * 0.048, 0.08, 0.32),
            poolTile.groutMask
          );
          float detailRoughBlend = 1.0 - smoothstep(0.035, 0.25, poolTile.filterWidth);
          roughnessFactor = mix(roughnessFactor, analyticalRough, detailRoughBlend * 0.88);

          // Realistic waterline capillary wetness & specular wet streaks
          roughnessFactor = mix(roughnessFactor, .045, poolFilm.film);`).replace("#include <normal_fragment_maps>",`#ifdef USE_NORMALMAP_TANGENTSPACE
            poolPerturbedWorldN = normalize(mix(poolTile.worldNormal, poolFilm.normal, poolFilm.film * .84));
            normal = normalize((viewMatrix * vec4(poolPerturbedWorldN, 0.0)).xyz);
          #endif

          vec3 dndu = dFdx(poolPerturbedWorldN);
          vec3 dndv = dFdy(poolPerturbedWorldN);
          float normVariance = 0.34 * (dot(dndu, dndu) + dot(dndv, dndv));
          poolKernelRoughness = min(sqrt(normVariance), 0.24);
          float kernelRough2 = min(1.6 * normVariance, 0.16);
          roughnessFactor = sqrt(clamp(roughnessFactor * roughnessFactor + kernelRough2, 0.001, 1.0));`).replace("#include <clearcoat_normal_fragment_maps>",`#ifdef USE_CLEARCOAT_NORMALMAP
            // Distinct vitreous glass clearcoat normal with kiln-fired ripples & crisp bevel highlight roll
            clearcoatNormal = normalize((viewMatrix * vec4(poolFilm.normal, 0.0)).xyz);
          #endif`).replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
          #ifdef USE_CLEARCOAT
            // Dry porous cement grout has zero glass glaze (0.0); ceramic face has crisp vitreous glaze (0.97)
            // Wet grout fills with a glossy capillary water meniscus!
            float dryClearcoat = mix(0.0, clearcoat, smoothstep(0.12, 0.78, poolTile.groutMask));
            material.clearcoat = mix(dryClearcoat, .99, poolFilm.film);

            float tileCcRough = clamp(clearcoatRoughness + poolTile.roughVar * 0.50 + (1.0 - poolTile.bevelProfile) * 0.022, 0.026, 0.30);
            float dryCcRough = mix(0.75, tileCcRough, poolTile.groutMask);
            material.clearcoatRoughness = clamp(
              mix(dryCcRough, 0.026, poolFilm.film) + poolKernelRoughness * 0.50,
              0.026,
              1.0
            );
          #endif`)),m.fragmentShader=m.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>

        float macroEnclosureAO = mix(0.78, 1.0, poolFieldSelf.b);
        // Slightly deepen contact AO inside deeply recessed 3D POM cavities & notched corners
        float pomCavityDarken = 1.0 - clamp(poolPomHitDepth * (1.0 - poolTile.groutMask) * 0.22, 0.0, 0.24);
        diffuseColor.rgb *= macroEnclosureAO * poolTile.cavityAO * pomCavityDarken;

        if (uGrimeStrength > 0.01) {
          float dampPatch = poolValueNoise(poolPomWp.xz * 0.32 + poolPomWp.y * 0.34);
          float verticalStreak = poolValueNoise(vec2((poolPomWp.x + poolPomWp.z) * 1.75, poolPomWp.y * 0.15));
          float grimeMask = clamp((dampPatch * 0.62 + verticalStreak * 0.56 - 0.36) * 1.55, 0.0, 1.0) * uGrimeStrength;
          // Grime settles preferentially into recessed porous grout lines
          float groutGrimeBoost = mix(1.45, 0.65, poolTile.groutMask);
          float grimeHeight = mix(0.42, 1.0, poolWet) * grimeMask * groutGrimeBoost;
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.28, 0.34, 0.32), clamp(grimeHeight * 0.62, 0.0, 0.72));
        }

        // Physical wet-porcelain optics: porous cement grout darkens strongly when wet (0.45),
        // while non-porous glazed ceramic tiles stay crisp white (0.92) and gain mirror gloss!
        float wetAlbedoScale = mix(0.45, 0.92, poolTile.groutMask);
        diffuseColor.rgb *= mix(1.0, wetAlbedoScale, poolWet * 0.92);

        diffuseColor.rgb *= mix(vec3(1.), vec3(.73, .83, .87), poolFilm.film);
        float subD = max(0.0, poolFilm.height - poolPomWp.y) * poolWaterNear;
        if (subD > 0.001) {
          vec3 subAbsorb = exp(-subD * vec3(0.46, 0.18, 0.15));
          float abyssFade = exp(-max(0.0, subD - 1.8) * 0.18);
          diffuseColor.rgb *= mix(vec3(1.0), subAbsorb * abyssFade, 0.92);
        }`).replace("#include <lights_fragment_begin>",Ng).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>

        // Apply 3D POM bevel & mortar self-shadowing to direct lighting
        reflectedLight.directDiffuse *= poolPomShadow;
        reflectedLight.directSpecular *= mix(0.28, 1.0, poolPomShadow);
        #ifdef USE_CLEARCOAT
          clearcoatSpecularDirect *= mix(0.32, 1.0, poolPomShadow);
        #endif

        float directLitLuma = dot(reflectedLight.directDiffuse, vec3(0.3333));
        float lightGate = clamp(0.18 + directLitLuma * 1.38, 0.0, 1.42);

        float subDepthC = poolFilm.height - poolPomWp.y;
        if (subDepthC > -0.04 && poolWaterNear > 0.1) {
          float underMask = smoothstep(-0.03, 0.14, subDepthC) * poolWaterNear;
          float depthFade = exp(-max(0.0, subDepthC) * 0.19);
          vec3 caustRgb = computeChromaticPoolCaustics(poolPomWp, triWn, uPoolTime);
          reflectedLight.directDiffuse += uCausticColor * caustRgb * (underMask * depthFade * lightGate * uCausticStrength * uCausticGain);
        }

        // Lumen-style upward turquoise/aqua water-to-ceiling & wall indirect radiosity + bounced caustics
        float aboveH = -subDepthC;
        if (aboveH > 0.0 && aboveH < 16.0 && poolWaterNear > 0.02) {
          if (aboveH < 5.2 && poolSunlitWater > 0.02) {
            float heightFade = pow(1.0 - smoothstep(0.0, 5.2, aboveH), 1.65);
            float bounceAngleMask = clamp(0.72 - triWn.y * 0.52, 0.10, 1.0);
            vec3 bCaust = computeChromaticPoolCaustics(
              poolPomWp * 0.86 + vec3(0.0, -aboveH * 0.28, 0.0),
              vec3(0.0, 1.0, 0.0),
              uPoolTime * 0.84
            );
            float bounceEnergy = poolSunlitWater * pow(poolWaterNear, 1.12) * heightFade * bounceAngleMask;
            reflectedLight.indirectDiffuse += uCausticColor * bCaust * (bounceEnergy * uWallBounceCaustic * uCausticGain);
          }

          // Broad soft turquoise/emerald pool radiosity bounce onto ceilings (triWn.y < 0), arches, and walls
          float giHeightAtten = exp(-aboveH * 0.155);
          float ceilingFacing = clamp(-triWn.y * 0.65 + 0.45, 0.12, 1.0);
          float poolRadiosity = (0.25 + 0.75 * poolSunlitWater) * poolWaterNear * giHeightAtten * ceilingFacing;
          reflectedLight.indirectDiffuse += diffuseColor.rgb * uCausticColor * (0.20 * poolRadiosity * uCausticGain);
        }

        float specPeak = max(reflectedLight.directSpecular.r, max(reflectedLight.directSpecular.g, reflectedLight.directSpecular.b));
        if (specPeak > 2.8) {
          float clampedPeak = 2.8 + log(1.0 + (specPeak - 2.8)) * 0.85;
          reflectedLight.directSpecular *= (clampedPeak / specPeak);
        }
        float indSpecPeak = max(reflectedLight.indirectSpecular.r, max(reflectedLight.indirectSpecular.g, reflectedLight.indirectSpecular.b));
        if (indSpecPeak > 2.4) {
          float clampedInd = 2.4 + log(1.0 + (indSpecPeak - 2.4)) * 0.78;
          reflectedLight.indirectSpecular *= (clampedInd / indSpecPeak);
        }`).replace("#include <fog_fragment>",`#include <fog_fragment>
        // Reuse the water mirror for distant architecture. Fade off-screen
        // rays back to the material's environment lighting.
        if (uWetDetail > .5 && poolFilm.film > .005 && poolViewDist < 7.8) {
          vec3 R = reflect(-poolViewDirW, poolFilm.normal);
          vec4 clip = uWetProjection * vec4(R.x, abs(R.y), R.z, 0.);
          vec2 mirrorUV = .5 + .5 * clip.xy / max(.001, clip.w);
          vec2 boundary = abs(mirrorUV - .5);
          float valid = 1. - smoothstep(.37, .498, max(boundary.x, boundary.y));
          vec3 mirrorColor = min(texture2D(uWetMirror, mirrorUV).rgb, vec3(2.4));
          mirrorColor *= mix(vec3(.24,.54,.61), vec3(1.), smoothstep(-.22,.08,R.y));
          float nv = clamp(dot(poolFilm.normal, poolViewDirW), 0., 1.);
          float fresnel = .035 + .88 * pow(1. - nv, 5.);
          float mask = poolFilm.film * (1. - smoothstep(4., 7.8, poolViewDist));
          gl_FragColor.rgb = mix(gl_FragColor.rgb, mirrorColor, mask * valid * fresnel);
          gl_FragColor.rgb += poolFilm.rim * (.016 + .051 * fresnel) * uCausticColor;
        }
        // Opaque ceramic stores the effective surface roughness in unused HDR alpha.
        gl_FragColor.a = clamp(roughnessFactor, 0.035, 0.96);
        if (uHeightMistStrength > 0.005) {
          float hmVert = smoothstep(uHeightMistStartY, uHeightMistEndY, vPoolWorldPos.y);
          float hmDist = smoothstep(26.0, 138.0, poolViewDist);
          float hmBlend = clamp(hmVert * hmDist * uHeightMistStrength, 0.0, 0.88);
          gl_FragColor.rgb = mix(gl_FragColor.rgb, uHeightMistColor, hmBlend);
        }
        #ifdef USE_COLOR
          float thresholdLightMask = smoothstep(0.03, 0.72, vColor.r);
          gl_FragColor.rgb *= thresholdLightMask;
        #endif`)},n.customProgramCacheKey=()=>`triplanar-porcelain-pom-v11-${u}-${i>0}`}function zg(n,e){const t=Pr(e[0]),i=Pr(e[1]),s=Pr(e[2]),r=Pr(e[3],!0),a=Lg(256),o=Bg("#cfd8dc","#b2bec4","rgba(72, 84, 90, 0.68)","rgba(248, 252, 254, 0.45)"),l=Ug(),c={...n,uPoolTime:{value:0},uWaterLevel:{value:st},uWetBandHeight:{value:.44},uCausticStrength:{value:.68},uWallBounceCaustic:{value:.32},uWaveSplashScale:{value:.2},uWaterAgitation:{value:1},uGrimeStrength:{value:0},uCausticColor:{value:new ze(8055007)},uKeyLightDir:{value:new N(-.35,.86,.25).normalize()},uHeightMistColor:{value:new ze(14214376)},uHeightMistStartY:{value:45},uHeightMistEndY:{value:145},uHeightMistStrength:{value:0},uFieldMap:{value:l.texture},uFieldCenter:{value:new me(l.centerX,l.centerZ)},uFieldSize:{value:new me(l.sizeX,l.sizeZ)}},h=new Bs({map:t.albedoMap,normalMap:t.normalMap,normalScale:new me(.85,.85),roughnessMap:t.roughnessMap,roughness:1,metalness:0,clearcoat:.97,clearcoatRoughness:.038,clearcoatNormalMap:t.normalMap,clearcoatNormalScale:new me(.55,.55),ior:1.54,vertexColors:!0});Ir(h,c,{invTileScale:1/2.4,tilesPerRepeat:6,pomDepthMeters:.0175,groutHalfFrac:.021,bevelFrac:.042,normalBoost:1.12,causticMultiplier:1,groutRgb:[142,150,154]});const u=new Bs({map:i.albedoMap,normalMap:i.normalMap,normalScale:new me(.8,.8),roughnessMap:i.roughnessMap,roughness:.98,metalness:.02,clearcoat:.95,clearcoatRoughness:.044,clearcoatNormalMap:i.normalMap,clearcoatNormalScale:new me(.5,.5),ior:1.54,vertexColors:!0});Ir(u,c,{invTileScale:1/1.6,tilesPerRepeat:8,pomDepthMeters:.0125,groutHalfFrac:.025,bevelFrac:.056,normalBoost:1.02,causticMultiplier:.88,groutRgb:[60,70,74]});const d=new Bs({map:s.albedoMap,normalMap:s.normalMap,normalScale:new me(.88,.88),roughnessMap:s.roughnessMap,roughness:.92,metalness:.04,clearcoat:.97,clearcoatRoughness:.036,clearcoatNormalMap:s.normalMap,clearcoatNormalScale:new me(.56,.56),ior:1.55,vertexColors:!0});Ir(d,c,{invTileScale:1/1.4,tilesPerRepeat:10,pomDepthMeters:.0095,groutHalfFrac:.028,bevelFrac:.064,normalBoost:1.08,causticMultiplier:.92,groutRgb:[18,38,58]});const p=new Bs({map:r.albedoMap,normalMap:r.normalMap,normalScale:new me(.95,.95),roughnessMap:r.roughnessMap,roughness:.28,metalness:0,clearcoat:.98,clearcoatRoughness:.042,ior:1.52,emissive:new ze(13822703),emissiveMap:r.albedoMap,emissiveIntensity:.45});Ir(p,c,{invTileScale:1/.88,tilesPerRepeat:4,pomDepthMeters:.0185,groutHalfFrac:.042,bevelFrac:.135,normalBoost:1.15,causticMultiplier:.35,groutRgb:[172,179,181],isGlassBlock:!0});const m=new Bi({color:new ze(15002864),roughness:.11,metalness:.96}),x=new Bi({color:new ze(5793132),roughness:.31,metalness:.89}),g=new Bi({map:a,roughness:.3,metalness:.89,color:new ze(14213862)}),f=new Bi({color:new ze(2042672),roughness:.54,metalness:.8}),A=new Bi({color:new ze(856598),roughness:.36,metalness:.48}),M=Fg(c.uPoolTime,c.uKeyLightDir),v=new Bi({color:new ze(14464108),roughness:.22,metalness:.91}),_=new Bs({map:o,roughness:.32,metalness:.08,clearcoat:.6,clearcoatRoughness:.14});return{whiteTile:h,ceilingTile:h,accentTile:u,cobaltMosaicTile:d,glassBlock:p,chromeMetal:m,weatheredSteel:x,stainlessGrate:g,darkTrussMetal:f,cubeFrameMat:A,waterSheetMat:M,brushedBrass:v,paintedDoor:_,sharedUniforms:c,configureForLevel({tileTint:w,accentTint:T,wetBandHeight:E,causticStrength:S,wallBounceCaustic:y,waveAmplitude:b,waterAgitation:B=1,keyLightDir:R,grimeStrength:P,causticColor:I,glassGlowColor:F,glassGlowIntensity:z,heightMistColor:O,heightMistStartY:H,heightMistEndY:Q,heightMistStrength:oe,fieldData:ee}){h.color.setHex(w),u.color.setHex(T),p.emissive.setHex(F),p.emissiveIntensity=z,c.uWetBandHeight.value=E,c.uCausticStrength.value=S,c.uWallBounceCaustic.value=y,c.uWaveSplashScale.value=Math.max(0,b-.18),c.uWaterAgitation.value=B,R&&c.uKeyLightDir.value.copy(R).normalize(),c.uGrimeStrength.value=P,c.uCausticColor.value.copy(I),c.uHeightMistColor.value.setHex(O),c.uHeightMistStartY.value=H,c.uHeightMistEndY.value=Q,c.uHeightMistStrength.value=oe,c.uFieldMap.value=ee.texture,c.uFieldCenter.value.set(ee.centerX,ee.centerZ),c.uFieldSize.value.set(ee.sizeX,ee.sizeZ)},update(w){c.uPoolTime.value=w},dispose(){l.texture.dispose(),t.albedoMap.dispose(),t.normalMap.dispose(),t.roughnessMap.dispose(),i.albedoMap.dispose(),i.normalMap.dispose(),i.roughnessMap.dispose(),s.albedoMap.dispose(),s.normalMap.dispose(),s.roughnessMap.dispose(),r.albedoMap.dispose(),r.normalMap.dispose(),r.roughnessMap.dispose(),a.dispose(),o.dispose(),h.dispose(),u.dispose(),d.dispose(),p.dispose(),m.dispose(),x.dispose(),g.dispose(),f.dispose(),A.dispose(),M.dispose(),v.dispose(),_.dispose()}}}const xc={0:{level:0,label:"L0 MIRROR-STILL",canonicalAmp:.016,ampMultiplier:.3,choppiness:.07,speedMultiplier:.54,turbulence:.08,capillaryStrength:.06,glintExponent:540,glintIntensity:.88},1:{level:1,label:"L1 GENTLE RIPPLES",canonicalAmp:.075,ampMultiplier:.84,choppiness:.22,speedMultiplier:.88,turbulence:.34,capillaryStrength:.32,glintExponent:390,glintIntensity:1.08},2:{level:2,label:"L2 ACTIVE SWELL",canonicalAmp:.195,ampMultiplier:1.04,choppiness:.38,speedMultiplier:1.05,turbulence:.68,capillaryStrength:.64,glintExponent:290,glintIntensity:1.28},3:{level:3,label:"L3 HEAVY CHOP",canonicalAmp:.33,ampMultiplier:1.32,choppiness:.54,speedMultiplier:1.24,turbulence:.96,capillaryStrength:1.02,glintExponent:215,glintIntensity:1.52}};function Gg(n){return n.agitationLevel!==void 0?n.agitationLevel:n.waveAmplitude<.06?0:n.waveAmplitude<.15?1:n.waveAmplitude<.235?2:3}function No(n,e,t,i,s=1,r=0){const a=se.clamp(t*e-.5,0,e-1),o=se.clamp(i*e-.5,0,e-1),l=Math.min(Math.floor(a),e-2),c=Math.min(Math.floor(o),e-2),h=(c*e+l)*s+r,u=h+e*s;return se.lerp(se.lerp(n[h],n[h+s],a-l),se.lerp(n[u],n[u+s],a-l),o-c)}class Hg{size=160;worldSpan=26;texture;curr;prev;next;texData;centerX=0;centerZ=0;simAccum=0;active=!1;shifted=!1;constructor(){const e=this.size*this.size;this.curr=new Float32Array(e),this.prev=new Float32Array(e),this.next=new Float32Array(e),this.texData=new Uint16Array(e*4);const t=_a.toHalfFloat(0),i=_a.toHalfFloat(1);for(let s=0;s<e;s++){const r=s*4;this.texData[r]=t,this.texData[r+1]=t,this.texData[r+2]=t,this.texData[r+3]=i}this.texture=new Ts(this.texData,this.size,this.size,Vt,Dn),this.texture.minFilter=At,this.texture.magFilter=At,this.texture.wrapS=vn,this.texture.wrapT=vn,this.texture.needsUpdate=!0}reset(e,t){this.simAccum=0,this.active=this.shifted=!1,this.curr.fill(0),this.prev.fill(0),this.next.fill(0),this.centerX=e,this.centerZ=t,this.uploadTexture()}heightAt(e,t){const i=(e-this.centerX)/this.worldSpan+.5,s=(t-this.centerZ)/this.worldSpan+.5,r=se.smoothstep(Math.min(i,1-i),.02,.14)*se.smoothstep(Math.min(s,1-s),.02,.14);return No(this.curr,this.size,i,s)*.085*r}recenter(e,t){const i=this.worldSpan/this.size,s=Math.round((e-this.centerX)/i),r=Math.round((t-this.centerZ)/i);if(s===0&&r===0)return;if(!this.active){this.centerX=e,this.centerZ=t;return}const a=this.size,o=l=>{const c=new Float32Array(a*a);for(let h=0;h<a;h++){const u=h+r;if(u<0||u>=a)continue;const d=h*a,p=u*a;for(let m=0;m<a;m++){const x=m+s;x<0||x>=a||(c[d+m]=l[p+x])}}return c};this.curr=o(this.curr),this.prev=o(this.prev),this.shifted=!0,this.centerX+=s*i,this.centerZ+=r*i}addImpulse(e,t,i,s=.44){const r=this.worldSpan/this.size,a=(e-this.centerX)/r+this.size*.5,o=(t-this.centerZ)/r+this.size*.5,l=Math.max(1.8,s/r),c=Math.ceil(l*2.4),h=Math.floor(a),u=Math.floor(o),d=this.size;for(let p=-c;p<=c;p++){const m=u+p;if(!(m<=1||m>=d-2))for(let x=-c;x<=c;x++){const g=h+x;if(g<=1||g>=d-2)continue;const f=(g-a)*(g-a)+(m-o)*(m-o),A=Math.exp(-f/(l*l*.85));if(A>.004){const M=m*d+g;this.active=!0,this.shifted=!0,this.curr[M]=Math.max(-1.8,Math.min(1.8,this.curr[M]-i*A*.68))}}}}step(e){if(!this.active)return;const t=1/60;this.simAccum=Math.min(this.simAccum+e,.05);const i=this.size,s=.24,r=.987;let a=!1;for(;this.simAccum>=t;){this.simAccum-=t,a=!0;for(let l=1;l<i-1;l++){const c=l*i,h=(l-1)*i,u=(l+1)*i;for(let d=1;d<i-1;d++){const p=c+d,m=this.curr[p-1]+this.curr[p+1]+this.curr[h+d]+this.curr[u+d]-4*this.curr[p];let x=(2*this.curr[p]-this.prev[p]+s*m)*r;const g=Math.min(d,l,i-1-d,i-1-l);g<10&&(x*=.84+g/10*.16),this.next[p]=Math.max(-2,Math.min(2,x))}}const o=this.prev;this.prev=this.curr,this.curr=this.next,this.next=o}(a||this.shifted)&&(this.uploadTexture(),this.shifted=!1)}uploadTexture(){const e=this.size,t=this.texData,i=this.curr,s=_a.toHalfFloat;for(let r=1;r<e-1;r++){const a=r*e,o=(r-1)*e,l=(r+1)*e;for(let c=1;c<e-1;c++){const h=a+c,u=i[h],d=(i[h+1]-i[h-1])*.5,p=(i[l+c]-i[o+c])*.5,m=h*4;t[m]=s(u),t[m+1]=s(d),t[m+2]=s(p)}}this.texture.needsUpdate=!0}dispose(){this.texture.dispose()}}const Oo=288;function kg(){const n=Oo,e=new Lt(1,1,n,n);e.rotateX(-Math.PI/2);const t=e.attributes.position;for(let i=0;i<t.count;i++){const s=t.getX(i)*2,r=t.getZ(i)*2,a=Math.abs(s),o=Math.abs(r),l=s*(.035+a*(.46+.505*a))*.5,c=r*(.035+o*(.46+.505*o))*.5;t.setX(i,l),t.setZ(i,c)}return t.needsUpdate=!0,e}const Lr=[[.866,.5,.92,2.35,.195],[-.866,.5,1.04,2.52,.175],[.258,-.966,1.18,2.74,.15],[-.5,-.866,1.38,2.98,.125],[.966,-.258,1.66,3.28,.1],[-.342,.94,1.98,3.62,.082],[.707,.707,2.42,4.02,.062],[-.94,-.342,2.92,4.45,.048]],mu=`
struct WaveEval {
  vec3 offset;
  vec2 slope;
  float crest;
  float filteredVariance;
};

WaveEval evaluateWaveSpectrumFiltered(
  vec2 worldXZ,
  float t,
  float amp,
  float chop,
  float spd,
  float turb,
  vec2 flowVel,
  float wallProximity,
  float pixelFootprint
) {
  vec2 p = worldXZ - flowVel * t * 0.48;
  float tt = t * spd;

  vec2 horizDisp = vec2(0.0);
  float heightSum = 0.0;
  vec2 gradSum = vec2(0.0);
  float lostVar = 0.0;

  float reboundBoost = 1.0 + wallProximity * (0.28 + turb * 0.42);
  float effAmp = amp * reboundBoost;

  vec2 dirs[8];
  dirs[0] = vec2(0.866, 0.500);
  dirs[1] = vec2(-0.866, 0.500);
  dirs[2] = vec2(0.258, -0.966);
  dirs[3] = vec2(-0.500, -0.866);
  dirs[4] = vec2(0.966, -0.258);
  dirs[5] = vec2(-0.342, 0.940);
  dirs[6] = vec2(0.707, 0.707);
  dirs[7] = vec2(-0.940, -0.342);

  float ks[8];
  ks[0] = 0.92; ks[1] = 1.04; ks[2] = 1.18; ks[3] = 1.38;
  ks[4] = 1.66; ks[5] = 1.98; ks[6] = 2.42; ks[7] = 2.92;

  float omegas[8];
  omegas[0] = 2.35; omegas[1] = 2.52; omegas[2] = 2.74; omegas[3] = 2.98;
  omegas[4] = 3.28; omegas[5] = 3.62; omegas[6] = 4.02; omegas[7] = 4.45;

  float weights[8];
  weights[0] = 0.195; weights[1] = 0.175; weights[2] = 0.150; weights[3] = 0.125;
  weights[4] = 0.100; weights[5] = 0.082; weights[6] = 0.062; weights[7] = 0.048;

  for (int i = 0; i < 8; i++) {
    float a = weights[i] * effAmp;
    float k = ks[i];
    vec2 d = dirs[i];

    // Nyquist screen-footprint band-limiting eliminates distant reflection zebra aliasing!
    float kFoot = k * pixelFootprint;
    float nyquist = 1.0 / (1.0 + kFoot * kFoot * 0.95);
    lostVar += (a * k) * (a * k) * (1.0 - nyquist * nyquist);

    float phase = dot(p, d) * k + tt * omegas[i] + float(i) * 1.67;
    float s = sin(phase);
    float c = cos(phase);

    float steep = chop * 0.48 / max(k * a * 6.0, 1.0);
    horizDisp -= d * (steep * a * c * nyquist);

    float hWave = a * (s + chop * 0.22 * (s * s - 0.5));
    float dhPhase = a * k * (c + chop * 0.44 * s * c) * nyquist;

    heightSum += hWave;
    gradSum += d * dhPhase;
  }

  float nyqMid = 1.0 / (1.0 + pixelFootprint * pixelFootprint * 4.8);

  vec2 c1 = p - vec2(4.2, -3.5);
  float r1 = length(mod(c1 + 9.0, 18.0) - 9.0) + 0.08;
  float env1 = exp(-r1 * 0.24);
  float ph1 = r1 * 2.55 - tt * 3.85;
  float spAmp1 = effAmp * 0.18 * env1 * (0.25 + 0.75 * turb);
  vec2 radDir1 = (mod(c1 + 9.0, 18.0) - 9.0) / r1;
  heightSum += sin(ph1) * spAmp1;
  gradSum += radDir1 * (cos(ph1) * 2.55 * spAmp1 * nyqMid);

  vec2 c2 = p - vec2(-6.5, 5.8);
  float r2 = length(mod(c2 + 11.0, 22.0) - 11.0) + 0.08;
  float env2 = exp(-r2 * 0.20);
  float ph2 = r2 * 2.15 - tt * 3.42 + 2.1;
  float spAmp2 = effAmp * 0.16 * env2 * (0.25 + 0.75 * turb);
  vec2 radDir2 = (mod(c2 + 11.0, 22.0) - 11.0) / r2;
  heightSum += sin(ph2) * spAmp2;
  gradSum += radDir2 * (cos(ph2) * 2.15 * spAmp2 * nyqMid);

  float standA = sin(p.x * 1.48 - tt * 2.65) * cos(p.y * 1.42 + tt * 2.48);
  float standAmp = effAmp * (0.08 + wallProximity * 0.26) * (0.3 + 0.7 * turb);
  heightSum += standA * standAmp;
  gradSum.x += 1.48 * cos(p.x * 1.48 - tt * 2.65) * cos(p.y * 1.42 + tt * 2.48) * standAmp * nyqMid;
  gradSum.y -= 1.42 * sin(p.x * 1.48 - tt * 2.65) * sin(p.y * 1.42 + tt * 2.48) * standAmp * nyqMid;

  WaveEval res;
  res.offset = vec3(horizDisp.x, heightSum, horizDisp.y);
  res.slope = gradSum;
  float maxPossible = max(0.04, effAmp * 0.92);
  res.crest = clamp(heightSum / maxPossible * 0.5 + 0.5, 0.0, 1.0);
  res.filteredVariance = lostVar;
  return res;
}
`,zo=`
#ifdef CONTACT_PASS
uniform vec3 uContactGrid;
#endif
uniform float uTime;
uniform float uWaveAmp;
uniform float uChoppiness;
uniform float uWaveSpeed;
uniform float uTurbulence;
uniform float uDepthWaveDamping;
uniform vec2 uFlowVel;
uniform vec2 uSimCenter;
uniform float uSimSpan;
uniform sampler2D tWaveSim;
uniform sampler2D uFieldMap;
uniform vec2 uFieldCenter;
uniform vec2 uFieldSize;

varying vec3 vWorldPos;
varying vec3 vUndisplacedWorldPos;
varying vec4 vScreenClip;

${mu}

void main() {
  vec4 baseWp = modelMatrix * vec4(position, 1.0);
  vUndisplacedWorldPos = baseWp.xyz;

  vec2 fieldUV = (baseWp.xz - uFieldCenter) / max(uFieldSize, vec2(1.0)) + 0.5;
  vec4 field = texture2D(uFieldMap, clamp(fieldUV, 0.002, 0.998));

  float wallProx = smoothstep(0.05, 0.45, field.r) * (1.0 - smoothstep(0.55, 0.98, field.r));
  float depthAtten = mix(1.0, mix(0.42, 1.0, smoothstep(0.04, 0.24, field.a)), uDepthWaveDamping);
  float localAmp = uWaveAmp * depthAtten;

  WaveEval wv = evaluateWaveSpectrumFiltered(
    baseWp.xz,
    uTime,
    localAmp,
    uChoppiness,
    uWaveSpeed,
    uTurbulence,
    uFlowVel,
    wallProx,
    0.0
  );

  vec2 simUv = (baseWp.xz - uSimCenter) / uSimSpan + 0.5;
  float simH = 0.0;
  if (simUv.x > 0.02 && simUv.x < 0.98 && simUv.y > 0.02 && simUv.y < 0.98) {
    float edgeFade = smoothstep(0.02, 0.14, simUv.x) * (1.0 - smoothstep(0.86, 0.98, simUv.x))
                   * smoothstep(0.02, 0.14, simUv.y) * (1.0 - smoothstep(0.86, 0.98, simUv.y));
    simH = texture2D(tWaveSim, simUv).r * 0.085 * edgeFade;
  }

  vec4 displacedWp = vec4(
    baseWp.x + wv.offset.x,
    baseWp.y + wv.offset.y + simH,
    baseWp.z + wv.offset.z,
    1.0
  );

  vWorldPos = displacedWp.xyz;
  #ifdef CONTACT_PASS
  gl_Position = vec4((displacedWp.xz - uContactGrid.xy) * (2.0 * uContactGrid.z), 0., 1.);
  #else
  vec4 clipPos = projectionMatrix * viewMatrix * displacedWp;
  vScreenClip = clipPos;
  gl_Position = clipPos;
  #endif
}
`,Vg=`
uniform sampler2D uPreviousContact;
uniform vec2 uGridShift;
uniform float uDrainTime;
varying vec3 vWorldPos;
void main() {
  vec2 uv = gl_FragCoord.xy / vec2(textureSize(uPreviousContact, 0)) + uGridShift;
  vec4 levels = vec4(vWorldPos.y);
  if (all(lessThan(abs(uv - .5), vec2(.5)))) {
    vec3 old = texture2D(uPreviousContact, uv).gba;
    levels.gba = max(levels.gba, old - uDrainTime * vec3(.145, .048, .014));
  }
  gl_FragColor = levels;
}
`;function Wg(n){const s=()=>new bt(256,256,{type:Dn,depthBuffer:!1});let r=s(),a=s();const o=new N,l={uContactMap:new be(null),uContactGrid:new be(o),uWetMirror:{value:null},uWetProjection:n.material.uniforms.uReflectionMatrix,uWetDetail:{value:0}},c=new me,h={...n.material.uniforms,uContactGrid:l.uContactGrid,uGridShift:{value:c},uPreviousContact:{value:r.texture},uDrainTime:{value:0}},u=new yt({uniforms:h,defines:{CONTACT_PASS:1},vertexShader:zo,fragmentShader:Vg,side:kt,depthTest:!1,depthWrite:!1}),d=new wt;d.setAttribute("position",n.geometry.getAttribute("position"));const p=n.geometry.index.array,m=[],x=Oo/2;for(let A=x-40;A<x+40;A++){const M=(A*Oo+x-40)*6;m.push(...p.subarray(M,M+480))}d.setIndex(m);const g=new Ne(d,u);g.frustumCulled=!1;let f=-1;return{contact:l,reset(){f=-1,o.z=0,l.uContactMap.value=null,l.uWetMirror.value=null,l.uWetDetail.value=0},update(A,M,v){const _=Math.round(M.position.x/.0625)*.0625,w=Math.round(M.position.z/.0625)*.0625,T=v-f;f<0||T<0||T>1?c.set(2,2):c.set((_-o.x)/16,(w-o.y)/16),o.set(_,w,1/16),h.uDrainTime.value=T,h.uPreviousContact.value=r.texture,g.position.copy(n.position),g.scale.copy(n.scale),A.setRenderTarget(a),A.render(g,M),[r,a]=[a,r],l.uContactMap.value=r.texture,f=v},dispose(){r.dispose(),a.dispose(),d.dispose(),u.dispose()}}}const Mc=`
precision highp float;

uniform float uTime;
uniform float uWaterLevel;
uniform float uNear;
uniform float uFar;
uniform vec3 uFogColor;
uniform float uFogDensity;
uniform vec3 uCameraPos;
uniform mat4 uReflectionMatrix;
uniform vec2 uReflTexelSize;
uniform vec2 uProjectionScale;

uniform vec2 uSimCenter;
uniform float uSimSpan;
uniform vec3 uFlashlightPos;
uniform vec3 uFlashlightDir;
uniform float uFlashlightIntensity;

uniform vec3 uAbsorption;
uniform vec3 uDeepColor;
uniform vec3 uShallowColor;
uniform vec3 uReflectionTint;
uniform float uWaveAmp;
uniform float uChoppiness;
uniform float uWaveSpeed;
uniform float uTurbulence;
uniform float uCapillaryStrength;
uniform float uGlintExponent;
uniform float uGlintIntensity;
uniform float uAgitationLevel;
uniform float uDepthWaveDamping;
uniform vec2 uFlowVel;
uniform vec3 uSunDir;
uniform vec3 uSunSpecColor;
uniform float uSpecularIntensity;

uniform sampler2D tWaveSim;
uniform sampler2D tReflection;
uniform sampler2D tRefraction;
uniform sampler2D tDepth;
uniform sampler2D uFieldMap;
uniform vec2 uFieldCenter;
uniform vec2 uFieldSize;

varying vec3 vWorldPos;
varying vec3 vUndisplacedWorldPos;
varying vec4 vScreenClip;

${mu}

float linearizeDepth(float depthSample) {
  float z = depthSample * 2.0 - 1.0;
  return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear));
}

vec2 computeCapillaryRippleNormals(vec2 p, float t, float strength, float pixelFootprint, out float outCapVar) {
  vec2 g = vec2(0.0);
  outCapVar = 0.0;
  if (strength <= 0.004) return g;

  vec2 rDirs[6];
  rDirs[0] = vec2(0.924, 0.383);
  rDirs[1] = vec2(-0.383, 0.924);
  rDirs[2] = vec2(-0.809, -0.588);
  rDirs[3] = vec2(0.588, -0.809);
  rDirs[4] = vec2(0.174, 0.985);
  rDirs[5] = vec2(-0.985, 0.174);

  float rKs[6];
  rKs[0] = 3.8; rKs[1] = 4.9; rKs[2] = 6.3;
  rKs[3] = 8.1; rKs[4] = 10.4; rKs[5] = 13.2;

  float rOm[6];
  rOm[0] = 4.2; rOm[1] = 4.9; rOm[2] = 5.7;
  rOm[3] = 6.6; rOm[4] = 7.6; rOm[5] = 8.8;

  float rW[6];
  rW[0] = 0.032; rW[1] = 0.026; rW[2] = 0.021;
  rW[3] = 0.016; rW[4] = 0.011; rW[5] = 0.008;

  for (int i = 0; i < 6; i++) {
    float k = rKs[i];
    float amp = rW[i] * strength;
    float kFoot = k * pixelFootprint;
    float nyquist = 1.0 / (1.0 + kFoot * kFoot * 1.15);
    outCapVar += (amp * k) * (amp * k) * (1.0 - nyquist * nyquist);
    if (nyquist > 0.015) {
      float ph = dot(p, rDirs[i]) * k + t * rOm[i] + float(i) * 2.17;
      float s = sin(ph);
      float c = cos(ph);
      g += rDirs[i] * (amp * k * (c + 0.26 * s * c) * nyquist);
    }
  }
  return g;
}

void main() {
  vec3 viewVec = uCameraPos - vWorldPos;
  float viewDist = length(viewVec);
  vec3 V = viewVec / max(viewDist, 0.0001);

  // Screen-space footprint in meters/pixel prevents distant wave normal aliasing!
  vec2 dPdx = dFdx(vUndisplacedWorldPos.xz);
  vec2 dPdy = dFdy(vUndisplacedWorldPos.xz);
  float pixelFootprint = max(length(dPdx), length(dPdy));

  vec2 fieldUV = (vUndisplacedWorldPos.xz - uFieldCenter) / max(uFieldSize, vec2(1.0)) + 0.5;
  vec4 field = texture2D(uFieldMap, clamp(fieldUV, 0.002, 0.998));
  float wallProx = smoothstep(0.04, 0.42, field.r) * (1.0 - smoothstep(0.56, 0.98, field.r));
  float depthAtten = mix(1.0, mix(0.42, 1.0, smoothstep(0.04, 0.24, field.a)), uDepthWaveDamping);
  float localAmp = uWaveAmp * depthAtten;

  WaveEval wv = evaluateWaveSpectrumFiltered(
    vUndisplacedWorldPos.xz,
    uTime,
    localAmp,
    uChoppiness,
    uWaveSpeed,
    uTurbulence,
    uFlowVel,
    wallProx,
    pixelFootprint
  );

  float capStrength = clamp(uCapillaryStrength * (0.72 + wallProx * 0.38), 0.02, 1.35);
  float capVar = 0.0;
  vec2 capRipples = computeCapillaryRippleNormals(
    vUndisplacedWorldPos.xz - uFlowVel * (uTime * 0.62),
    uTime * uWaveSpeed,
    capStrength,
    pixelFootprint,
    capVar
  );
  vec2 totalSlope = wv.slope + capRipples;

  vec2 simUv = (vUndisplacedWorldPos.xz - uSimCenter) / uSimSpan + 0.5;
  if (simUv.x > 0.02 && simUv.x < 0.98 && simUv.y > 0.02 && simUv.y < 0.98) {
    float edgeFade = smoothstep(0.02, 0.14, simUv.x) * (1.0 - smoothstep(0.86, 0.98, simUv.x))
                   * smoothstep(0.02, 0.14, simUv.y) * (1.0 - smoothstep(0.86, 0.98, simUv.y));
    vec3 simSample = texture2D(tWaveSim, simUv).rgb;
    totalSlope += simSample.gb * 1.55 * edgeFade;
  }

  vec3 N = normalize(vec3(-totalSlope.x, 1.0, -totalSlope.y));
  bool fromBelow = !gl_FrontFacing;

  vec2 screenUV = (vScreenClip.xy / vScreenClip.w) * 0.5 + 0.5;

  if (fromBelow) {
    vec3 Ndown = -N;
    float cosTheta = clamp(dot(Ndown, V), 0.0, 1.0);
    // Snell's optical window from underwater looking up (IOR 1.333 -> critical angle ~48.6 deg, cos ~ 0.661)
    float snellWindow = smoothstep(0.55, 0.74, cosTheta);

    vec2 refrUV = clamp(screenUV + N.xz * (0.055 + uAgitationLevel * 0.015), vec2(0.002), vec2(0.998));
    vec3 aboveColor = texture2D(tRefraction, refrUV).rgb;
    // Trace the underside into the existing scene capture. Reproject once
    // at the sampled depth to keep nearby wall reflections attached.
    vec3 origin = (viewMatrix * vec4(vWorldPos, 1.)).xyz;
    vec3 ray = mat3(viewMatrix) * reflect(-V, Ndown);
    vec3 hit = origin + ray * 3.;
    vec2 uv = .5 + .5 * uProjectionScale * hit.xy / max(.01, -hit.z);
    float depth = linearizeDepth(texture2D(tDepth, clamp(uv, .001, .999)).r);
    float travel = clamp((depth + origin.z) / max(.02, -ray.z), .04, 18.);
    hit = origin + ray * travel;
    uv = .5 + .5 * uProjectionScale * hit.xy / max(.01, -hit.z);
    float inside = 1. - smoothstep(.38, .5, max(abs(uv.x - .5), abs(uv.y - .5)));
    float confidence = inside * smoothstep(.02, .32, -ray.z) * smoothstep(.0, .13, travel);
    vec3 reflected = texture2D(tRefraction, clamp(uv, .001, .999)).rgb;
    vec3 volume = uDeepColor * 1.3 + uShallowColor * .115;
    vec3 attenuation = exp(-uAbsorption * (.12 + .32 * travel));
    vec3 tirColor = mix(volume, min(reflected, vec3(1.6)), attenuation * confidence);
    vec3 col = mix(tirColor, aboveColor * vec3(0.86, 0.99, 1.03) * 1.16, snellWindow);

    // Pure optical Snell rim dispersion (cyan/aqua, zero white foam!)
    float rim = smoothstep(0.52, 0.66, cosTheta) * (1.0 - smoothstep(0.66, 0.82, cosTheta));
    col += uShallowColor * .22 * rim;

    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * viewDist * viewDist);
    col = mix(col, uFogColor, clamp(fogFactor, 0.0, 1.0));
    gl_FragColor = vec4(col, 1.0);
    return;
  }

  // Prevent back-facing wave normals at steep grazing angles from inverting Fresnel or sampling below horizon
  float rawNdotV = dot(N, V);
  if (rawNdotV < 0.03) {
    N = normalize(N + V * (0.035 - rawNdotV));
  }

  float waterLinearDepth = linearizeDepth(gl_FragCoord.z);
  float rawSceneDepth = texture2D(tDepth, clamp(screenUV, 0.001, 0.999)).r;
  float sceneLinearDepth = linearizeDepth(rawSceneDepth);
  float rayWaterDist = max(0.0, sceneLinearDepth - waterLinearDepth);
  // Surface tension turns the last millimetres toward the wall. Fade the
  // curvature with distance to keep subpixel contact edges stable.
  float contact = (1. - smoothstep(.0, .018, rayWaterDist * viewDist / max(.01, waterLinearDepth)))
                * (1. - smoothstep(1.2, 5., viewDist));
  N = normalize(N + vec3(V.x, .12, V.z) * (.31 * contact * contact));

  float edgeFade = smoothstep(0.0, 0.055, screenUV.x) * (1.0 - smoothstep(0.945, 1.0, screenUV.x))
                 * smoothstep(0.0, 0.055, screenUV.y) * (1.0 - smoothstep(0.945, 1.0, screenUV.y));
  float shallowDamp = clamp(rayWaterDist * 1.65, 0.0, 1.0) * (1. - contact);
  float distortScale = (0.068 + uChoppiness * 0.038) / (1.0 + viewDist * 0.018);
  vec2 distort = N.xz * distortScale * shallowDamp * edgeFade;
  vec2 refrUV = clamp(screenUV + distort, vec2(0.002), vec2(0.998));

  float refrRawDepth = texture2D(tDepth, refrUV).r;
  float refrLinearDepth = linearizeDepth(refrRawDepth);
  if (refrLinearDepth < waterLinearDepth + 0.012) {
    refrUV = clamp(screenUV, vec2(0.002), vec2(0.998));
    refrLinearDepth = sceneLinearDepth;
  }

  float effectiveDist = max(0.0, refrLinearDepth - waterLinearDepth);
  float effVertDepth = effectiveDist * max(0.32, abs(V.y));

  // Subtle physical chromatic refraction dispersion on crystal-clear submerged tiles
  vec2 dispOff = N.xz * (0.0022 + uAgitationLevel * 0.0006) * shallowDamp * edgeFade;
  vec3 underwaterScene = vec3(
    texture2D(tRefraction, clamp(refrUV + dispOff, 0.002, 0.998)).r,
    texture2D(tRefraction, refrUV).g,
    texture2D(tRefraction, clamp(refrUV - dispOff, 0.002, 0.998)).b
  );

  // True Beer-Lambert optical depth absorption: shallow steps stay 100% crystal-clear; deep basins shift to rich turquoise/teal
  float abyssDrop = smoothstep(1.15, 4.8, effVertDepth);
  vec3 transmittance = exp(-effVertDepth * uAbsorption * mix(0.96, 1.92, abyssDrop));
  vec3 waterBodyColor = mix(uShallowColor, uDeepColor, smoothstep(0.35, 3.6, effVertDepth));

  // Pure internal turquoise/emerald wave-crest subsurface transmission (strictly ZERO white/milky tint!)
  float sssCrest = pow(clamp(wv.crest, 0.0, 1.0), 2.3) * clamp(1.0 - V.y, 0.12, 1.0) * (1.0 - abyssDrop * 0.55);
  waterBodyColor += mix(uDeepColor, uShallowColor, 0.58) * (sssCrest * (0.14 + uAgitationLevel * 0.06));

  float clarity = clamp(max(transmittance.g, transmittance.b) * 0.995, 0.0, 1.0);
  vec3 refractedColor = mix(waterBodyColor, underwaterScene * transmittance, clarity);
  refractedColor += uShallowColor * (1.0 - transmittance) * 0.085;

  // Slope-variance-driven anisotropic planar reflection sampling (crystal mirror on L0, glossy elongated reflections on L2-L3!)
  float totalMicroVar = wv.filteredVariance + capVar;
  float microRough = sqrt(clamp(totalMicroVar * 0.65, 0.0, 0.18));

  // Project the reflected direction, not a displaced crest flattened to y=0.
  // The latter sends near-camera samples outside the mirror at the bottom edge.
  vec3 reflectedRay = reflect(-V, N);
  vec4 rayClip = uReflectionMatrix * vec4(reflectedRay, 0.0);
  vec2 mirror = vec2(screenUV.x, 1.0 - screenUV.y);
  vec2 bent = 0.5 + 0.5 * rayClip.xy / max(rayClip.w, 0.15);
  vec2 distortion = (bent - mirror) * (0.47 / (1.0 + viewDist * 0.025));
  vec2 room = mix(mirror, 1.0 - mirror, step(vec2(0.), distortion));
  vec2 sampleReflUV = mirror + distortion * room / (room + abs(distortion) + 0.001);
  sampleReflUV = clamp(sampleReflUV, vec2(0.003), vec2(0.997));

  float slopeMag = length(N.xz);
  float blurPixels = clamp((slopeMag * 1.1 + microRough * 7.5) * (0.5 + viewDist * 0.014), 0.25, 6.5);
  vec2 offX = vec2(uReflTexelSize.x * blurPixels, 0.0);
  // Perspective foreshortening elongates water reflections vertically on screen
  vec2 offY = vec2(0.0, uReflTexelSize.y * blurPixels * 1.85);

  vec3 reflCenter = texture2D(tReflection, sampleReflUV).rgb;
  vec3 reflFiltered = (
    reflCenter * 3.0 +
    texture2D(tReflection, clamp(sampleReflUV + offX, vec2(0.003), vec2(0.997))).rgb * 1.2 +
    texture2D(tReflection, clamp(sampleReflUV - offX, vec2(0.003), vec2(0.997))).rgb * 1.2 +
    texture2D(tReflection, clamp(sampleReflUV + offY, vec2(0.003), vec2(0.997))).rgb * 1.5 +
    texture2D(tReflection, clamp(sampleReflUV - offY, vec2(0.003), vec2(0.997))).rgb * 1.5 +
    texture2D(tReflection, clamp(sampleReflUV + offY * 2.1, vec2(0.003), vec2(0.997))).rgb * 0.8 +
    texture2D(tReflection, clamp(sampleReflUV - offY * 2.1, vec2(0.003), vec2(0.997))).rgb * 0.8
  ) / 10.0;

  float filterBlend = clamp(slopeMag * 0.65 + microRough * 3.2, 0.0, 0.88);
  vec3 reflectionColor = mix(reflCenter, reflFiltered, filterBlend) * uReflectionTint;

  // Roll off broad luminaire reflections independently of direct pinpoint glints.
  float reflPeak = max(reflectionColor.r, max(reflectionColor.g, reflectionColor.b));
  if (reflPeak > 0.78) {
    reflectionColor *= (0.78 + 0.65 * (1.0 - exp(-(reflPeak - 0.78)))) / reflPeak;
  }
  reflectionColor *= mix(vec3(1.), vec3(.68, .89, .96), abyssDrop);

  // Physical Schlick dielectric water Fresnel (IOR = 1.333 -> F0 = 0.0204) with micro-roughness horizon conservation
  float NdotV = clamp(dot(N, V), 0.0, 1.0);
  const float F0 = 0.0204;
  float maxF90 = clamp(0.985 - microRough * 0.85, 0.68, 0.985);
  float fresnel = F0 + (maxF90 - F0) * pow(1.0 - NdotV, 5.0);

  vec3 surfaceColor = mix(refractedColor, reflectionColor, fresnel);

  // Crisp optical sun / skylight / LED sparkle glints (pure reflection highlight, ZERO white foam!)
  if (uSpecularIntensity > 0.01) {
    vec3 Lsun = normalize(uSunDir);
    vec3 Hsun = normalize(Lsun + V);
    float NdotH = max(dot(N, Hsun), 0.0);
    float effExp = max(48.0, uGlintExponent / (1.0 + microRough * 5.5));
    float specPinpoint = pow(NdotH, effExp) * (1.55 * uGlintIntensity);
    float specGlaze = pow(NdotH, 42.0) * (0.12 + uAgitationLevel * 0.035);

    // Overhead skylight/LED zenith sparkle on angled wave facets
    vec3 Hzen = normalize(vec3(0.0, 1.0, 0.0) + V);
    float zenSparkle = pow(max(dot(N, Hzen), 0.0), max(64.0, effExp * 0.55)) * (0.28 * uGlintIntensity * clamp(slopeMag * 2.4, 0.0, 1.0));

    surfaceColor += uSunSpecColor * (specPinpoint + specGlaze + zenSparkle) * uSpecularIntensity;
  }

  if (uFlashlightIntensity > 0.01) {
    vec3 toLight = uFlashlightPos - vWorldPos;
    float lDist = length(toLight);
    vec3 L = toLight / max(lDist, 0.001);
    float cone = dot(-L, normalize(uFlashlightDir));
    float spot = smoothstep(0.79, 0.96, cone);
    float atten = 1.0 / (1.0 + lDist * lDist * 0.044);
    vec3 Hfl = normalize(L + V);
    float flSpec = pow(max(dot(N, Hfl), 0.0), 210.0) * spot * atten;
    float flScatter = spot * atten * 0.065;
    surfaceColor += vec3(0.80, 0.95, 0.99) * flSpec * 0.85 * uFlashlightIntensity;
    surfaceColor += (uShallowColor * 1.25 + vec3(0.01, 0.04, 0.05)) * flScatter * uFlashlightIntensity;
  }

  // Seamless exponential height/distance fog integration
  float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * viewDist * viewDist);
  surfaceColor = mix(surfaceColor, uFogColor, clamp(fogFactor, 0.0, 1.0));

  // Refraction already contains the transmitted scene. Alpha blending would
  // leak unattenuated lighting from the bottom through deep water.
  gl_FragColor = vec4(surfaceColor, 1.0);
}
`;function Yg(n,e,t,i){const s=(Z,j)=>({reflW:Math.max(512,Math.floor(Z*.72)),reflH:Math.max(512,Math.floor(j*.72)),refrW:Math.max(512,Math.floor(Z*.8)),refrH:Math.max(512,Math.floor(j*.8))}),r=s(n,e),a=new bt(r.reflW,r.reflH,{minFilter:At,magFilter:At,format:Vt,type:Dn,depthBuffer:!0}),o=new ms(r.refrW,r.refrH);o.type=Mi,o.format=Ni;const l=new bt(r.refrW,r.refrH,{minFilter:At,magFilter:At,format:Vt,type:Dn,depthBuffer:!0,depthTexture:o}),c=new Hg;let h=null,u=1,d=null,p=.14,m=.28,x=1,g=.5,f=0,A=0,M=0,v=!0,_=[0,0],w=[680,680],T=0,E=null;const S=new Ts(new Uint8Array([255,180,255,128]),1,1,Vt);S.needsUpdate=!0;const y=new jt,b=new ot,B=new jn(new N(0,1,0),-st+.05),R={uTime:{value:0},uWaterLevel:{value:st},uNear:{value:.1},uFar:{value:1200},uFogColor:{value:t.clone()},uFogDensity:{value:i},uCameraPos:{value:new N},uReflectionMatrix:{value:b},uReflTexelSize:{value:new me(1/r.reflW,1/r.reflH)},uProjectionScale:{value:new me},uSimCenter:{value:new me(0,0)},uSimSpan:{value:c.worldSpan},uFlashlightPos:{value:new N},uFlashlightDir:{value:new N(0,0,-1)},uFlashlightIntensity:{value:0},uAbsorption:{value:new N(.6,.13,.14)},uDeepColor:{value:new N(.02,.22,.24)},uShallowColor:{value:new N(.08,.54,.52)},uReflectionTint:{value:new N(.96,.98,1)},uWaveAmp:{value:p},uChoppiness:{value:m},uWaveSpeed:{value:x},uTurbulence:{value:g},uCapillaryStrength:{value:.34},uGlintExponent:{value:360},uGlintIntensity:{value:1.08},uAgitationLevel:{value:1},uDepthWaveDamping:{value:f},uFlowVel:{value:new me(0,0)},uSunDir:{value:new N(.4,.85,-.3)},uSunSpecColor:{value:new N(1,.95,.82)},uSpecularIntensity:{value:1},tWaveSim:{value:c.texture},tReflection:{value:a.texture},tRefraction:{value:l.texture},tDepth:{value:o},uFieldMap:{value:S},uFieldCenter:{value:new me(0,0)},uFieldSize:{value:new me(400,400)}},P=new yt({vertexShader:zo,fragmentShader:Mc,uniforms:R,side:kt,depthWrite:!0}),I=kg(),F=new Ne(I,P),z=Wg(F);F.position.set(0,st,0),F.scale.set(680,1,680),F.renderOrder=2,F.frustumCulled=!1;const O=a.clone(),H=new yt({vertexShader:zo,fragmentShader:Mc,uniforms:{...R,tReflection:{value:O.texture},uWaveAmp:{value:0},uFieldMap:{value:S}}}),Q=new Ne(new Lt(1,1,80,112).rotateX(-Math.PI/2),H);Q.visible=!1,Q.renderOrder=2;const oe=new ea,ee=new ot,ve=.22,W=new N,Y=new N,he=new N,de=new N,De=new N,Ae=new N,Ce=new ot,He=[],le=[],$=()=>{const Z=d??u,j=xc[Z];d!==null?(p=j.canonicalAmp,m=j.choppiness,x=(h?.waveSpeed??.95)*j.speedMultiplier,g=j.turbulence):h&&(p=h.waveAmplitude*j.ampMultiplier,m=se.lerp(h.choppiness,j.choppiness,.55),x=h.waveSpeed*j.speedMultiplier,g=se.lerp(h.turbulence??j.turbulence,j.turbulence,.65)),R.uWaveAmp.value=p,R.uChoppiness.value=m,R.uWaveSpeed.value=x,R.uTurbulence.value=g,R.uCapillaryStrength.value=j.capillaryStrength,R.uGlintExponent.value=j.glintExponent,R.uGlintIntensity.value=j.glintIntensity,R.uAgitationLevel.value=Z},U=(Z,j,ue,Me=st)=>{const Fe=h?.upperBath,ye=Fe&&Me>=Fe.floorY-.05&&Math.abs(Z-Fe.x)<=Fe.width/2&&Math.abs(j-Fe.z)<=Fe.length/2;let L=0,D=1;if(ye)D=ve;else if(E?.gridRes&&E.gridRes>1){const Dt=E,Tt=E.gridRes,Zt=se.clamp((Z-Dt.centerX)/Dt.sizeX+.5,.002,.998),nn=se.clamp((j-Dt.centerZ)/Dt.sizeZ+.5,.002,.998),cn=Dt.texture.image.data,sn=No(cn,Tt,Zt,nn,4,0)/255,rn=No(cn,Tt,Zt,nn,4,3)/255;L=se.smoothstep(sn,.05,.45)*(1-se.smoothstep(sn,.55,.98)),D-=f*.58*(1-se.smoothstep(rn,.04,.24))}const q=p*D*(1+L*(.28+g*.42)),re=ue*x;let ce=Z-A*ue*.48,ae=j-M*ue*.48,Re=0,ne=0;for(let Dt=0;Dt<Lr.length;Dt++){const[Tt,Zt,nn,cn,sn]=Lr[Dt],rn=sn*q,xn=rn*m*.48/Math.max(nn*rn*6,1)*Math.cos((ce*Tt+ae*Zt)*nn+re*cn+Dt*1.67);Re+=Tt*xn,ne+=Zt*xn}ce+=Re,ae+=ne;let te=0,Le=A,pe=M,Pe=0,Ve=0;for(let Dt=0;Dt<Lr.length;Dt++){const[Tt,Zt,nn,cn,sn]=Lr[Dt],rn=sn*q,xn=(ce*Tt+ae*Zt)*nn+re*cn+Dt*1.67,Vn=Math.sin(xn),oi=Math.cos(xn);te+=rn*(Vn+m*.22*(Vn*Vn-.5));const K=rn*nn*(oi+m*.44*Vn*oi);Pe+=Tt*K,Ve+=Zt*K;const we=rn*cn*x*.85*oi;Le-=Tt*we,pe-=Zt*we}const Qe=ce-4.2-18*Math.round((ce-4.2)/18),Oe=ae+3.5-18*Math.round((ae+3.5)/18),Ke=ce+6.5-22*Math.round((ce+6.5)/22),ge=ae-5.8-22*Math.round((ae-5.8)/22),Ze=Math.hypot(Qe,Oe)+.08,k=Math.hypot(Ke,ge)+.08,Se=Ze*2.55-re*3.85,ie=k*2.15-re*3.42+2.1,fe=q*(.25+.75*g),Ie=fe*.18*Math.exp(-Ze*.24),Ee=fe*.16*Math.exp(-k*.2);te+=Ie*Math.sin(Se)+Ee*Math.sin(ie);const We=Ie*2.55*Math.cos(Se)/Ze,rt=Ee*2.15*Math.cos(ie)/k;Pe+=Qe*We+Ke*rt,Ve+=Oe*We+ge*rt;const gt=q*(.08+L*.26)*(.3+.7*g),Je=Math.sin(ce*1.48-re*2.65),St=Math.cos(ce*1.48-re*2.65),vt=Math.sin(ae*1.42+re*2.48),ln=Math.cos(ae*1.42+re*2.48);return te+=Je*ln*gt,Pe+=1.48*St*ln*gt,Ve-=1.42*Je*vt*gt,{surfaceY:ye?Fe.surfaceY:st,height:(ye?Fe.surfaceY:st)+te+c.heightAt(Z+Re,j+ne),surgeVx:Le,surgeVz:pe,slopeX:Pe,slopeZ:Ve,agitation:d??u}};return{mesh:F,bathMesh:Q,material:P,contact:z.contact,applyStyle(Z,j,ue,Me){h=Z;const Fe=Z.upperBath;Q.visible=!1,Fe&&(Q.position.set(Fe.x,Fe.surfaceY,Fe.z),Q.scale.set(Fe.width+.12,1,Fe.length+.12),Q.updateMatrixWorld()),E=j,u=Gg(Z),R.uAbsorption.value.set(...Z.absorption),R.uDeepColor.value.set(...Z.deepColor),R.uShallowColor.value.set(...Z.shallowColor),R.uReflectionTint.value.set(...Z.reflectionTint),f=Z.depthWaveDamping??0,R.uDepthWaveDamping.value=f,A=Z.flowVelocity?.[0]??0,M=Z.flowVelocity?.[1]??0,R.uFlowVel.value.set(A,M),R.uSunDir.value.set(...Z.sunDirection).normalize(),R.uSunSpecColor.value.set(...Z.sunSpecularColor),R.uSpecularIntensity.value=Z.specularIntensity??1,R.uFieldMap.value=j.texture,R.uFieldCenter.value.set(j.centerX,j.centerZ),R.uFieldSize.value.set(j.sizeX,j.sizeZ),$(),_=[Z.planeCenter[0],Z.planeCenter[1]],w=[Math.max(240,Z.planeSize[0]),Math.max(240,Z.planeSize[1])],v=w[0]>=360||w[1]>=360,F.position.set(ue,st,Me),F.scale.set(Math.max(w[0],560),1,Math.max(w[1],560)),c.reset(ue,Me),z.reset(),R.uSimCenter.value.set(c.centerX,c.centerZ)},setAgitationOverride(Z){d=Z,$()},getAgitationLevel(){return d??u},getAgitationLabel(){return xc[d??u].label},sampleWaveHeight(Z,j,ue){return U(Z,j,ue).height},sampleWavePhysics(Z,j,ue,Me){return U(Z,j,ue,Me)},addRipple(Z,j,ue=.9,Me=.44){c.addImpulse(Z,j,ue,Me)},update(Z,j,ue,Me,Fe,ye,L,D,q,re,ce){v?F.position.set(Math.round(ue.position.x/.0625)*.0625,st,Math.round(ue.position.z/.0625)*.0625):F.position.set(se.clamp(ue.position.x,_[0]-120,_[0]+120),st,se.clamp(ue.position.z,_[1]-120,_[1]+120)),c.recenter(ye.x,ye.z);const ae=Math.hypot(L.x,L.z);D>.1&&ae>.18&&(T+=Me*(2.6+ae*2.2),T>=.28&&(T=0,c.addImpulse(ye.x,ye.z,Math.min(1,.28+ae*.18),.44))),c.step(Me),R.uTime.value=Fe,R.uNear.value=ue.near,R.uFar.value=ue.far,R.uCameraPos.value.copy(ue.position),R.uProjectionScale.value.set(ue.projectionMatrix.elements[0],ue.projectionMatrix.elements[5]),R.uSimCenter.value.set(c.centerX,c.centerZ),R.uFlashlightPos.value.copy(q),R.uFlashlightDir.value.copy(re),R.uFlashlightIntensity.value=ce,j.fog instanceof na&&(R.uFogColor.value.copy(j.fog.color),R.uFogDensity.value=j.fog.density);const Re=Z.getRenderTarget(),ne=Z.xr.enabled,te=Z.shadowMap.autoUpdate;He.length=0;for(const Le of Z.clippingPlanes)He.push(Le);if(Z.xr.enabled=!1,Z.shadowMap.autoUpdate=!1,F.visible=!1,Q.visible=!1,le.length=0,ue.position.y>st+.22){const Le=Math.max(ue.position.y,st)+2.5;for(const pe of j.children)if(pe instanceof Nn)for(const Pe of pe.children){const Ve=Pe.userData?.worldMinY;Pe.visible&&typeof Ve=="number"&&Ve>Le&&(Pe.visible=!1,le.push(Pe))}}Z.clippingPlanes=[],z.contact.uWetMirror.value=null,z.contact.uWetDetail.value=0,z.update(Z,ue,Fe),Z.setRenderTarget(l),Z.clear(),Z.render(j,ue);for(let Le=0;Le<le.length;Le++)le[Le].visible=!0;if(le.length=0,ue.position.y>=st-Math.max(.3,p*1.65)){ue.updateMatrixWorld(),ue.matrixWorld.extractBasis(W,Y,he),y.fov=ue.fov,y.aspect=ue.aspect,y.near=ue.near,y.far=ue.far,y.updateProjectionMatrix(),y.position.set(ue.position.x,2*st-ue.position.y,ue.position.z),de.set(W.x,-W.y,W.z).normalize(),Ae.set(he.x,-he.y,he.z).normalize(),De.crossVectors(Ae,de).normalize(),Ce.makeBasis(de,De,Ae),y.quaternion.setFromRotationMatrix(Ce),y.updateMatrixWorld(!0),b.multiplyMatrices(y.projectionMatrix,y.matrixWorldInverse);const Le=Math.max(.14,p*1.18);B.constant=-st+Le,Z.clippingPlanes=[B],Z.setRenderTarget(a),Z.clear(),Z.render(j,y);const pe=h?.upperBath;pe&&ue.position.y>pe.surfaceY&&(ee.multiplyMatrices(ue.projectionMatrix,ue.matrixWorldInverse),oe.setFromProjectionMatrix(ee),oe.intersectsObject(Q)&&(y.position.y=2*pe.surfaceY-ue.position.y,y.updateMatrixWorld(!0),B.constant=-pe.surfaceY+.07,Z.setRenderTarget(O),Z.clear(),Z.render(j,y),H.uniforms.uWaveAmp.value=p*ve,Q.visible=!0)),z.contact.uWetMirror.value=a.texture,z.contact.uWetDetail.value=1}F.visible=!0,Z.clippingPlanes=He.slice(),Z.shadowMap.autoUpdate=te,Z.xr.enabled=ne,Z.setRenderTarget(Re)},resize(Z,j){const ue=s(Z,j);a.setSize(ue.reflW,ue.reflH),O.setSize(ue.reflW,ue.reflH),l.setSize(ue.refrW,ue.refrH),R.uReflTexelSize.value.set(1/ue.reflW,1/ue.reflH)},dispose(){S.dispose(),c.dispose(),z.dispose(),I.dispose(),P.dispose(),Q.geometry.dispose(),H.dispose(),O.dispose(),a.dispose(),l.dispose(),o.dispose()}}}const nt=.36,Ci=1.72,Br=1.54,Di=.38,Ac=1.56,Xg=16,Ga=.32;function Zg(n,e){let t=(n-e)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),t}class os{value=0;velocity=0;advance(e,t,i){const s=this.value-e,r=this.velocity+t*s,a=Math.exp(-t*i);return this.velocity=(this.velocity-t*r*i)*a,this.value=e+(s+r*i)*a,this.value}}class qg{camera;flashlight;flashlightTarget;position=new N;velocity=new N;colliders;cylinders;rings=[];ladders;currents;zones;callbacks;domElement;keys=new Set;isLocked=!1;isPlaying=!1;isDragLooking=!1;yaw=0;pitch=-.04;smoothedYawVel=0;smoothedPitchVel=0;head={lift:new os,sway:new os,pitch:new os,roll:new os,stair:new os,impact:new os};submergedTime=0;deepestEye=0;wetLensElapsed=0;wetPeak=0;stairBlend=0;lastStepAge=1/0;bobPhase=0;stepAccum=0;stepParity=1;swimStrokeAccum=0;swimPulse=0;strokeSide=1;ladderRungAccum=0;ladderCyclePhase=0;ladderStepCount=0;ladderMountElapsed=0;ladderDismountCooldown=0;ladderCamOffsetX=0;ladderCamOffsetY=0;ladderCamRoll=0;ladderCamPitch=0;mantling=!1;mantleElapsed=0;mantleDuration=.48;mantleFromLadder=!1;mantleStart=new N;mantleEnd=new N;activeLadder=null;nearLadder=!1;grounded=!1;wasInWater=!1;wetLensIntensity=0;motionState="dry";isUnderwater=!1;waterDepthAtFeet=0;flashlightOn=!1;flashlightBlend=0;forwardVec=new N;rightVec=new N;moveDir=new N;flashlightLagPos=new N;flashlightLagDir=new N(0,0,-1);desiredLookDir=new N;flTargetScratch=new N;boundKeyDown;boundKeyUp;boundMouseMove;boundMouseDown;boundMouseUp;boundPointerLockChange;constructor(e,t,i,s,r,a,o,l,c,h={},u=[]){this.camera=e,this.domElement=i,this.colliders=r,this.cylinders=a,this.rings=u,this.ladders=o,this.currents=l,this.zones=c,this.callbacks=h,this.position.copy(s),this.position.y+=.04,this.camera.position.set(this.position.x,this.position.y+Br,this.position.z),this.camera.rotation.order="YXZ",this.flashlight=new Fo(15136505,0,44,Math.PI*.25,.74,1.45),this.flashlight.visible=!0,this.flashlight.castShadow=!0,this.flashlight.shadow.mapSize.set(1024,1024),this.flashlight.shadow.bias=-45e-5,this.flashlight.shadow.normalBias=.03,this.flashlight.shadow.camera.near=.16,this.flashlight.shadow.camera.far=44,this.flashlightTarget=new Mt,t.add(this.flashlight,this.flashlightTarget),this.flashlight.target=this.flashlightTarget,this.flashlightLagPos.copy(this.camera.position),this.boundKeyDown=this.handleKeyDown.bind(this),this.boundKeyUp=this.handleKeyUp.bind(this),this.boundMouseMove=this.handleMouseMove.bind(this),this.boundMouseDown=this.handleMouseDown.bind(this),this.boundMouseUp=this.handleMouseUp.bind(this),this.boundPointerLockChange=this.handlePointerLockChange.bind(this),window.addEventListener("keydown",this.boundKeyDown),window.addEventListener("keyup",this.boundKeyUp),window.addEventListener("mousemove",this.boundMouseMove),this.domElement.addEventListener("mousedown",this.boundMouseDown),window.addEventListener("mouseup",this.boundMouseUp),document.addEventListener("pointerlockchange",this.boundPointerLockChange)}loadLevel(e,t,i,s,r,a,o,l,c=[]){this.colliders=e,this.cylinders=t,this.rings=c,this.ladders=i,this.currents=s,this.zones=r,this.position.copy(a),this.position.y+=.04,this.velocity.set(0,0,0),this.yaw=o,this.pitch=-.04,this.mantling=!1,this.activeLadder=null,this.nearLadder=!1,this.ladderMountElapsed=0,this.ladderDismountCooldown=0,this.ladderCamOffsetX=0,this.ladderCamOffsetY=0,this.ladderCamRoll=0,this.ladderCamPitch=0;for(const h of Object.values(this.head))h.value=h.velocity=0;this.smoothedYawVel=this.smoothedPitchVel=this.bobPhase=0,this.stairBlend=0,this.lastStepAge=1/0,this.ladderCyclePhase=this.ladderStepCount=this.swimPulse=0,this.submergedTime=this.deepestEye=this.wetPeak=this.wetLensElapsed=0,this.grounded=!1,this.wasInWater=!1,this.wetLensIntensity=0,this.stepAccum=0,this.stepParity=1,this.swimStrokeAccum=0,this.strokeSide=1,this.isUnderwater=!1,this.flashlightOn=l,this.flashlightBlend=l?1:0,this.camera.rotation.set(this.pitch,this.yaw,0,"YXZ"),this.camera.position.set(a.x,a.y+Br,a.z),this.flashlightLagPos.copy(this.camera.position),this.camera.getWorldDirection(this.flashlightLagDir)}setPlayingState(e){this.isPlaying!==e&&(this.isPlaying=e,e||(this.keys.clear(),this.isDragLooking=!1),this.callbacks.onPointerLockChange?.(this.isPlaying))}enterAndLock(){if(this.setPlayingState(!0),document.pointerLockElement!==this.domElement&&typeof this.domElement.requestPointerLock=="function")try{const e=this.domElement.requestPointerLock();e&&typeof e.catch=="function"&&e.catch(()=>{})}catch{}}get playing(){return this.isPlaying}get locked(){return this.isLocked}getFlashlightNormalizedIntensity(){return this.flashlightBlend}handlePointerLockChange(){const e=document.pointerLockElement===this.domElement,t=this.isLocked;this.isLocked=e,e?this.setPlayingState(!0):t&&this.setPlayingState(!1)}handleMouseDown(e){e.button===0&&this.isPlaying&&!this.isLocked&&(this.isDragLooking=!0)}handleMouseUp(){this.isDragLooking=!1}handleKeyDown(e){const t=e.code;(t==="Space"||t==="ArrowUp"||t==="ArrowDown"||t==="ArrowLeft"||t==="ArrowRight")&&this.isPlaying&&e.preventDefault(),this.keys.add(t),t==="KeyF"&&this.isPlaying&&!e.repeat&&(this.flashlightOn=!this.flashlightOn,this.callbacks.onFlashlightToggle?.(this.flashlightOn))}handleKeyUp(e){this.keys.delete(e.code)}handleMouseMove(e){if(!this.isLocked&&!this.isDragLooking)return;const t=.00205,i=Math.max(-120,Math.min(120,e.movementX)),s=Math.max(-120,Math.min(120,e.movementY));this.yaw-=i*t,this.pitch=Math.max(-1.46,Math.min(1.46,this.pitch-s*t)),this.smoothedYawVel=se.clamp(this.smoothedYawVel+i*.00125,-.085,.085),this.smoothedPitchVel=se.clamp(this.smoothedPitchVel+s*55e-5,-.04,.04)}overlapsBox(e,t,i){const s=e-nt,r=e+nt,a=t+.02,o=t+Ci,l=i-nt,c=i+nt;for(let h=0;h<this.colliders.length;h++){const u=this.colliders[h];if(r>u.minX&&s<u.maxX&&o>u.minY&&a<u.maxY&&c>u.minZ&&l<u.maxZ)return u}return null}isAngleInRing(e,t,i=0){const s=t.startAngle??0,r=t.endAngle??Math.PI*2,a=r-s;if(Math.abs(a)>=Math.PI*2-.002)return!0;const o=Math.min(s,r)-i,l=Math.abs(a)+i*2;let c=(e-o)%(Math.PI*2);return c<0&&(c+=Math.PI*2),c<=l}resolveRings(){const e=this.position.y+.02,t=this.position.y+Ci;for(let i=0;i<this.rings.length;i++){const s=this.rings[i];if(t<=s.minY||e>=s.maxY)continue;const r=this.position.x-s.cx,a=this.position.z-s.cz,o=Math.hypot(r,a);if(o+nt<=s.rInner||o-nt>=s.rOuter)continue;const l=Math.atan2(a,r),c=nt/Math.max(1,o);if(!this.isAngleInRing(l,s,c))continue;const h=s.maxY-this.position.y;if(h>0&&h<=Di&&!this.overlapsBox(this.position.x,s.maxY+.005,this.position.z)){this.position.y=s.maxY;continue}const u=(s.rInner+s.rOuter)*.5,d=o>1e-5?r/o:1,p=o>1e-5?a/o:0;s.rInner>.01&&o<u?(this.position.x=s.cx+d*(s.rInner-nt),this.position.z=s.cz+p*(s.rInner-nt)):(this.position.x=s.cx+d*(s.rOuter+nt),this.position.z=s.cz+p*(s.rOuter+nt))}}resolveCylinders(){const e=this.position.y+.04,t=this.position.y+Ci;for(let i=0;i<this.cylinders.length;i++){const s=this.cylinders[i];if(t<=s.minY||e>=s.maxY)continue;const r=this.position.x-s.cx,a=this.position.z-s.cz,o=Math.hypot(r,a);if(s.inverted){const l=s.radius,c=s.radius+(s.thickness??1),h=Math.atan2(a,r);if(s.openings){let d=!1;for(let p=0;p<s.openings.length;p++){const m=s.openings[p];if(e>=m.minY-.15&&t<=m.maxY+.15&&Math.abs(Zg(h,m.angle))<=m.halfArc){d=!0;break}}if(d)continue}const u=(l+c)*.5;if(o<u&&o>l-nt){const d=o>1e-5?r/o:1,p=o>1e-5?a/o:0;this.position.x=s.cx+d*(l-nt),this.position.z=s.cz+p*(l-nt)}else if(o>=u&&o<c+nt){const d=o>1e-5?r/o:1,p=o>1e-5?a/o:0;this.position.x=s.cx+d*(c+nt),this.position.z=s.cz+p*(c+nt)}}else{const l=s.radius+nt;if(o<l){const c=o>1e-5?r/o:1,h=o>1e-5?a/o:0;this.position.x=s.cx+c*l,this.position.z=s.cz+h*l}}}}findNearbyLadder(){let e=null,t=1.18;for(let i=0;i<this.ladders.length;i++){const s=this.ladders[i];if(this.position.y+Ci<s.minY-.45||this.position.y>s.maxY+.42)continue;const r=Math.hypot(this.position.x-s.x,this.position.z-s.z);r<t&&(t=r,e=s)}return e}tryStartMantle(){const e=nt+.46,t=this.position.x+this.forwardVec.x*e,i=this.position.z+this.forwardVec.z*e;let s=null,r=-1/0;for(let h=0;h<this.colliders.length;h++){const u=this.colliders[h];if(u.climbable===!1||t<u.minX-.16||t>u.maxX+.16||i<u.minZ-.16||i>u.maxZ+.16)continue;const d=u.maxY-this.position.y;d>=Di*.82&&d<=Ac&&u.maxY>r&&(r=u.maxY,s=u)}if(!s){let h=null,u=-1/0;for(let g=0;g<this.rings.length;g++){const f=this.rings[g];if(f.climbable===!1)continue;const A=t-f.cx,M=i-f.cz,v=Math.hypot(A,M);if(v<f.rInner-.16||v>f.rOuter+.16||!this.isAngleInRing(Math.atan2(M,A),f,.04))continue;const _=f.maxY-this.position.y;_>=Di*.82&&_<=Ac&&f.maxY>u&&(u=f.maxY,h=f)}if(!h)return!1;const d=this.position.x+this.forwardVec.x*.72,p=this.position.z+this.forwardVec.z*.72,m=h.maxY+.01;if(this.overlapsBox(d,m,p))return!1;const x=this.waterDepthAtFeet>.25;return this.mantling=!0,this.mantleFromLadder=!1,this.mantleDuration=x?.52:.44,this.mantleElapsed=0,this.mantleStart.copy(this.position),this.mantleEnd.set(d,m,p),this.velocity.set(0,0,0),this.callbacks.onMantle?.(x),!0}const a=se.clamp(this.position.x+this.forwardVec.x*.68,s.minX+nt*.55,s.maxX-nt*.55),o=se.clamp(this.position.z+this.forwardVec.z*.68,s.minZ+nt*.55,s.maxZ-nt*.55),l=s.maxY+.01;if(this.overlapsBox(a,l,o))return!1;const c=this.waterDepthAtFeet>.25;return this.mantling=!0,this.mantleFromLadder=!1,this.mantleDuration=c?.52:.44,this.mantleElapsed=0,this.mantleStart.copy(this.position),this.mantleEnd.set(a,l,o),this.velocity.set(0,0,0),this.callbacks.onMantle?.(c),!0}moveHorizontal(e,t){const i=this.position.y;if(Math.abs(e)>1e-6){const r=this.position.x+e,a=this.overlapsBox(r,this.position.y,this.position.z);if(!a)this.position.x=r;else{const o=a.maxY-this.position.y;o>0&&o<=Di&&!this.overlapsBox(r,a.maxY+.005,this.position.z)?(this.position.x=r,this.position.y=a.maxY):this.velocity.x=0}}if(Math.abs(t)>1e-6){const r=this.position.z+t,a=this.overlapsBox(this.position.x,this.position.y,r);if(!a)this.position.z=r;else{const o=a.maxY-this.position.y;o>0&&o<=Di&&!this.overlapsBox(this.position.x,a.maxY+.005,r)?(this.position.z=r,this.position.y=a.maxY):this.velocity.z=0}}this.resolveCylinders(),this.resolveRings();const s=this.position.y-i;s>.005&&(this.head.stair.value=Math.max(-.48,this.head.stair.value-s))}moveVertical(e,t=!1){const i=this.position.y+e,s=this.position.x-nt,r=this.position.x+nt,a=this.position.z-nt,o=this.position.z+nt;if(this.grounded=!1,e<=0){const l=t?Math.min(i,this.position.y-Di):i;let c=-1/0;for(let h=0;h<this.colliders.length;h++){const u=this.colliders[h];r>u.minX&&s<u.maxX&&o>u.minZ&&a<u.maxZ&&u.maxY<=this.position.y+.09&&u.maxY>=l-.001&&u.maxY>c&&(c=u.maxY)}for(let h=0;h<this.rings.length;h++){const u=this.rings[h],d=this.position.x-u.cx,p=this.position.z-u.cz,m=Math.hypot(d,p);m+nt*.85>=u.rInner&&m-nt*.85<=u.rOuter&&this.isAngleInRing(Math.atan2(p,d),u,nt/Math.max(1,m))&&u.maxY<=this.position.y+.09&&u.maxY>=l-.001&&u.maxY>c&&(c=u.maxY)}if(c>-1/0){if(this.velocity.y<-1.8){const u=Math.min(1,(-this.velocity.y-1.8)/5.5),d=this.waterDepthAtFeet>.06;this.head.impact.velocity-=u*(d?.94:3.35),this.head.pitch.velocity-=u*(d?.12:.48),this.head.roll.velocity+=this.stepParity*u*(d?.035:.16)}const h=c-this.position.y;(h>.005||t&&h<-.005)&&(this.head.stair.value-=h),this.position.y=c,this.velocity.y=0,this.grounded=!0}else this.position.y=i}else{let l=1/0;const c=this.position.y+Ci,h=i+Ci;for(let u=0;u<this.colliders.length;u++){const d=this.colliders[u];r>d.minX&&s<d.maxX&&o>d.minZ&&a<d.maxZ&&d.minY>=c-.08&&d.minY<=h+.001&&d.minY<l&&(l=d.minY)}for(let u=0;u<this.rings.length;u++){const d=this.rings[u],p=this.position.x-d.cx,m=this.position.z-d.cz,x=Math.hypot(p,m);x+nt*.85>=d.rInner&&x-nt*.85<=d.rOuter&&this.isAngleInRing(Math.atan2(m,p),d,nt/Math.max(1,x))&&d.minY>=c-.08&&d.minY<=h+.001&&d.minY<l&&(l=d.minY)}l<1/0?(this.position.y=l-Ci,this.velocity.y=0):this.position.y=i}}getFloorBeneath(){const e=this.position.x-nt*.85,t=this.position.x+nt*.85,i=this.position.z-nt*.85,s=this.position.z+nt*.85;let r=-48;for(let a=0;a<this.colliders.length;a++){const o=this.colliders[a];t>o.minX&&e<o.maxX&&s>o.minZ&&i<o.maxZ&&o.maxY<=this.position.y+.25&&o.maxY>r&&(r=o.maxY)}for(let a=0;a<this.rings.length;a++){const o=this.rings[a],l=this.position.x-o.cx,c=this.position.z-o.cz,h=Math.hypot(l,c);h+nt*.8>=o.rInner&&h-nt*.8<=o.rOuter&&this.isAngleInRing(Math.atan2(c,l),o,nt/Math.max(1,h))&&o.maxY<=this.position.y+.25&&o.maxY>r&&(r=o.maxY)}return r}getLocalCurrent(e,t){let i=0,s=0;for(let r=0;r<this.currents.length;r++){const a=this.currents[r];e>=a.minX&&e<=a.maxX&&t>=a.minZ&&t<=a.maxZ&&(i+=a.vx,s+=a.vz)}return{vx:i,vz:s}}update(e,t,i,s=.35){const r=Math.min(e,.05);this.ladderDismountCooldown>0&&(this.ladderDismountCooldown=Math.max(0,this.ladderDismountCooldown-r));const a=(this.keys.has("KeyW")||this.keys.has("ArrowUp")?1:0)-(this.keys.has("KeyS")||this.keys.has("ArrowDown")?1:0),o=(this.keys.has("KeyD")||this.keys.has("ArrowRight")?1:0)-(this.keys.has("KeyA")||this.keys.has("ArrowLeft")?1:0),l=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight"),c=this.keys.has("Space"),h=this.keys.has("KeyC")||this.keys.has("ControlLeft")||this.keys.has("ControlRight");this.forwardVec.set(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),this.rightVec.set(Math.cos(this.yaw),0,-Math.sin(this.yaw)),this.moveDir.set(0,0,0),this.isPlaying&&(this.moveDir.addScaledVector(this.forwardVec,a).addScaledVector(this.rightVec,o),this.moveDir.lengthSq()>.001&&this.moveDir.normalize());const u=i(this.position.x,this.position.z,t,this.position.y),d=u.height,p=this.getLocalCurrent(this.position.x,this.position.z),m=this.getFloorBeneath(),x=d-m;this.waterDepthAtFeet=Math.max(0,d-this.position.y);const g=this.position.y+Br,f=d-g,A=this.velocity.x,M=this.velocity.z,v=this.position.y,_=this.grounded&&!this.activeLadder&&!this.mantling,w=this.findNearbyLadder();if(this.nearLadder=w!==null,!this.activeLadder&&!this.mantling&&this.ladderDismountCooldown<=0&&w&&this.isPlaying){const ge=this.forwardVec.x*-w.normalX+this.forwardVec.z*-w.normalZ,Ze=a>0&&ge>.2||c&&ge>-.15,k=(a<0||h)&&this.position.y>w.maxY-.85&&Math.hypot(this.position.x-w.x,this.position.z-w.z)<1.1;if(Ze||k){this.activeLadder=w,this.ladderMountElapsed=0,this.ladderRungAccum=0,this.velocity.set(0,0,0),this.grounded=!1;const Se=this.position.y<st+1.8;this.callbacks.onLadderStep?.(Se,w.material??"chrome",!1)}}const T=this.waterDepthAtFeet>.88&&x>1.02,E=!this.activeLadder&&(T||this.isUnderwater),S=!this.activeLadder&&!E&&this.waterDepthAtFeet>.06,y=this.waterDepthAtFeet>.14;if(y&&!this.wasInWater&&this.velocity.y<-.55){const ge=se.clamp(Math.abs(this.velocity.y)/6,.35,1);this.callbacks.onWaterSplash?.(ge),this.callbacks.onRipple?.(this.position.x,this.position.z,.95+ge*.55,.58),this.head.impact.velocity-=ge*1.26,this.head.pitch.velocity-=ge*.15,ge>.5&&!this.isUnderwater&&this.wetLensIntensity<ge*.33&&(this.wetPeak=ge*.33,this.wetLensElapsed=0)}this.wasInWater=y;let b=0,B=0,R=0,P=0,I=0,F=0;if(this.activeLadder){this.motionState="climbing";const ge=this.activeLadder;this.grounded=!1,this.ladderMountElapsed+=r;const Ze=Math.min(1,this.ladderMountElapsed/.28),k=se.lerp(7,11.5,Ze),Se=1-Math.exp(-k*r);this.position.x=se.lerp(this.position.x,ge.x,Se),this.position.z=se.lerp(this.position.z,ge.z,Se);const ie=(a>0||c?1:0)-(a<0||h?1:0),fe=l?1.56:1.18,Ie=.78+.44*Math.pow(Math.sin(this.ladderCyclePhase),2),Ee=fe*Ie*ie*se.smoothstep(Ze,0,1);if(this.position.y+=Ee*r,this.velocity.set(0,Ee,0),Math.abs(ie)>0){const We=Math.abs(Ee)*r;this.ladderRungAccum+=We,this.ladderCyclePhase+=We/Ga*Math.PI;const rt=Math.sin(this.ladderCyclePhase*.5),gt=Math.sin(this.ladderCyclePhase);if(R=rt*.036,P=gt*.028,I=-rt*.022,F=Math.cos(this.ladderCyclePhase)*.016*ie,this.ladderRungAccum>=Ga){this.ladderRungAccum-=Ga,this.ladderStepCount++;const Je=this.position.y<st+2.2,St=this.ladderStepCount%2===1;this.callbacks.onLadderStep?.(Je,ge.material??"chrome",St),this.waterDepthAtFeet>.05&&this.waterDepthAtFeet<1.8&&this.callbacks.onRipple?.(this.position.x,this.position.z,.36,.38)}}else F=-.015*Math.sin(this.ladderMountElapsed*1.6);this.position.y>=ge.maxY-.16&&ie>=0?(this.activeLadder=null,this.mantling=!0,this.mantleFromLadder=!0,this.mantleDuration=.56,this.mantleElapsed=0,this.mantleStart.copy(this.position),this.mantleEnd.set(ge.topExitX,ge.topExitY,ge.topExitZ),this.callbacks.onMantle?.(!1)):(this.position.y<ge.minY-.18&&ie<=0||Math.abs(o)>0&&ie===0&&this.ladderMountElapsed>.25)&&(this.activeLadder=null,this.ladderDismountCooldown=.38,this.velocity.set(ge.normalX*1.25,.12,ge.normalZ*1.25))}else if(this.mantling){this.motionState="mantling",this.mantleElapsed+=r;const ge=Math.min(1,this.mantleElapsed/this.mantleDuration),Ze=this.mantleFromLadder?se.clamp(ge/.62,0,1):se.clamp(ge/.68,0,1),k=this.mantleFromLadder?se.clamp((ge-.24)/.76,0,1):se.clamp((ge-.18)/.82,0,1),Se=1-Math.pow(1-Ze,3),ie=k*k*(3-2*k);this.position.x=se.lerp(this.mantleStart.x,this.mantleEnd.x,ie),this.position.z=se.lerp(this.mantleStart.z,this.mantleEnd.z,ie),this.position.y=se.lerp(this.mantleStart.y,this.mantleEnd.y,Se),b=-Math.sin(ge*Math.PI)*(this.mantleFromLadder?.11:.085),B=Math.sin(ge*Math.PI*2)*.026,ge>=1&&(this.mantling=!1,this.grounded=!0)}else if(E){if(this.motionState=this.isUnderwater?"underwater":"swimming",!(this.isPlaying&&c&&!this.isUnderwater&&this.tryStartMantle())){this.swimPulse*=Math.exp(-3.2*r);const Ze=(l?3.85:2.55)*(.86+this.swimPulse*.34),k=this.isUnderwater?Math.exp(-Math.max(0,d-g)*.45):1,Se=u.surgeVx*.55*k+p.vx,ie=u.surgeVz*.55*k+p.vz,fe=this.moveDir.x*Ze+Se,Ie=this.moveDir.z*Ze+ie;let Ee=0;if(this.isPlaying)if(c)Ee=l?2.65:1.95;else if(h)Ee=l?-2.65:-1.95;else if(this.isUnderwater&&Math.abs(a)>0)Ee=Math.sin(this.pitch)*a*Ze*.88-.08;else{const gt=d-1.24-this.position.y;Ee=se.clamp(gt*3.2,-1.75,1.95)}this.position.y>d-1.04&&Ee>0&&!this.grounded&&(Ee=c?2.35:Math.min(Ee,.35));const We=1-Math.exp(-3.8*r);this.velocity.x=se.lerp(this.velocity.x,fe,We),this.velocity.z=se.lerp(this.velocity.z,Ie,We),this.velocity.y=se.lerp(this.velocity.y,Ee,We),this.moveHorizontal(this.velocity.x*r,this.velocity.z*r),this.moveVertical(this.velocity.y*r)}}else{this.motionState=S?"wading":"dry";const ge=se.clamp(this.waterDepthAtFeet/.96,0,1),Ze=S?se.lerp(.89,.48,ge*ge*.5+ge*.5):1,k=se.lerp(1,l?.59:.64,this.stairBlend),Se=(l?5.6:3.55)*Ze*k,ie=this.grounded?S?se.lerp(9.2,4.5,ge):14.5:3.5,fe=S?ge*.42:0,Ie=this.moveDir.x*Se+(u.surgeVx+p.vx)*fe,Ee=this.moveDir.z*Se+(u.surgeVz+p.vz)*fe,We=1-Math.exp(-ie*r);this.velocity.x=se.lerp(this.velocity.x,Ie,We),this.velocity.z=se.lerp(this.velocity.z,Ee,We),c&&this.isPlaying&&((this.grounded||this.velocity.y>-2.5)&&this.tryStartMantle()||this.grounded&&(this.head.impact.velocity-=S?.42:.85,this.head.pitch.velocity+=.12,this.velocity.y=S?se.lerp(5.25,4.05,ge):5.8,this.grounded=!1,S&&(this.callbacks.onWaterSplash?.(.42),this.callbacks.onRipple?.(this.position.x,this.position.z,.78,.52)))),this.mantling||(this.velocity.y-=Xg*r,this.moveHorizontal(this.velocity.x*r,this.velocity.z*r),this.moveVertical(this.velocity.y*r,this.grounded&&this.velocity.y<=0))}this.lastStepAge+=r;const z=this.position.y-v,O=this.motionState==="dry"||this.motionState==="wading";O&&_&&this.grounded&&Math.abs(z)>.065&&Math.abs(z)<=Di+.001&&(this.lastStepAge=0);const H=O&&this.grounded&&this.lastStepAge<.26;this.stairBlend=se.damp(this.stairBlend,H?1:0,H?14:6,r);const Q=Math.hypot(this.velocity.x,this.velocity.z),oe=this.velocity.length(),ee=se.lerp(this.motionState==="wading"?1.48:l?2.15:1.72,l?1.06:.86,this.stairBlend);if(this.motionState==="swimming"||this.motionState==="underwater"||this.isUnderwater)this.stepAccum=0,oe>.32&&(this.swimStrokeAccum+=oe*r,this.swimStrokeAccum>=1.92&&(this.swimStrokeAccum-=1.92,this.strokeSide*=-1,this.swimPulse=1,this.callbacks.onSwimStroke?.(oe,this.isUnderwater),this.isUnderwater||this.callbacks.onRipple?.(this.position.x,this.position.z,.72+Math.min(.42,oe*.12),.52)));else if(this.motionState==="wading"&&!this.isUnderwater&&this.waterDepthAtFeet>.04&&this.waterDepthAtFeet<=.88)this.swimStrokeAccum=0,this.grounded&&Q>.28&&(this.stepAccum+=Q*r,this.stepAccum>=ee&&(this.stepAccum%=ee,this.stepParity=-this.stepParity,this.head.impact.velocity-=.17,this.callbacks.onWadeStep?.(Q,this.waterDepthAtFeet,this.stepParity),this.callbacks.onRipple?.(this.position.x,this.position.z,.55+Math.min(.45,Q*.13),.46)));else if(this.motionState==="dry"&&!this.isUnderwater&&this.waterDepthAtFeet<=.04&&(this.swimStrokeAccum=0,this.grounded&&Q>.3&&(this.stepAccum+=Q*r,this.stepAccum>=ee))){this.stepAccum%=ee,this.stepParity=-this.stepParity;const ge=this.position.y-d<.85;this.head.impact.velocity-=(l?.42:.24)*(1-.55*this.stairBlend),this.head.roll.velocity-=this.stepParity*.042,this.callbacks.onFootstep?.(Q,ge,this.stepParity)}const ve=1-Math.exp(-9*r);this.ladderCamOffsetX=se.lerp(this.ladderCamOffsetX,R,ve),this.ladderCamOffsetY=se.lerp(this.ladderCamOffsetY,P,ve),this.ladderCamRoll=se.lerp(this.ladderCamRoll,I,ve),this.ladderCamPitch=se.lerp(this.ladderCamPitch,F,ve);const W=this.head,Y=this.motionState==="swimming"||this.motionState==="underwater",he=this.motionState==="wading",de=this.grounded&&!Y&&!this.mantling?Math.min(1,Q/(he?2:3.35)):0;de>.05&&(this.bobPhase+=Math.PI*Q*r/ee);const De=this.bobPhase,Ae=Math.sin(t*1.29+Math.sin(t*.47)*.32),Ce=Math.sin(De)*de,He=(-Math.cos(De*2)+.12*Math.sin(De*4))*de;let le=this.ladderCamOffsetY+Ae*.004*(1-de),$=this.ladderCamOffsetX,U=this.ladderCamPitch+b+Ae*.0014,Z=this.ladderCamRoll+B;if(Y){const ge=this.strokeSide*Math.sin(Math.PI*this.swimStrokeAccum/1.92)*se.smoothstep(Q,.25,2.3),Ze=Math.exp(-Math.max(0,f)*1.4);le+=Ae*.011*Ze+this.swimPulse*.019,$+=ge*.032+Ae*.006*Ze,Z-=ge*.019,U+=this.swimPulse*.009-.008*Math.tanh(this.velocity.y)}else{const ge=1-.55*this.stairBlend;le+=He*(he?.021:l?.036:.022)*ge,$+=Ce*(he?.039:l?.029:.021),Z-=Ce*(he?.011:.006),U-=He*.0025*ge}if(Y||he){const ge=(Y?1:.32)*Math.exp(-Math.max(0,f)*.83)*(.28+u.agitation*.24),Ze=u.slopeX*this.forwardVec.x+u.slopeZ*this.forwardVec.z,k=u.slopeX*this.rightVec.x+u.slopeZ*this.rightVec.z;le+=ge*.094*Math.tanh((d-(u.surfaceY??st))*3.5),U+=ge*.031*Math.tanh(Ze*4),Z+=ge*.038*Math.tanh(k*4)}const j=(this.velocity.x-A)/Math.max(.001,r),ue=(this.velocity.z-M)/Math.max(.001,r),Me=Math.tanh((j*this.rightVec.x+ue*this.rightVec.z)*.065),Fe=Math.tanh((j*this.forwardVec.x+ue*this.forwardVec.z)*.065);$-=Me*.016,U+=Fe*.014,Z-=Me*.011,this.smoothedYawVel*=Math.exp(-9.2*r),this.smoothedPitchVel*=Math.exp(-10*r),Z-=o*.012+this.smoothedYawVel*(Y?.44:.29),U-=this.smoothedPitchVel*.18;const ye=Y?9:he?14:24,L=W.sway.advance($,ye,r),D=W.lift.advance(le,ye,r)+W.stair.advance(0,Y?22:14,r)+W.impact.advance(0,Y||he?13:18,r),q=W.pitch.advance(U,Y?12:22,r),re=W.roll.advance(se.clamp(Z,-.05,.05),ye,r);this.camera.position.set(this.position.x+this.rightVec.x*L,this.position.y+Br+D,this.position.z+this.rightVec.z*L),this.camera.rotation.set(this.pitch+q,this.yaw,re,"YXZ");const ce=this.camera.position,ae=i(ce.x,ce.z,t,this.position.y).height-ce.y,Re=this.isUnderwater;if(this.isUnderwater=ae>(Re?-.022:.028),Y&&(this.motionState=this.isUnderwater?"underwater":"swimming"),this.isUnderwater){if(!Re){this.callbacks.onSubmerge?.(Math.abs(this.velocity.y)+1);const ge=Math.min(1,Math.max(0,-this.velocity.y)*.55);this.callbacks.onRipple?.(ce.x-.44*this.forwardVec.x,ce.z-.44*this.forwardVec.z,.08+.53*ge,.32)}this.submergedTime+=r,this.deepestEye=Math.max(this.deepestEye,ae),this.wetPeak=this.wetLensElapsed=0}else if(Re){const ge=se.smoothstep(this.deepestEye+this.submergedTime*.32,.03,.19);this.wetPeak=.12+.33*ge+.3*(1-Math.exp(-this.submergedTime*.9))+.25*(1-Math.exp(-this.deepestEye*1.5)),this.submergedTime=this.deepestEye=this.wetLensElapsed=0,this.head.impact.velocity+=.86*ge+.92*this.wetPeak,this.head.pitch.velocity+=.28*this.wetPeak,this.callbacks.onEmerge?.(),this.callbacks.onRipple?.(ce.x-.44*this.forwardVec.x,ce.z-.44*this.forwardVec.z,.08+.58*ge,.36)}else this.wetLensElapsed+=r;const ne=2.45+1.5*this.wetPeak;this.wetLensIntensity=this.wetPeak*(1-se.smoothstep(this.wetLensElapsed,.25,ne));const te=this.flashlightOn?1:0;this.flashlightBlend+=(te-this.flashlightBlend)*(1-Math.exp(-24*r)),this.camera.getWorldDirection(this.desiredLookDir);const Le=1-Math.exp(-13.5*r);this.flTargetScratch.set(this.camera.position.x+this.rightVec.x*.16,this.camera.position.y-.14,this.camera.position.z+this.rightVec.z*.16),this.flashlightLagPos.lerp(this.flTargetScratch,Le),this.flashlightLagDir.lerp(this.desiredLookDir,Le).normalize(),this.flashlight.position.copy(this.flashlightLagPos),this.flashlightTarget.position.copy(this.flashlightLagPos).addScaledVector(this.flashlightLagDir,8);const pe=this.isUnderwater?12.5:18;this.flashlight.intensity=this.flashlightBlend*pe,this.flashlight.color.setHex(this.isUnderwater?9628405:15398906);const Pe=Math.max(0,Math.sin(this.pitch))*.38,Ve=this.isUnderwater?-.2:0,Qe=this.flashlightBlend*.06,Oe=se.clamp(s+Pe+Ve+Qe,.08,1.25);let Ke=this.zones[0]?.label??"POOLROOMS";for(const ge of this.zones)if((ge.minY===void 0||this.position.y>=ge.minY)&&(ge.maxY===void 0||this.position.y<=ge.maxY)&&this.position.x>=ge.minX&&this.position.x<=ge.maxX&&this.position.z>=ge.minZ&&this.position.z<=ge.maxZ){Ke=ge.label;break}return{position:{x:this.position.x,y:this.position.y,z:this.position.z},velocity:{x:this.velocity.x,y:this.velocity.y,z:this.velocity.z},horizontalSpeed:Q,motionState:this.motionState,isUnderwater:this.isUnderwater,nearLadder:this.nearLadder&&!this.activeLadder,waterDepthAtFeet:this.waterDepthAtFeet,flashlightOn:this.flashlightOn,zoneLabel:Ke,wetLensIntensity:this.wetLensIntensity,wetLensElapsed:this.wetLensElapsed,waterAgitation:u.agitation,cameraMotionOffset:{x:L,y:D,pitch:q,roll:re},estimatedLuminance:Oe}}getFlashlightWorldDirection(e){return e.copy(this.flashlightLagDir)}dispose(){window.removeEventListener("keydown",this.boundKeyDown),window.removeEventListener("keyup",this.boundKeyUp),window.removeEventListener("mousemove",this.boundMouseMove),this.domElement.removeEventListener("mousedown",this.boundMouseDown),window.removeEventListener("mouseup",this.boundMouseUp),document.removeEventListener("pointerlockchange",this.boundPointerLockChange)}}const Pn=120;function Qg(n,e){let t=(n-e)%(Math.PI*2);return t>Math.PI&&(t-=Math.PI*2),t<-Math.PI&&(t+=Math.PI*2),Math.abs(t)}function Kg(n,e,t,i,s,r,a,o){let l=0,c=o;if(Math.abs(i)<1e-6){if(n<a.minX||n>a.maxX)return-1}else{const h=1/i;let u=(a.minX-n)*h,d=(a.maxX-n)*h;if(u>d){const p=u;u=d,d=p}if(l=Math.max(l,u),c=Math.min(c,d),l>c)return-1}if(Math.abs(s)<1e-6){if(e<a.minY||e>a.maxY)return-1}else{const h=1/s;let u=(a.minY-e)*h,d=(a.maxY-e)*h;if(u>d){const p=u;u=d,d=p}if(l=Math.max(l,u),c=Math.min(c,d),l>c)return-1}if(Math.abs(r)<1e-6){if(t<a.minZ||t>a.maxZ)return-1}else{const h=1/r;let u=(a.minZ-t)*h,d=(a.maxZ-t)*h;if(u>d){const p=u;u=d,d=p}if(l=Math.max(l,u),c=Math.min(c,d),l>c)return-1}return l>.04?l:-1}function jg(n,e,t,i,s,r,a,o){const l=n-a.cx,c=t-a.cz,h=i*i+r*r;if(h<1e-7)return-1;const u=2*(l*i+c*r),d=a.radius,p=l*l+c*c-d*d,m=u*u-4*h*p;if(m<0)return-1;const x=Math.sqrt(m),g=.5/h,f=(-u-x)*g,A=(-u+x)*g,M=f>.05?[f,A]:[A];for(let v=0;v<M.length;v++){const _=M[v];if(_<=.05||_>=o)continue;const w=e+s*_;if(!(w<a.minY||w>a.maxY)){if(a.inverted&&a.openings&&a.openings.length>0){const T=n+i*_,E=t+r*_,S=Math.atan2(E-a.cz,T-a.cx);let y=!1;for(let b=0;b<a.openings.length;b++){const B=a.openings[b];if(w>=B.minY&&w<=B.maxY&&Qg(S,B.angle)<=B.halfArc){y=!0;break}}if(y)continue}return _}}return-1}function wn(n,e,t,i,s,r,a,o,l){let c=a;for(let h=0;h<o.length;h++){const u=Kg(n,e,t,i,s,r,o[h],c);u>0&&u<c&&(c=u)}for(let h=0;h<l.length;h++){const u=jg(n,e,t,i,s,r,l[h],c);u>0&&u<c&&(c=u)}return c}function Jg(n,e,t,i,s,r,a,o){const l=i-n,c=s-e,h=r-t,u=Math.hypot(l,c,h);if(u<.65)return 0;const d=1/u,p=l*d,m=c*d,x=h*d,g=Math.max(.2,u-.35);let f=0;wn(n,e,t,p,m,x,g,a,o)<g-.15&&(f+=1);const M=-x,v=p,_=Math.hypot(M,v);if(_>.01){const w=M/_*.42,T=v/_*.42;wn(n+w,e,t+T,p,m,x,g,a,o)<g-.15&&(f+=.5),wn(n-w,e,t-T,p,m,x,g,a,o)<g-.15&&(f+=.5)}else f*=2;return se.clamp(f*.5,0,1)}const Fs=[[0,1,0],[.55,.835,0],[-.55,.835,0],[0,.835,.55],[0,.835,-.55]];function $g(n,e,t,i,s,r){const a=n.x,o=n.y,l=n.z,c=e.x,h=e.z,u=Math.hypot(c,h)||1,d=c/u,p=h/u,m=t.x,x=t.z,g=Math.hypot(m,x)||1,f=m/g,A=x/g,M=wn(a,o,l,d,0,p,Pn,i,s),v=wn(a,o,l,-d,0,-p,Pn,i,s),_=wn(a,o,l,f,0,A,Pn,i,s),w=wn(a,o,l,-f,0,-A,Pn,i,s),T=wn(a,o,l,.7071,0,.7071,Pn,i,s),E=wn(a,o,l,-.7071,0,.7071,Pn,i,s),S=wn(a,o,l,.7071,0,-.7071,Pn,i,s),y=wn(a,o,l,-.7071,0,-.7071,Pn,i,s),b=v+M,B=_+w,R=(v+M+_+w+T+E+S+y)/8;let P=0,I=0;for(let ve=0;ve<Fs.length;ve++){const[W,Y,he]=Fs[ve],de=wn(a,o,l,W,Y,he,Pn,i,s);I+=de,de>=Pn-2&&P++}const F=I/Fs.length,z=r?P/Fs.length:P/Fs.length*.25;let O=0;const H=[v,M,_,w,T,E,S,y];for(let ve=0;ve<H.length;ve++)H[ve]<48&&O++;const Q=se.clamp(O/8*(1-z*.75),0,1);let oe=0;if(b<3.4&&F<5.5){const ve=Math.min(v,M),W=Math.min(_,w)<12;ve<1.35&&W&&(oe=se.clamp((3.4-b)/1.6,0,1))}for(let ve=0;ve<s.length;ve++){const W=s[ve];if(W.inverted&&W.radius>30&&W.radius<55){const Y=Math.hypot(a-W.cx,l-W.cz);if(Y>W.radius+.75&&o>10&&o<110){const he=Y-W.radius,de=se.smoothstep(he,.75,2.1);oe=Math.max(oe,de)}}}return{widthMeters:b,lengthMeters:B,leftDist:v,rightDist:M,ceilingDist:F,openSkyRatio:z,enclosureRatio:Q,inDarkThreshold:oe,averageRadius:R}}function ev(){return[{id:"inlet-lap",kind:"water-lap",x:1,y:.1,z:387,gain:.48,refDistance:9,maxDistance:54,rolloffFactor:1.15,reverbSend:.86},{id:"inlet-surge",kind:"wave-surge",x:-4,y:.2,z:333,gain:.55,refDistance:12,maxDistance:76,rolloffFactor:1,reverbSend:.84},{id:"well-surge",kind:"wave-surge",x:0,y:.1,z:268,gain:.7,refDistance:23,maxDistance:108,rolloffFactor:1,reverbSend:.92,orbitRadius:42,orbitSpeed:.07},{id:"well-air",kind:"zenith-air",x:0,y:53,z:268,gain:.54,refDistance:24,maxDistance:125,rolloffFactor:.94,reverbSend:.87},{id:"passage-draft",kind:"wind-draft",x:0,y:23,z:152,gain:.32,refDistance:12,maxDistance:78,rolloffFactor:1,reverbSend:.79},{id:"gorge-wind",kind:"wind-draft",x:0,y:24,z:54,gain:.46,refDistance:14,maxDistance:115,rolloffFactor:1,reverbSend:.84,pitchScale:.88},{id:"surge-w",kind:"wave-surge",x:-46,y:.4,z:-56,gain:.68,refDistance:16,maxDistance:165,rolloffFactor:.95,reverbSend:.92,orbitRadius:12,orbitSpeed:.09,orbitPhase:0},{id:"surge-e",kind:"wave-surge",x:46,y:.4,z:-56,gain:.68,refDistance:16,maxDistance:165,rolloffFactor:.95,reverbSend:.92,orbitRadius:12,orbitSpeed:-.09,orbitPhase:3.1},{id:"mono-casc-s",kind:"waterfall-curtain",x:0,y:14,z:-37,gain:.62,refDistance:12,maxDistance:105,rolloffFactor:1.05,reverbSend:.9,pitchScale:.94},{id:"mono-casc-n",kind:"waterfall-curtain",x:0,y:14,z:-75,gain:.62,refDistance:12,maxDistance:105,rolloffFactor:1.05,reverbSend:.9,pitchScale:1.02},{id:"abyss-deep",kind:"abyss-resonance",x:0,y:-22,z:-56,gain:.72,refDistance:22,maxDistance:185,rolloffFactor:.85,reverbSend:.82,pitchScale:.82},{id:"chasm-updraft",kind:"wind-draft",x:0,y:68,z:-56,gain:.48,refDistance:22,maxDistance:150,rolloffFactor:.95,reverbSend:.88,orbitRadius:20,orbitSpeed:.07,orbitPhase:1.2,pitchScale:.84},{id:"crown-still",kind:"cathedral-stillness",x:0,y:38,z:-56,gain:.5,refDistance:16,maxDistance:120,rolloffFactor:.95,reverbSend:.92,pitchScale:.96},{id:"zenith-vault",kind:"zenith-air",x:0,y:40,z:-150,gain:.56,refDistance:14,maxDistance:95,rolloffFactor:1,reverbSend:.88,pitchScale:1.04}]}class tv{ctx=null;masterGain=null;underwaterFilter=null;dryBus=null;reverbInputBus=null;reverbColorFilter=null;reverbMasterGain=null;underwaterDirectBus=null;noiseBuffer=null;tightGain=null;mediumGain=null;colossalGain=null;openAirGain=null;erLeftDelay=null;erRightDelay=null;erCeilDelay=null;erGain=null;underwaterPressureGain=null;underwaterStructureGain=null;roomToneGain=null;liveEmitters=[];initialized=!1;currentUnderwater=0;currentWaterDepth=0;smoothedDarkThreshold=0;probeAccum=0;occlusionAccum=0;underwaterBubbleTimer=1.4;waveSlapTimer=2.4;listenerPos=new N;listenerForward=new N(0,0,-1);listenerUp=new N(0,1,0);listenerRight=new N(1,0,0);currentProbe={widthMeters:16,lengthMeters:28,leftDist:8,rightDist:8,ceilingDist:9,openSkyRatio:0,enclosureRatio:.9,inDarkThreshold:0,averageRadius:12};init(){if(this.initialized){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(!e)return;const t=new e;this.ctx=t;const i=t.createDynamicsCompressor();i.threshold.value=-15,i.knee.value=18,i.ratio.value=3.8,i.attack.value=.004,i.release.value=.22;const s=t.createGain();s.gain.setValueAtTime(1e-4,t.currentTime),s.gain.exponentialRampToValueAtTime(.88,t.currentTime+1.1),this.masterGain=s;const r=t.createBiquadFilter();r.type="lowpass",r.frequency.value=18500,r.Q.value=.76;const a=t.createGain();a.gain.value=.92;const o=t.createGain();o.gain.value=1;const l=t.createBiquadFilter();l.type="lowpass",l.frequency.value=14500,l.Q.value=.65;const c=t.createGain();c.gain.value=.78;const h=t.createGain();h.gain.value=1;const u=t.createConvolver();u.buffer=this.createArchitecturalIR(t,.78,4.4,.52,0,.008);const d=t.createGain();d.gain.value=.12;const p=t.createConvolver();p.buffer=this.createArchitecturalIR(t,2.65,1.55,.44,.06,.018);const m=t.createGain();m.gain.value=.65;const x=t.createConvolver();x.buffer=this.createArchitecturalIR(t,6.85,.68,.36,.22,.052);const g=t.createGain();g.gain.value=.15;const f=t.createConvolver();f.buffer=this.createArchitecturalIR(t,1.45,2.35,.26,0,.082);const A=t.createGain();A.gain.value=.02,o.connect(l),l.connect(u),l.connect(p),l.connect(x),l.connect(f),u.connect(d),p.connect(m),x.connect(g),f.connect(A),d.connect(c),m.connect(c),g.connect(c),A.connect(c);const M=t.createGain();M.gain.value=.22;const v=t.createBiquadFilter();v.type="bandpass",v.frequency.value=1850,v.Q.value=.7;const _=t.createDelay(.35);_.delayTime.value=.028;const w=t.createStereoPanner();w.pan.value=-.82;const T=t.createDelay(.35);T.delayTime.value=.032;const E=t.createStereoPanner();E.pan.value=.82;const S=t.createDelay(.35);S.delayTime.value=.045,l.connect(v),v.connect(_),v.connect(T),v.connect(S),_.connect(w),T.connect(E),w.connect(M),E.connect(M),S.connect(M),M.connect(r),a.connect(r),c.connect(r),r.connect(i),h.connect(i),i.connect(s),s.connect(t.destination),this.underwaterFilter=r,this.dryBus=a,this.reverbInputBus=o,this.reverbColorFilter=l,this.reverbMasterGain=c,this.underwaterDirectBus=h,this.tightGain=d,this.mediumGain=m,this.colossalGain=g,this.openAirGain=A,this.erLeftDelay=_,this.erRightDelay=T,this.erCeilDelay=S,this.erGain=M,this.noiseBuffer=this.createWhiteNoiseBuffer(t,4.5),this.startCoreSubmergedAndRoomTone(t),this.initialized=!0,this.rebuildStageEmitters()}resetSoundscape(){this.initialized&&this.ctx&&(this.masterGain&&this.masterGain.gain.setTargetAtTime(.88,this.ctx.currentTime,.32),this.rebuildStageEmitters())}fadeOutToSilence(){!this.initialized||!this.ctx||!this.masterGain||this.masterGain.gain.setTargetAtTime(1e-4,this.ctx.currentTime,.55)}createArchitecturalIR(e,t,i,s,r,a){const o=e.sampleRate,l=Math.floor(o*t),c=Math.floor(o*a),h=e.createBuffer(2,l,o);for(let u=0;u<2;u++){const d=h.getChannelData(u);let p=0;for(let g=c;g<l;g++){const f=(g-c)/o,A=Math.exp(-f*i)*(1-Math.exp(-f*48)),M=r>.01?1+r*Math.sin(f*52+u*.85):1,v=Math.random()*2-1,_=Math.max(.035,s-f*.055);p+=(v-p)*_,d[g]=p*A*M*.44}const m=a+.006,x=[.008,.019,.034,.052,.076,.108,.148];for(let g=0;g<x.length;g++){const f=Math.floor((m+x[g]+u*.0048)*o);if(f<l){const A=.26/(g+1)*(g%2===0?1:-1);d[f]+=A}}}return h}createWhiteNoiseBuffer(e,t){const i=Math.floor(e.sampleRate*t),s=e.createBuffer(1,i,e.sampleRate),r=s.getChannelData(0);for(let a=0;a<i;a++)r[a]=Math.random()*2-1;return s}startCoreSubmergedAndRoomTone(e){if(!this.dryBus||!this.underwaterDirectBus||!this.noiseBuffer)return;const t=e.createBufferSource();t.buffer=this.noiseBuffer,t.loop=!0;const i=e.createBiquadFilter();i.type="lowpass",i.frequency.value=140,i.Q.value=.8;const s=e.createGain();s.gain.value=.025,this.roomToneGain=s,t.connect(i),i.connect(s),s.connect(this.dryBus),t.start();const r=e.createBufferSource();r.buffer=this.noiseBuffer,r.loop=!0;const a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=98,a.Q.value=1.95;const o=e.createGain();o.gain.value=1e-4,this.underwaterPressureGain=o,r.connect(a),a.connect(o),o.connect(this.underwaterDirectBus),r.start();const l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=118,l.Q.value=2.4;const c=e.createGain();c.gain.value=1e-4,this.underwaterStructureGain=c;const h=e.createOscillator();h.frequency.value=.08;const u=e.createGain();u.gain.value=22,h.connect(u),u.connect(l.frequency),h.start();for(const[d,p]of[34,51.2,68.4].entries()){const m=e.createOscillator();m.type="sine",m.frequency.value=p;const x=e.createGain();x.gain.value=d===0?.52:.22,m.connect(x),x.connect(l),m.start()}l.connect(c),c.connect(this.underwaterDirectBus)}clearStageEmitters(){for(let e=0;e<this.liveEmitters.length;e++){const t=this.liveEmitters[e];for(const i of t.sources)try{i.stop()}catch{}for(const i of t.nodes)try{i.disconnect()}catch{}}this.liveEmitters=[]}createEmitterSource(e,t,i=1){const s=[],r=[],a=e.createGain();a.gain.value=1,r.push(a);const o=this.noiseBuffer;if(t==="water-lap"){const l=e.createBufferSource();l.buffer=o,l.loop=!0;const c=e.createBiquadFilter();c.type="bandpass",c.frequency.value=460*i,c.Q.value=1.75;const h=e.createGain();h.gain.value=.36;const u=e.createOscillator();u.frequency.value=.26+Math.random()*.14;const d=e.createGain();d.gain.value=.22,u.connect(d),d.connect(h.gain),l.connect(c),c.connect(h),h.connect(a),l.start(0,Math.random()*2.5),u.start(),s.push(l,u),r.push(l,c,h,u,d)}else if(t==="wave-surge"||t==="ocean-swell"){const l=e.createBufferSource();l.buffer=o,l.loop=!0;const c=e.createBiquadFilter();c.type="lowpass",c.frequency.value=(t==="ocean-swell"?280:390)*i,c.Q.value=1.15;const h=e.createGain();h.gain.value=.48;const u=e.createOscillator();u.frequency.value=(t==="ocean-swell"?.14:.34)+Math.random()*.12;const d=e.createGain();d.gain.value=.3;const p=e.createGain();p.gain.value=t==="ocean-swell"?160:250,u.connect(d),d.connect(h.gain),u.connect(p),p.connect(c.frequency),l.connect(c),c.connect(h),h.connect(a),l.start(0,Math.random()*2.5),u.start(),s.push(l,u),r.push(l,c,h,u,d,p)}else if(t==="waterfall-curtain"){const l=e.createBufferSource();l.buffer=o,l.loop=!0;const c=e.createBiquadFilter();c.type="bandpass",c.frequency.value=920*i,c.Q.value=.72;const h=e.createBiquadFilter();h.type="lowpass",h.frequency.value=3400;const u=e.createGain();u.gain.value=.34,l.connect(c),c.connect(h),h.connect(u),u.connect(a),l.start(0,Math.random()*2.5),s.push(l),r.push(l,c,h,u)}else if(t==="wind-draft"||t==="zenith-air"){const l=e.createBufferSource();l.buffer=o,l.loop=!0;const c=e.createBiquadFilter();c.type="bandpass",c.frequency.value=(t==="zenith-air"?520:340)*i,c.Q.value=t==="zenith-air"?1.8:1.35;const h=e.createOscillator();h.frequency.value=.11+Math.random()*.08;const u=e.createGain();u.gain.value=145,h.connect(u),u.connect(c.frequency);const d=e.createGain();d.gain.value=.34,l.connect(c),c.connect(d),d.connect(a),l.start(0,Math.random()*2.5),h.start(),s.push(l,h),r.push(l,c,h,u,d)}else if(t==="skylight-hum"){const l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=320;const c=e.createGain();c.gain.value=.16,l.connect(c),c.connect(a),r.push(l,c);for(const[h,u]of[60,120,180.4].entries()){const d=e.createOscillator();d.type=h===0?"sine":"triangle",d.frequency.value=u*i;const p=e.createGain();p.gain.value=h===0?.55:h===1?.26:.12,d.connect(p),p.connect(l),d.start(),s.push(d),r.push(d,p)}}else if(t==="abyss-resonance"){const l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=115,l.Q.value=1.6;const c=e.createGain();c.gain.value=.36,l.connect(c),c.connect(a),r.push(l,c);for(const[h,u]of[36,48,54.3].entries()){const d=e.createOscillator();d.type="sine",d.frequency.value=u*i;const p=e.createGain();p.gain.value=h===0?.55:.24,d.connect(p),p.connect(l),d.start(),s.push(d),r.push(d,p)}}else if(t==="cube-void-hum"){const l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=360*i,l.Q.value=2.6;const c=e.createOscillator();c.frequency.value=.17;const h=e.createGain();h.gain.value=95,c.connect(h),h.connect(l.frequency);const u=e.createGain();u.gain.value=.24,l.connect(u),u.connect(a),c.start(),s.push(c),r.push(l,c,h,u);for(const d of[146.83,220,221.4,329.63]){const p=e.createOscillator();p.type="sine",p.frequency.value=d*i;const m=e.createGain();m.gain.value=.22,p.connect(m),m.connect(l),p.start(),s.push(p),r.push(p,m)}}else{const l=e.createBiquadFilter();l.type="lowpass",l.frequency.value=460;const c=e.createGain();c.gain.value=.22,l.connect(c),c.connect(a),r.push(l,c);for(const h of[130.81,196,246.94,293.66]){const u=e.createOscillator();u.type="sine",u.frequency.value=h*i;const d=e.createGain();d.gain.value=.18,u.connect(d),d.connect(l),u.start(),s.push(u),r.push(u,d)}}return{output:a,sources:s,nodes:r}}rebuildStageEmitters(){if(!this.ctx||!this.dryBus||!this.reverbInputBus||!this.noiseBuffer)return;this.clearStageEmitters();const e=this.ctx,t=ev();for(let i=0;i<t.length;i++){const s=t[i],r=this.createEmitterSource(e,s.kind,s.pitchScale??1),a=e.createBiquadFilter();a.type="lowpass",a.frequency.value=16e3,a.Q.value=.7;const o=e.createGain();o.gain.value=s.gain;const l=e.createPanner();l.panningModel="HRTF",l.distanceModel="inverse",l.refDistance=s.refDistance,l.maxDistance=s.maxDistance,l.rolloffFactor=s.rolloffFactor,l.coneInnerAngle=360,l.coneOuterAngle=360,l.positionX.value=s.x,l.positionY.value=s.y,l.positionZ.value=s.z;const c=e.createGain();c.gain.value=s.gain*s.reverbSend*.42,r.output.connect(a),a.connect(o),o.connect(l),l.connect(this.dryBus),r.output.connect(c),c.connect(this.reverbInputBus),r.nodes.push(a,o,l,c),this.liveEmitters.push({spec:s,panner:l,occlusionFilter:a,directGain:o,reverbSendGain:c,sources:r.sources,nodes:r.nodes,smoothedOcclusion:0,baseDirectGain:s.gain,baseReverbSend:s.gain*s.reverbSend*.42})}}createOneShotPanner(e,t,i,s,r=1.6,a=65,o=1.15){const l=e.createPanner();return l.panningModel="HRTF",l.distanceModel="inverse",l.refDistance=r,l.maxDistance=a,l.rolloffFactor=o,l.positionX.setValueAtTime(t,e.currentTime),l.positionY.setValueAtTime(i,e.currentTime),l.positionZ.setValueAtTime(s,e.currentTime),l}updateSpatial(e){const{camera:t,isUnderwater:i,waterDepthAtFeet:s,dt:r,elapsedTime:a,waveAmplitude:o,hasOpenSky:l,colliders:c,cylinders:h}=e;if(this.currentWaterDepth=s,!this.initialized||!this.ctx||!this.underwaterFilter)return;const u=this.ctx,d=u.currentTime,p=Math.min(r,.05);this.listenerPos.copy(t.position),t.getWorldDirection(this.listenerForward),this.listenerUp.set(0,1,0).applyQuaternion(t.quaternion).normalize(),this.listenerRight.crossVectors(this.listenerForward,this.listenerUp).normalize();const m=u.listener;m.positionX&&(m.positionX.setTargetAtTime(this.listenerPos.x,d,.015),m.positionY.setTargetAtTime(this.listenerPos.y,d,.015),m.positionZ.setTargetAtTime(this.listenerPos.z,d,.015),m.forwardX.setTargetAtTime(this.listenerForward.x,d,.015),m.forwardY.setTargetAtTime(this.listenerForward.y,d,.015),m.forwardZ.setTargetAtTime(this.listenerForward.z,d,.015),m.upX.setTargetAtTime(this.listenerUp.x,d,.015),m.upY.setTargetAtTime(this.listenerUp.y,d,.015),m.upZ.setTargetAtTime(this.listenerUp.z,d,.015));const x=i?1:0;this.currentUnderwater+=(x-this.currentUnderwater)*(1-Math.exp(-9.5*p));const g=195*Math.pow(18500/195,1-this.currentUnderwater);this.underwaterFilter.frequency.setTargetAtTime(g,d,.032),this.underwaterFilter.Q.setTargetAtTime(.76+this.currentUnderwater*1.45,d,.045),this.underwaterPressureGain&&this.underwaterPressureGain.gain.setTargetAtTime(1e-4+this.currentUnderwater*.36,d,.065),this.underwaterStructureGain&&this.underwaterStructureGain.gain.setTargetAtTime(1e-4+this.currentUnderwater*.16,d,.11),this.probeAccum+=p,this.probeAccum>=.055&&(this.probeAccum=0,this.currentProbe=$g(this.listenerPos,this.listenerRight,this.listenerForward,c,h,l));const f=this.currentProbe;this.smoothedDarkThreshold+=(f.inDarkThreshold-this.smoothedDarkThreshold)*(1-Math.exp(-6.5*p));const A=se.smoothstep(f.openSkyRatio,.32,.85),M=1-A,v=se.clamp((7.5-f.widthMeters)/4.8,0,1)*se.clamp((8-f.ceilingDist)/4.5,0,1),_=se.smoothstep(f.averageRadius,16,44)*.55+se.smoothstep(f.ceilingDist,18,58)*.45,w=this.smoothedDarkThreshold,T=se.clamp((v*.72+w*.65)*M,.02,.92),E=se.clamp(_*M*(1-w*.82),.02,.98),S=se.clamp((1-Math.max(v,_*.85))*M*(1-w*.72),.04,.85),y=se.clamp(A*(1-w),.01,.72);if(this.tightGain?.gain.setTargetAtTime(T,d,.14),this.mediumGain?.gain.setTargetAtTime(S,d,.14),this.colossalGain?.gain.setTargetAtTime(E,d,.18),this.openAirGain?.gain.setTargetAtTime(y,d,.14),this.reverbColorFilter){const B=se.lerp(14800,960,w);this.reverbColorFilter.frequency.setTargetAtTime(B,d,.12)}if(this.reverbMasterGain){const B=se.lerp(.84,.34,A),R=se.lerp(1,.42,w),P=1-this.currentUnderwater*.74;this.reverbMasterGain.gain.setTargetAtTime(B*R*P,d,.08)}if(this.erLeftDelay&&this.erRightDelay&&this.erCeilDelay&&this.erGain){const R=se.clamp(f.leftDist*2/343,.004,.24),P=se.clamp(f.rightDist*2/343,.004,.24),I=se.clamp(f.ceilingDist*2/343,.006,.28);this.erLeftDelay.delayTime.setTargetAtTime(R,d,.08),this.erRightDelay.delayTime.setTargetAtTime(P,d,.08),this.erCeilDelay.delayTime.setTargetAtTime(I,d,.08);const F=(.28*M+.05)*(1-w*.65)*(1-this.currentUnderwater*.85);this.erGain.gain.setTargetAtTime(F,d,.09)}this.roomToneGain&&this.roomToneGain.gain.setTargetAtTime(.028*(1-this.currentUnderwater*.85),d,.15),this.occlusionAccum+=p;const b=this.occlusionAccum>=.075;b&&(this.occlusionAccum=0);for(let B=0;B<this.liveEmitters.length;B++){const R=this.liveEmitters[B],P=R.spec;let I=P.x;const F=P.y;let z=P.z;if(P.orbitRadius&&P.orbitSpeed){const Y=a*P.orbitSpeed+(P.orbitPhase??0);I+=Math.cos(Y)*P.orbitRadius,z+=Math.sin(Y)*P.orbitRadius,R.panner.positionX.setTargetAtTime(I,d,.05),R.panner.positionY.setTargetAtTime(F,d,.05),R.panner.positionZ.setTargetAtTime(z,d,.05)}const O=Math.hypot(I-this.listenerPos.x,F-this.listenerPos.y,z-this.listenerPos.z);if(b){const Y=O<P.maxDistance*1.15?Jg(this.listenerPos.x,this.listenerPos.y,this.listenerPos.z,I,F,z,c,h):1;R.smoothedOcclusion+=(Y-R.smoothedOcclusion)*.42}const H=Math.max(R.smoothedOcclusion,w*.88),Q=se.clamp(18e3*Math.exp(-O*.015),1150,18e3),oe=se.lerp(Q,420,H);R.occlusionFilter.frequency.setTargetAtTime(oe,d,.08);const ee=se.lerp(1,.22,H)*(1-w*.62);R.directGain.gain.setTargetAtTime(R.baseDirectGain*ee,d,.08);const ve=1/(1+O/Math.max(1,P.refDistance)*.65),W=se.lerp(1,.72,H)*(1-w*.75);R.reverbSendGain.gain.setTargetAtTime(R.baseReverbSend*ve*W,d,.1)}i?(this.underwaterBubbleTimer-=p,this.underwaterBubbleTimer<=0&&(this.underwaterBubbleTimer=1.1+Math.random()*2.4,this.playUnderwaterAmbientBubble())):o>.2&&(this.waveSlapTimer-=p,this.waveSlapTimer<=0&&(this.waveSlapTimer=1.8+Math.random()*3.1,this.playDirectionalWaveWallSlap(o)))}playUnderwaterAmbientBubble(){if(!this.ctx||!this.underwaterDirectBus)return;const e=this.ctx,t=e.currentTime,i=1+Math.floor(Math.random()*3);for(let s=0;s<i;s++){const r=s*(.06+Math.random()*.09),a=e.createOscillator();a.type="sine";const o=220+Math.random()*210;a.frequency.setValueAtTime(o,t+r),a.frequency.exponentialRampToValueAtTime(o*1.85,t+r+.065);const l=e.createGain();l.gain.setValueAtTime(1e-4,t+r),l.gain.linearRampToValueAtTime(.022,t+r+.012),l.gain.exponentialRampToValueAtTime(1e-4,t+r+.075);const c=e.createStereoPanner();c.pan.value=(Math.random()-.5)*1.4,a.connect(l),l.connect(c),c.connect(this.underwaterDirectBus),a.start(t+r),a.stop(t+r+.09)}}playDirectionalWaveWallSlap(e){if(!this.ctx||!this.dryBus||!this.reverbInputBus||!this.noiseBuffer||this.smoothedDarkThreshold>.65)return;const t=this.ctx,i=t.currentTime,s=Math.random()*Math.PI*2,r=8+Math.random()*26,a=this.listenerPos.x+Math.cos(s)*r,o=this.listenerPos.z+Math.sin(s)*r,c=this.createOneShotPanner(t,a,.25,o,6,95,1.05),h=t.createBufferSource();h.buffer=this.noiseBuffer;const u=t.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(240+Math.random()*140,i),u.frequency.exponentialRampToValueAtTime(680+Math.random()*220,i+.16),u.frequency.exponentialRampToValueAtTime(180,i+.72),u.Q.value=1.25;const d=Math.min(.32,.14+e*.48),p=t.createGain();p.gain.setValueAtTime(1e-4,i),p.gain.linearRampToValueAtTime(d,i+.11),p.gain.exponentialRampToValueAtTime(1e-4,i+.78);const m=t.createGain();m.gain.value=.62,h.connect(u),u.connect(p),p.connect(c),c.connect(this.dryBus),p.connect(m),m.connect(this.reverbInputBus),h.start(i,Math.random()*2.2,.82)}playSubmerge(e){if(!this.initialized||!this.ctx||!this.underwaterDirectBus||!this.noiseBuffer)return;const t=this.ctx,i=t.currentTime,s=Math.min(1.15,Math.max(.5,e*.36)),r=t.createOscillator();r.type="sine",r.frequency.setValueAtTime(132,i),r.frequency.exponentialRampToValueAtTime(38,i+.26);const a=t.createGain();a.gain.setValueAtTime(.34*s,i),a.gain.exponentialRampToValueAtTime(1e-4,i+.3),r.connect(a),a.connect(this.underwaterDirectBus),r.start(i),r.stop(i+.32);const o=t.createBufferSource();o.buffer=this.noiseBuffer;const l=t.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(720,i),l.frequency.exponentialRampToValueAtTime(125,i+.56),l.Q.value=1.75;const c=t.createGain();c.gain.setValueAtTime(.001,i),c.gain.linearRampToValueAtTime(.3*s,i+.05),c.gain.exponentialRampToValueAtTime(1e-4,i+.62),o.connect(l),l.connect(c),c.connect(this.underwaterDirectBus),o.start(i,Math.random()*1.5,.66);for(let h=0;h<4;h++){const u=.08+h*.085+Math.random()*.04,d=t.createOscillator();d.type="sine";const p=190+Math.random()*180;d.frequency.setValueAtTime(p,i+u),d.frequency.exponentialRampToValueAtTime(p*1.9,i+u+.07);const m=t.createGain();m.gain.setValueAtTime(1e-4,i+u),m.gain.linearRampToValueAtTime(.036*s,i+u+.015),m.gain.exponentialRampToValueAtTime(1e-4,i+u+.08),d.connect(m),m.connect(this.underwaterDirectBus),d.start(i+u),d.stop(i+u+.09)}}playEmerge(){if(!this.initialized||!this.ctx||!this.dryBus||!this.reverbInputBus||!this.noiseBuffer)return;const e=this.ctx,t=e.currentTime,i=e.createBufferSource();i.buffer=this.noiseBuffer;const s=e.createBiquadFilter();s.type="bandpass",s.frequency.setValueAtTime(320,t),s.frequency.exponentialRampToValueAtTime(1850,t+.14),s.frequency.exponentialRampToValueAtTime(580,t+.56),s.Q.value=1.1;const r=e.createGain();r.gain.setValueAtTime(.001,t),r.gain.linearRampToValueAtTime(.28,t+.045),r.gain.exponentialRampToValueAtTime(1e-4,t+.62),i.connect(s),s.connect(r),r.connect(this.dryBus),r.connect(this.reverbInputBus),i.start(t,Math.random()*1.4,.66);for(let a=0;a<3;a++){const o=.14+a*.11+Math.random()*.05;this.playSpatialWaterDrip(this.listenerPos.x+(Math.random()-.5)*.6,this.listenerPos.y-1.1,this.listenerPos.z+(Math.random()-.5)*.6,o,.034)}}playSpatialWaterDrip(e,t,i,s,r){if(!this.ctx||!this.dryBus||!this.reverbInputBus)return;const a=this.ctx,o=a.currentTime+s,l=a.createOscillator();l.type="sine";const c=980+Math.random()*880;l.frequency.setValueAtTime(c,o),l.frequency.exponentialRampToValueAtTime(c*1.65,o+.042);const h=a.createGain();h.gain.setValueAtTime(1e-4,o),h.gain.linearRampToValueAtTime(r,o+.006),h.gain.exponentialRampToValueAtTime(1e-4,o+.055);const u=this.createOneShotPanner(a,e,t,i,1.2,24,1.3);l.connect(h),h.connect(u),u.connect(this.dryBus),h.connect(this.reverbInputBus),l.start(o),l.stop(o+.065)}playFootstep(e,t,i=1){if(this.currentUnderwater>.08||this.currentWaterDepth>.06||!this.initialized||!this.ctx||!this.dryBus||!this.reverbInputBus||!this.noiseBuffer)return;const s=this.ctx,r=s.currentTime,a=Math.min(1.15,Math.max(.32,e/4.3)),o=.86+Math.random()*.28,l=this.listenerPos.x+this.listenerRight.x*.16*i,c=this.listenerPos.y-1.5,h=this.listenerPos.z+this.listenerRight.z*.16*i,u=this.createOneShotPanner(s,l,c,h,1.2,36,1.25),d=s.createOscillator();d.type="triangle",d.frequency.setValueAtTime(340*o,r),d.frequency.exponentialRampToValueAtTime(94*o,r+.048);const p=s.createGain();p.gain.setValueAtTime(.11*a,r),p.gain.exponentialRampToValueAtTime(1e-4,r+.058);const m=s.createBufferSource();m.buffer=this.noiseBuffer;const x=s.createBiquadFilter();x.type="bandpass",x.frequency.value=(t?2350:1680)*o,x.Q.value=t?1.85:2.9;const g=s.createGain();g.gain.setValueAtTime((t?.145:.085)*a,r),g.gain.exponentialRampToValueAtTime(1e-4,r+(t?.082:.046));const f=s.createGain();f.gain.value=.72,d.connect(p),m.connect(x),x.connect(g),p.connect(u),g.connect(u),u.connect(this.dryBus),p.connect(f),g.connect(f),f.connect(this.reverbInputBus),d.start(r),d.stop(r+.065),m.start(r,Math.random()*2,.095)}playWadeStep(e,t,i=1){if(this.currentUnderwater>.12||!this.initialized||!this.ctx||!this.dryBus||!this.reverbInputBus||!this.noiseBuffer)return;const s=this.ctx,r=s.currentTime,a=se.clamp(t/.85,.12,1),o=Math.min(1.15,(.38+e*.16)*(.58+a*.64)),l=this.listenerPos.x+this.listenerRight.x*.2*i,c=this.listenerPos.y-1.35,h=this.listenerPos.z+this.listenerRight.z*.2*i,u=this.createOneShotPanner(s,l,c,h,1.6,44,1.2),d=s.createOscillator();d.type="sine";const p=165+Math.random()*85-a*35;d.frequency.setValueAtTime(p,r),d.frequency.exponentialRampToValueAtTime(p*1.9,r+.085),d.frequency.exponentialRampToValueAtTime(p*.68,r+.26);const m=s.createGain();m.gain.setValueAtTime(.001,r),m.gain.linearRampToValueAtTime(.105*o,r+.03),m.gain.exponentialRampToValueAtTime(1e-4,r+.28);const x=s.createBufferSource();x.buffer=this.noiseBuffer;const g=s.createBiquadFilter();g.type="bandpass",g.frequency.setValueAtTime(240+Math.random()*90,r),g.frequency.exponentialRampToValueAtTime(640+e*90,r+.14),g.frequency.exponentialRampToValueAtTime(190,r+.44),g.Q.value=1.5;const f=s.createGain();f.gain.setValueAtTime(.001,r),f.gain.linearRampToValueAtTime(.24*o,r+.055),f.gain.exponentialRampToValueAtTime(1e-4,r+.46);const A=s.createGain();if(A.gain.value=.68,d.connect(m),x.connect(g),g.connect(f),m.connect(u),f.connect(u),u.connect(this.dryBus),m.connect(A),f.connect(A),A.connect(this.reverbInputBus),d.start(r),d.stop(r+.3),x.start(r,Math.random()*2,.48),e>1.8){const M=s.createBufferSource();M.buffer=this.noiseBuffer;const v=s.createBiquadFilter();v.type="bandpass",v.frequency.setValueAtTime(1350+Math.random()*350,r+.03),v.frequency.exponentialRampToValueAtTime(520,r+.28),v.Q.value=1.4;const _=s.createGain();_.gain.setValueAtTime(.001,r+.025),_.gain.linearRampToValueAtTime(.095*o,r+.06),_.gain.exponentialRampToValueAtTime(1e-4,r+.3),M.connect(v),v.connect(_),_.connect(u),_.connect(A),M.start(r+.025,Math.random()*2,.32)}}playSwimStroke(e,t){if(!this.initialized||!this.ctx||!this.dryBus||!this.reverbInputBus||!this.underwaterDirectBus||!this.noiseBuffer)return;const i=this.ctx,s=i.currentTime,r=Math.min(1.15,.42+e*.16);if(t){const m=i.createBufferSource();m.buffer=this.noiseBuffer;const x=i.createBiquadFilter();x.type="lowpass",x.frequency.setValueAtTime(92,s),x.frequency.exponentialRampToValueAtTime(240+Math.random()*50,s+.2),x.frequency.exponentialRampToValueAtTime(76,s+.64),x.Q.value=1.65;const g=i.createGain();g.gain.setValueAtTime(.001,s),g.gain.linearRampToValueAtTime(.32*r,s+.15),g.gain.exponentialRampToValueAtTime(1e-4,s+.68);const f=i.createStereoPanner();f.pan.value=(Math.random()-.5)*.55,m.connect(x),x.connect(g),g.connect(f),f.connect(this.underwaterDirectBus),m.start(s,Math.random()*1.8,.72);for(let A=0;A<3;A++){const M=.07+A*.12+Math.random()*.05,v=i.createOscillator();v.type="sine";const _=195+Math.random()*160;v.frequency.setValueAtTime(_,s+M),v.frequency.exponentialRampToValueAtTime(_*1.82,s+M+.068);const w=i.createGain();w.gain.setValueAtTime(1e-4,s+M),w.gain.linearRampToValueAtTime(.032*r,s+M+.014),w.gain.exponentialRampToValueAtTime(1e-4,s+M+.078);const T=i.createStereoPanner();T.pan.value=(Math.random()-.5)*1.1,v.connect(w),w.connect(T),T.connect(this.underwaterDirectBus),v.start(s+M),v.stop(s+M+.09)}return}const a=this.listenerPos.x+this.listenerForward.x*.45,o=this.listenerPos.y-.45,l=this.listenerPos.z+this.listenerForward.z*.45,c=this.createOneShotPanner(i,a,o,l,1.5,42,1.2),h=i.createBufferSource();h.buffer=this.noiseBuffer;const u=i.createBiquadFilter();u.type="bandpass",u.frequency.setValueAtTime(220,s),u.frequency.exponentialRampToValueAtTime(620,s+.22),u.frequency.exponentialRampToValueAtTime(155,s+.58),u.Q.value=1.3;const d=i.createGain();d.gain.setValueAtTime(.001,s),d.gain.linearRampToValueAtTime(.28*r,s+.14),d.gain.exponentialRampToValueAtTime(1e-4,s+.6);const p=i.createGain();p.gain.value=.65,h.connect(u),u.connect(d),d.connect(c),c.connect(this.dryBus),d.connect(p),p.connect(this.reverbInputBus),h.start(s,Math.random()*1.8,.64)}playLadderStep(e,t,i){if(!this.initialized||!this.ctx||!this.dryBus||!this.reverbInputBus||!this.noiseBuffer)return;const s=this.ctx,r=s.currentTime,a=i?-1:1,o=this.listenerPos.x+this.listenerForward.x*.42+this.listenerRight.x*.22*a,l=this.listenerPos.y+(i?-1.15:-.15),c=this.listenerPos.z+this.listenerForward.z*.42+this.listenerRight.z*.22*a,h=this.createOneShotPanner(s,o,l,c,1.2,48,1.2),u=s.createGain();u.gain.value=.72;const d=t==="steel",p=(d?.74:1)*(i?.88:1.08)*(.9+Math.random()*.2),m=s.createOscillator();m.type="sine",m.frequency.setValueAtTime((i?162:205)*p,r),m.frequency.exponentialRampToValueAtTime(58*p,r+.068);const x=s.createGain();x.gain.setValueAtTime(i?.16:.085,r),x.gain.exponentialRampToValueAtTime(1e-4,r+.078),m.connect(x),x.connect(h),x.connect(u),m.start(r),m.stop(r+.088);const g=d?[[410*p,.082,.14],[920*p,.044,.1],[1740*p,.022,.065]]:[[555*p,.07,.13],[1220*p,.04,.092],[2240*p,.019,.058]];for(const[v,_,w]of g){const T=s.createOscillator();T.type="triangle";const E=.95+Math.random()*.1;T.frequency.setValueAtTime(v*E,r);const S=s.createGain();S.gain.setValueAtTime(_*(i?1.15:.76),r),S.gain.exponentialRampToValueAtTime(1e-4,r+w*(.85+Math.random()*.3)),T.connect(S),S.connect(h),S.connect(u),T.start(r),T.stop(r+w+.03)}const f=s.createBufferSource();f.buffer=this.noiseBuffer;const A=s.createBiquadFilter();A.type="bandpass",A.frequency.setValueAtTime((e?2150:1520)*(.88+Math.random()*.24),r),A.frequency.exponentialRampToValueAtTime(920,r+.085),A.Q.value=e?2.1:3.2;const M=s.createGain();M.gain.setValueAtTime(e?.105:.065,r),M.gain.exponentialRampToValueAtTime(1e-4,r+(e?.082:.052)),f.connect(A),A.connect(M),M.connect(h),M.connect(u),f.start(r,Math.random()*2,.095),h.connect(this.dryBus),u.connect(this.reverbInputBus),e&&Math.random()<.72&&this.playSpatialWaterDrip(o+(Math.random()-.5)*.3,l-.4,c+(Math.random()-.5)*.3,.06+Math.random()*.12,.032)}playSplash(e){if(!this.initialized||!this.ctx||!this.dryBus||!this.reverbInputBus||!this.noiseBuffer)return;const t=this.ctx,i=t.currentTime,s=Math.min(1,Math.max(.25,e)),r=this.createOneShotPanner(t,this.listenerPos.x,this.listenerPos.y-1.2,this.listenerPos.z,1.8,54,1.15),a=t.createGain();a.gain.value=.74;const o=t.createOscillator();o.type="sine",o.frequency.setValueAtTime(140,i),o.frequency.exponentialRampToValueAtTime(36,i+.19);const l=t.createGain();l.gain.setValueAtTime(.3*s,i),l.gain.exponentialRampToValueAtTime(1e-4,i+.23),o.connect(l),l.connect(r),l.connect(a),o.start(i),o.stop(i+.25);const c=t.createBufferSource();c.buffer=this.noiseBuffer;const h=t.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(1280,i),h.frequency.exponentialRampToValueAtTime(340,i+.58),h.Q.value=.88;const u=t.createGain();u.gain.setValueAtTime(.001,i),u.gain.linearRampToValueAtTime(.34*s,i+.025),u.gain.exponentialRampToValueAtTime(1e-4,i+.62),c.connect(h),h.connect(u),u.connect(r),u.connect(a),c.start(i,Math.random()*1.4,.66),r.connect(this.dryBus),a.connect(this.reverbInputBus)}playMantle(e=!1){if(!this.initialized||!this.ctx||!this.dryBus||!this.reverbInputBus||!this.noiseBuffer)return;const t=this.ctx,i=t.currentTime,s=this.listenerPos.x+this.listenerForward.x*.45,r=this.listenerPos.y-.25,a=this.listenerPos.z+this.listenerForward.z*.45,o=this.createOneShotPanner(t,s,r,a,1.4,38,1.2),l=t.createGain();l.gain.value=.68;const c=t.createBufferSource();c.buffer=this.noiseBuffer;const h=t.createBiquadFilter();h.type="bandpass",h.frequency.setValueAtTime(e?1180:880,i),h.frequency.exponentialRampToValueAtTime(310,i+.15),h.Q.value=1.45;const u=t.createGain();u.gain.setValueAtTime(e?.24:.18,i),u.gain.exponentialRampToValueAtTime(1e-4,i+.17),c.connect(h),h.connect(u),u.connect(o),u.connect(l),c.start(i,Math.random()*1.2,.19);const d=t.createOscillator();d.type="sine",d.frequency.setValueAtTime(104,i+.28),d.frequency.exponentialRampToValueAtTime(44,i+.44);const p=t.createGain();p.gain.setValueAtTime(1e-4,i+.27),p.gain.linearRampToValueAtTime(.16,i+.3),p.gain.exponentialRampToValueAtTime(1e-4,i+.46),d.connect(p),p.connect(o),d.start(i+.27),d.stop(i+.48),o.connect(this.dryBus),l.connect(this.reverbInputBus),e&&(this.playSpatialWaterDrip(s-.2,r-.5,a,.18,.036),this.playSpatialWaterDrip(s+.25,r-.6,a,.34,.03))}playFlashlightClick(){if(!this.initialized||!this.ctx||!this.dryBus||!this.noiseBuffer)return;const e=this.ctx,t=e.currentTime,i=e.createBufferSource();i.buffer=this.noiseBuffer;const s=e.createBiquadFilter();s.type="highpass",s.frequency.value=2600;const r=e.createGain();r.gain.setValueAtTime(.14,t),r.gain.exponentialRampToValueAtTime(1e-4,t+.022),i.connect(s),s.connect(r),r.connect(this.dryBus),i.start(t,.2,.03)}dispose(){this.clearStageEmitters(),this.ctx&&(this.ctx.close(),this.ctx=null),this.initialized=!1}}/**
 * postprocessing v6.39.6 build Sun Nov 01 2026
 * https://github.com/pmndrs/postprocessing
 * Copyright 2015-2026 Raoul van Rüschen
 * @license Zlib
 */var nv=(()=>{const n=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),e=new Float32Array([0,0,2,0,0,2]),t=new wt;return t.setAttribute("position",new xt(n,3)),t.setAttribute("uv",new xt(e,2)),t})(),on=class Go{static get fullscreenGeometry(){return nv}constructor(e="Pass",t=new Qs,i=new Qo){this.name=e,this.renderer=null,this.scene=t,this.camera=i,this.screen=null,this.rtt=!0,this.needsSwap=!0,this.needsDepthBlit=!1,this.needsDepthTexture=!1,this.enabled=!0}get renderToScreen(){return!this.rtt}set renderToScreen(e){if(this.rtt===e){const t=this.fullscreenMaterial;t!==null&&(t.needsUpdate=!0),this.rtt=!e}}set mainScene(e){}set mainCamera(e){}setRenderer(e){this.renderer=e}isEnabled(){return this.enabled}setEnabled(e){this.enabled=e}get fullscreenMaterial(){return this.screen!==null?this.screen.material:null}set fullscreenMaterial(e){let t=this.screen;t!==null?t.material=e:(t=new Ne(Go.fullscreenGeometry,e),t.frustumCulled=!1,this.scene===null&&(this.scene=new Qs),this.scene.add(t),this.screen=t)}getFullscreenMaterial(){return this.fullscreenMaterial}setFullscreenMaterial(e){this.fullscreenMaterial=e}getDepthTexture(){return null}setDepthTexture(e,t=Vi){}render(e,t,i,s,r){throw new Error("Render method not implemented!")}setSize(e,t){}initialize(e,t,i){}dispose(){for(const e of Object.keys(this)){const t=this[e];(t instanceof bt||t instanceof wi||t instanceof Ft||t instanceof Go)&&this[e].dispose()}this.fullscreenMaterial!==null&&this.fullscreenMaterial.dispose()}},iv=class extends on{constructor(){super("ClearMaskPass",null,null),this.needsSwap=!1}render(n,e,t,i,s){const r=n.state.buffers.stencil;r.setLocked(!1),r.setTest(!1)}},sv=`#ifdef COLOR_WRITE
#include <common>
#include <dithering_pars_fragment>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#endif
#ifdef DEPTH_WRITE
#include <packing>
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}
#endif
#ifdef USE_WEIGHTS
uniform vec4 channelWeights;
#endif
uniform float opacity;varying vec2 vUv;void main(){
#ifdef COLOR_WRITE
vec4 texel=texture2D(inputBuffer,vUv);
#ifdef USE_WEIGHTS
texel*=channelWeights;
#endif
gl_FragColor=opacity*texel;
#ifdef COLOR_SPACE_CONVERSION
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
#else
gl_FragColor=vec4(0.0);
#endif
#ifdef DEPTH_WRITE
gl_FragDepth=readDepth(vUv);
#endif
}`,nl="varying vec2 vUv;void main(){vUv=position.xy*0.5+0.5;gl_Position=vec4(position.xy,1.0,1.0);}",gu=class extends yt{constructor(){super({name:"CopyMaterial",defines:{COLOR_SPACE_CONVERSION:"1",DEPTH_PACKING:"0",COLOR_WRITE:"1"},uniforms:{inputBuffer:new be(null),depthBuffer:new be(null),channelWeights:new be(null),opacity:new be(1)},blending:Yt,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:sv,vertexShader:nl}),this.depthFunc=Zr}get inputBuffer(){return this.uniforms.inputBuffer.value}set inputBuffer(n){const e=n!==null;this.colorWrite!==e&&(e?this.defines.COLOR_WRITE=!0:delete this.defines.COLOR_WRITE,this.colorWrite=e,this.needsUpdate=!0),this.uniforms.inputBuffer.value=n}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(n){const e=n!==null;this.depthWrite!==e&&(e?this.defines.DEPTH_WRITE=!0:delete this.defines.DEPTH_WRITE,this.depthTest=e,this.depthWrite=e,this.needsUpdate=!0),this.uniforms.depthBuffer.value=n}set depthPacking(n){this.defines.DEPTH_PACKING=n.toFixed(0),this.needsUpdate=!0}get colorSpaceConversion(){return this.defines.COLOR_SPACE_CONVERSION!==void 0}set colorSpaceConversion(n){this.colorSpaceConversion!==n&&(n?this.defines.COLOR_SPACE_CONVERSION=!0:delete this.defines.COLOR_SPACE_CONVERSION,this.needsUpdate=!0)}get channelWeights(){return this.uniforms.channelWeights.value}set channelWeights(n){n!==null?(this.defines.USE_WEIGHTS="1",this.uniforms.channelWeights.value=n):delete this.defines.USE_WEIGHTS,this.needsUpdate=!0}setInputBuffer(n){this.uniforms.inputBuffer.value=n}getOpacity(n){return this.uniforms.opacity.value}setOpacity(n){this.uniforms.opacity.value=n}},vu=class extends on{constructor(n,e=!0){super("CopyPass"),this.fullscreenMaterial=new gu,this.needsSwap=!1,this.renderTarget=n,n===void 0&&(this.renderTarget=new bt(1,1,{minFilter:At,magFilter:At,stencilBuffer:!1,depthBuffer:!1}),this.renderTarget.texture.name="CopyPass.Target"),this.autoResize=e}get resize(){return this.autoResize}set resize(n){this.autoResize=n}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}setAutoResizeEnabled(n){this.autoResize=n}render(n,e,t,i,s){this.fullscreenMaterial.inputBuffer=e.texture,n.setRenderTarget(this.renderToScreen?null:this.renderTarget),n.render(this.scene,this.camera)}setSize(n,e){this.autoResize&&this.renderTarget.setSize(n,e)}initialize(n,e,t){t!==void 0&&(this.renderTarget.texture.type=t,t!==Wt?this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1":n!==null&&n.outputColorSpace===ht&&(this.renderTarget.texture.colorSpace=ht))}},wc=new ze,il=class extends on{constructor(n=!0,e=!0,t=!1){super("ClearPass",null,null),this.needsSwap=!1,this.color=n,this.depth=e,this.stencil=t,this.overrideClearColor=null,this.overrideClearAlpha=-1}setClearFlags(n,e,t){this.color=n,this.depth=e,this.stencil=t}getOverrideClearColor(){return this.overrideClearColor}setOverrideClearColor(n){this.overrideClearColor=n}getOverrideClearAlpha(){return this.overrideClearAlpha}setOverrideClearAlpha(n){this.overrideClearAlpha=n}render(n,e,t,i,s){const r=this.overrideClearColor,a=this.overrideClearAlpha,o=n.getClearAlpha(),l=r!==null,c=a>=0;l?(n.getClearColor(wc),n.setClearColor(r,c?a:o)):c&&n.setClearAlpha(a),n.setRenderTarget(this.renderToScreen?null:e),n.clear(this.color,this.depth,this.stencil),l?n.setClearColor(wc,o):c&&n.setClearAlpha(o)}},rv=class extends on{constructor(n,e){super("MaskPass",n,e),this.needsSwap=!1,this.clearPass=new il(!1,!1,!0),this.inverse=!1}set mainScene(n){this.scene=n}set mainCamera(n){this.camera=n}get inverted(){return this.inverse}set inverted(n){this.inverse=n}get clear(){return this.clearPass.enabled}set clear(n){this.clearPass.enabled=n}getClearPass(){return this.clearPass}isInverted(){return this.inverted}setInverted(n){this.inverted=n}render(n,e,t,i,s){const r=n.getContext(),a=n.state.buffers,o=this.scene,l=this.camera,c=this.clearPass,h=this.inverted?0:1,u=1-h;a.color.setMask(!1),a.depth.setMask(!1),a.color.setLocked(!0),a.depth.setLocked(!0),a.stencil.setTest(!0),a.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),a.stencil.setFunc(r.ALWAYS,h,4294967295),a.stencil.setClear(u),a.stencil.setLocked(!0),this.clearPass.enabled&&(this.renderToScreen?c.render(n,null):(c.render(n,e),c.render(n,t))),this.renderToScreen?(n.setRenderTarget(null),n.render(o,l)):(n.setRenderTarget(e),n.render(o,l),n.setRenderTarget(t),n.render(o,l)),a.color.setLocked(!1),a.depth.setLocked(!1),a.stencil.setLocked(!1),a.stencil.setFunc(r.EQUAL,1,4294967295),a.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),a.stencil.setLocked(!0)}};function av(n,e){const t=n.getContext();if(e<=0||typeof t.renderbufferStorageMultisample!="function")return 0;const i=t.getParameter(t.MAX_SAMPLES),s=Math.min(e,i);if(s<=0)return 0;const r=t.getParameter(t.RENDERBUFFER_BINDING),a=t.createRenderbuffer();try{return t.bindRenderbuffer(t.RENDERBUFFER,a),t.renderbufferStorageMultisample(t.RENDERBUFFER,s,t.RGBA8,1,1),s}catch{return 0}finally{t.bindRenderbuffer(t.RENDERBUFFER,r),t.deleteRenderbuffer(a)}}var Ha=1/1e3,ov=1e3,lv=class{constructor(){this.startTime=performance.now(),this.previousTime=0,this.currentTime=0,this._delta=0,this._elapsed=0,this._fixedDelta=1e3/60,this.timescale=1,this.useFixedDelta=!1,this._autoReset=!1}get autoReset(){return this._autoReset}set autoReset(n){typeof document<"u"&&document.hidden!==void 0&&(n?document.addEventListener("visibilitychange",this):document.removeEventListener("visibilitychange",this),this._autoReset=n)}get delta(){return this._delta*Ha}get fixedDelta(){return this._fixedDelta*Ha}set fixedDelta(n){this._fixedDelta=n*ov}get elapsed(){return this._elapsed*Ha}update(n){this.useFixedDelta?this._delta=this.fixedDelta:(this.previousTime=this.currentTime,this.currentTime=(n!==void 0?n:performance.now())-this.startTime,this._delta=this.currentTime-this.previousTime),this._delta*=this.timescale,this._elapsed+=this._delta}reset(){this._delta=0,this._elapsed=0,this.currentTime=performance.now()-this.startTime}getDelta(){return this.delta}getElapsed(){return this.elapsed}handleEvent(n){document.hidden||(this.currentTime=performance.now()-this.startTime)}dispose(){this.autoReset=!1}},cv=class{constructor(n=null,{depthBuffer:e=!0,stencilBuffer:t=!1,multisampling:i=0,frameBufferType:s=Wt}={}){this.renderer=null,this.inputBuffer=this.createBuffer(e,t,s,i),this.outputBuffer=this.inputBuffer.clone(),this.copyPass=new vu,this.depthRenderTarget=null,this.passes=[],this.timer=new lv,this.autoRenderToScreen=!0,this.setRenderer(n)}get stableDepthTexture(){return this.depthRenderTarget===null?null:this.depthRenderTarget.depthTexture}get multisampling(){return this.inputBuffer.samples}set multisampling(n){const e=this.renderer===null?n:av(this.renderer,n);this.multisampling!==e&&(this.inputBuffer.samples=e,this.outputBuffer.samples=e,this.inputBuffer.dispose(),this.outputBuffer.dispose())}getTimer(){return this.timer}getRenderer(){return this.renderer}setRenderer(n){if(this.renderer=n,n!==null){const e=n.getSize(new me),t=n.getContext().getContextAttributes().alpha,i=this.inputBuffer.texture.type;i===Wt&&n.outputColorSpace===ht&&(this.inputBuffer.texture.colorSpace=ht,this.outputBuffer.texture.colorSpace=ht,this.inputBuffer.dispose(),this.outputBuffer.dispose());const s=this.multisampling;this.multisampling=s,n.autoClear=!1,this.setSize(e.width,e.height);for(const r of this.passes)r.initialize(n,t,i)}}replaceRenderer(n,e=!0){const t=this.renderer,i=t.domElement.parentNode;return this.setRenderer(n),e&&i!==null&&(i.removeChild(t.domElement),i.appendChild(n.domElement)),t}createDepthTexture(){const n=new ms;n.name="EffectComposer.InputDepth",this.inputBuffer.stencilBuffer?(n.format=Gi,n.type=zi):n.type=Cn;const e=new ms;e.format=n.format,e.type=n.type,e.name="EffectComposer.OutputDepth";const t=new ms;t.format=n.format,t.type=n.type,t.name="EffectComposer.StableDepth",this.inputBuffer.depthTexture=n,this.outputBuffer.depthTexture=e,this.inputBuffer.dispose(),this.outputBuffer.dispose();const{width:i,height:s}=this.inputBuffer;this.depthRenderTarget=new bt(i,s,{depthBuffer:!0,stencilBuffer:this.inputBuffer.stencilBuffer,depthTexture:t})}blitDepthBuffer(n){const e=this.renderer,t=this.depthRenderTarget,i=e.properties,s=e.getContext();e.setRenderTarget(t);const r=i.get(n).__webglFramebuffer,a=i.get(t).__webglFramebuffer,o=n.stencilBuffer?s.DEPTH_BUFFER_BIT|s.STENCIL_BUFFER_BIT:s.DEPTH_BUFFER_BIT;s.bindFramebuffer(s.READ_FRAMEBUFFER,r),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,a),s.blitFramebuffer(0,0,n.width,n.height,0,0,t.width,t.height,o,s.NEAREST),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),e.setRenderTarget(null)}deleteDepthTexture(){const n=this.stableDepthTexture;for(const e of this.passes)e.getDepthTexture()===n&&e.setDepthTexture(null);this.depthRenderTarget!==null&&(this.depthRenderTarget.dispose(),this.depthRenderTarget=null),this.inputBuffer.depthTexture!==null&&(this.inputBuffer.depthTexture.dispose(),this.inputBuffer.depthTexture=null),this.outputBuffer.depthTexture!==null&&(this.outputBuffer.depthTexture.dispose(),this.outputBuffer.depthTexture=null)}createBuffer(n,e,t,i){const s=this.renderer,r=s===null?new me:s.getDrawingBufferSize(new me),a=new bt(r.width,r.height,{minFilter:At,magFilter:At,samples:i,stencilBuffer:e,depthBuffer:n,type:t});return t===Wt&&s!==null&&s.outputColorSpace===ht&&(a.texture.colorSpace=ht),a.texture.name="EffectComposer.Buffer",a.texture.generateMipmaps=!1,a}setMainScene(n){for(const e of this.passes)e.mainScene=n}setMainCamera(n){for(const e of this.passes)e.mainCamera=n}addPass(n,e){const t=this.passes,i=this.renderer,s=i.getDrawingBufferSize(new me),r=i.getContext().getContextAttributes().alpha,a=this.inputBuffer.texture.type;if(n.renderer=i,n.setSize(s.width,s.height),n.initialize(i,r,a),this.autoRenderToScreen&&(t.length>0&&(t[t.length-1].renderToScreen=!1),n.renderToScreen&&(this.autoRenderToScreen=!1)),e!==void 0?t.splice(e,0,n):t.push(n),this.autoRenderToScreen&&(t[t.length-1].renderToScreen=!0),n.needsDepthTexture||this.depthRenderTarget!==null)if(this.depthRenderTarget===null){this.createDepthTexture();for(const o of t)o.setDepthTexture(this.stableDepthTexture)}else n.setDepthTexture(this.stableDepthTexture)}removePass(n){const e=this.passes,t=e.indexOf(n);if(t!==-1&&e.splice(t,1).length>0){const r=this.stableDepthTexture;if(r!==null){const a=(l,c)=>l||c.needsDepthTexture;e.reduce(a,!1)||(n.getDepthTexture()===r&&n.setDepthTexture(null),this.deleteDepthTexture())}this.autoRenderToScreen&&t===e.length&&(n.renderToScreen=!1,e.length>0&&(e[e.length-1].renderToScreen=!0))}}removeAllPasses(){const n=this.passes;this.deleteDepthTexture(),n.length>0&&(this.autoRenderToScreen&&(n[n.length-1].renderToScreen=!1),this.passes=[])}render(n){const e=this.renderer,t=this.copyPass;let i=this.inputBuffer,s=this.outputBuffer,r,a=!1;n===void 0&&(this.timer.update(),n=this.timer.getDelta());for(const o of this.passes)if(o.enabled){if(o.render(e,i,s,n,a),o.needsDepthBlit&&this.depthRenderTarget!==null&&this.blitDepthBuffer(i),o.needsSwap){if(a){t.renderToScreen=o.renderToScreen;const l=e.getContext(),c=e.state.buffers.stencil;c.setFunc(l.NOTEQUAL,1,4294967295),t.render(e,i,s,n,a),c.setFunc(l.EQUAL,1,4294967295)}r=i,i=s,s=r}o instanceof rv?a=!0:o instanceof iv&&(a=!1)}}setSize(n,e,t){const i=this.renderer,s=i.getSize(new me);(n===void 0||e===void 0)&&(n=s.width,e=s.height),(s.width!==n||s.height!==e)&&i.setSize(n,e,t);const r=i.getDrawingBufferSize(new me);this.inputBuffer.setSize(r.width,r.height),this.outputBuffer.setSize(r.width,r.height),this.depthRenderTarget!==null&&this.depthRenderTarget.setSize(r.width,r.height);for(const a of this.passes)a.setSize(r.width,r.height)}reset(){this.dispose(),this.autoRenderToScreen=!0}dispose(){for(const n of this.passes)n.dispose();this.deleteDepthTexture(),this.inputBuffer.dispose(),this.outputBuffer.dispose(),this.copyPass.dispose(),this.timer.dispose(),this.passes=[],on.fullscreenGeometry.dispose()}},Gn={NONE:0,DEPTH:1,CONVOLUTION:2},ut={FRAGMENT_HEAD:"FRAGMENT_HEAD",FRAGMENT_MAIN_UV:"FRAGMENT_MAIN_UV",FRAGMENT_MAIN_IMAGE:"FRAGMENT_MAIN_IMAGE",VERTEX_HEAD:"VERTEX_HEAD",VERTEX_MAIN_SUPPORT:"VERTEX_MAIN_SUPPORT"},uv=class{constructor(){this.shaderParts=new Map([[ut.FRAGMENT_HEAD,null],[ut.FRAGMENT_MAIN_UV,null],[ut.FRAGMENT_MAIN_IMAGE,null],[ut.VERTEX_HEAD,null],[ut.VERTEX_MAIN_SUPPORT,null]]),this.defines=new Map,this.uniforms=new Map,this.blendModes=new Map,this.extensions=new Set,this.attributes=Gn.NONE,this.varyings=new Set,this.uvTransformation=!1,this.readDepth=!1,this.colorSpace=Ai}},ka=!1,yc=class{constructor(n=null){this.originalMaterials=new Map,this.material=null,this.materials=null,this.materialsBackSide=null,this.materialsDoubleSide=null,this.materialsFlatShaded=null,this.materialsFlatShadedBackSide=null,this.materialsFlatShadedDoubleSide=null,this.setMaterial(n),this.meshCount=0,this.replaceMaterial=e=>{if(e.isMesh){let t;if(e.material.flatShading)switch(e.material.side){case kt:t=this.materialsFlatShadedDoubleSide;break;case Pt:t=this.materialsFlatShadedBackSide;break;default:t=this.materialsFlatShaded;break}else switch(e.material.side){case kt:t=this.materialsDoubleSide;break;case Pt:t=this.materialsBackSide;break;default:t=this.materials;break}this.originalMaterials.set(e,e.material),e.isSkinnedMesh?e.material=t[2]:e.isInstancedMesh?e.material=t[1]:e.material=t[0],++this.meshCount}}}cloneMaterial(n){if(!(n instanceof yt))return n.clone();const e=n.uniforms,t=new Map;for(const s in e){const r=e[s].value;r.isRenderTargetTexture&&(e[s].value=null,t.set(s,r))}const i=n.clone();for(const s of t)e[s[0]].value=s[1],i.uniforms[s[0]].value=s[1];return i}setMaterial(n){if(this.disposeMaterials(),this.material=n,n!==null){const e=this.materials=[this.cloneMaterial(n),this.cloneMaterial(n),this.cloneMaterial(n)];for(const t of e)t.uniforms=Object.assign({},n.uniforms),t.side=si;e[2].skinning=!0,this.materialsBackSide=e.map(t=>{const i=this.cloneMaterial(t);return i.uniforms=Object.assign({},n.uniforms),i.side=Pt,i}),this.materialsDoubleSide=e.map(t=>{const i=this.cloneMaterial(t);return i.uniforms=Object.assign({},n.uniforms),i.side=kt,i}),this.materialsFlatShaded=e.map(t=>{const i=this.cloneMaterial(t);return i.uniforms=Object.assign({},n.uniforms),i.flatShading=!0,i}),this.materialsFlatShadedBackSide=e.map(t=>{const i=this.cloneMaterial(t);return i.uniforms=Object.assign({},n.uniforms),i.flatShading=!0,i.side=Pt,i}),this.materialsFlatShadedDoubleSide=e.map(t=>{const i=this.cloneMaterial(t);return i.uniforms=Object.assign({},n.uniforms),i.flatShading=!0,i.side=kt,i})}}render(n,e,t){const i=n.shadowMap.enabled;if(n.shadowMap.enabled=!1,ka){const s=this.originalMaterials;this.meshCount=0,e.traverse(this.replaceMaterial),n.render(e,t);for(const r of s)r[0].material=r[1];this.meshCount!==s.size&&s.clear()}else{const s=e.overrideMaterial;e.overrideMaterial=this.material,n.render(e,t),e.overrideMaterial=s}n.shadowMap.enabled=i}disposeMaterials(){if(this.material!==null){const n=this.materials.concat(this.materialsBackSide).concat(this.materialsDoubleSide).concat(this.materialsFlatShaded).concat(this.materialsFlatShadedBackSide).concat(this.materialsFlatShadedDoubleSide);for(const e of n)e.dispose()}}dispose(){this.originalMaterials.clear(),this.disposeMaterials()}static get workaroundEnabled(){return ka}static set workaroundEnabled(n){ka=n}},gi=-1,On=class extends ri{constructor(n=null,e=gi,t=gi,i=1){super(),n!==null&&this.addEventListener("change",()=>n.setSize(this.baseSize.width,this.baseSize.height)),this.baseSize=new me(1,1),this.preferredSize=new me(e,t),this.target=this.preferredSize,this.s=i,this.effectiveSize=new me,this.addEventListener("change",()=>this.updateEffectiveSize()),this.updateEffectiveSize()}updateEffectiveSize(){const n=this.baseSize,e=this.preferredSize,t=this.effectiveSize,i=this.scale;e.width!==gi?t.width=e.width:e.height!==gi?t.width=Math.round(e.height*(n.width/Math.max(n.height,1))):t.width=Math.round(n.width*i),e.height!==gi?t.height=e.height:e.width!==gi?t.height=Math.round(e.width/Math.max(n.width/Math.max(n.height,1),1)):t.height=Math.round(n.height*i)}get width(){return this.effectiveSize.width}set width(n){this.preferredWidth=n}get height(){return this.effectiveSize.height}set height(n){this.preferredHeight=n}getWidth(){return this.width}getHeight(){return this.height}get scale(){return this.s}set scale(n){this.s!==n&&(this.s=n,this.preferredSize.setScalar(gi),this.dispatchEvent({type:"change"}))}getScale(){return this.scale}setScale(n){this.scale=n}get baseWidth(){return this.baseSize.width}set baseWidth(n){this.baseSize.width!==n&&(this.baseSize.width=n,this.dispatchEvent({type:"change"}))}getBaseWidth(){return this.baseWidth}setBaseWidth(n){this.baseWidth=n}get baseHeight(){return this.baseSize.height}set baseHeight(n){this.baseSize.height!==n&&(this.baseSize.height=n,this.dispatchEvent({type:"change"}))}getBaseHeight(){return this.baseHeight}setBaseHeight(n){this.baseHeight=n}setBaseSize(n,e){(this.baseSize.width!==n||this.baseSize.height!==e)&&(this.baseSize.set(n,e),this.dispatchEvent({type:"change"}))}get preferredWidth(){return this.preferredSize.width}set preferredWidth(n){this.preferredSize.width!==n&&(this.preferredSize.width=n,this.dispatchEvent({type:"change"}))}getPreferredWidth(){return this.preferredWidth}setPreferredWidth(n){this.preferredWidth=n}get preferredHeight(){return this.preferredSize.height}set preferredHeight(n){this.preferredSize.height!==n&&(this.preferredSize.height=n,this.dispatchEvent({type:"change"}))}getPreferredHeight(){return this.preferredHeight}setPreferredHeight(n){this.preferredHeight=n}setPreferredSize(n,e){(this.preferredSize.width!==n||this.preferredSize.height!==e)&&(this.preferredSize.set(n,e),this.dispatchEvent({type:"change"}))}copy(n){this.s=n.scale,this.baseSize.set(n.baseWidth,n.baseHeight),this.preferredSize.set(n.preferredWidth,n.preferredHeight),this.dispatchEvent({type:"change"})}static get AUTO_SIZE(){return gi}},it={ADD:0,ALPHA:1,AVERAGE:2,COLOR:3,COLOR_BURN:4,COLOR_DODGE:5,DARKEN:6,DIFFERENCE:7,DIVIDE:8,DST:9,EXCLUSION:10,HARD_LIGHT:11,HARD_MIX:12,HUE:13,INVERT:14,INVERT_RGB:15,LIGHTEN:16,LINEAR_BURN:17,LINEAR_DODGE:18,LINEAR_LIGHT:19,LUMINOSITY:20,MULTIPLY:21,NEGATION:22,NORMAL:23,OVERLAY:24,PIN_LIGHT:25,REFLECT:26,SATURATION:27,SCREEN:28,SOFT_LIGHT:29,SRC:30,SUBTRACT:31,VIVID_LIGHT:32},hv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",dv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}",fv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",pv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",mv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",gv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",vv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",xv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Mv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Av="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",wv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",yv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Sv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",_v="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Tv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ev="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",bv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Cv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Dv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Rv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Pv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Iv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Lv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}",Bv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Uv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Fv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Nv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ov="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",zv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Gv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}",Hv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",kv="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Vv=new Map([[it.ADD,hv],[it.ALPHA,dv],[it.AVERAGE,fv],[it.COLOR,pv],[it.COLOR_BURN,mv],[it.COLOR_DODGE,gv],[it.DARKEN,vv],[it.DIFFERENCE,xv],[it.DIVIDE,Mv],[it.DST,null],[it.EXCLUSION,Av],[it.HARD_LIGHT,wv],[it.HARD_MIX,yv],[it.HUE,Sv],[it.INVERT,_v],[it.INVERT_RGB,Tv],[it.LIGHTEN,Ev],[it.LINEAR_BURN,bv],[it.LINEAR_DODGE,Cv],[it.LINEAR_LIGHT,Dv],[it.LUMINOSITY,Rv],[it.MULTIPLY,Pv],[it.NEGATION,Iv],[it.NORMAL,Lv],[it.OVERLAY,Bv],[it.PIN_LIGHT,Uv],[it.REFLECT,Fv],[it.SATURATION,Nv],[it.SCREEN,Ov],[it.SOFT_LIGHT,zv],[it.SRC,Gv],[it.SUBTRACT,Hv],[it.VIVID_LIGHT,kv]]),Wv=class extends ri{constructor(n,e=1){super(),this._blendFunction=n,this.opacity=new be(e)}getOpacity(){return this.opacity.value}setOpacity(n){this.opacity.value=n}get blendFunction(){return this._blendFunction}set blendFunction(n){this._blendFunction=n,this.dispatchEvent({type:"change"})}getBlendFunction(){return this.blendFunction}setBlendFunction(n){this.blendFunction=n}getShaderCode(){return Vv.get(this.blendFunction)}},nr=class extends ri{constructor(n,e,{attributes:t=Gn.NONE,blendFunction:i=it.NORMAL,defines:s=new Map,uniforms:r=new Map,extensions:a=null,vertexShader:o=null}={}){super(),this.name=n,this.renderer=null,this.attributes=t,this.fragmentShader=e,this.vertexShader=o,this.defines=s,this.uniforms=r,this.extensions=a,this.blendMode=new Wv(i),this.blendMode.addEventListener("change",l=>this.setChanged()),this._inputColorSpace=Ai,this._outputColorSpace=Fn}get inputColorSpace(){return this._inputColorSpace}set inputColorSpace(n){this._inputColorSpace=n,this.setChanged()}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n,this.setChanged()}set mainScene(n){}set mainCamera(n){}getName(){return this.name}setRenderer(n){this.renderer=n}getDefines(){return this.defines}getUniforms(){return this.uniforms}getExtensions(){return this.extensions}getBlendMode(){return this.blendMode}getAttributes(){return this.attributes}setAttributes(n){this.attributes=n,this.setChanged()}getFragmentShader(){return this.fragmentShader}setFragmentShader(n){this.fragmentShader=n,this.setChanged()}getVertexShader(){return this.vertexShader}setVertexShader(n){this.vertexShader=n,this.setChanged()}setChanged(){this.dispatchEvent({type:"change"})}setDepthTexture(n,e=Vi){}update(n,e,t){}setSize(n,e){}initialize(n,e,t){}dispose(){for(const n of Object.keys(this)){const e=this[n];(e instanceof bt||e instanceof wi||e instanceof Ft||e instanceof on)&&this[n].dispose()}}},sl={MEDIUM:2,LARGE:3},Yv=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec4 sum=texture2D(inputBuffer,vUv0);sum+=texture2D(inputBuffer,vUv1);sum+=texture2D(inputBuffer,vUv2);sum+=texture2D(inputBuffer,vUv3);gl_FragColor=sum*0.25;
#include <colorspace_fragment>
}`,Xv="uniform vec4 texelSize;uniform float kernel;uniform float scale;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;void main(){vec2 uv=position.xy*0.5+0.5;vec2 dUv=(texelSize.xy*vec2(kernel)+texelSize.zw)*scale;vUv0=vec2(uv.x-dUv.x,uv.y+dUv.y);vUv1=vec2(uv.x+dUv.x,uv.y+dUv.y);vUv2=vec2(uv.x+dUv.x,uv.y-dUv.y);vUv3=vec2(uv.x-dUv.x,uv.y-dUv.y);gl_Position=vec4(position.xy,1.0,1.0);}",Zv=[new Float32Array([0,0]),new Float32Array([0,1,1]),new Float32Array([0,1,1,2]),new Float32Array([0,1,2,2,3]),new Float32Array([0,1,2,3,4,4,5]),new Float32Array([0,1,2,3,4,5,7,8,9,10])],qv=class extends yt{constructor(n=new ft){super({name:"KawaseBlurMaterial",uniforms:{inputBuffer:new be(null),texelSize:new be(new ft),scale:new be(1),kernel:new be(0)},blending:Yt,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Yv,vertexShader:Xv}),this.setTexelSize(n.x,n.y),this.kernelSize=sl.MEDIUM}set inputBuffer(n){this.uniforms.inputBuffer.value=n}setInputBuffer(n){this.inputBuffer=n}get kernelSequence(){return Zv[this.kernelSize]}get scale(){return this.uniforms.scale.value}set scale(n){this.uniforms.scale.value=n}getScale(){return this.uniforms.scale.value}setScale(n){this.uniforms.scale.value=n}getKernel(){return null}get kernel(){return this.uniforms.kernel.value}set kernel(n){this.uniforms.kernel.value=n}setKernel(n){this.kernel=n}setTexelSize(n,e){this.uniforms.texelSize.value.set(n,e,n*.5,e*.5)}setSize(n,e){const t=1/n,i=1/e;this.uniforms.texelSize.value.set(t,i,t*.5,i*.5)}},Qv=class extends on{constructor({kernelSize:n=sl.MEDIUM,resolutionScale:e=.5,width:t=On.AUTO_SIZE,height:i=On.AUTO_SIZE,resolutionX:s=t,resolutionY:r=i}={}){super("KawaseBlurPass"),this.renderTargetA=new bt(1,1,{depthBuffer:!1}),this.renderTargetA.texture.name="Blur.Target.A",this.renderTargetB=this.renderTargetA.clone(),this.renderTargetB.texture.name="Blur.Target.B";const a=this.resolution=new On(this,s,r,e);a.addEventListener("change",o=>this.setSize(a.baseWidth,a.baseHeight)),this._blurMaterial=new qv,this._blurMaterial.kernelSize=n,this.copyMaterial=new gu}getResolution(){return this.resolution}get blurMaterial(){return this._blurMaterial}set blurMaterial(n){this._blurMaterial=n}get dithering(){return this.copyMaterial.dithering}set dithering(n){this.copyMaterial.dithering=n}get kernelSize(){return this.blurMaterial.kernelSize}set kernelSize(n){this.blurMaterial.kernelSize=n}get width(){return this.resolution.width}set width(n){this.resolution.preferredWidth=n}get height(){return this.resolution.height}set height(n){this.resolution.preferredHeight=n}get scale(){return this.blurMaterial.scale}set scale(n){this.blurMaterial.scale=n}getScale(){return this.blurMaterial.scale}setScale(n){this.blurMaterial.scale=n}getKernelSize(){return this.kernelSize}setKernelSize(n){this.kernelSize=n}getResolutionScale(){return this.resolution.scale}setResolutionScale(n){this.resolution.scale=n}render(n,e,t,i,s){const r=this.scene,a=this.camera,o=this.renderTargetA,l=this.renderTargetB,c=this.blurMaterial,h=c.kernelSequence;let u=e;this.fullscreenMaterial=c;for(let d=0,p=h.length;d<p;++d){const m=(d&1)===0?o:l;c.kernel=h[d],c.inputBuffer=u.texture,n.setRenderTarget(m),n.render(r,a),u=m}this.fullscreenMaterial=this.copyMaterial,this.copyMaterial.inputBuffer=u.texture,n.setRenderTarget(this.renderToScreen?null:t),n.render(r,a)}setSize(n,e){const t=this.resolution;t.setBaseSize(n,e);const i=t.width,s=t.height;this.renderTargetA.setSize(i,s),this.renderTargetB.setSize(i,s),this.blurMaterial.setSize(n,e)}initialize(n,e,t){t!==void 0&&(this.renderTargetA.texture.type=t,this.renderTargetB.texture.type=t,t!==Wt?(this.blurMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1",this.copyMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1"):n!==null&&n.outputColorSpace===ht&&(this.renderTargetA.texture.colorSpace=ht,this.renderTargetB.texture.colorSpace=ht))}static get AUTO_SIZE(){return On.AUTO_SIZE}},Kv=`#include <common>
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#ifdef RANGE
uniform vec2 range;
#elif defined(THRESHOLD)
uniform float threshold;uniform float smoothing;
#endif
varying vec2 vUv;void main(){vec4 texel=texture2D(inputBuffer,vUv);float l=luminance(texel.rgb);float mask=1.0;
#ifdef RANGE
float low=step(range.x,l);float high=step(l,range.y);mask=low*high;
#elif defined(THRESHOLD)
mask=smoothstep(threshold,threshold+smoothing,l);
#endif
#ifdef COLOR
gl_FragColor=texel*mask;
#else
gl_FragColor=vec4(l*mask);
#endif
}`,jv=class extends yt{constructor(n=!1,e=null){super({name:"LuminanceMaterial",defines:{THREE_REVISION:ki.replace(/\D+/g,"")},uniforms:{inputBuffer:new be(null),threshold:new be(0),smoothing:new be(1),range:new be(null)},blending:Yt,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Kv,vertexShader:nl}),this.colorOutput=n,this.luminanceRange=e}set inputBuffer(n){this.uniforms.inputBuffer.value=n}setInputBuffer(n){this.uniforms.inputBuffer.value=n}get threshold(){return this.uniforms.threshold.value}set threshold(n){this.smoothing>0||n>0?this.defines.THRESHOLD="1":delete this.defines.THRESHOLD,this.uniforms.threshold.value=n}getThreshold(){return this.threshold}setThreshold(n){this.threshold=n}get smoothing(){return this.uniforms.smoothing.value}set smoothing(n){this.threshold>0||n>0?this.defines.THRESHOLD="1":delete this.defines.THRESHOLD,this.uniforms.smoothing.value=n}getSmoothingFactor(){return this.smoothing}setSmoothingFactor(n){this.smoothing=n}get useThreshold(){return this.threshold>0||this.smoothing>0}set useThreshold(n){}get colorOutput(){return this.defines.COLOR!==void 0}set colorOutput(n){n?this.defines.COLOR="1":delete this.defines.COLOR,this.needsUpdate=!0}isColorOutputEnabled(n){return this.colorOutput}setColorOutputEnabled(n){this.colorOutput=n}get useRange(){return this.luminanceRange!==null}set useRange(n){this.luminanceRange=null}get luminanceRange(){return this.uniforms.range.value}set luminanceRange(n){n!==null?this.defines.RANGE="1":delete this.defines.RANGE,this.uniforms.range.value=n,this.needsUpdate=!0}getLuminanceRange(){return this.luminanceRange}setLuminanceRange(n){this.luminanceRange=n}},xu=class extends on{constructor({renderTarget:n,luminanceRange:e,colorOutput:t,resolutionScale:i=1,width:s=On.AUTO_SIZE,height:r=On.AUTO_SIZE,resolutionX:a=s,resolutionY:o=r}={}){super("LuminancePass"),this.fullscreenMaterial=new jv(t,e),this.needsSwap=!1,this.renderTarget=n,this.renderTarget===void 0&&(this.renderTarget=new bt(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="LuminancePass.Target");const l=this.resolution=new On(this,a,o,i);l.addEventListener("change",c=>this.setSize(l.baseWidth,l.baseHeight))}get texture(){return this.renderTarget.texture}getTexture(){return this.renderTarget.texture}getResolution(){return this.resolution}render(n,e,t,i,s){const r=this.fullscreenMaterial;r.inputBuffer=e.texture,n.setRenderTarget(this.renderToScreen?null:this.renderTarget),n.render(this.scene,this.camera)}setSize(n,e){const t=this.resolution;t.setBaseSize(n,e),this.renderTarget.setSize(t.width,t.height)}initialize(n,e,t){t!==void 0&&t!==Wt&&(this.renderTarget.texture.type=t,this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}},Jv=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#define WEIGHT_INNER 0.125
#define WEIGHT_OUTER 0.05556
varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;float clampToBorder(const in vec2 uv){return float(uv.s>=0.0&&uv.s<=1.0&&uv.t>=0.0&&uv.t<=1.0);}void main(){vec4 c=vec4(0.0);vec4 w=WEIGHT_INNER*vec4(clampToBorder(vUv00),clampToBorder(vUv01),clampToBorder(vUv02),clampToBorder(vUv03));c+=w.x*texture2D(inputBuffer,vUv00);c+=w.y*texture2D(inputBuffer,vUv01);c+=w.z*texture2D(inputBuffer,vUv02);c+=w.w*texture2D(inputBuffer,vUv03);w=WEIGHT_OUTER*vec4(clampToBorder(vUv04),clampToBorder(vUv05),clampToBorder(vUv06),clampToBorder(vUv07));c+=w.x*texture2D(inputBuffer,vUv04);c+=w.y*texture2D(inputBuffer,vUv05);c+=w.z*texture2D(inputBuffer,vUv06);c+=w.w*texture2D(inputBuffer,vUv07);w=WEIGHT_OUTER*vec4(clampToBorder(vUv08),clampToBorder(vUv09),clampToBorder(vUv10),clampToBorder(vUv11));c+=w.x*texture2D(inputBuffer,vUv08);c+=w.y*texture2D(inputBuffer,vUv09);c+=w.z*texture2D(inputBuffer,vUv10);c+=w.w*texture2D(inputBuffer,vUv11);c+=WEIGHT_OUTER*texture2D(inputBuffer,vUv);gl_FragColor=c;
#include <colorspace_fragment>
}`,$v="uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv00;varying vec2 vUv01;varying vec2 vUv02;varying vec2 vUv03;varying vec2 vUv04;varying vec2 vUv05;varying vec2 vUv06;varying vec2 vUv07;varying vec2 vUv08;varying vec2 vUv09;varying vec2 vUv10;varying vec2 vUv11;void main(){vUv=position.xy*0.5+0.5;vUv00=vUv+texelSize*vec2(-1.0,1.0);vUv01=vUv+texelSize*vec2(1.0,1.0);vUv02=vUv+texelSize*vec2(-1.0,-1.0);vUv03=vUv+texelSize*vec2(1.0,-1.0);vUv04=vUv+texelSize*vec2(-2.0,2.0);vUv05=vUv+texelSize*vec2(0.0,2.0);vUv06=vUv+texelSize*vec2(2.0,2.0);vUv07=vUv+texelSize*vec2(-2.0,0.0);vUv08=vUv+texelSize*vec2(2.0,0.0);vUv09=vUv+texelSize*vec2(-2.0,-2.0);vUv10=vUv+texelSize*vec2(0.0,-2.0);vUv11=vUv+texelSize*vec2(2.0,-2.0);gl_Position=vec4(position.xy,1.0,1.0);}",ex=class extends yt{constructor(){super({name:"DownsamplingMaterial",uniforms:{inputBuffer:new be(null),texelSize:new be(new me)},blending:Yt,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:Jv,vertexShader:$v})}set inputBuffer(n){this.uniforms.inputBuffer.value=n}setSize(n,e){this.uniforms.texelSize.value.set(1/n,1/e)}},tx=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;uniform mediump sampler2D supportBuffer;
#else
uniform lowp sampler2D inputBuffer;uniform lowp sampler2D supportBuffer;
#endif
uniform float radius;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vec4 c=vec4(0.0);c+=texture2D(inputBuffer,vUv0)*0.0625;c+=texture2D(inputBuffer,vUv1)*0.125;c+=texture2D(inputBuffer,vUv2)*0.0625;c+=texture2D(inputBuffer,vUv3)*0.125;c+=texture2D(inputBuffer,vUv)*0.25;c+=texture2D(inputBuffer,vUv4)*0.125;c+=texture2D(inputBuffer,vUv5)*0.0625;c+=texture2D(inputBuffer,vUv6)*0.125;c+=texture2D(inputBuffer,vUv7)*0.0625;vec4 baseColor=texture2D(supportBuffer,vUv);gl_FragColor=mix(baseColor,c,radius);
#include <colorspace_fragment>
}`,nx="uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;varying vec2 vUv6;varying vec2 vUv7;void main(){vUv=position.xy*0.5+0.5;vUv0=vUv+texelSize*vec2(-1.0,1.0);vUv1=vUv+texelSize*vec2(0.0,1.0);vUv2=vUv+texelSize*vec2(1.0,1.0);vUv3=vUv+texelSize*vec2(-1.0,0.0);vUv4=vUv+texelSize*vec2(1.0,0.0);vUv5=vUv+texelSize*vec2(-1.0,-1.0);vUv6=vUv+texelSize*vec2(0.0,-1.0);vUv7=vUv+texelSize*vec2(1.0,-1.0);gl_Position=vec4(position.xy,1.0,1.0);}",ix=class extends yt{constructor(){super({name:"UpsamplingMaterial",uniforms:{inputBuffer:new be(null),supportBuffer:new be(null),texelSize:new be(new me),radius:new be(.85)},blending:Yt,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:tx,vertexShader:nx})}set inputBuffer(n){this.uniforms.inputBuffer.value=n}set supportBuffer(n){this.uniforms.supportBuffer.value=n}get radius(){return this.uniforms.radius.value}set radius(n){this.uniforms.radius.value=n}setSize(n,e){this.uniforms.texelSize.value.set(1/n,1/e)}},sx=class extends on{constructor(){super("MipmapBlurPass"),this.needsSwap=!1,this.renderTarget=new bt(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="Upsampling.Mipmap0",this.downsamplingMipmaps=[],this.upsamplingMipmaps=[],this.downsamplingMaterial=new ex,this.upsamplingMaterial=new ix,this.resolution=new me}get texture(){return this.renderTarget.texture}get levels(){return this.downsamplingMipmaps.length}set levels(n){if(this.levels!==n){const e=this.renderTarget;this.dispose(),this.downsamplingMipmaps=[],this.upsamplingMipmaps=[];for(let t=0;t<n;++t){const i=e.clone();i.texture.name="Downsampling.Mipmap"+t,this.downsamplingMipmaps.push(i)}this.upsamplingMipmaps.push(e);for(let t=1,i=n-1;t<i;++t){const s=e.clone();s.texture.name="Upsampling.Mipmap"+t,this.upsamplingMipmaps.push(s)}this.setSize(this.resolution.x,this.resolution.y)}}get radius(){return this.upsamplingMaterial.radius}set radius(n){this.upsamplingMaterial.radius=n}render(n,e,t,i,s){const{scene:r,camera:a}=this,{downsamplingMaterial:o,upsamplingMaterial:l}=this,{downsamplingMipmaps:c,upsamplingMipmaps:h}=this;let u=e;this.fullscreenMaterial=o;for(let d=0,p=c.length;d<p;++d){const m=c[d];o.setSize(u.width,u.height),o.inputBuffer=u.texture,n.setRenderTarget(m),n.render(r,a),u=m}this.fullscreenMaterial=l;for(let d=h.length-1;d>=0;--d){const p=h[d];l.setSize(u.width,u.height),l.inputBuffer=u.texture,l.supportBuffer=c[d].texture,n.setRenderTarget(p),n.render(r,a),u=p}}setSize(n,e){const t=this.resolution;t.set(n,e);let i=t.width,s=t.height;for(let r=0,a=this.downsamplingMipmaps.length;r<a;++r)i=Math.round(i*.5),s=Math.round(s*.5),this.downsamplingMipmaps[r].setSize(i,s),r<this.upsamplingMipmaps.length&&this.upsamplingMipmaps[r].setSize(i,s)}initialize(n,e,t){if(t!==void 0){const i=this.downsamplingMipmaps.concat(this.upsamplingMipmaps);for(const s of i)s.texture.type=t;if(t!==Wt)this.downsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1",this.upsamplingMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1";else if(n!==null&&n.outputColorSpace===ht)for(const s of i)s.texture.colorSpace=ht}}dispose(){super.dispose();for(const n of this.downsamplingMipmaps.concat(this.upsamplingMipmaps))n.dispose()}},rx=`#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D map;
#else
uniform lowp sampler2D map;
#endif
uniform float intensity;void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){outputColor=texture2D(map,uv)*intensity;}`,ax=class extends nr{constructor({blendFunction:n=it.SCREEN,luminanceThreshold:e=1,luminanceSmoothing:t=.03,mipmapBlur:i=!0,intensity:s=1,radius:r=.85,levels:a=8,kernelSize:o=sl.LARGE,resolutionScale:l=.5,width:c=On.AUTO_SIZE,height:h=On.AUTO_SIZE,resolutionX:u=c,resolutionY:d=h}={}){super("BloomEffect",rx,{blendFunction:n,uniforms:new Map([["map",new be(null)],["intensity",new be(s)]])}),this.renderTarget=new bt(1,1,{depthBuffer:!1}),this.renderTarget.texture.name="Bloom.Target",this.blurPass=new Qv({kernelSize:o}),this.luminancePass=new xu({colorOutput:!0}),this.luminanceMaterial.threshold=e,this.luminanceMaterial.smoothing=t,this.mipmapBlurPass=new sx,this.mipmapBlurPass.enabled=i,this.mipmapBlurPass.radius=r,this.mipmapBlurPass.levels=a,this.uniforms.get("map").value=i?this.mipmapBlurPass.texture:this.renderTarget.texture;const p=this.resolution=new On(this,u,d,l);p.addEventListener("change",m=>this.setSize(p.baseWidth,p.baseHeight))}get texture(){return this.mipmapBlurPass.enabled?this.mipmapBlurPass.texture:this.renderTarget.texture}getTexture(){return this.texture}getResolution(){return this.resolution}getBlurPass(){return this.blurPass}getLuminancePass(){return this.luminancePass}get luminanceMaterial(){return this.luminancePass.fullscreenMaterial}getLuminanceMaterial(){return this.luminancePass.fullscreenMaterial}get width(){return this.resolution.width}set width(n){this.resolution.preferredWidth=n}get height(){return this.resolution.height}set height(n){this.resolution.preferredHeight=n}get dithering(){return this.blurPass.dithering}set dithering(n){this.blurPass.dithering=n}get kernelSize(){return this.blurPass.kernelSize}set kernelSize(n){this.blurPass.kernelSize=n}get distinction(){return console.warn(this.name,"distinction was removed"),1}set distinction(n){console.warn(this.name,"distinction was removed")}get intensity(){return this.uniforms.get("intensity").value}set intensity(n){this.uniforms.get("intensity").value=n}getIntensity(){return this.intensity}setIntensity(n){this.intensity=n}getResolutionScale(){return this.resolution.scale}setResolutionScale(n){this.resolution.scale=n}update(n,e,t){const i=this.renderTarget,s=this.luminancePass;s.enabled?(s.render(n,e),this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(n,s.renderTarget):this.blurPass.render(n,s.renderTarget,i)):this.mipmapBlurPass.enabled?this.mipmapBlurPass.render(n,e):this.blurPass.render(n,e,i)}setSize(n,e){const t=this.resolution;t.setBaseSize(n,e),this.renderTarget.setSize(t.width,t.height),this.blurPass.resolution.copy(t),this.luminancePass.setSize(n,e),this.mipmapBlurPass.setSize(n,e)}initialize(n,e,t){this.blurPass.initialize(n,e,t),this.luminancePass.initialize(n,e,t),this.mipmapBlurPass.initialize(n,e,t),t!==void 0&&(this.renderTarget.texture.type=t,n!==null&&n.outputColorSpace===ht&&(this.renderTarget.texture.colorSpace=ht))}},Sc=class extends on{constructor(n,e="inputBuffer"){super("ShaderPass"),this.fullscreenMaterial=n,this.input=e}setInput(n){this.input=n}render(n,e,t,i,s){const r=this.fullscreenMaterial.uniforms;e!==null&&r!==void 0&&r[this.input]!==void 0&&(r[this.input].value=e.texture),n.setRenderTarget(this.renderToScreen?null:t),n.render(this.scene,this.camera)}initialize(n,e,t){t!==void 0&&t!==Wt&&(this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}},ox=class extends on{constructor(n,e,t=null){super("RenderPass",n,e),this.needsSwap=!1,this.needsDepthBlit=!0,this.clearPass=new il,this.overrideMaterialManager=t===null?null:new yc(t),this.ignoreBackground=!1,this.skipShadowMapUpdate=!1,this.selection=null}set mainScene(n){this.scene=n}set mainCamera(n){this.camera=n}get renderToScreen(){return super.renderToScreen}set renderToScreen(n){super.renderToScreen=n,this.clearPass.renderToScreen=n}get overrideMaterial(){const n=this.overrideMaterialManager;return n!==null?n.material:null}set overrideMaterial(n){const e=this.overrideMaterialManager;n!==null?e!==null?e.setMaterial(n):this.overrideMaterialManager=new yc(n):e!==null&&(e.dispose(),this.overrideMaterialManager=null)}getOverrideMaterial(){return this.overrideMaterial}setOverrideMaterial(n){this.overrideMaterial=n}get clear(){return this.clearPass.enabled}set clear(n){this.clearPass.enabled=n}getSelection(){return this.selection}setSelection(n){this.selection=n}isBackgroundDisabled(){return this.ignoreBackground}setBackgroundDisabled(n){this.ignoreBackground=n}isShadowMapDisabled(){return this.skipShadowMapUpdate}setShadowMapDisabled(n){this.skipShadowMapUpdate=n}getClearPass(){return this.clearPass}render(n,e,t,i,s){const r=this.scene,a=this.camera,o=this.selection,l=a.layers.mask,c=r.background,h=n.shadowMap.autoUpdate,u=this.renderToScreen?null:e;o!==null&&a.layers.set(o.getLayer()),this.skipShadowMapUpdate&&(n.shadowMap.autoUpdate=!1),(this.ignoreBackground||this.clearPass.overrideClearColor!==null)&&(r.background=null),this.clearPass.enabled&&this.clearPass.render(n,e),n.setRenderTarget(u),this.overrideMaterialManager!==null?this.overrideMaterialManager.render(n,r,a):n.render(r,a),a.layers.mask=l,r.background=c,n.shadowMap.autoUpdate=h}},Mu={COLOR:2},lx={DISABLED:0},Ns={LOW:0,MEDIUM:1,HIGH:2,ULTRA:3},an={LINEAR:0,REINHARD:1,REINHARD2:2,REINHARD2_ADAPTIVE:3,OPTIMIZED_CINEON:5,CINEON:5,ACES_FILMIC:6,AGX:7,NEUTRAL:8},cx=`varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;
#if EDGE_DETECTION_MODE != 0
varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;
#endif
#if EDGE_DETECTION_MODE == 1
#include <common>
#endif
#if EDGE_DETECTION_MODE == 0 || PREDICATION_MODE == 1
#ifdef GL_FRAGMENT_PRECISION_HIGH
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
return unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
return texture2D(depthBuffer,uv).r;
#endif
}vec3 gatherNeighbors(){float p=readDepth(vUv);float pLeft=readDepth(vUv0);float pTop=readDepth(vUv1);return vec3(p,pLeft,pTop);}
#elif PREDICATION_MODE == 2
uniform sampler2D predicationBuffer;vec3 gatherNeighbors(){float p=texture2D(predicationBuffer,vUv).r;float pLeft=texture2D(predicationBuffer,vUv0).r;float pTop=texture2D(predicationBuffer,vUv1).r;return vec3(p,pLeft,pTop);}
#endif
#if PREDICATION_MODE != 0
vec2 calculatePredicatedThreshold(){vec3 neighbours=gatherNeighbors();vec2 delta=abs(neighbours.xx-neighbours.yz);vec2 edges=step(PREDICATION_THRESHOLD,delta);return PREDICATION_SCALE*EDGE_THRESHOLD*(1.0-PREDICATION_STRENGTH*edges);}
#endif
#if EDGE_DETECTION_MODE != 0
uniform sampler2D inputBuffer;
#endif
void main(){
#if EDGE_DETECTION_MODE == 0
const vec2 threshold=vec2(DEPTH_THRESHOLD);
#elif PREDICATION_MODE != 0
vec2 threshold=calculatePredicatedThreshold();
#else
const vec2 threshold=vec2(EDGE_THRESHOLD);
#endif
#if EDGE_DETECTION_MODE == 0
vec3 neighbors=gatherNeighbors();vec2 delta=abs(neighbors.xx-vec2(neighbors.y,neighbors.z));vec2 edges=step(threshold,delta);if(dot(edges,vec2(1.0))==0.0){discard;}gl_FragColor=vec4(edges,0.0,1.0);
#elif EDGE_DETECTION_MODE == 1
float l=luminance(texture2D(inputBuffer,vUv).rgb);float lLeft=luminance(texture2D(inputBuffer,vUv0).rgb);float lTop=luminance(texture2D(inputBuffer,vUv1).rgb);vec4 delta;delta.xy=abs(l-vec2(lLeft,lTop));vec2 edges=step(threshold,delta.xy);if(dot(edges,vec2(1.0))==0.0){discard;}float lRight=luminance(texture2D(inputBuffer,vUv2).rgb);float lBottom=luminance(texture2D(inputBuffer,vUv3).rgb);delta.zw=abs(l-vec2(lRight,lBottom));vec2 maxDelta=max(delta.xy,delta.zw);float lLeftLeft=luminance(texture2D(inputBuffer,vUv4).rgb);float lTopTop=luminance(texture2D(inputBuffer,vUv5).rgb);delta.zw=abs(vec2(lLeft,lTop)-vec2(lLeftLeft,lTopTop));maxDelta=max(maxDelta.xy,delta.zw);float finalDelta=max(maxDelta.x,maxDelta.y);edges.xy*=step(finalDelta,LOCAL_CONTRAST_ADAPTATION_FACTOR*delta.xy);gl_FragColor=vec4(edges,0.0,1.0);
#elif EDGE_DETECTION_MODE == 2
vec4 delta;vec3 c=texture2D(inputBuffer,vUv).rgb;vec3 cLeft=texture2D(inputBuffer,vUv0).rgb;vec3 t=abs(c-cLeft);delta.x=max(max(t.r,t.g),t.b);vec3 cTop=texture2D(inputBuffer,vUv1).rgb;t=abs(c-cTop);delta.y=max(max(t.r,t.g),t.b);vec2 edges=step(threshold,delta.xy);if(dot(edges,vec2(1.0))==0.0){discard;}vec3 cRight=texture2D(inputBuffer,vUv2).rgb;t=abs(c-cRight);delta.z=max(max(t.r,t.g),t.b);vec3 cBottom=texture2D(inputBuffer,vUv3).rgb;t=abs(c-cBottom);delta.w=max(max(t.r,t.g),t.b);vec2 maxDelta=max(delta.xy,delta.zw);vec3 cLeftLeft=texture2D(inputBuffer,vUv4).rgb;t=abs(c-cLeftLeft);delta.z=max(max(t.r,t.g),t.b);vec3 cTopTop=texture2D(inputBuffer,vUv5).rgb;t=abs(c-cTopTop);delta.w=max(max(t.r,t.g),t.b);maxDelta=max(maxDelta.xy,delta.zw);float finalDelta=max(maxDelta.x,maxDelta.y);edges*=step(finalDelta,LOCAL_CONTRAST_ADAPTATION_FACTOR*delta.xy);gl_FragColor=vec4(edges,0.0,1.0);
#endif
}`,ux=`uniform vec2 texelSize;varying vec2 vUv;varying vec2 vUv0;varying vec2 vUv1;
#if EDGE_DETECTION_MODE != 0
varying vec2 vUv2;varying vec2 vUv3;varying vec2 vUv4;varying vec2 vUv5;
#endif
void main(){vUv=position.xy*0.5+0.5;vUv0=vUv+texelSize*vec2(-1.0,0.0);vUv1=vUv+texelSize*vec2(0.0,-1.0);
#if EDGE_DETECTION_MODE != 0
vUv2=vUv+texelSize*vec2(1.0,0.0);vUv3=vUv+texelSize*vec2(0.0,1.0);vUv4=vUv+texelSize*vec2(-2.0,0.0);vUv5=vUv+texelSize*vec2(0.0,-2.0);
#endif
gl_Position=vec4(position.xy,1.0,1.0);}`,hx=class extends yt{constructor(n=new me,e=Mu.COLOR){super({name:"EdgeDetectionMaterial",defines:{THREE_REVISION:ki.replace(/\D+/g,""),LOCAL_CONTRAST_ADAPTATION_FACTOR:"2.0",EDGE_THRESHOLD:"0.1",DEPTH_THRESHOLD:"0.01",PREDICATION_MODE:"0",PREDICATION_THRESHOLD:"0.01",PREDICATION_SCALE:"2.0",PREDICATION_STRENGTH:"1.0",DEPTH_PACKING:"0"},uniforms:{inputBuffer:new be(null),depthBuffer:new be(null),predicationBuffer:new be(null),texelSize:new be(n)},blending:Yt,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:cx,vertexShader:ux}),this.edgeDetectionMode=e}set depthBuffer(n){this.uniforms.depthBuffer.value=n}set depthPacking(n){this.defines.DEPTH_PACKING=n.toFixed(0),this.needsUpdate=!0}setDepthBuffer(n,e=Vi){this.depthBuffer=n,this.depthPacking=e}get edgeDetectionMode(){return Number(this.defines.EDGE_DETECTION_MODE)}set edgeDetectionMode(n){this.defines.EDGE_DETECTION_MODE=n.toFixed(0),this.needsUpdate=!0}getEdgeDetectionMode(){return this.edgeDetectionMode}setEdgeDetectionMode(n){this.edgeDetectionMode=n}get localContrastAdaptationFactor(){return Number(this.defines.LOCAL_CONTRAST_ADAPTATION_FACTOR)}set localContrastAdaptationFactor(n){this.defines.LOCAL_CONTRAST_ADAPTATION_FACTOR=n.toFixed("6"),this.needsUpdate=!0}getLocalContrastAdaptationFactor(){return this.localContrastAdaptationFactor}setLocalContrastAdaptationFactor(n){this.localContrastAdaptationFactor=n}get edgeDetectionThreshold(){return Number(this.defines.EDGE_THRESHOLD)}set edgeDetectionThreshold(n){this.defines.EDGE_THRESHOLD=n.toFixed("6"),this.defines.DEPTH_THRESHOLD=(n*.1).toFixed("6"),this.needsUpdate=!0}getEdgeDetectionThreshold(){return this.edgeDetectionThreshold}setEdgeDetectionThreshold(n){this.edgeDetectionThreshold=n}get predicationMode(){return Number(this.defines.PREDICATION_MODE)}set predicationMode(n){this.defines.PREDICATION_MODE=n.toFixed(0),this.needsUpdate=!0}getPredicationMode(){return this.predicationMode}setPredicationMode(n){this.predicationMode=n}set predicationBuffer(n){this.uniforms.predicationBuffer.value=n}setPredicationBuffer(n){this.uniforms.predicationBuffer.value=n}get predicationThreshold(){return Number(this.defines.PREDICATION_THRESHOLD)}set predicationThreshold(n){this.defines.PREDICATION_THRESHOLD=n.toFixed("6"),this.needsUpdate=!0}getPredicationThreshold(){return this.predicationThreshold}setPredicationThreshold(n){this.predicationThreshold=n}get predicationScale(){return Number(this.defines.PREDICATION_SCALE)}set predicationScale(n){this.defines.PREDICATION_SCALE=n.toFixed("6"),this.needsUpdate=!0}getPredicationScale(){return this.predicationScale}setPredicationScale(n){this.predicationScale=n}get predicationStrength(){return Number(this.defines.PREDICATION_STRENGTH)}set predicationStrength(n){this.defines.PREDICATION_STRENGTH=n.toFixed("6"),this.needsUpdate=!0}getPredicationStrength(){return this.predicationStrength}setPredicationStrength(n){this.predicationStrength=n}setSize(n,e){this.uniforms.texelSize.value.set(1/n,1/e)}},dx=`#define sampleLevelZeroOffset(t, coord, offset) texture2D(t, coord + offset * texelSize)
#if __VERSION__ < 300
#define round(v) floor(v + 0.5)
#endif
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
uniform lowp sampler2D areaTexture;uniform lowp sampler2D searchTexture;uniform vec2 texelSize;uniform vec2 resolution;varying vec2 vUv;varying vec4 vOffset[3];varying vec2 vPixCoord;void movec(const in bvec2 c,inout vec2 variable,const in vec2 value){if(c.x){variable.x=value.x;}if(c.y){variable.y=value.y;}}void movec(const in bvec4 c,inout vec4 variable,const in vec4 value){movec(c.xy,variable.xy,value.xy);movec(c.zw,variable.zw,value.zw);}vec2 decodeDiagBilinearAccess(in vec2 e){e.r=e.r*abs(5.0*e.r-5.0*0.75);return round(e);}vec4 decodeDiagBilinearAccess(in vec4 e){e.rb=e.rb*abs(5.0*e.rb-5.0*0.75);return round(e);}vec2 searchDiag1(const in vec2 texCoord,const in vec2 dir,out vec2 e){vec4 coord=vec4(texCoord,-1.0,1.0);vec3 t=vec3(texelSize,1.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(coord.z<float(MAX_SEARCH_STEPS_DIAG_INT-1)&&coord.w>0.9)){break;}coord.xyz=t*vec3(dir,1.0)+coord.xyz;e=texture2D(inputBuffer,coord.xy).rg;coord.w=dot(e,vec2(0.5));}return coord.zw;}vec2 searchDiag2(const in vec2 texCoord,const in vec2 dir,out vec2 e){vec4 coord=vec4(texCoord,-1.0,1.0);coord.x+=0.25*texelSize.x;vec3 t=vec3(texelSize,1.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(coord.z<float(MAX_SEARCH_STEPS_DIAG_INT-1)&&coord.w>0.9)){break;}coord.xyz=t*vec3(dir,1.0)+coord.xyz;e=texture2D(inputBuffer,coord.xy).rg;e=decodeDiagBilinearAccess(e);coord.w=dot(e,vec2(0.5));}return coord.zw;}vec2 areaDiag(const in vec2 dist,const in vec2 e,const in float offset){vec2 texCoord=vec2(AREATEX_MAX_DISTANCE_DIAG,AREATEX_MAX_DISTANCE_DIAG)*e+dist;texCoord=AREATEX_PIXEL_SIZE*texCoord+0.5*AREATEX_PIXEL_SIZE;texCoord.x+=0.5;texCoord.y+=AREATEX_SUBTEX_SIZE*offset;return texture2D(areaTexture,texCoord).rg;}vec2 calculateDiagWeights(const in vec2 texCoord,const in vec2 e,const in vec4 subsampleIndices){vec2 weights=vec2(0.0);vec4 d;vec2 end;if(e.r>0.0){d.xz=searchDiag1(texCoord,vec2(-1.0,1.0),end);d.x+=float(end.y>0.9);}else{d.xz=vec2(0.0);}d.yw=searchDiag1(texCoord,vec2(1.0,-1.0),end);if(d.x+d.y>2.0){vec4 coords=vec4(-d.x+0.25,d.x,d.y,-d.y-0.25)*texelSize.xyxy+texCoord.xyxy;vec4 c;c.xy=sampleLevelZeroOffset(inputBuffer,coords.xy,vec2(-1,0)).rg;c.zw=sampleLevelZeroOffset(inputBuffer,coords.zw,vec2(1,0)).rg;c.yxwz=decodeDiagBilinearAccess(c.xyzw);vec2 cc=vec2(2.0)*c.xz+c.yw;movec(bvec2(step(0.9,d.zw)),cc,vec2(0.0));weights+=areaDiag(d.xy,cc,subsampleIndices.z);}d.xz=searchDiag2(texCoord,vec2(-1.0,-1.0),end);if(sampleLevelZeroOffset(inputBuffer,texCoord,vec2(1,0)).r>0.0){d.yw=searchDiag2(texCoord,vec2(1.0),end);d.y+=float(end.y>0.9);}else{d.yw=vec2(0.0);}if(d.x+d.y>2.0){vec4 coords=vec4(-d.x,-d.x,d.y,d.y)*texelSize.xyxy+texCoord.xyxy;vec4 c;c.x=sampleLevelZeroOffset(inputBuffer,coords.xy,vec2(-1,0)).g;c.y=sampleLevelZeroOffset(inputBuffer,coords.xy,vec2(0,-1)).r;c.zw=sampleLevelZeroOffset(inputBuffer,coords.zw,vec2(1,0)).gr;vec2 cc=vec2(2.0)*c.xz+c.yw;movec(bvec2(step(0.9,d.zw)),cc,vec2(0.0));weights+=areaDiag(d.xy,cc,subsampleIndices.w).gr;}return weights;}float searchLength(const in vec2 e,const in float offset){vec2 scale=SEARCHTEX_SIZE*vec2(0.5,-1.0);vec2 bias=SEARCHTEX_SIZE*vec2(offset,1.0);scale+=vec2(-1.0,1.0);bias+=vec2(0.5,-0.5);scale*=1.0/SEARCHTEX_PACKED_SIZE;bias*=1.0/SEARCHTEX_PACKED_SIZE;return texture2D(searchTexture,scale*e+bias).r;}float searchXLeft(in vec2 texCoord,const in float end){vec2 e=vec2(0.0,1.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(texCoord.x>end&&e.g>0.8281&&e.r==0.0)){break;}e=texture2D(inputBuffer,texCoord).rg;texCoord=vec2(-2.0,0.0)*texelSize+texCoord;}float offset=-(255.0/127.0)*searchLength(e,0.0)+3.25;return texelSize.x*offset+texCoord.x;}float searchXRight(vec2 texCoord,const in float end){vec2 e=vec2(0.0,1.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(texCoord.x<end&&e.g>0.8281&&e.r==0.0)){break;}e=texture2D(inputBuffer,texCoord).rg;texCoord=vec2(2.0,0.0)*texelSize.xy+texCoord;}float offset=-(255.0/127.0)*searchLength(e,0.5)+3.25;return-texelSize.x*offset+texCoord.x;}float searchYUp(vec2 texCoord,const in float end){vec2 e=vec2(1.0,0.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;++i){if(!(texCoord.y>end&&e.r>0.8281&&e.g==0.0)){break;}e=texture2D(inputBuffer,texCoord).rg;texCoord=-vec2(0.0,2.0)*texelSize.xy+texCoord;}float offset=-(255.0/127.0)*searchLength(e.gr,0.0)+3.25;return texelSize.y*offset+texCoord.y;}float searchYDown(vec2 texCoord,const in float end){vec2 e=vec2(1.0,0.0);for(int i=0;i<MAX_SEARCH_STEPS_INT;i++){if(!(texCoord.y<end&&e.r>0.8281&&e.g==0.0)){break;}e=texture2D(inputBuffer,texCoord).rg;texCoord=vec2(0.0,2.0)*texelSize.xy+texCoord;}float offset=-(255.0/127.0)*searchLength(e.gr,0.5)+3.25;return-texelSize.y*offset+texCoord.y;}vec2 area(const in vec2 dist,const in float e1,const in float e2,const in float offset){vec2 texCoord=vec2(AREATEX_MAX_DISTANCE)*round(4.0*vec2(e1,e2))+dist;texCoord=AREATEX_PIXEL_SIZE*texCoord+0.5*AREATEX_PIXEL_SIZE;texCoord.y=AREATEX_SUBTEX_SIZE*offset+texCoord.y;return texture2D(areaTexture,texCoord).rg;}void detectHorizontalCornerPattern(inout vec2 weights,const in vec4 texCoord,const in vec2 d){
#if !defined(DISABLE_CORNER_DETECTION)
vec2 leftRight=step(d.xy,d.yx);vec2 rounding=(1.0-CORNER_ROUNDING_NORM)*leftRight;rounding/=leftRight.x+leftRight.y;vec2 factor=vec2(1.0);factor.x-=rounding.x*sampleLevelZeroOffset(inputBuffer,texCoord.xy,vec2(0,1)).r;factor.x-=rounding.y*sampleLevelZeroOffset(inputBuffer,texCoord.zw,vec2(1,1)).r;factor.y-=rounding.x*sampleLevelZeroOffset(inputBuffer,texCoord.xy,vec2(0,-2)).r;factor.y-=rounding.y*sampleLevelZeroOffset(inputBuffer,texCoord.zw,vec2(1,-2)).r;weights*=clamp(factor,0.0,1.0);
#endif
}void detectVerticalCornerPattern(inout vec2 weights,const in vec4 texCoord,const in vec2 d){
#if !defined(DISABLE_CORNER_DETECTION)
vec2 leftRight=step(d.xy,d.yx);vec2 rounding=(1.0-CORNER_ROUNDING_NORM)*leftRight;rounding/=leftRight.x+leftRight.y;vec2 factor=vec2(1.0);factor.x-=rounding.x*sampleLevelZeroOffset(inputBuffer,texCoord.xy,vec2(1,0)).g;factor.x-=rounding.y*sampleLevelZeroOffset(inputBuffer,texCoord.zw,vec2(1,1)).g;factor.y-=rounding.x*sampleLevelZeroOffset(inputBuffer,texCoord.xy,vec2(-2,0)).g;factor.y-=rounding.y*sampleLevelZeroOffset(inputBuffer,texCoord.zw,vec2(-2,1)).g;weights*=clamp(factor,0.0,1.0);
#endif
}void main(){vec4 weights=vec4(0.0);vec4 subsampleIndices=vec4(0.0);vec2 e=texture2D(inputBuffer,vUv).rg;if(e.g>0.0){
#if !defined(DISABLE_DIAG_DETECTION)
weights.rg=calculateDiagWeights(vUv,e,subsampleIndices);if(weights.r==-weights.g){
#endif
vec2 d;vec3 coords;coords.x=searchXLeft(vOffset[0].xy,vOffset[2].x);coords.y=vOffset[1].y;d.x=coords.x;float e1=texture2D(inputBuffer,coords.xy).r;coords.z=searchXRight(vOffset[0].zw,vOffset[2].y);d.y=coords.z;d=round(resolution.xx*d+-vPixCoord.xx);vec2 sqrtD=sqrt(abs(d));float e2=sampleLevelZeroOffset(inputBuffer,coords.zy,vec2(1,0)).r;weights.rg=area(sqrtD,e1,e2,subsampleIndices.y);coords.y=vUv.y;detectHorizontalCornerPattern(weights.rg,coords.xyzy,d);
#if !defined(DISABLE_DIAG_DETECTION)
}else{e.r=0.0;}
#endif
}if(e.r>0.0){vec2 d;vec3 coords;coords.y=searchYUp(vOffset[1].xy,vOffset[2].z);coords.x=vOffset[0].x;d.x=coords.y;float e1=texture2D(inputBuffer,coords.xy).g;coords.z=searchYDown(vOffset[1].zw,vOffset[2].w);d.y=coords.z;d=round(resolution.yy*d-vPixCoord.yy);vec2 sqrtD=sqrt(abs(d));float e2=sampleLevelZeroOffset(inputBuffer,coords.xz,vec2(0,1)).g;weights.ba=area(sqrtD,e1,e2,subsampleIndices.x);coords.x=vUv.x;detectVerticalCornerPattern(weights.ba,coords.xyxz,d);}gl_FragColor=weights;}`,fx="uniform vec2 texelSize;uniform vec2 resolution;varying vec2 vUv;varying vec4 vOffset[3];varying vec2 vPixCoord;void main(){vUv=position.xy*0.5+0.5;vPixCoord=vUv*resolution;vOffset[0]=vUv.xyxy+texelSize.xyxy*vec4(-0.25,-0.125,1.25,-0.125);vOffset[1]=vUv.xyxy+texelSize.xyxy*vec4(-0.125,-0.25,-0.125,1.25);vOffset[2]=vec4(vOffset[0].xz,vOffset[1].yw)+vec4(-2.0,2.0,-2.0,2.0)*texelSize.xxyy*MAX_SEARCH_STEPS_FLOAT;gl_Position=vec4(position.xy,1.0,1.0);}",px=class extends yt{constructor(n=new me,e=new me){super({name:"SMAAWeightsMaterial",defines:{MAX_SEARCH_STEPS_INT:"16",MAX_SEARCH_STEPS_FLOAT:"16.0",MAX_SEARCH_STEPS_DIAG_INT:"8",MAX_SEARCH_STEPS_DIAG_FLOAT:"8.0",CORNER_ROUNDING:"25",CORNER_ROUNDING_NORM:"0.25",AREATEX_MAX_DISTANCE:"16.0",AREATEX_MAX_DISTANCE_DIAG:"20.0",AREATEX_PIXEL_SIZE:"(1.0 / vec2(160.0, 560.0))",AREATEX_SUBTEX_SIZE:"(1.0 / 7.0)",SEARCHTEX_SIZE:"vec2(66.0, 33.0)",SEARCHTEX_PACKED_SIZE:"vec2(64.0, 16.0)"},uniforms:{inputBuffer:new be(null),searchTexture:new be(null),areaTexture:new be(null),resolution:new be(e),texelSize:new be(n)},blending:Yt,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:dx,vertexShader:fx})}set inputBuffer(n){this.uniforms.inputBuffer.value=n}setInputBuffer(n){this.uniforms.inputBuffer.value=n}get searchTexture(){return this.uniforms.searchTexture.value}set searchTexture(n){this.uniforms.searchTexture.value=n}get areaTexture(){return this.uniforms.areaTexture.value}set areaTexture(n){this.uniforms.areaTexture.value=n}setLookupTextures(n,e){this.searchTexture=n,this.areaTexture=e}get orthogonalSearchSteps(){return Number(this.defines.MAX_SEARCH_STEPS_INT)}set orthogonalSearchSteps(n){const e=Math.min(Math.max(n,0),112);this.defines.MAX_SEARCH_STEPS_INT=e.toFixed("0"),this.defines.MAX_SEARCH_STEPS_FLOAT=e.toFixed("1"),this.needsUpdate=!0}setOrthogonalSearchSteps(n){this.orthogonalSearchSteps=n}get diagonalSearchSteps(){return Number(this.defines.MAX_SEARCH_STEPS_DIAG_INT)}set diagonalSearchSteps(n){const e=Math.min(Math.max(n,0),20);this.defines.MAX_SEARCH_STEPS_DIAG_INT=e.toFixed("0"),this.defines.MAX_SEARCH_STEPS_DIAG_FLOAT=e.toFixed("1"),this.needsUpdate=!0}setDiagonalSearchSteps(n){this.diagonalSearchSteps=n}get diagonalDetection(){return this.defines.DISABLE_DIAG_DETECTION===void 0}set diagonalDetection(n){n?delete this.defines.DISABLE_DIAG_DETECTION:this.defines.DISABLE_DIAG_DETECTION="1",this.needsUpdate=!0}isDiagonalDetectionEnabled(){return this.diagonalDetection}setDiagonalDetectionEnabled(n){this.diagonalDetection=n}get cornerRounding(){return Number(this.defines.CORNER_ROUNDING)}set cornerRounding(n){const e=Math.min(Math.max(n,0),100);this.defines.CORNER_ROUNDING=e.toFixed("4"),this.defines.CORNER_ROUNDING_NORM=(e/100).toFixed("4"),this.needsUpdate=!0}setCornerRounding(n){this.cornerRounding=n}get cornerDetection(){return this.defines.DISABLE_CORNER_DETECTION===void 0}set cornerDetection(n){n?delete this.defines.DISABLE_CORNER_DETECTION:this.defines.DISABLE_CORNER_DETECTION="1",this.needsUpdate=!0}isCornerRoundingEnabled(){return this.cornerDetection}setCornerRoundingEnabled(n){this.cornerDetection=n}setSize(n,e){const t=this.uniforms;t.texelSize.value.set(1/n,1/e),t.resolution.value.set(n,e)}},_c="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAAAQCAYAAACm53kpAAAAeElEQVRYR+2XSwqAMAxEJ168ePEqwRSKhIIiuHjJqiU0gWE+1CQdApcVAMUAuARaMGCX1MIL/Ow13++9lW2s3mW9MWvsnWc/2fvGygwPAN4E8QzAA4CXAB6AHjG4JTHYI1ey3pcx6FHnEfhLDOIBKAmUBK6/ANUDTlROXAHd9EC1AAAAAElFTkSuQmCC",Tc="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKAAAAIwCAYAAAABNmBHAAAgAElEQVR4Xuy9CbhlV1ktOvbpq09DkiIkUBI6kxASIH0DlAQiIK1wRfSJTx+i4JX7vKIigs8HXpXvqVcvrcC9agQ7IDTSSWgqCQQliDRBJKkkhDSkqVPNqVOnP+8b//rH3P+eZ+199tlznVTlvVrft7+1T7OaueZY42/m37QALKNk2wHg1pITlB17mC+Pp11W3X/LHyT32vhg48/5SOv+PnwpsHA70JoGlueB1iKApeqzvOzn44GatTB76Xzhd7suBR7+WWADgDEAwwCG/L54b/poDLrHuvvm70Z2Avhsc+PVcxscBU8F8C8ADg5+ipIjD/PlGwfgju8B924E5seARUfLsiNmqQW0IjL8+7L2NYD/7COBzfcCm+aB8SVgdAkYIRCXKyDax4EdAanL5PuNPllNvXDlAHwFgP8AcC2AhRIoDXbsYb48dl5WkVFTE3LGDcC9m4CZCWBuFFgeAZaGAYJQQCRqDHT+McJrVb8zwATUXH02MHYfMHEIGFsAxgjApQqACYQORjtd/B7Axt/z79sC0+cMPgjjlwPwVwHcA+DfAHzTxcVgWBroqMN8+cYBeM71wH0TwKExYHYUWCIAHYRLTlkCYgcIBcAgU/n3qy8GRu4HRgnAOWBkERhddPAJhGJDBxkvw7cqimr+zFM/ZLnZF64cgL8BYD+AWwB8x/dlWuWagHiYL984AJ/0RWBy1AE4AizyM1yxYAcTigW55xMbAkxEiwEdkJ/ZCQxPAiOHgBECcKEC4TBZcKkSv+mTieNcNPNC26mLNsj45QD8LQDTAO4GcJt/7iw2bfoG4WG+vAGwm9ExiEg69zpg/wgwPQLMjgALzn4E4aIzoJjQ9g4024uygkj+pyuAoX0VAIfngOH5NgCHMhAm8Sv2y3XDZeBhNIp8OzJE8OsBzAKYBHAXgDt8/4O+MVT0j4f58o0D8Pxrgf3DwMwIMEPQEYRkNwfgsuuDZLskip0No0gWMD/9HGDoADAkAC4Aw/wsAgZAgs2Z0ABI0GU6IVmKv+f28KDnHxkA/G0A8y6G73N9kOCjXnh/Ebb6OvgwX75xAF5wLTA1VIHPADgMLDj4yIA5AAm6aCUnv4oz46eeDwxNAUMzwJAz4BABSNDFTwSfg7DDKHE23MG5PqIY8A1u/dINs9dBdy8AgnGPM2NfUBrsnw7z5RsH4IXXAAcJviFgluAbygBINnSLWOAjGxJ4pgOKDV0v/OSLKp8iGXBovhLBBOCQM2ACoTOhnYrAdItYbCij5JFzRyIAqRccAnDAQUjg6UNQ7hsMXP0cRQAexss3DsCLCECCLwCQzMcPwUi2MwAScAKbfnY/YRLFQ8DHX+IAJAMSfDkAF13kLvleIjhjQQHxUVS3jjgGpKeeNzYVQEjgUS8k+PghONdhIwAP4+XXBYCHKIJbwJyDTgaIAdCBJx3Q2M8tYAHP9m4df/ylQOsQ0JqtRLCx30K1wtLBggScQOgsKBGcWHAJeOwRC0BSM1mQIKRbhh+Bj98JQP6t4U0APEyXXxcAEnxkQAFwoVUxID9kvQg+c1C7vidRbIDkc24B//hTQGumDcCWA5DgMxASdNIFBUI5pCML8v8API5zfEQx4BudgqiczviSnJhQwCP4BMCGl+wO8+U7AJi/W4O4YS6+pmK/2ciADsAOBhTIIiAJnPB7AvNjP+0AnANaYkAHX2JBAc+tYaJXOqBZv24Vc386XW5dtkHGW+4HFAJonpOe+YYQZAShgKjv3PNvPQaxVoI8zJdfFwASfPzMUwS3Kt1v0UFIlos6oDFdAGFcliMAP/ryAEAGNwQRnDOgLbdlIEwrIs6AZ/QgkMMHQF6ZAKQcJAsSYPwIeAIk9wJgoPK1gi7+PwF4GC/fOAAvIQPSs0URTPBJ/Pp3GSEGRHfBCIQ0xowBtUbcAj7ys5X4Jfu1HIAGQrIgQRXEsAFQIORDFhiDY/rMHmrU4QUgR08AkgUjCAW6CD6CkwBsAIQC4GG6fPMA3OXiNzCg2I9gNCMksmAAoemDzoimFwL48M85AKkiuQVMAAp8CYRRDAt8GQiJ67N6GJODAXAHlsGguscA2AJg1IPGYmxOpBxFWkRN9LsATgIwXnNs/v/5z/9XCf8BO3YAtxbc/46/KDt+5+ea1Yku2VUxHz/z0v24FwMGK1gWsK2OUUxHHdCBeRUB6OxHABr4ZICIBd0QWSF+XRdMTAjgCdTrG9cBNwE4F8CpDkICyYLGsuhFt6zs+gISwUen8zEAjgMw4cfx2H6O/90yAFo84Cbg4ID3/9TfLTt+5+ebnRABkODjx0SwPi5ec/FrYpmqSAxM8Dn60CsqAFI6GfhqAMiDE/gokmvEr0C4PgDkBQm40wE8zMFEUDKEVoxIMLl/KS73mE7H9d+vcKHQQcjwW0Yu9nP8m8sAmOIBuWY6wP2/4s0ezjjg8TuvaR6ABJ70vxUApGrm7EbGE+i472BAB+WHfqHS/eoAaEwY2E9+wLSXTqhI7CXgnB6LCoOJ4BiST+hTnG0HcCwAglCx3ARoZEVFXnBPp/O/A/hXACc7CPs9/i1lAOyIB+RDX+P9/+pbQjjjAMfv/PL6AFDs1wFAgs/9fgKfgdE/ZEpuiQlbwAde6QAMBgiRmsSwA9BY0JfjovGRDBMH4TlcXGhcBOc6HkF0gjPhZgchxTLZMAci/04W/B6Ab3t09EPXcPyflgFwRTwgJ2MN9/8bf5qFM67x+B/aW4XQz42FeL0YrRyikztUFw0704mf9kXgxhOAqc3AAsPyRxxQCs/PdXOFY0W1KHy3QIUGtx+6vdnx1vsB+dsTncm2AogglFgVEAlUWrOMB2RyEmMCGQ/Y7/HvKns6tfGAnJQ+r/9b76oJZ1zD8WdyQjYBh8aBhVEHjELouQ8ukQ7VRSCJAALwkr+sALhnGzDD3JAJYJHg9uhoi4bx8ytkWUtvHT/7+Zc4dw1uZ3612fH2dkQf7yxIEEockwkJQn4IQoq8unhAhmPRKKFx0uv4K8ueTs94wD7u//VX9ghn7OP4c+4G7h8HpseB+dF2AKlFLwuAIZ8jD6NPrOhAffmfA9/ZBuzZCkyRWSeqBCWyoYGQ5yQrBpDbum/ME1HoPo0XEkSD2zlfbna8q6+EUJcTCxKEtHL5EQjP6BEPyIgYAZBvYt3xHyx7OqvGA65y/7/9wVXCGVc5/sl7qxD66dEqiYgRzAqhN1A4CBNAAlDyAFI+iZ9/N3DLJuC+jcDUBmCWyUnOrmTYCMIOkNclLg0B8/RsNLg9+UvNjnd1APLmmQpFHyEBROuWACQT8nN+H/GAvY7/VNnT6SsesMf13/CpahGnZzhjj+PPmwX2MYdDIfQexWyBAwEUOQDrRDN/98p3A7dvAO6fAA5sqHJDBEAyoUVGkwEd6HR12XU4kwzfl6fCXTZzjy57vvnR513X7Hj7AyDvggAUi9EyFgiZqNxPQF6345nOWbD1HQ/Y5fpvuLa/2+82/vNHgAPDFQDnhoF5j2C2qBWCI8bw1eRw5CL5l94L3DEOTI4DB8Y9OWmsEu/zBJ3rgsaybqBob/7A4C7jtWcooRrczr+u2fH2D0AOQgAUCxKEP7aGgLy64+m6KdjWFA9Yc/03/Osa4glrjr+AupqHz1sEs0cxG0BC9HIePLoit9eNkVf9L+DuUWByDJgaq4ybGYLPAWgiXmLedUE7dwC7saL7CqfPKXi4NYdaykCD410bAHlDEsNiwZ9wAPYbkJcfz6T2gm3N8YDZ9d/wHxUA+739fPwXPrSKYGb+BuP3jAFDElFH9HIWwbzCIGkBr/or4J4RYO8oMOW6ZVcAuvi1Cgoha04BCwT5gfMKHm7NoRde2+x41w5A3hQZkADk5+cGiAeMx3+/7AENFA8Yrv/G71cAXFM4Yzj+otOAaQLQA0gZxaIIZtMDFTigKJV8H9Iq6aZ59ZXAvSPAvpEKgBTtBODcSCWCZeRYtpzrmLyeGNCAyFl1v+Hei8qeb370Rdc2O97BAMi7EgB/2QG41nhAHU9LuWAbOB7Qr//GPRUA13r7Gv9FZwIMoVcEswEwfDoimEP0shKKtIphaZQAXv1+YM+wA3DEdcvRKkGJADQQEsQuhi1Tjt95vBsh5nx2IO59SsHDrTmUOStNjndwAAqEry0IyCMICkOyiuIBNwBvPFQQT7gBuPjc9oRYAIHyOEL4vIFEYVNaOou5vCGE/tV/A0wOVcnpzI47NOri3QFIBpSeaSDUdYLOSWvYImSGgftpJDa4MWJbAGxivGUA5MAOc0Be6eVLj7/4Mk+hzCOYPYpZDBiNkLh+G/M3yFyv/ltgL3W3YQfgcFUhgRY2PwY+Z7/EhAR1SFyXCOb57r28QfQBsJQBMn5D4y0HYLPje9Cd7RIC0PM3EiMofF4gVCBp1P840ix/gyz56r+vAMjk9Gl375iB4+CzveuZdLkkEPJ8ZEfX/6R73vOjzT5Si9hucLxHAVg4PwJgRwh9CKOXK8YA4ZEqKZXSQWh5P+5AftXfA/uGKvYjCKn72cctbFrZNECka5L5CPwIPtMH3TVz17MLB5gdLgA2Nd6jACycHwLQxFEUSR5ASvARDB0h9AQb9bXIgCGk6lUfAPYTgEPAITKgg1BObk58srTJgG58WMkWMaAbQQT1nc8rHGANAJsc71EAFs4PAagQestgC1lsBJ4BMCSOK6dDUcwqqaFiQr/0QeAAAdjy+jBiQQeeMSBZT3nCPUDIa9z+/MIB1gCwyfEeBWDh/BCAeQSzgkjFfGLBBD5nxQ4DxN0wv3hVxX5TBGDwL5obxvVA5YqYL5BeMLd66YYxJpRB0gK+96LCAdYAsMnxHgVg4fwIgMrhUPKQ2C+Bz0PmBTqBMQehAbDlIjj4F80KJguSVZ0FuXpjoCOgXawLjALhbT9eOMAuAGxqvEcBWDg/l1IE05Ed0ygZnyHdz0VwCqEPIfNyx0QQvvLDFQCp+8nfZk5und8tXwIgWcHSNX0N2CJmnAl3v6RwgNnhl17T7HiPArBwfghAS7mV/hey2JS9FvM3BLpUUi1YwDRMXvkRYJoAlAh2l0dcZ04s6JUTDIjyBcrl4yDc/dLCAdYAsMnxHgVg4fxwKVwJgGEJNmWtxpQMpX9on2eRhVA+O56AjMfnP+e3Xvf3NwG4xIPTleiY55bpGh6UbafNU0l0z0p+5Jh5HqYJ6b51nP6XP8cx12XNHQVgIQB/bFPVg2OC7Q+WgVFWng/FvtWLI06uWh5oguKEcXVS/9sEAF//VGD7t4ETDgJbF4CNi8CGZWBs2fPL/H6Vwp2KEtVk4fJ+v/EIYPN9wKa5qu+IncfPwXHVZe/aOL3EbwS7xv8A1rQvnO0j8PArTgTGZ4BxFv9mIxhOCGsv+0OPYDRghcLfkWkEuq0+G00x4OtfDGz+d2DbHmDLjL8si8AYP/7CGIAiEEMTG92zXqSbH+d9R2aA0XnvO+JjthiIrOVDHHPOkBrzUQAWAPsZp3oPDpa/Xag6EVkLBK+5rAnJC3/nYk/APD704WiEAV8OTHwX2LQH2DgFbJgFNrBhjd8r79deGoEwsllgNBOzy8CdjweG9wBj08AIAci2D6HafmyAk4/Z7SJ72hGYRwFYAMDLTwOGp4FRFgD3HhzqRGQiyeurqOdG6r0Rm8IEZjzRlkiqCWoEgK8Axm4BJu4HJhyAbFhDxmbDGnZO4j0SgLGDkpibgEq66TJw/1nA0F5gdLpq+zDqFfd5LMeWqu5HNST0uJOIllg+qgMWgI+HPv0xwLA3gWHpW2sC441gCECbmKziaGrnUdMO4aHeh6MxAP4SMHI7ML4HGD8AjHvHJGNAgpDgY/ck3stipRemvVhc+uASMPUEYGh/9dIRgGx8Y+MNbR/00uVtH0wEx94j/v0oAxaA8Ed+GBieAYZZg5kADC0QWGOFzGJlcGPzl1BxNLXD8sk4xftwNAbA/wwM3wGMUmxOOQBnHXzetIYvibonmSiuYTNjriVg7glAiwBk0fNZH6+PmX9P6kfNmCXGpftJ7TgKwBIAnln14BAAYxMYm5C6RjCyCoOyr0qkD/c+HI0B8DXA8N3AyCQwesD1VQKH7EcASm1Q+y4CkN9pUKiVF5nLvy+fBbTUd8QBaH1HvNBROiZvfsNnrF4kcvPwpdsBLBeU18Nf7AB23Dp4ecHC8oBgUlJJecLS+7+WOpE3gbE+HKw+yoevCYkMGKqPJrdEKARutaFYRs1fiEZ0wP8CDN8LDO8FRqYq3W10pgKgfYLaYCzootgA6KXaTA90y374TKB1sBozy77xHFZ536utRgAmEaw6g5kUSFZwSXnA330qsOlfgHMPDlZesLA8IOjoLypPWHj/11EnCiVwkz7kAExtsGraYUWdSDX5TmsagL8KDBGA7Bd30JsW0oWivnEOQNP7yGTSBR101AlZSUtGyfgZDkCWY1HnJdcBVe6325hTvelg2CQjZNDygG/2An0j1wKnL6y9vGBheUC8prQ8YeH9X39OVQSc7Mc6fCaKvAeHdCIVf4yMYCynTpX+nb97NJmlSQb8r8DQHm9YOFUZTKOzoXGhs6AxF0HIexcLBvWBuiHN8s2ne98R3qc6L4Vyb2oBVjfm9MIFHbjDCh6kPOBbQoG+oW8CO5bWVl6wsDwgfr20PGHh/X/1iaEIuDcCTIW/1Q4rFv8OnYiW3c+W2iKwUjKbyjQNwL1uuR6sAEgDgq1brXOmV81PxhNB6DUDBSYzQJwFtz623XcktX1Q1VWKaTF/zZhVazBVYA1tX5MazsGvobwe/jQr0Ne6BTh5uf/ygoXlAfG60vKEhff/rSe1i4DnTWDUACY1guFTDqLYdCBvf6DJYSMYATBfOx1kLfj1v1axH10nQ3Sd0GUkBnTfpemtBJgseIKQAHLQcVxa2TnuMW0Aqui5es8xBIegVdVVE8VhzHnLh65WMB9An+X18K6aAn2tO4ETl6vqbKuVFywsDwhevqg8YeH93/Rk70JE90nowxZbIJjvS3WYNSGUwGHJTpPxwwcbBuBrgRYBeKACn7VtpdUu/c0NJxO9BIxcKu4TTODzbkonPLoaL0vyUQRb2y8HsL1ckfWzMeuFi40Qezqi+yiPhyt7FOjr6/gCFwgP7Xb5vssTFt7/nQRg6MGRWmDRoeyTlpgw68GRTwgZgo1gGmXAX6/8dtaylSKY/koyID9BhzML3q1gAos2AcOrZYSoq/pJp1VtODRm9Z3LS/7WjVkvXOzEtOpKyGrlAT+4SoG+VY8vBGCvy/dVnrDw/vee65NBJiAjBIVcAJQjOm+DkCZEeiGAMw6sAwDZsJrAdhFM9rPGhd4904Co5oVuCZPV6kD40Ec6+9W8dBTBsfdc3nkpvnB82fp2RPcs79dHgb51LA9ofsDV6vut5/3PnxcAmLVBiDqgevDaJLkYrpuQxzcNwN8AWgIgRbB8loEBzXDwl4cGiDGft58SCOWGedgjvOJ+bPvgRkiuA+ZjzhnQQOiFNVbloa7l/fos0LdO5QENgEXlCfs8Qbf7HyMA3QVjYihYhLENgjX9y/qwxQmRU/asfd0ZcLU2CHVGyusJQLKfVi98CS12T5f7iECkHpsMkAhCF8+nshWH2I/jXsOYO144GV/9ApAIrS3vt4YCfetQHtAA2G+/4PW4/2PPbzMgmUMi2NoeSCRxIt2/FvuxWURIWCXg357gfTjEDNIHnTRXRCpH5ugKwGl3HpMBXQc0v6WLYVm/5limj04rG762K2uYY9jBkr9+rI03NL5ZbczS/dJ+LQyoga4o77fGAn0NlwdMAOy3vl/T938KAcj121z8Bn+Y9eWQJRz8Y6kNagDh2ey5EvxjxQD8TWdAuneCCO4An1vw5vdzQMmdktwq7pLZQR+dM34+ZumAxvY1Y04uqOAJ6FsExzeto7zfAAX6GiwPaLWR1lrfr8n7f/Rl3QGzmsis+/uO71V9OFgP2gpPhgr7TGRqRUT6dyvr4aIs/pm/2zVUNbBSv6G8e5pEv0Cvec7Po7+bTtjlBRlkvAMBkDeQyvsNWKCvofKACYBrre/X1P0/oWEAnnFD1YdjhtXxR73mX10FfCHHE9pVWcGAI/S0gKsfA2y+twrFZw6Hxf/F0Pk8Ri/kpGSnMuDx5T0iACgQHioo0NdAecBUHW6QdsV2/cL7v/Cyqr5gnc42CCOcfX1VIZ/V8We9IDmTzVXwPDJiXuKXPxtDBma8+lzP4WAgKkPxCUAPE4v5GzEuMX0PYJPLhB6FJsc7MAMmkVxaYC/K9gG+F1++8AQ7Gwbgk78I7GFpXgIwFiRXOwaJZPUbiR0yCUDRk+cHf+YpwMj9HgfI8ClGPyvsSiH0WSKRuYlitLb/zHM/JOSs5C/YIC9cMQDZr/dwxgOW9gtGYUBi0wA8l304vDQvAchilFbpIBQhZ7Ejq6ZQ0/Yhil8y4j89Axie9DAsD6FX9HOK3QtROTFkviN83kG4felIY8DCeLrSeMDSfsEovAECUFsTjHD+tcB+tkFgcXKvBRir7qtFl9owmO4Xy/1G3bAFfPrZHorFNWBFwHjQAFctIghj2kBarw06If/+MM9ZqTN6DgsDojCerjQesLRfMApvoGkAWh8Ob/tgAPSKWCp8ngNQtadjmTdltvNvn3peFYhgQQgh+iUmEaUAUoXM1yRLmWuFLaE9Z+XIAWBhPF1pPGBpv2AU3kDTALzwmqo6qtVh9kJErAudABia38TC5wJgS2xIhAwBn3yhByL4EhzXfRXxYsDTJ4IvrNN2JFMxZcBzVo4cABbG05XGA5b2C0bhDTQNQLZBYH1AVsQSAAU+imI1obHyblnjG/kJk3U8BHz8xVUQAhnQIl5CyNgKAGp5LKSSCoAySh5Jj79vTagcxUaIBeRNe79g9gq+DXig4wGzy+PONfT7RWFA4noAkGXZVAhcBckJQgNgrLiaNb3paIDo1vHHX+oA9LQBi4DxJcOUPJUnTgU2NJUyROs8irGARxQAC+PpCtsFd40H/AEf0gMQkLgeACT41PiGoLOKqyrJq3K/Ya9mNyr5FusN/uPLPIeDa8Bc+w3rtyl4VFHaMZc3i9RWBM9jjzgAFsbTFbYLRmm/YBTeQNMAtD4cBKDXBTQGdAB2MGBo8SCLmEuS1AFVAJ3A/NhPt0PoCcA8bSDG76XI7aySg6JYuGfKwJHFgH0E5B3ueMCe/Y4L+xVHAOZ+9EHcEgQgwbeiEYx6jwTdz4qfu7EhEJqxGqruf/RnHIAEnxgwBM0aC8aUAYWNBRCmoIll4HTqO122QcZbrgMWxtMVtgvuOx6wa7/jwhtoGoDWh4MBJ16WN4lfr8AqI0TVV1O1fa9BbQzovkAy4Ed+NgCQUSxZCFWvCOaOFREXyUwZOPIA2GdA3uGOB6wPaOz+QPv5S+MA3OXiN9aclghW+d3IgupBF2pPqxcxGenDPxfSRh2ASiKKiVP2PaZScvAKoA0VDc6cOlIB2GdA3uGOB1zR77iwX/F6AFB9ONSOQW0frA50sILVcckWJyIDSgwPAVcJgFbYuZ3FJvAlEHbJ3IsgJLGedeBIA+AAAXmHOx6wo99xYb/i9QKg2iAIfDJEJHqj4SExbEty0gkdhB/6P9oZbBZIGiKYVb9GKaN50lRHBLOvhDxh/5EKwDUG5B3ueMB2QGM/grb7/6wHAPNGMAY+GSGUjC52VX2f2CD4+HO0gqkZfegXKgBaHkcWtS0AWii9xG1ImrLlN5XR8L8fmQD05BVrmEENmpYSP9QX+KHiqj2/82+HqqDWwnbBRfGATdzAegGwru2DpRq7Mzq2fpAf0Nq0Rl2wBXzglZ4yUAPAmDSVWDBPHQjLcgTqOZ6zUvdKHh4ruDCerox/Dnu7YqwXAC1NI/QcEQuK6WK/kdgCTGC0PYAP/KIDMBgglq+hIkrOfsaCviLSofcJgJ5AdM7kkSaCj/HqQKVIGvD4swF8bcBjmzjsaQ2H5D/6acBd9wALB4DFWWB5AVherMp4GKIYEOp7+26UF0aSfT/xYuDG7wDjrIpAERytXf2vajj7ueryQXSFl10K/ON3gIWDwCLvjfGB8Z54O+Ee4ve6513uB2R1yzsqC+twbC8HcNVhfAeaBuDP/TvwtS3A/ePAIfYFVlPq2HHTuyulZCTlhbjhETF5yxTQGgPGhoHhIWC4VSXGD3n0tLkMHXHxu+YyB+MlPwDuZs5K6FlsbCzdVO9DuKfkHM8AEkP7B8fOkwDcD+B7np42+JkGOvKdAL4E4K8P0zvQdET0b14D3DgB3D0B7B8HZka9WzrD88N6sFm+YcUjrn7E1ZDvMtF9DBgeAYaHgSGB0PNHCD4BLwLRsByAyX/ij0/dDUxuqlIG5hix7eFhvLcOVUAtyPSydAFmOQNe6EYGV/9ZESiKgIEgtbaD/gHALQC4ovY5r5KwtjOU/XfTAHzzLuCmIeDuMWDvKHBwpMoN0WQzNtAaYSs0K4ZlOSAjGG9kPjCBRwZ0ABKEBJexYAZEAU3A7Oi1BeDym4EDnjQ1TwCGWMW8MXcKks0YOyZNlQOQjcgYIUHllEzYQ0ktm+r6oz8G4F4AXwXwRd8/kO9A0wB8y65KmPxgGJgcqYJTKYpTv2CCzyddQJRDOjKivn+Deh8BF8BnwBtaCUA+YYEyAU8h+c6Az9gNHHRmrgOgmDA3jHQ+iWupCeUAvNSrA9HNwqx+muk9nJVNg/CTfrmbAPwbgK8D+PcHkIibjob5o13A3XypWsAkG1cPA9PDFQDZM1id0i1KxsWfOrKnAFXlifCFFMMRcASigOcs2MGAIfE9iWXplS6On7UbmPaUUTXQrgsVMzcRj5Folg2V5ayUA5BWYKwOxKUafnosWjcJwk+7W5F2EKvlE3xcXaNYfiCYsGkA/smuqug6hcleAnAImPbO6YwRpMgjCAVAm/yQmKTv5hNsAf/i7SyNBSl2a8Qv/4/M1yF+BZSYlNQCnnVrpbC+mToAACAASURBVJcaI7sOSEY2NpaDXLqpR+vE/OVksDgImgGgghHoYJbTWc7oJtFWc65/cg2AYvh2ALsB3AzgVv95nS/f4QdsIkT9T3cBrGtITWZfC5hqtQHInsEGQn3UDDvEDEY/ICf7SxMOrAg8T+c00JGkvHGd2DABUYZIAONzCUDppCFhSukCBsLQrFtZe/IixYQpSyEoJoqnuPWrVRAubQh83HNlZB23z7j1ywmj6CIIqUPxw2Xeu9bx2jx10wz4Z7sqTYZaDD8EIDuoE3hMVEphWg66JIp90k0sBxBcy+iPIIaT1RtEsHS/yIAqw+VSNPWQfe5tlVEk8auXgVa5BUsEJuT5uoliAbE5AGotmIAjCPnR9xDG3TQernYAUupTdBGEFMf83OkApHG+XlvTAPwfuyrgSZOhas3u6cwTsUBVn2gTwyFMi8wjHZAA1M9fYGHDULJD1m8Cpa8fRxDad+l+Ykf/3XNvd11U+qiL39SxXevSsshdDFvgbI1O2AwAtRZMZzTBRuDFjxe1Xg8QEIB8yyj5yYIUxfQIkfkIRnmHCM712JoG4FsdgHHp3ACoMH2G6jM4lWzoQarSvwQ6MSB/vporVaFkh+mCLlpVR8Z+dqDZLoDOpHSiQeAFDkBjPrlgCHgCUaFifg67H/9uYjn4Ai1vpTERTAASBaoQJBAKeNqHlL6mwPDZYAOROag/EYRkPX34MwHIvzW9rQcA+TLpI22G7EcQKlJGsYIJhC6ClUMiXfBTbFUQAej6nPS/OuAl9pOOqIc2BLzg++3VmWgIEUz82cRuCAtLIHQQm0gO52uOAb22sC3JEWgRfPpZf2sQBQIgLydPEIFGwPEj8MlF2bSbsulghLftqsCXq9HGgHysznrGgi5qzTUTFH8FLhAUn3hIJwCN0HLncw37qaF2zoYvuKNivmQIuUNc7GvWt6sHNs26twA6vhyq8NEMAHlyntFrDCcQehyaPTl+FwAbXDcmAKMRThakEk8Q8kPg8SPL0qzLBl+A9QCgR6uZGs3vfHz8TtBZvkgGQrEPBVAUg2Sij50QAOjiVKI3saADJRm7dSLYWfSFDkCem/dhZeMy9pPY5QvSDYQyUJoDIK8qMezh3wY6fSL49PcGgCAA8pScJLIgAUYQEmz8RPA17StvGoBv39W24eREiBoNQSgWNI1HBkdgxJSw1AI+dFIbgOYmkjimQ1r6XXC3rAbCHycAgytohf8vsB/r2KRaRq7zpZ+D37HMX0s3DDcCUGLYaw53MJ4YUODzusqlGCQAOQCejuxA8UULUkxIwAmMAp8Wa3qkN/R9W+sBwOhIEPjk5SLr8HeKFbTQfb77csPIMHGl/4MPbReslPhNe4+MiTpi9AFGV4nI7MfvagNQLh/pfrYnDAS8aJQ42A2w4em2cAyWQUuJVQTGWLs1uL7DG9J1RjhA+jvYk4t3KXeMqijpzrud4At9z3XtP16yGfjKZmCGooYh1tZzvv8xXPFl4PoJYC97k9FlwZWD+Azi/deMZWeP13eQCGEyoERudChIjbb3mJYwH7V0QIKuCwj/gfMj0asn2I0FXRSHXfL/iRkNgLyeVj8ccMY//J1fyxzTAXT2+xoQViKYD/1hDqLxPiYxTgSvQrphphG97tz4Slqafnj7uk1kIQDZrvWTw8B3jwEW+RLxPgSiCERdPwPR7+wCPg/gulFgfruDkOMQkFc5x84e708JAMmCuRNBXi4TIg5CGRzGiBGE/D4E/C2r2vcAYJoify62i0aJSMhB+2IHoNwu0fkcjQ85pu3ack5nIBREqneYFyWLkAXIJHESe00Cyx5QyeL6F/tyEcDcrOW2n7fX8df0mME+/vQ/PQjhoy3gzo3AISYf80MQaQx1peH9wb7v2mrtmCBkIMMejp3jIJD1MsaxaMZ8v5N/67INAsB3BAYU4JL4DSo1J15AFPAEwuQHZJzkKfUAtOHLJSOQRWndBYQvCQA01cfnNopfsaCJaD2baBn79QjSTiOEP1EcawIpkq2kegBTNgHWEpOKF8Uwq2NRFPM4AqCf46/rA2U9/uVDvurB01zvAJpiiwOl3fEeciCGF+Ij11f+QkbSfMPfIzqw57mEFZ9Dl3Ps5HXWAYByHJAJKV7N+s0cCQQhwSlfm4lGZ0KB8C/rABgZUS6ZHITBSEhCowUYAAksF7cStWREyxRwtuPpOlgw+5s9sq6OaIJIIlUgEhA1edoTgHxa9HVw5jibZNF+j/9yGQA/7pbujZ4bwv2+cWB6tFo0NzYnkxFA+cvEAo43VBoEo2e+48EMXEOmD9F6xhCE8RwZEJ80VblKvDlmzwicfqy93/o+8K8TwB2jVSgW138FrJQTXBNlnJgmrjZwanow9CBP/rL9wF0jwAGWDtFyoN9PHutnIHT05mPXz93dMGQAPniJsjiBXiTbxDZFMF9NLUPQxKR5qezz1Y6/YZDH0D6GkdAkYJIvRalAdHAMmPZoYhb6NhDWvEyf/ma737CXN7R1ZC7hUbPgcFgqt/ZZjADnM1xqEVhYBpb4CUk5UsL7jQvj///5buDrLeCOEeD+YQchYwG9VIfyg1NaZszFiCH6DkRGLze5/dgk8IMWcMCjdCiCzR8od1B8OTwvJM8JEShFut1fzMhi+eRJr6LI7hYP2M/xVLwKNoZjUTwRMAQQmYyhWGQxsSADOflZ4kukj7PhZ75bETjBpkAGahMkcrGgwhsXeCyBHBj1wmOBQwvAwqKzoFeRV8ZaerjKYAuirmPY/o9X7q5Cyr7fAvYMAftCPGAEoYlBiVtFwLjtp2U4irj7yOANbi+crHyrfCbTquJV44O0F1FrwQGIMZFqdQDyP/gGSZ8TC0ZRRsOlVzzgasd/u+zpMByLehAfCgMQCDyGZJHFCCgLZ2f8mgI5qauEcVx9e5vACTgCTwEMWr5TdIpWKJb5MvrnoocDswvAPAG4VLGg6UKeqmi4iuDz4er30oX0FP7u5moMvIf7W8B+jwlUNAzFnlZCIhvGFRCeWzrgXSSIBreXTFZSgVLHAp4UHOFuociEEsn2PJwl/XEk0dzfSojeerFg1IOo5BKAveIBex1P67lgUzgWQaJwLAKRH04i14ItgDKEtGsRnWx49b2Vkk9wUefTGrKCF7R0JxZMqxN8cmPAxWcAcxGABKEAKPA5u9lEaAbCmKMI+sDN1X3z+ro24wEZFc0VEE64ABgT180PF9ZdBcDb6JpqcPtPk+1ACbmKjJnllwyuILunEAWjZHkBsrsRUnfD0qEiC5IJfyisgMhzWhcP2O14Ro4WbASgAMQJ48SJwchmBCDFa8qpyBbSP7OvU4PQ0p2W7+LSnSJUFOrI4V7w5IoBTQQTfJ6oTSYk2mQcpGRyH2syGjIF6EM3V/fM++C1CfwUExhCsmzCaQT43lZC3e1hBpEHh36XEqrB7Scmq5dV0XZxmV8WuDFzAF9iwhow9seAGoBcGtKjqAc+1l9rLb/1igesO55ysmCrC8ei6IxRMAKTWNBi6Xw98xNTFUi0jEcmpYgRAPhddpVi9OIEPP5cYD4CcLkCooHPwaW9kV+iwWrQHT8uA1fd3F7DFvgUHUP2k8jTiogAqLoxFpDgbMj9jXSuN7i9dLIdaxzBp5XVBMIMgFEnFAPKT9qPd6A9BIGI7MfPmf4U+40HzI8nWgq2PBxL4FEkjKJixGRRFyQQPzzd1iAUzCAQas1YOmAEoFjwkecDC/PAwhKw6CxIkCXwOdVJLxTobMjBdyIgfvimNvNJ7Evf4jWtdnRYD1YNGVuG93VWuWs4Jf+mlZCCZxwP/cnJ6mXVKk2+tK8lQQVHRTGc64SDAZB3Ey3JcxyACkToJx4wHl+YwqloGDICmYmTFgMQFBET8yyYzyAG/AfWX8mCGQg0BTRoHwt9KVaPE/HQ890AIfgWK+CRAaMRYnVdxHbhdY8Wslw1V93UDsmPIj9GxgiAioRRMIJNvoti+SW/Ikd0gwAU8+XxJcbGITJPDvI6XdCFREFSknTB83xka40H1PGF9dnycCxFwygkK0bASJQSVAbAYeD98xUAe5U3jKIwBosSgNsuABYogl3/IwgFPrOIg1Xc4ZrpAsSrvruykl2ucykapkMMh4CExD5DwJfWAYAxwk4MKPAJgOIjGSEGwuCakRhemw6Yv0UUwRf7L00L9pnsNx6Qx4feY4O8pDEcixOjsoTKKpMYjSFYYjOC8Eq3Wnnr0YYS+0Tmi2HysrPGLqwASNYzBnT2Mz2QD91laxLB0gs12GAh81cf/o/OcHyJ+qj0S/zxnhUZbSyYWaL8+Rq2S29wowiWkJPan4MvgrDDGAlRe7KIywDIgR3meEDWg9HbJgApNTkXo8o0i7oVgxnEgFr8F7jEdnU5GvqfJQKQKyEOPlsNIQvyvupAGHS/Okv4qv9oh+PHxMLk8ggBCRxvAmEN+AiEzz2iQfQBeNmkh4K52hJBKOaNe/FSLobLRXCz43rQnu2yi9oMSMDxs2jo8303ERz1wsCGZECF4kd3DwEYYwJjhoNlQrgIjlYodbBPrwMAZfEmyzcIv27gs6XDzC/IR1DOgA9a6DRz4wZAsZ+LYXvQYsHoD4ziOFklna6YD3+nnU6dZ7bGDAcBUImIAmEUw/zbJ1i/scGNDJiLXmle3RhQ+l/aq57gUQCWzwwBKPeLsZ/LFrGg/ShRXAe64Ajkv30kALAjF8R11Dy3K7KRwJcsUTaqWScARou3w/INVnCH+A36n8RvM3nB5XP4oD6DATBYwGb5ajlOLOh6X8JaBKRG77+7ygGYp1bn+V25/01AzBnwQ1ypanD7KWfA1QDYC3zJIj7KgOUzc9nFbetX/r+O5biwNhyX5uSEDr5o0xsJwLp8/m4A7GaJUv/j3/5+HQFYJ3oFPPkho/hNeqBcMkcB2BAA6XrxmMBkfFAci/m0JpwzXw0TXvXtzrz+PKc/Ml/ugzM9MDqCAbz/keVjjGcQA/YLvjoguo1mRslRI6RwfsiA5nqhL5D6nscF8gfTdfxpS+/hLzvWfzMQCoB1Fq/8b3VWaPIDZqsRV64DALsZHVHs1gEvsqFAeBSApQC8pHK90Oql4UEAyvCwNeGcBXNLOPMLftgZsI75ouUr9ousp2TEyIJ/sU4AzC1e+WIFshyAHPZREVwItrrD3wGAhibTYBhxVpe/xePyrNBuWaoNp3DgFwC81O+RAepK/a5Lfe51jxr7JwA83nPXYgq1asl0yX5N48+f4VEGLATlK1vAo5YB1gBSRmsM+NFE57lcfPD5pPFWCJImtyvGgGfOAacBYO59zFglgHgPefZsXV6/gPXBYeC0RVgyJNOGYuJjPka9eHWgjL9bWzhWk0/n/wPn+k8bgFNmgYcsVflZnBRmIShtJM/m7JGibGBoOIIez9wKPP4AcNpylfbNlGfdI+9NjBjz8JVzppckZuJ+dBw4aQ44drk6j1LIY9JkPD7P4s2lwVEGLHwJnncscNIh4Nh5YMsSsHm5ndOu1BGFThJ8/K6JrZtoslST2+XHA6ftB05ZAE5crgAups5TfaL6EF+UyIif3gAcOwtsXep82eIYY9JkXpMgMp/AeZQBC2b8OduBYw8C2+aALQvARgJwGZhY7swEzbNa88IRvAVO1qkF91J36DNOBE7eD2yfB45fqphLnevzdGeBKBfL8UX5/CZgyyyweRHYsFwxYHzRNK6oetSBMDLjUQAWTPqPngpsnQK2zgKbCMAlYMMSME4ALrcnR6JYQIwsoUnjpDRstOLy7cBJB4CHUGwuAtuW2nUDVH1EFUhycSwWjGD64mZg0xywcaECoI0z5P3X5P6nWlHdgHgUgAUAfOYOYMtBYNMssHEe2LgITBCADkIzSJZXpCOnIg25uPrhgnupO/TyhwLHHwSOmwW2LVSik2pCrDsQskzNIBGIpBdGI+VfNgMb5oENCxX4yPRjPj4xaJ0+WGeEHRXBDUz2Mx4FbDoIbJypADixUAFwzAFI8KUJChMV2SUaAGc1cE/xFJef3FYRti64nkqWDrqqEhbrsm5zvZCdPCd8nHzJOLZuABRz9hTHZwPL7LnLnoNMIY2VyaKcjtZLHOAbNgNPngKe4BacfGF1pnydD+hphQ/8XV5UiEueLGnDN1tWXj/3/4cTwAUzwGPcRcFJiDpPt3FLmf5vjwE2HAQ2zPrEzDv7OQg5OSM+ScYQy5Xbo8465u/ZfLTJ7fKHAdumKxVh8wKwealSE6inEoSy2MWCdbUHIghv3AqMzwHji9VLZuDzD8cXxxWZs5c7apmW0fMBnIHKn5X7d6I5npvRz94O7LgXuGIReJSb+Xl1tzqflybwRwqf9i97BQRWomWJQ7oZVFtJoqDX/b/oGODsvcBTATB9gsfGqmzdjtVz+G+PAyamgYmZCoDjFE2anCVg1CeJwOMnTRB/DmUINVkkgia3y08BtkwDW+YqAFJFMD1VAAw6XG61R31O9/fdrcDYPDDmY0zjc1UjivBuAMx1QdMB+WAYXU8dhEU16dOSkppbcHFSrng8MHwnsGMPcN5ypURHp2xMIa7zDz2z8Gn/kVe0YomO0wEwBYKujL7v/zHA6C3AxfOVh58g5AsZxx4fZM7sf3h6BcDxWWeGBZ+cMEFiwGEHHRnDzun7ONHs/djkRgBunql0VDOSHIDU3cxSD4aEajhFXS4H4S1bgVGN0V8we7E0Fh9jVDG6Obr1LJMRwn+kOCaTEYT0dsfqZHXl/p7PrLi9wIY7gO0H2yAgCAWCWCowKrYE8nMLn/a7PQn9X7zIJPPkCcK+758y7x7guNsB6l98gZjLLYet3Ay5n0sv4R+fCYxPA2MOwLEAQLIDPyP8uBg2cRYmzFweAYilKkn+OC8/Fdh0CNhEA4nGA40kd6FES13WLO8v1qHKAfh9B+DoYjU2Ak/js/8NAIwg7OUb7LCC+WAfB4CpBJoIiTRNRmS1l13kqWh3Adv2A8cdqqp1MB+aIOSxWv6pq5D2kkIAvt8rF7BLJksN/jMqfa7v+7/Ak4B3A6ceqpasKMq5akAmlLWY37t8ZW97PDB2qALg2BxgAFwANEGcnI5JcrDZRPlkaXL4u1KJUAfAjbTQ59x6dSvdLPXAgGYshZWR6JIRaXB/NwFI8C1WwLMXzMeSwLfcXuKrA2G+wrLCDcN/IIg4ERRn0qvyySAQX6mG1XuA4fuAbTOVwktRRr2MLCoQyvEZ/UY/WwjAj3jtFJZkU79g1ghkgEBf98+0Umb/3A2M3lkBl/fOcdMok2EjkZyv8773LAfgHDDKjwNwxEUw9yailpwdxBAEYhBbAuGzG3aKkQEJwAkCkOCjlb7Y6SYyf2UwlAS+vKYnAXjfNmDEX7DEfA5CjUcsnzvbu1nDtUMmCDkRZEEyGdlAk6G6lQTSa6m0MP6HuY73AxNTlcJLZ6WOJYC5/CNxLpHMgdKIKNl69Qvu6/75AjHOiTU87gKOOViJb748BKCWrnK/maTA+58AjM0Ao7PA6Lx/xBAupoYDC9okBRAmPdBZ47lNA/DhwMRsxX7mPgl+SrmK5EaRNRslXFQ9CKB9DkADn79cZtkHFkysJ103eBbqlh97DpmTQTYgk9VNxu+xYbXKU3lhFoJPOgdFGY+lPkgQxokkgF9Xgj4AvfoFs84eX4Ke9x9fIC+tRfDxvvniif358sSir2LCj5wNjBKAc8CIi2AxxLCzIAGY9L7AhGIKgpATw4l8wToB0JjPrfTkp+SLQbHrOqm5jNyajS6VCMIpApDAWwQ4LrGgXqzIfnq5cv0vN0ZXHTInME5GBNLb1DGdOYQsI7AfGKFjlgqve8wJwG4T+fuFAFytXzCLb+VgWnH/fIGYfc46Hs7iHC8ZkPcdXx4VfVXJw8+cA4wIgM6AHSLKWZCTESfLfg7WsIyRF3ckiRQ+HACXkwHptyP4KHrpJvKVGnOhRF9eBF9wE0mUEogz2wC+WGI/vVxiQQIxAs9+rmHA6E1YFYB8DJwQMZl0OrLZ++i7sfT8zroYHLS9df4RACWKxSZvLXzG/fQLZqk2gqn2/vUCUQ9UZaM9wDaPeSPrC4A5C1KV+NITKwCS/SiCR/jRBDlLmP7nHynsxno1IPwJSyRpbiMADXzuPDYfZfBTEoAmcuVQdiaW0zwXwQsCYDYmMaDA1wG8TBSvaoR0G77EcGSET6hjOvVApfRPAUN0zjr45JzVcSqiTxD+VeGzXku/4Nr7JwDJOkxFIwt6j6+RqUrlkO4bXzp1gCAAv04AzgLDDsBhKugLFUvQUhTwCEKbnKCw14HwJ9cDgGQ9WegRgDI8XEcVEDvAl7lVlglAgi+I4CR+Zf1mLGgMmDFhBGFfDCicRJFERviSABjLS7FC0MFKMU+07wOPE0kGvaoQgGvtF9z1/iODkwn3VWoEXxres5ib9xx1wZufBAwLgAQexbAD0JiQwJOuJBA68/H3Zhk6+3CifqqwWNMKN8wjKgbk6gWJgC+FMaBb5vJVmsUbV2vCqo3cRWZcCIACoax53+ulkqNd7iqOcU1WcC9cxEm5kQBUdZ+sTnSL/jEtTWngi21jhJNJBivZBukXvOL+yYBkcOqxKjJ4AGgxzMrBVwdAMmHrZOAYF2l6y/mwV6xD17zmWo6MbRyeWtOHwxJ91IIhr6rqZS70DPPLXDVUrfBwzHKr1EUp6/h0T/6L/GcCqslt4IhoTcwdAqDSs7I60WQH6R329pHuFyuXDJmEjuOSbdB+wSvuP5bGUjmsA5XoUvcvBXKKAQnApUdXwah0b8jXR2YzJTsC0ZHB33FL+2yiX3h/1YeD1fFZGT81g/H6yqkVa9YEpqMhTADle8erHA6t7Mh6j4ZBXdBGjFyO4CSIm9wGBiBvgqxwIAJQlXIyEJLyI/i0SkAG/FbhaEr6BXfcv+5dLKhCg4z1C1HEBJ8+BODQGZXfk/quAZC6ketAZEQCTWAU8PIJt0fgwHzZvVWNaKqi7JLOmtDWFy42g1FxH/XfqGkII0C+a0tnDkfsGxQjn3VPsk7tXmuy+Xp0JhtoJosAaFcUAJUYKiYJxcqHqKAH9rPlG2cMrmCUbMX9guMLpGTcCMKDlZGhMK8IPnPIn1X5PA2AwegwEEYmDGBMjOI5whGQP3NPBT7VJlRNaKvF4t2IWHbDErtDlSk1p4lJ7/zd246tglGZryIfrFhQ7pU8WCAX0ZENG+57U14Z4YrCeLrSxXdev6TfLwrbxT7znMrfKQXfHLQCnyvmRIv0Q3430ezMmL98P393G3wqz6am1NYzzoGn+svqRmTAU2citctqAX/2EI8F9ACEmLHXLZGoFxtSl2xyK2bAYwrj6Xr12+1noL/jUTCD9vvFrn6u0v1/nvGkaoVBAQi0eummMAuXQHMWJAA7gCixG8U0gFfcXdlBKk4Z6zELgAJfZEKrxpC1xOIl/+Sk7jkcdYlSco90y9+gK6vJrRiADD0piad7RuFo3udNCgft94vCdrGXn+tujgV3QAcHLcFnroelivHkchEL8ue0uQ74S3eubAITS3IQhKkMRjBMokgWG3L//2z3VSnP4VDgQWxUEEUxAZFHL0eR3HDfm3IRbDHkBfF0zy4EIKNhSvr9goGEBdvTz/MIYQLQdVsTwRTFDj5jQmdArRDYJQNDSs961R3tPhx5NXoVgoxleHnarjohgLec3D2HI492yQNvIwvqO9fJm9zKGbAwnu6FhaP5pFuMg/b7tTbpBdvTz68cz/zI8azVj8iAHTqgmFHXDUB89R2dtaC7tUGw4kDOgFb0R2wYRDGZ8g9O8aU4XwPOczhiwGlMjqqLWiFYGu570wADFsbTvaxg8nkow7E8nM/atfKzln6/1mS4YHv6BQ4+Z0BbqHcd0NwwYbVD3+1yWhXJxPBrbq8AqE/XApSqAxiBV2MZ/54DMOZwKE00rnDUWcR5KiV/brjtSAMALIyn+/mCyeehjIYp6fdrvVELth8RAClyHXxmhPi6r1m8FM0ucgk8+y4RHC1kAK/5XgW+2hZYofafWcPq1B5AqDqEYsQ3nepR2gqhV2yiol1COkD0C+aOaoGx4aL7DQCwMJ7uVwomn4fm7VrX2u/XAlELth+5sHPtN+l/Ap6sX2dCsZ/phZkIJgv9l++1wbcq+2WFv2NXIjNKAPzuw7MUAV8DTuynFIEsQy83RgTAhiv+NgBABaQOGE/3mwWTLwAqHnaQfr9GnwUbARgDNBUlkpzQboyYCyYDYdILdf0l4NduW9kGoa4geNdazLElKoA3Prx7DofiETtC6XvE7hGEzJlpcis3Qgrj6d5UOJoYDcMglrX2+y0NPtl5UZUjkfx/Hqbecoe0OZzdF1gHQrln9Bhee4s3f3Zxm4MvAk9VSFdUIw0i+Q2PaBtISiBSSFgCYMjMW00MP7pwvvLDmwFgQTzdHxcOSGvBg/b7ZRZByWYAlOERluKM3Ra9CKWc0q73dTBhMFT4ZwIw9l5Lrpes+HjeBiGCUOKXeuBvPcKTiEIOR0f+RhDBMYi0Lhea4GTaa5NbOQAVDzhgPB1La5RssV3rIP1+7yy5OAADoAchEHBkFbKfGRpiweAPtMs5IFNokyOGk/7rAYC9OhBFwNXVY1at5tftCBHaWVS2AJdEcEinrDNC+Lumiyc1B8AB4+muLARAXTDCWvr93lR4/Z0Xt6ODFQkj8WtumEwHTKDLQejAfN3uds/dfjoQdatGLxb8jQBAYz6/boxiFgAVudzNIc2/s3xLk1szAORoB4yn+2DhaATAGJCtbpkCYq9+v4V+aBgAQ4i66XtaC85YkDog/zdZvzUgfN1N7a633Xqv6fe9msDIHfNaB6Ay2JRE1AHAEDIfI5nzZCLeN4Nbm9yaA+CA8XSsul6yqV0rJ2WQfr+splCyCYBR/HJyKX4phs0PKBZ0lqOYTpvniAiUAmAd+HKjo1cvDjHgr+3wPJQsVCymUZrPMuRsRBDG4AQCsunyJtFGHwAAIABJREFUcc0BUJlxQoH62q8ST8cggpKNAFRGwCD9fkuvbwAkyGgJE3C+Nz1P1q9/T3F1EZBxvZh50s6AEYC5yyUHXt5/Q8zI5/KrAmAIkkipkyGPYwXz1aRT8v5ZO6jJrRyAvKOvNXlLazsXs9bo/ztc29Pohgotp5J49Rcj/pzfIwGS//3OM4CNd1dpntQpFUmjEH4LYIgnyn/OLjL8FeDGhwJbNgFjI8DIEDA8BAy1PFK7FSKf43cNKrvHx+8C/vmxwMgmYHgEaA35J0StpvvzL/nP8RbLAfhyT207TChgDRiu/ZL9DsfWNABvYzbhCDBKoBAk/pEobGWTqp819hzQ1/0k0PoaMDEJbJjxVZFgDad0SaUO5LksWVj+XScDmw5UEUDJ6U4d0nVbC91S3ovfVHp5al64cgC+k7mZAP768KCA0WD3A/ieLz090CDceVmlAuhBljLgrfcAw6PAyDAwPFwBkCAbItM4a/FiNtERjBl76W9ffD2AbwJDdwFj+6syImRXrd5Y2FjIYcnzWPLEqnsfC0zsr6qBMQmfIDR/pyJ6xMhKyMrSDiKD2xja6TADTt0/AGAs1KcAUCFrOLF6tbtiRVFavT/wuMCa7MfVTlH098YBeBcwNAIMEYAUlS4uBULOmK3LCnwOPANlEIOSoF9+C4DvVoWXhvdWZVOYqWgi3vOXDUQhgieB0EElViMYJ08HxqeqnG8D4IIDkAzo51DKQQJvBKUmKACzbM4+5hUivwrgiwC4LzvjmgCh6nBcgiMTcv9Abo0D8E6g5eCjfpUA6AxoQIzgi8ALmWwC4z//DxcPPwBak8DQFDB8yJPpPZHeGCyC0KN5DFCByfh9/+OAsekKgEzCTwD047X0SCPM1IYQjCv2E/MJoGVwUUQoPboq0MdqkWVn7RtDDMahB4g+P6qhXFpjVtkDtRGA2nKjos7IyOyHFUbIrXe0FXsTuzIYfNb4O2M3ATGIYQOmPn6hG6gi3eUkQQAeAIYOAUOzALMVh2pAlESqGFBAXAYOMQVjxll03iO/yYKRAT0FQXkwZkjp1pz51LO2XAT3KtD3AIAwj4Wg05kfiuUHYlsXAJLVnP0INLM0OYFx78AzcRySeTsw2AJueI+Dj2Fne4EWKz5MA0MzDkCCkAByUWqsJzarEanzj2zXwjEGFHuGY+pYsMojzZL1G9EBexXou339IRBrC3lJGmNDuSHX+w7WC4Cm6wWxm8DngLTImgC8pBcGBuTXf/1fXnyTugnFwxTQOgi0CECyIFlsvvJfEnh0mhsYI/s5uxFYi1xZof7oOqSAawwYjRGBzYGXbtWXaCIrlvHUagX6SP/ruMVYCEbEqECXAMjfree2HgA0ESur1/0vtnNwGSsG0RsZME20/+/XWH6Mugk/yngPAGy5GDYALjiIHIgRUIrsZjM7Ax+BSx1S4pfffQVIep8dL7dMDsTGjJB+CvQxTHmdtrw4l0CovFruC2NOe975egDQsCXRK/eK634JhBK90q2C7I1i+Gt0jxF40k1cPJAB7UP2m3MGJAAFQrGei9iUTH9yBUDTHfU3B5+BOIKQ43BWtNtPcWIOzEZE8FoK9K0DCGNxLi3FqaKA9gTgeoFwPQAoI0OulWT11oEwiFz7cwbErzNxWtEYBB+VY76Vh4DWrH8IOoGQ7Ocg1CqMRLPltmxvs1/SHaP4dcAJePYyyUCRIzrTB8tE8FoL9DUMwl61kQQ87Rmy2PS2rgB0a1ci18RudEJH57OsY02y/+83/sZdBKr4FXQTApBvprGgQCg9UEAM+h9F6ugJDkC3gJPBEvRGrYoYCBX9IxEcS5K4i6cZAHIw8oXQ4mLBb35YH5d7OekadtTV1UZSjaEIPH4nQzYNwgjAHNwDuWGYpZc7lzPfX1cQur5oBorfzDf+zi0yVTuSkuxBI2Q+PhQDIUEnMLo1TBCZLufGw/ixbQa0KB8CTODjPohdY78IQmfDjmW7Yo/doAX6GqIiAtDHaYswSmeMubV81kp11L6hy2PdAcgblfslOKC1IiKRmyRxZgV/8++DS8BFrxXi5Hd/U6MeSKdqEsEKhpBRsgRMbAtuG4KU/+9ry5brzP/lPVMv1EPOQegharrVcgZUhVHFxNPcp9VFtlOWkL437C0WABWypFRGsV0sb5Hn2zYBwvUGoKl10v1knDgo0y7XA8Pfv0UACnjaK33Co9gJQAOe64FkNvtZAHQdjz9v2Nz2GSa3jYej2W3KGuZ9ixGdIVSoKT13B2s5AHkGheST6qn0erHv5AIgAAU+LVfw/wq3CEAV7clBKDDGZG9/5oVXx/oyYARczcqH5GyH8eFplTawFvAtrtXLGpNrQDGbejupB3omlIHQGc/ErzOcGSRs8zrhAbbuL1Tco/JfbLlNwHOmi2kIcs3owbdwNpYtynDQhsFcgvuG9/YapGFvYX22zZcAU0/GwA2LJ/4AmGF9mwEbBu98Y3cMF+uAGQCj2HVp3BbPuo3IlqxAy5wHAq4OfARmEBXGfNIBa0BIsG0ecwC67merHgRpZLwocrWaovuTxew/V0txJQ2DWeae3WAGbdhb2DB4+wRw7w5g8Qpv88liyGtoWHzMi4C9fAEHbBi8kwUKu2xNAdBxaGBLbJdZux1LwAGECYAEm6wyfpelJrEgFnRDxESwgyUxIUsVMwjVy5AYO0bG89Auu1/5BF38KqjBHlUAYXsteNCGwTeWNuwtk4JMkrlzGNizA1hm69g1Nix+zDOBW0aBeRZZGqBh8M4emfWNADDT+zqMjQyESdQFHfDbZECCLRgdHeCTe8CBaKJY1rDnBRCIAuGW4TYAZeFG8ZuMkGiQ1IEwGCJtHZBmy1obBsvVMnDD3jIAerti3LEBOMjGcOpa3WfD4ic9t6oveDtLfw7QMHjnH6wPAybW6yaG4+8D4HIQfvtDIVtLejpBFsVvUI7NIBHw3DUjRzL3rDVtsYPOkAScuX3coNDynT2VYJCkn+PjqvUD8hVbS8NgjphGxcANe8sAGNoVY/824BCBtIaGxRe8pLKZdpMkTvXiJ2toGHzSNHDPScAyq3er4qPyGaNc7JCRXWLT2TjwGmCOeQashq6+qSpZmp8vojQpheF58ncdZVjLnjWPHr4VWKTKxrHGUqq97qXu3jp0wPy+eEC/DYNZsZAO6IEb9pY9lNCuGPcNV830ZmkM9dmw+OKfbdcXvJMPdY0Ng0/7GnDXKcDMccBS7MwdKz8KCAKQIgY0MWGCtr4TOHAasMwOkTqf6unyuLykfd254nkb7qsw/iVg7jhgmSX31Vpd9yRHeLx+zRhjEGRbB6wDYT8NdymyubzDzCCGfpMJWfSRYfr9HP/aMgBm7YoxNQHMbQHm+ID6aFh8yS93tAvGQb7da2gYfPoXgbtPAqaPA+a3AEubgGU1RM6B060fgkRoCzj+TcD+04CFE4BldZdRc4/YxlxgjJMewSiwN1zWfsOngdljq3EmY08vm5i/7j5yIMqpvupKyGoNg9lngYosl9wY/0dZdrMzYl8Ne8sAWNOu2MA3zw/F2CoNiy99XbvftrcLriz6PhsGn3U9cM9xMODObQYWCMANwPJ49UliuW6SaqqBn/gGYP8pwPyJwNIxwDK76ahDeN6uXYCuYyABkEza4LbpY5WEWdSLxjF26/dQB0SJ6r4ByAN6NQxmkWcqrnQ00x1DEDJFjR8CcNWGvWVPp6ZdMQ6OVOCb3wAscPJ6NCy+7PerkP5Q3tBY1PrT9tEw+JwbgPu2AlNbgVkCcCOwtAFYcgAuiwWlM/XqDjMEbP9t4MB2YO54YJFMo/5gHIcALV1TRZ17FXOhPtvgtvkqf9H4kvHDlyKK4l6VzvVSBF22uwjOb7pbw+CfcwBSkyeFEHAUx/yw9JTyEbo27C17Ol3aFWNuAlgIn9QxO2tYfNlbK6MvaxeMRYquvL9rTcPgJ30TuH8LcHAzMOugX3QALo21WXBZLEHwRF1OgHS2eOgbgIPHA7PHAezNu7QFWFZ7JnXJ5rnqxHEulvlzwyVNN3+wern5Yovl7SXLGwvn4riLWO4fgMRJXcPd/+pmOymELEhRzBxJAo9gVL4kwVnbsLccgHEpWi3epocCAMeBRU5eTcPiy/6qtl0wpvhA+2gYfO7NwOQm4OBGYGaDs+5ExYDGgqP+ccAkINaVpB8GTv4d4OBxwNw2YGFrxYCmV0YxLNYheCXau7EhV3ga3Lb8g4+R45uoGLADgHWqhsBXA8K1AZADyRvuvtkBSArh+i9DsQhCOtf0UUgW/7aiYW/Z0+nRrhizoxXwFhyAi5y4rGHxU66qAFhT3rDSIVdpGHzencDejcDBDcDsBDBP1uX1CMJRwFiQIBzxieL3KIY1YW5MPOxNwLRb8gs0aghAss1GZ1O+SFHsdRPt0i/PLHu++dFb/x4mXfhcbWxhfCtYMFr/uWvKxfDaAcg7ipPCvFOVpuo3HrCjYW/ZA+rRrti6TS6MVQ+L4NPH2nx698GnXF0BsKa8Iab4dFZpGHz+JLBvApieqAA4J8CPOQuOBBAOV0CUYbIskRkAecrvAdNbXc/aDCxSpyT4CEIyTgRgneiLIp3nP6fs+a4A4N8B8/48CUC+ZGJA29fpuLmxJW+5h5kNFg2jiWHSi0r0Uv4pCoZsxw8DUfnhd4Vk0XGdGvaWPaBV2hVjdjgA0BlpkQ/K9bmn/HOVqtClvKEBqlfD4AtmgP3jDsBxB6DA7tdbcvYzJvQJkii2n4NOeMpbgJktbYPGACiF3wFoEx1ZMNe/4jnPLXu+KwD4t/5SO/iMBcXuesHylyACMBPDgzGg7opM8mEHIGdwrfGA1rC37AH10a64Yr4APvvOSdwEPOVbKxu+K2pdKRTmdI3dqkPPVgbSTBGAY8AsATjWniBdx0QxJylOFCcr6HBiw1P/CDgU3EgEIMW52M8YkLolQRddIN1AyKWiBretf9MJQN6HsaCPxe4rvgDdHOcOxDIAcmDFDXvLnk4f7Yqt63gEIB/Yoj+4p9xaAbBHeUPM8qF2aRh84QQwNQYcGgdmx4C50WqCFngNsgSvQ+Dxu4MuiawhwIAXVk1O+e/A7CZgThY1dcno1nHL2oDIyZULpBsAFTBZ9pjT0QQgn2V6ufRicS8QRgbs5ZYpEsENDejBfpoLrwAOjgIzZMBRZ0AHoUC+SOA56xJwNlEyTFw5FxBPeWvlzpnbANCdQ1eSGTRybMuydgMggVBsKmtYoC6Mt8znZxsZMLzAxoAOvsh+ydDqtXx4FIDl8L/omQ7A0QqA82S/ERdTI22mNfaTuBIIxR4BhKe+y61punQC+MytI/Zz/c9EuvyBeetLAfGZ5WOMZ9j2/gqABB1fMLsHAVBqhfTcyH5d9MByEdzs+B50Z7voGZX+NzNSsd8cwUcG5ASRKYbdHRNYwhhDIHRgGmO0gFP+HJh15jOXjnyKblVT5Cbfoq+yJOszF8P8+VnNPlICkMAzds/YLxlYznrJwIpO6egTPMqA5ZNDAB6iCCYAyYBcBqTRQ0e4630SxZyQJQIvMJ8mSeLrYe+p/GzGfnTpEIBy6US/out+K1wg+brs88rHmDOgAVCMnrEfxxMte1Mt6j7u9zzKgIXzczEBOJIB0BnCJoqgIfDEhM58SWzJEPGJe9hfVH42un/Mfxl9bgSiBySIBWnAJBDGEDAB8QWFA8wO3/a+wH4+rg4RLPYLul8tCI8CsJmJMQAOuwFC9qMI9g9Z0CxhZz65K0wfFBPqu7PEyVdWAOTHVlTcpxhXHZLz1w0ZA6EDLhkCskRf0sw4dRYC0PQ/vVSRAYPo7QCdj7GqVOSMeBSAzUzMxZcDMwLgcKX/zbv45SQlHXDIgagJc+bjZBqAWhUoH/Y+B2D0J7rFa6LYDRmzomsAaOeKqxEvbWacHQB08JkRIteSXiSBLYJOLB+X4xrzAzY7vgfd2S4RAKkDDgPzNEAIxMASSWF38WsgkuXLyXTRSRCe/DduSZMBMwe6ObTd8JBj24Aot07uDObPP9XsIzUGFPs5+JJ/M6oT4buxHv9X7BeY8KgOWDg/Z58GTC9Xq5FxTXOw9c3Cm6k5fPcjgbHbgAlvVG2tH1T3Oavoq6BlniZ+12n5u/2sDbOvasqoFg8x2Lnbcd1GdhSAhXN+7qMrAC4sA8sORJ6yHwD28z+Ft4fdv8UyqUDrDmCEBcpZ39kLS6aq9l4D2rLb/KYsFTPWdfbvh86vQu2s1K/K+zIjTsXIVQ9a59Egs4Y6sZfIA/EcSp/jEXv8BWcAhxaA+SVgSQAkGAMICcwVlNLlqTc9Gbv/HAA7MrL4+f1VlXwrUq7SvCoyGcrrWpGhuur2fNGYwM8YT67hT3s1LaZvqn5MLM0bzmHMmIFSgdFNj/mIBct63NhFZwEzDsBFgpDPeanNgATfCtGsX9TIKwNrg9tuVkhlng7TI/YArX1VkXKrEe1l2SynN1RCsFJsqnQv3UIMxhwIRjU5AGN9QUteVz3BUAvahuNgjC3HxLAND7nBp/cgONXF5wCz8xUDGgCjKPbvevlzcKUHH2ag6cnYzepYBB9Zi2FxDJdjoXJv1WDFiLJ6MKqKZUzoQFTfj2HmwTKcTpVWvcxHKm6kKgoORAEvVclPD6NdzLXpMT8IYNPcLV7yJGB2AVhYrAC4SNA5AxKM9ryDPE5fs6eeVKWGZ2M3S3MQfEyJUKV8L1ZpJXpVJ9pLilmlAxWkVJHKwIhjjD9TtVXVm1HdOy/pJiaMFRWM+bo0rWl4yM1N7oPhTJecC8wRgAttBjQWdBBGESwgSiV0Pb9DRgu0TY19N+M1mRKh8niqFx3rRDsLqjgl9yaGXT80vcL1wnE252PAZCzAHQCoiqoW3yYWFIt664fUpKaREr1NPakH6XkuOQ+YDwy4FMSwgU8GSRSz0UJx3Vx/5vFNbrs/EiLRY+v4ACITww6iJEodQKwBIyBRv9vwhKzUW6z66TUGEwhDS3ezqusAyNxnJn8xa1KRPSFts9YfFB/QDZcAm78CnDBT5U8rCqjfc3yh8Gn/hGd/MsKf1+QzYJ4891Jye13iy1cAE9cDJ+6FpYrEkidxDN3OtXR+FwBGMezoMmxJLOumAuD4J4rxJrfdH/XCoLGFVKiUbw+LAPQqWWaMMLrd6/+JycSIm85w9lOpt1j1MwAwFTiqAWEUxeYH5ENn/jInUVHeMXQ/f/jRePvCa4DhTwLHfBc4frGqqaNJzLPw6iZxV+HTplFGvZrXZT45N39+HW3TujlZv8D6fp8HRq8Dts9XIOR5YtakgBgdrrrt5Qsq8Ssd0BhQ4HMwmVitAWHAY/LbLDQNQDaTVJ8Q6W4qVB51OOqDZDPVB3TLOBepW5jmqaLbec3jGgBGMSxvvemDYkQ9GoKF1ShUCSKCqBeQrvmfVZPC1keBjXcCmw911tTJ8q5XgOLaQgA+x/OdWA2EGZ98gbjleTHdQHQN+2iwls3nK3/Zhj3VeQhovYzdxmArSwQgDRA3QiSCJUrTnjfl4KozRCSCCeYmt90EoJJbVCk/1+FiCwFZxLk4dRfLFia6x8LbYkD9v9cXtLG6+O4AYQRfrgPygVIcqyhTXcWFOJH8fh3rz7EKwnUArq8mcGwK2MCC1i7WY7Zenh56feHT/jE3yliE4TZncd636gPFCKWavGhcRx2J+cvs9MlSw0Ty3cCm+c7n0G0MExdW4BMIbTXE9UCynvyCCX+Ovm4gbByA/xisVgJPpXrzLj4EoRJjJIZrWHArS9iprK+KcefgiyB0XVKGjOmCmW9xhRVMUSyRFnNeFGEdI2q+/HFXclkp9WsAbgTG9wGj08CI64WxRk/OTDcUAvBHXSLQxcVCDMQSWbzv+1e7WVbz+k5w2tJtsbcCYV6WJY7hmAsDA7r1Sz3OgOgoM+KTOJbcjSI5yGIaNE1uuwlAAU/MF+tF5/0sIghVLdVdM2S0bSzHx2Mi+FTxXf8X925NC4BycK8QwfmgVX1LlcFiykEMcL2BndJJ7aQfijKfxLGDwAhByM7aC5U4qwPzNwufNnNuOH4VZaCPlPo2AahqFqoPVFc14ga2m+WEEL0cAz9kdPrOmMu8r1o/rTsXz7f9oswFs+jO6LAqkvC3Ggg5Fg6mwW03CUI6X12h8lyfcz3QHqr3DIl64DbqaQKc9mI87QXACD6vpJqY0EVxz2CEyCI5eMSGX2e7VtI5J4yTRyZhscrvt1nQuivOAaNLlYESwcySgiVbr37Bfd0/u31yEgg2FVaiPCeVOguqAfGov0iR0R9JABJ0bnwk9nMxw+fOh55EbgRhzozrBUA1polN9CLwok5HEEUQBjFMQB7D+j656PW+IrJ8O/bBCo4sGFdGejqiyYCx3mKe9/JtTiBvmI5OFiTisg9LtJFF7gZGDrUbHKs79+hyu5hSaUvh1foFr3r/6vZJCiXgCDwVVFJ7MVmRLsrGltuFCc68yFdACMDAflwR4QM3HPoKgIExt4gz42SuaQb8hBOE2oZmlu+KFlKR3QSssMJxDPWbbjpfLoJrxG8CYT8MKGZSVTCxYFTIb84nkCxCIPLDiby30gXFghaF4c2ReR466Uu2fvoFr3r/fKAEFxvpqMcd9yonIrkuK5LLV7MVCM+/uDJCyIC2J8a0z1iwqyESgMl15Sa33QKgmtPEBnp11mwuXgO70Ud4DHWzfgDYC3zBEOk7HlA6XKyHQzb8HgGoCSQLqsxorIy1Bxie7Wx0rFaf+wr9Xv32C+56/7HbJ5VHtRYT+GJrsehHcya57PyKAQk6+vBkBZPpjPEExlwU59awg3C24W6KBsC6tqHR+MidyVG3i3rdAnAsH2T093XT+zLr197MTA80h3SfsZP2UqpCrPQ46oF317VrpeiKXTJ9MhMLkgGdCacKG/mupV9w1/vnwyGgCDCKWzJe3lqsyzLWZWe6/kc/oKzgKH4jC7oolhdC4jiuzM0WPo+cPQ2AsX1obFCTO5Jzn566PwbReiwnfTWjI4KvDoh1juh+aT+WKSYD3i8Aql2rJk+VsVQly5kkddv2FvHT61icqO7Fr71/IkLNXOi0FQjV0046oBy6wZ922Q95ICqDEaL4XWw3COcf9Mw73DFB9AqE6wZAAS8XuzGQIDKf+oVkqxt00ttAc+YT0PJ9qRFSB8xoye5Xu1ZVeCSgCLbYLVNswoncHxoeLwCzBGjBNki/4BX3z9lXgUCyIIGmhova83cRgO5Te9yLgP3MfmsBS8xs8/U67ePQOqy9umBUruDchqo8sHSd3PMfT5ifo+ack8eFHI6QEcnT5GvdOnVdXof+ptJ+BVPWceiaRHA8Us/nkACo8mzqlqmWrbFDppT5A5UIZm7CPA2Vgm3QfsEd909kKIqB1qJAKCBG8ZstZz3xHOAAiwmpDIdng1maZQAkZzsHZ537YfQrwNyxoQ+HakrnS0h1mUA1C96TdJTmORyhC3oeqdwROi+GDhkFI6bYNrcNDEDeAkXwQizPRpmnIs3OdqZPSaRFUcbchHlgie6agq2kX7Dd/+d8lUJVXuUzk8ERmS+2vfd4uvN2VOV5rSwb0y3JhgIh9wJeN3YMQCIgR78Q+nDEVYBYZUrUpbXFnM7COSdf7N4IPvtDnT2BY/h8Chh10MXQeYGS+7GGjaQiABpuNIFiECnzdWJMIUHcazLptC7YivsF8/7FgLFMqpiQL5TuNbKfA/DC46rqqAbAwIKWK+timRUBEiNGsOQsyQm+Gpjd4n046hbT84KPuYjOmHHyp92gcgDS2OoIuVIeh/xyUkaVwyEWdLrewHE3uBUDcKIwnq40HpDXL+n3CzbaKdguel5VnFJl2awaghLQBTzteZ0cjLq2A2n0M6EPh2pC57Wg41poLzZsAZNso0Hw6eVR/J8bF9YjWGmVCpGKwQLBRCcrbiSxNLgVAxCF8XSl8YDHHFPW7xeFBRwv/rGqOKUBkODzqgdWPYAM53vTASMQu4Bx9J+69OHIF+N71F1O1gUB+AsBfFqKC+4Wi4BWX+CYgOTAU36wdMVNVKka3MoBWBhPxyiuko3xkSX9fvGMkqsDlzzHC1N6SQ4DoINOe7KelWWTheziObeKCdARApD1AdVnRH048gKUAmAEYi6Oh4DJV4VoGDWqjq4XLbO5o1jBoimEPhPJmwu9FvnTLgdgYTwd2wyXbMyRKen3i2eXXB245FlVYUpVxUpGiLtmGBlrTEhVUwV8dEkVKAq3MHJ1uzRbRx+OOgDWFX6MsXJU/36lJoEoA2AKvw8+uwTEDIBbStdOs8ddDsDCeDom7ZdszBIs6fcL9ror2C75US9IxJJsEsHdGFBil4yYuUwknofJgF4XcEUfjrz+X7fKo4EJJ//PkMORO6FrVjQMeL5kJhZMMXzLwNZCt1nzDFgYT8cQwpLt4hDON0i/X7ys5OrAJVe0S/ISgFY7j9ZvnQ7I3+lyqpYaL98CWp/N+nDkZdhi6bW8An1kP3fRTLKVWlwF6RZCH2L4zDDR0k1IqeTNb2OQSYNbOQMWxtMxeqtkY6I+ny9VEz6btfb7xc+XXB249AoXv85+tIBVgJJ6n4lf6oV+mfjdDJNMH0wAVFX90GMk1f5TxlS3Fggh92DyN0IORy5665KIfCktsl+K3VsGtpVOWOMiuDCerlSnjQ2rB+n3C+pIBdulz8wqonrNPLKgwKaC5B3s53qhXVq6oDNg6sOhqvqhEr3V2VNLBjmnSSNdrOLJ1zkAu6VPRjFcFz4fXDJ8i45hG94Gt3IGjOFYA8TTlQZ/qGH1oP1+8ZtlT1MAtHK8mQg25zOZUSCLIliWcbw8wfW5Ln04ssqnHX04euiCk6/3de66MPpuAQVZAEFkw2MKFw6a1wEL4+lSBvmAOMhD8vkOkFX77feLNw14YT/ssmc4A6oOdHBEkwXlgjH2k4Nal6wB4fIuX9LzZjAmorNeHMo5Tc0OewHwDTUh9HXxfGJsYkAbAAAgAElEQVS/uvCpoAcew6zBBrdyBlQwwoDxdLZWXLDFkHyF8xGE/fb7xR8XXByAAVC1oB18HQYIT+8uGfP75SCUs1o64he8v4j6cIQ+IqkPhxrBCHjdjBH6AblQkAeY1ondukSiELmsUPpjbyp7XuvDgAXxdNZVvWCLIfmKg6Bbhrjup98v3lVwcQLw8gqA5v9zC9jErutltg8gMxDWWMBaMVkmANWFyEV6R0uH2I1IzW7ypbkQOTP5f2ch9KsFkwp0kQlDAOmxzHpscGuGAQvi6VD4RgmAg/b7xZVlT5MATNXwqQc6KGwf2U2uGV2uzg3D4ua7fDnPwZcKgIdq9GaIBPZb0YdD7hgyIFWMXiH0eQ5vXS5HcMkc++9lz2t9GLAgns7KxxZsCkgdtN8vWD+vYDMAUpcja7lOR9eLVcIP4tcuob/3AOHCdW02VTX62ApB4Mv1v24gnPy9HiH03fJ366KYHYTHsgBBg1s5AxbG0+HLZaOp65i+ln6/YM5EwdYBwGj1cmUkE7+8THLNdAHhwrUOXtcrO/pwhF4cct2oN68BMDCfmsJM/n6PEPoYPp8bH3kCkbtjji2tJJA962YAWBBPZ0WBCrbYsFoOf9pDAiENk179fkuvf9nTXewKcBSjsn7ldonWbgQpx+26otaLIwAlfi2QQSJY3Yjy5i9dmsFM/oEDMM/Z7Uf0RiYUA7J+ToNbOQC3e0WBBm9qLad6HICG1ZK1XB5PoxnuOOIcxSXe/Of8xHV/P+FpwN47gKUpYHmuSve0pKZgCKSq5wqniWE1WZz/xouBm74KTMwBI17lVBXwtWSs+8/vL45Ff3vhpcAnvwos8d48DZX3M2hx9XIAnu0IIO0chu35AOgLL0yuG/jOmwbg028G/mNz1YWdETbm4I5BrFlov+EtD2wIo7l+Atg8D2xY7iw3V5diEqO54mnj6XdMAYcU+6gon7A3NSO2qFjlyZYDkAX6uD5Iam44YaUfVNDNxaJcLIPXcGGpfi6PnZdVD1wPspQBX/wl4OaNwN6Jqg+xwrxslcVFuYJblehkcYYZGPS3L20BxueBcS8nwg5H5kZkx6TQSbXFZcCQKadx5Cz5mPurAFxrRaa17pAR2PFC+ElSHKQ/0QjQcgCyGyM9v3SnsDBRJgL6msWCf6IfWeUJac8UFlpY8500DcCfvgb43hiwZwyYVhd2D/VSrKGAmIDnBkiafEcN9cprHgKMzgNjS1V7rRjRlceyrqif6KAkMgXIM+6tAnDl+zSL36O9+U8p9jGHQo285/2XA/AnXeNnKAorDXH/AILwbSvLEz6Ql2+cAf/3XcCdw8DkKHBwpOpFbE2wadzIdyh3jjNQirYWEwYq+/zJwMh8pf+xKNSwM6DZMmzNRRbM2K+2Ii6TlFrAWfd5V3i/F7IgT2LBF5LbIdkqxLPWvtzlAGQ3RpU3Y7AiixMxLOUB2t7pKQ8M0qCTnp8HkojJgNqaMEJesQv4AR3Iw8DB4QqAs+6SWRiqgJgY0HVDAdBA4Ba4xN7ndlSFAAjAYX4IPO5dBDMAdS2i+Jx7XTf1eEdTDfgAQnR34p/wQkRmjNAoByDT/ugFphXAmjAEn8qaPQAgZCs0lSckCNmVigEbFMsPBBE3DcBX7gLuawH7hoAD7EM8DMw48AhATrjtQwiXoqkTEwWd7LOneXNCbz6Tiq/TInb2M8ZzIFrTQbGiy92oGz7pXl/7jvdAJnb2470IbB3T77Sai+hyAP5voTqW6sKwFAc/TAdc5+3dvcsTrvPVYSK4SQb8xV3+6IaAqSHg0FDVh3iOIFTIFxtit9orL5Z/LD1Q4s+B8OnHVuXwhhdd5DoLGsgCCJ04q66X/Ju/vSaeAxDPvbdtmdtKDV90gVEPIl/xySkviOhmAEjrlzSkwj40SlQZYZ39I+8JBMx8mZryhOsKwqYB+KpdVSDFvhYwPVR9BD7uyX4SwRS59nNI+bRck/DzJ05v12M0nY8fAk8iWL5BB5qASPGRCi8EVjzv3mqpkC9ACrrwhKukB67GhpqRRowQMqCiYbj8oOoHeUWpdYIBAUj8c8WjrjyhNIJ1unzjDPjqXdUjJAAP8TMEzLYq9uOHICQALe/EwWe+QgddAqCzzD8+vgIgg0qp+5nYjaDzCgjmnCYone0klqP4JSgvvK+6LoFPoFMlkPGh+0rPWta4RHTNJJQz4M8EAGoNTPVU8opS64CC9zoAWTFChcq7lCdch6s3L4J/2QFIEBKA1P9mHIBmhPh3Ai354RyAAmWsR/PRs6vOR8Z8FMPS97yxtIlYgVB/I7jC0rIKSfLXF1EEB+BFFjQ3jCLA49OWsRTTEPzvzQEwry7VrZ5KwzAQAPssT9jw1dcHgCrORQCS/bgn+1HsCYQSveaHkzvGv1scgU/6R55Y1YIxhvOm1EZekQWl8wVDxJgwc88QiJc6AKX/meHDawX9z16M/Em7bO8Q08GBP/jEkAEVjMBoAFWXUjRA3KtNwOBXW3EkAZhrALktpC6lKtTV4OU7RHB+3kHWgv/zrnYZl2kCkF4uF8MGQGc+MqEYUCA0n1tkwxbw4ScHAHr71Q7W4++c8czwcBAmHVB/c7Bcek9b3FuwbdD/kjGWgzJjQ3thGmVA3jhfOyU+RxB6FamOFp8NrhsTgLy8Cpzm5QlVptAU+6CiNgXCaIQ0BcDYV8b0P4pi30vfIxD5+w72C9aliegW8MHzqrmh/meuFhYi0pKbs6D9fsh/n1XFMrYMbPgUByCZz6J+uEknDA9AornWFRb01WZEsACoHhOqyC7wdetT0QAK2KqOb5MCUvPyhLE0oQxzqaYNXL5xBvyVXe12vByLADjXAvgxBvSPGFGMIjCmJbEW8HfntxtQmxT0cmxp9UPAdKAZ1upA6EB7qgDo6oCUxXRtPVSpAwJpnUhuxAqWCCYK1MBExZljY5S8SYr+pxAFAuBayhNG26jw8usCQLX0SAAkwwcAEngyQizaXoziIli+Oe7/9kJvNk1LmBMe9ECO3XRB7aPeF0EYHNVPdT8gj016YBcWtBfBVYJuz7mF7VgGY/pO8f5WdQ1/7U67nIKNS7j0wIbDPFZsyNHHY7od/xdlEHj8CcC3TgCWHgGAPSxiSdt4312u/8SPAl8/Dlh4pDeZW2PD4J1c9+uyDaIDkgEJQKnTfG/N8nUAmu5HUnMW5ARbPfEuIHy/ACjRK7FL5pOR4RaxgTHofKl8r/S1ZWBnAGDKefbn3AFIPRPXB7sFiVQimKVgGdl5ooNwLQ1/1U+DQGSXQ9r5Evy1q9rZbP1lGQDZsPpzI8APHgXgod7qUx11YtBbFzC+/C+BL7SAWwhgdoLkONSLqy5oLogYft3ZI1F7EAC+phsAnekokhP4HIzml/PvthQWmPB9LJ7jxkcSr14jWj4/0wFlgJD5eoDw6fe4DzAYPHokWhHJZ3TFSkn4h7YOSOBwEtiMTv1aY0uktFYTmI2/43EMQmCuAJmUE0gmVD8EFdPpdnxhVhqzDr8F4NMtYM9Jfg98EVTeNu9Q2OFZBX7vr9vtgm/lcezczZ61ZNN8DCvilYCdPXqNDQpAlfGTKm0M6AA0PTAyoMSx64cRfPQHXsniOTI+fEWDFGp+Qb9BeySRBV2kpl0QxxGAlHDmkI56X6z+EP7UDYSdRgh/IouwIZ36lHabBE0GJ0r10Rgb/xA/tt/j/6aMAf+7R4CxzuBXWRGULwBfIrY6UNfpvLae7n0I+LO/reoLMqiVMbW38oUhkNkQIzZO7tIweGePcmWlAFTjAYHPVGwXxWoLYblEDkLuTT8MDPhXLJ4jALpaJB+ggU6xfgJknT7IKXIQXh4Y0FZCog+wxiUTwSkXUbSMV1rB/A31OXWuFpPUda/mRHKi1e6U+hA7Zq7l+A+UAfDtHg/LrptkQpZ727cRWOL9542Pa3rOvuOqagUltgtmJM08j4/PILbIDKz6w5PAHsbraTnMGdZWIwIzxIfeK0rn578J3LAVuH8CODRahV/FFQ/1IumIvXP1QudNfyNT8oVqcHviPcBd48A0g2RDuoDqHdb2SalZAdG9dnfDkAE0gXnH5ijWCDbKCq5/MRiV0QD8HgHQ63jG0hdsLGxA3x9Bw1Asli7hO3BwApgng/Gjvq01IHrXJ7q3Cz7E++YziF2rs1ZLZ+8H9jJsSoECWXj6igmR87aLgfbGq4GvbgLu2gjsHwdmCEIPSI1h+SkCRjpfUC3iNWcpoRrcnrYbuGsUOMBo7QBCxSTG/igxVcBIVGPWM1h1JYQPnyKNExGZMDIJ9b66eEBGxPDY1Y5nv+GCjfGAxD+DDpiawphABWZPjwNzNLAEIH4XCH0M7/5c93bBfI8Yk2cgVAdvdT10ifDkBWC/r9lGH51NhIsnsWHOfPmEUKT94WeAG8eAO8aAfWPAwVEHISNQlKQUglJjJExqC+H6Nq93kOpUg9szbwLuHa66QzFWkaFieXxi6hgVHOMCYGRuJ+5V4jYJIDKI9KlsAvFDq8QDrnb8NWVPh9EwdFkQ79TlSMIsN0Mi5s9MoOGno4U6f3YAvefL7Y7rvdoFLxOANSA8f7xSgWmd0kCQbmZ6mTLEnJ0UqWLhUkxlrBn6n3wWuGkYuGukCsufGq2iojnRFpafsU7MDxErJuZhYCsJosHtWTcBe1oeq+hxigJgXBrMmTBPnJKLrr+VED54ibHYvZos8sO+DNcrHrDX8YVVyglAKud0LtMjFPtNMz6QLDY7VomLJd671AEH4Xu+3g7nWq28ISvX58/hguOBg8vtFQvV/hEzxfqOevuTfpjri8vAWz8L3NYCfjBc6ZYHmBcitnFd06pxyb8W4gPlgonBqffTtdTg9pybqiVNBssyUsdUD7eGO9amnf3sXtxQipl7Wg/sD4A8AwHIyZMYky50Tp/xgN2OL8y051qw2hXzwRCEdT2nmck1RxHG+w5jeO9NFQBpR6ldMIMXlFWgVndqF2dVFsJzuOgRwMElB6DcI6rznemD0RnbwQiSRS3g7Z+tVIl7PC9kahiYZm6IizuLigliT/VoUog+p8P9l3wJ7qGEanB77k3VczroUToWLCsABud4ypaLCUoxf9i/9w9ADiICULrQRWuIB6w7nuZrwaZwLBGwClSqSyz3AhHbaRGEFGOmC44D72UVgjW2C2Z4lIF4ArjodODQcqUGqAxfcpG4mJVuVqcL5tbs2z/veV0tYK/nhTAqesYNHdO5PCJZos+WuzxHJIViuXFyJxupNLg976ZK2lizUKodilGUgzyGhokF8yw5Mf+qRkjdjfuDtwkkm7DTkNaBaQ2ox1q3eMD8+B6O3H6em8Kx1Ccx9ptWl9iYIUAAWrI3I3nHgPdOtsO5eOuxXXBdj0V1vOL/so3Cxef60tlSpYwveKf0pAu6ohfdJ8k4CUqgvr5jV6VGTBKALeCAh+VbZLTnh5gu6D44A6H8cVlkNK95O1WkBrfn31R5HSy+JCwPplAxRegE/2T+AloGncNmbQyogUQx/KwB4gHj8YWNTwRAOW0FIIIndoqNkTAxz/bd09XDGLBdMM6/pLKi5whAX60gCK2ujxzEAqGL2pQ1Jis5AJEAFHvTujYAKjRf+SEugm1d2COQLU/DAwQ44caEw8AtZzSIPgAvuKkdrWMM6M7xCMBoiBn4YpCE2NCfxWAA5MEuwvCCEICwlnhAHV+YORfDsWJGgPpMKwg1b9QpFnzHbD2BK2JGul9s8KkYW17vLALQRTCBpzXZpS4gtCXXMAkduuAy8E7PijPWprXJ5CR38ygw1fJDohh2BlRAgq2OeN7uTWc1D0AFNtmL54ESBsCaJcLkDajxj5ZXRiCIGA0waDwgjy8sk5+HY+X9ppUbJSCp6TnFCMXwny1WAFQ8rUAc2wUrRL6mXTAefWnFfnz3FpbagQKLAqAzoZjAKkkpXkNO5GCEvOMLFXOnnC4xIKOjnQGNdWSM+GqHQGd7JSsxUf+JzQLwhTdV4je1nQvr1MkPGtlf9yP2Dy+gAqZ6rQytfvdHSDxgLwBF8AmAYjHWluEDiKGMiqOVvtejXTBOuRSYJwDJAARgZAGWL9Nk+IM3SzgTydE4eec1nZHbtDaNAf1Dpd/SMx2END6kD0oXtFhBXmcY+OY6AFChnKnzl7NfdMR3qCAae2B+VVMYXASvDs3/X/zHJZcB84vuiqABEo0QPnhnwqQLyRURmZBPytnwHde0M1vN2lR6picoKULaxHDIEdHkW2iWg4/7b5zb7DSQAVd0/griV2JYojfpwRGEYsGBrOBmx/OgP5sAKANkcbFzNWTRnX/GSGImMYH/LYlk+gGvdT+bW+SWH+Ig1GqL5QeTtR2EYj5LVHfjw/ZDwL8yJ6TB7UU3VVoTjTYxYDK+Ivv7dzNAZIxpZSiU8jjKgIWTcykZkBawDBBnQdMr5QeTKI5iWCB09AmEb7+ucnOQ/aTPWn6wuzyS4u+R0Ob6CUGqJpIDA97AdqINbgRgBJ69CG4Jp6q/ckjXqB/RKla4WpkO2ODgHoynigA0JiLwaNiEt95YQKJ4FRC+7brKzRH9jZbN6iJYuSHm9I5iOAOhHNJfZkh+gxsBKPbLu3+JgaWDdojhMO5kkDWSlNTg4B6MpyIAjf3IggJgMD4MCARjFMU9QCgAykhSKnUCYHB9JB0wy5aTRUxmup4h+Q1uAmDs+hpXgFLnB6ULONOn5xACNJqxghsc3IPxVBGAiQG9aLeilWUJW1FvVXEN0TKp1C6At19TMSCBpz1dHtT/JH7N9yaxp6QkF73KBxYIr10nAMproB44qQGTj6sjUrtOFPtLeFQHLES9AdDFrq1E6M13MaxVCTNAXNFThIylLcor40zxtgDAPKuVwDMrOKw+SBTbtR2MND7sZwC7Qvm4wqHa4T/uIrhb+7n0EgbQdTijoyg+agWXT8llDsAFWr/B8qP1K7bT0pvtVwHhW6+t2C/m8svvZlawi2CKe37nhFtapkDnILRqBQA+v04AjMyn79EIkXO/DnzyCBwVweX4wxs9B4rRZgyPVFqykgDd+5JSpBU5r0vHyHz+jsc3ub0KABsZMCyQgeExKyFPVIz3lmcM6OfPAGCADYPE67Jfs6h7G0o+xvi7oyK4cLZfOgpsXwC2Lq9MwuuVERonKn4nSJrcXnQKcM7dwMMXgYcsVxkSebJgzOWPqdB1ad2f3gpsnwK2LXWeR9m3danUIV1lBSCPArBwtp+7DThuBti6UDWDmWA/DvXk8LRptfPtNUlihYZTOPCi04GH3wFsnwGOW6iAs5n3GeJJ+KLoE+9VDClQ8R6vOQHYegDYwuY3S6H/iJ8jb11ck0q9Qhoc9QMWgPBZJwFbpoFN88DGRWBiqQIgWyJY3lPozaGJ1KTEPh36zpTkJrcXPRE44S7g+Cng2DlgyyKwaclfFoIwvCwx9Zn3Q1DmIPx/2/sSaMuusszvjfXq1ZRUElJkKsBEGQyYhJCBSkUqAW1tsBdpuxEVaBzowXZqe1g90G2LotjQdmMjKqtBxQERdAWUAkUlZNBGkQRNyIAEMAkxpFKpqjfUG3t9//m/c/+737njPq9uVeqcte66b7jnnn32/s6///3v//++Tz0dmD0KzC4DM6vAFpd/0L3Gh6yTDgnvLwKzAWDGiH/ThcC2OWDrErB1pRgQisIQhAa+AED+HEEY6uNLyrRnZLSl6tSbrgLOeBQ44yiw8ziwfaV4UGbdegmA5QMTLFlqsfn7XecDW+eAmePAltXiXnkuZSBkRcm4UGXtU2uo3xsAZgz6y54JzMwDWzkgBOAqMMVBCSAUObh8QuN/CiTgcWAuyWhL1amvvBbY+VgxbW477paa7gIBqCnUrbUBiQuhAKDUot13IbBlDtiyBEyvtO5VDxvvVfxW/JkWNFrCeK8NAGsY7BsvKQC4hQCkJNaKy2LRIsg6SJ3IQSe1onKKC2CsOYMeN+0Dtj0ObDsGbFsEZmWp5S74g2Ir2uA22BScAJGA+dJFwPQ8ML0ETAUAkgDTPq9zdK/+sMWpPF19NxYwA4g3PtsHxAE4SQC6FdSgmGWRRIJLZJll8EGKjHiX1jwaN10HzD4BbD0GzC4WrsKMW2pNobZoCu6CLCDfCTqzgg6sr+wFphaAKQfgZHKvpRSYg7HN5XCL2AbAZwPrZGaj6ippXhgn0kqmU1woxnHedg5AATuWHig2FE1uVRwoxoX+Wcbg89S3AqCKPONcCi8oPtVP+9++G3j+oSK2xRBFDElUxbTS+3nvc4FpDsjxllXQoJg8FgdCQoGJJTTicLcQ6vPL6wbg9cDM4cJv27oAzFA5ky9/UOSvmg8oP86n0dICBn25JwjARWDSAUgBHN6vfdbv10AbARh8X91vDM2ss+NvAECKPVLCsHoyUgRqrlbnRwB933OBc+4DXrIC0IEmiLnE75di8HsyAcjzWUVGUi6uICMpVwwJVMXdeOk3XAxc+Hng+vV2esAYw+sWoP31r3eLcLwQBeQUrEHh4Jo2h4vDmJPuAyMLGAeEn7uqbgB+I7DlSWBGCwe31Gb9aL20kGDb/EGRxY6WTz8f2wtM8l4pgL1SgM8esHCvsuylME4nn9cfQLtldg6TZ0kUKorAfij23vAPCmqp3fcCl60XFINid1PlZrf41/dnApB6wSQjutUfIDJR8CGIQOwWEH7DywpKrWc8CFzqRLHkVYrB2jS2FQH5vkuBycXCAlIUUAAkCM2iRBA6+ARCe7DjYmQduLYTleiQ/XTTS4DpI+6nLhZW2nzVCEBaMLd+soIGqjD1ampdugiYWCpeBKA9bBJC9ActAk8LES26SqsftInLZ44dQif4Igdhym5WLrPDyuYH/7HTCNwDnPko8LXrBccjQaioe6BiKad3+QY/MGTH6rS3OBvCnQDuAIyqhiDkQ9RX+29yE3on8IwjxQPI8zkTiApGU3oVkD/4fGDieAuAdMw5MFQjEgg1DYsUku+a3uI0TGBfV7PotwHwaOEmbHEATvuDIutni6UAQoFRIFRYhfe/dhEw7tbe9Of0Si1g8HkrwRcevDajz07gIJ7n05rYyWIpb4ya/7vv8PRdFpj/LXDmkQLAnA4jCCOlTBRN/rFMAJKgkkVHpGUjySSBSFeg7/azqk8EgbSEq8UDRACLKDXSyaQ7Br//DcA4LSCtwnKhTEkQcmAIQhtM+Uaajl0uS9NatITXWzpzfcdNB4DpY+6nBgDaCtanYLN6fCj4u1ay0QIqtML/EYC61wSA9tAJeP6eWsAoDysFpg1eB0HIQRCIIkVeCqQf/05P3WCB+UPA+CPAzvmCaFWDKEuYcl1yMN+Y2dckqGTeHPEvvWDSNhOAfbefX0A6rS8CUw8X9066bFIfdqMHJID++DJgLACQumyc3gyAEYRRKFCLD1eu5ODLF6QvXedx0w3A1BwwxdAJLTXjd8seQnGrZ9bPFxLyA7WIKON63tYtCQBN/sv9QPm6BkLp0vl9t/m6ietR6fbyBA4gnXtORwRRpNnTtPpW6gWLH83lKqcOFTEnDiKtoHwy8RNFhrefyeztbnrBfbWfgttsP+kIyO32ELD1cHHvInrlvWs6TsnB7qAUlg/suFtAWkE55zYQ0QpqcALoNCXTEt7A3KoaDwGQfqoAOEUBa7fUbKctltwCajVbxvSiyvoasM0BaBKwwdKb9fN7NfcqBWGiSWykWXER0umeacUEonQgCKRfIgDFjya5yq8Wfsfs8dYgiuMxgpAg/vnMzu6mF0z6Zj5APdvPQec0TEosnvQosGOhaLuIYvnwEYSithE52F1XFAA0p5yigD4otCqygFKnpHUpLYP0OcKURYv6Mj4MNR433QhM0gL6QongawOg+6rl9CswKoSkEIxPyTsuAPigCYBmAXVfYcVf+n0SRYw6dP1YwNgHsgSajiJP429RrpWOM6cxDiJB6NINM4w7LbUGMQUwB/M9mZ3dSy+YVG0EoBiDBST5ddZ+PkCsAiIlQZDa3LVatJ0WXG2PbL98AB+4omB3oP/HgTUhmGgBfRqWf2TTrUSjExDSP/qWzQDgfAFAWyzR8rkFtDAKX75jo6nUguZxZ8NByHbvvqBQ36T1swcsBaBAGGRg40Ir+rt9WUDhQ5ZAU7Es2e9LLzglqHRxNkbeuW+oQRRls5jaMjnK0a9ecNf2R4LAwO829kQB3LTtEYQPUwzQAWgW0AGo8AQH0ljp/V17pm0KRcEifGuNOnocO1rACQbKPXhs8TtNwVr5uh+n6Zf3wDgu29g2FdMtOc8B6PdpFj08ZFrplw+ZA5FTvAQQ0/BT36FPDkRqBT9Jag7xYlQItY0f88j78sZzCcKPZlrAQfSCK9uvB4h577SCotUiEJ8opq8IQFl/PUBPEoBLxbRE62LSqG4dFB8r5bHcOtiOQSqT5T7RKzYDgJx+BUCCTxZQCwhaQc9oKcEnEBKknj5FsJ1LAPo9xoWWPWDy+6IIoqbeaO0VA+zHB0zxIQDKkn1GgtXiRxMIAx0Vn0Db+lkuFjLRCt5WEwD71Qvu2H5OfekD5FaciQay/GIbFgBXriwAyGmJADR1ck3DwTE3TQ4B0LetzBJErTYAr2BBSI3HTS8tLKBZPo/fWQDZp197Z3scjGb5BDp/L3+njMweB6B83Gj9wj3atOsPWin9WgXCFlVO/3ctf4iD8XkBkH5USlAZlNPZAQqARr5vxu1yjmH0givbX0UQKI63o0Wun/xHuR8E4VnPK5JQLd4VNttTBvK2uoiKOUf/f+GjwMNBh0NMV6J0c0NpcRv7mrYv3kh8/uHxYp+bVpwLp3R7sts2YzouSq3KGa+q7+x7Co4nazAerRKsVlV1QitF59dyyFZaYY0HMu9mWL3gtvZXMbymBIFMZ1ov2h0B+LTLisxgW+Eq5uU92iZ72ud9vvR+4JFp4NjkRh2ONi0OB1/UBCkvEYRhfuNs4OmhhiPKnFQlx6aAjMnSXJUAACAASURBVPjmz1w41nnwO4cCIBvBwZgTAOUHRq3gyDExD4zRGVYEnpm5LqmQc0M5esFt7acFl0SlHiBxuTkYxxdaihUC4QVXFu5FCUD5QtJl85sjGA0ziQxqeu/fem+hw0F2fLLQGxFlYMRvo7v1WmIVtpt1DFkXvOR7LwJ2HSkyoZmEypoVVe8p7b6qEMnidGG/Vl/L2aPOIwuA1pAIQE3DAmFa4j9f7CPaFpCHKujr5xzZesGdHqAqKz5X+FLRAl58le+jui+kTBALMcgZ73CDBkpN2/7+bfcWOhwUyCEAjQTcAVhKdjkPc2RajewKyu/n1//qJcA2uhBMRGXQOcn9U6JIOjXHQqSYOsVoQp1HNgAvz8yny80H5PVz9H6RqVd849WtXQ/zA0Ow2ayGLJ474L0G79vvbulwkJi8BGCg4S01SKqofoNvSIC+5zkhFUupV8rUTpJN06KpaBkFQm5M1HlkA3AyM5/u9Zl38zrk6f0iU6/4hmscgK5ISUtCTowyDqb7UxwsqFJW3fo/vbuIBJEZ1YRgyHwQKNi0KEl1OKTCZJdxtPDn//v8ooaDaVgqFyiTD2IKfcjZS4Fo+7g+HXOPv84jG4DIzKfLzQf8KVfI/FNKrQ6h94tfz+vOA9cGAAbrpylY2SDlVTTt+uCnV3/V3a7DQQAysJAwobZJgUXi78Qayhd812WeiOAZzEyUiAkHMeu5BF5FwZQAWLPwknkLQy9CrPMy8+lIHZFzvN3T+YbV+8X7c64OHHix74V6zIxB+RJ0wQ+UU992tYoFy3fcXcTDxQkoPsCUhFIczKVCegSg5B8A/PILN9ZwxBSxtiKiUAOi7JW0dLTustF8AGbm0/1o3vjjnSGdj+lYlGwdRO8XN+c1wABIoHk6k61yuSCJITq3jDY9Vx0BqK++uwAfX6JkI/hME0SC1EGguiQ+isqcQRLrF6/0jO2w+6FMnZhyZYsQ1W50qOHgPX1NXndtODsfgMwHzMin+0+ZN0S9YOllMzWfLwKQSS396P3iY3kNOLDPM1y065H4gOW3p4uTDkB8zWdb7FgbdDhEgJkCUDRvogTmd/vPv3BVAUBuvylNzAAYi4hisVQnEHoIqWblrxqm4Mx8ujfljT+YjsWBYgIOc0oJPsq1slCpH71fKybJOEoAuuVTRSCnYlmU6P/Z4iSJEcbLv+Yu9/1EAh7JKEXDKxq4ChUiKymRbwjgHdcUWTARgLYXHSr2LOU+BV7MVwzxwOfkOWybYAGZD5iRT0edjpxD6VhcOQ6j94tP51wdOHBdMeXa9OqWRcmWXA1XLUIUH6zyCwlAs3z+YBkfs1u+VIejJEF3ckrjI9T0y/aMA2+/tgAg08VURKT8vbKMUgAMIGzzAcOi5HknHQAz8+l+MW/829KxhtH7tTz+jIMAJPCYMULAWd6fvi+EY9ouoZBM/Kx/4LUBgFLgNC5o16FrE8JJVJgkiFhaQQBv3+dVbMrWVsC8UxFRkjjaVsW2DtRdOJ/vAyohVYK7A+bTvTdj8HlqTMcaRu/XxHkzjgNkIOWuDr8jnYYDKDutgpUhra0uAlAyCCUAK8BXcjBXgLCk/h0D/hcByDxFAdAzoFUqUBYRJTUcMWdPP7ONL6i5bLQeALJRQ+bT/W7G4AuAOXq/lsGdcRgAY+glLkYclJVTsa6ptCX3uQjAKINQstFrAZKIwWxQIhIJuovB/Nx+r2LzFCwlj8Y0evl/MYk0kieVtcvrwGUnHQCVjjVkPl3mItQsIPuElx9G79dOzDgMgGkAWlNyBJn8xKprBRC+zgEo4LWRgcdVcOCjjlNvmx84DrzNAahaFZWLygKWxUNibIhTcPD9BMLLa65bzreAMSGVoXvJ/Cgh1WUfO+XTZS5CDYDs9GH1fnOrIDcAkABTTDCCLYK0Cwi/586WcKJUiEpC8CCBYDsiiSplqUIUmOjf+o2tIiKVUJbgU5uSWl4DWwX4+PcXnrQATBNS+8yny1yEopdcay+930y5YhgAg+9n2OoUeI5TdQer+32fdhmGoOBZanBo+g1yEKU4dYgFSvqB//vZBIBt9RshkTbW8ZZZ2hUgvDL3iU3uux4LSBM0ZD7dPRnTH08VAIfV+2XAOucQAMuVcKfFSD/+IAABsEoGwYAoHZIKEEYxRIHwLS8pUuhjFVs6/ZZhIVWyxVKBBIRXnbQATBNS+8ynI4tBzkEACv+chlUVIKE/5cRGsWmlKfIzudc3APLQSlg3E2OCyVRc1kpU3DgBmKoQsWtlBcswjPu+nfTYtBL+GQdgOf16GCZW6pXlBCqWSgqJypoOAFfXXDifbwFJLvi5HAjlnUsiIe6AjOp4iQNQHRlT2PlgJCUbbc2s+v/hFwFb/q7gm6HlYpBbmTV2sscQyy/qFBj2v0/cAdz/HGD7NDA1AUyOOU+1CwWOewNjKj6/O03F1/WuugW4/XJgfBoYmwDGdH7IxB5kLPIB+I8AfNwZgga5ck2fJbEm8V9zNWPfrasbgMuPAcuseJ8Exsb9FdBhA+7gaQNKB6TfcgCYug+YJT+g89aoBDMmIMScP12uTKj13uDv8zsKig/uJ1uQOsnojm3qB5P5ACRBH3OhPuzzRN9DV88HqQLEWPJnvTy5nm/t/1s4BcuSpRZtGAu4fi+wtBVYEyccrYwn6hF8/FkJp9bKxAKVFsn/d8urgbHPA9NPOEOWl4+2cfoFHhfVrJTZPKHSj5daOtup6JyCpPx8rHWRVQ7WOlrYCMx8AHIzlxkALPD9c0VB+x/A3E/+E2fUYHXdF7KTGwdvTd0AHP9r4PgWYG0KWBdfsBdsMPfPrKKsoL9XAVLAvO2fFylCE4cKliyrDVZNcGS1CqEYhWFiAZV+XntaURdTLmpCEbpchTYLqi6NrkMCzLzt5Xc4HwyJmmkJ+Z73jQOh4NWeDUZiK1K08f0EXt7CMHVawIk7gaVpYJUA9LI1Ao8bzKX1cytoFtFfpdCIWz7rgzHgth8u0oPGDwETc8CEMySUzFaikgtlpW1Ta8JqNba7lVljSRgW+Q6ZP/57WQvj6fydBjXfAjKbgEvMLwWCvhNoipgNpnQshlS4IGFWzIk6ylWwAz93ETLxGWB5ClidLABoIOS7pmGfG+33YAG5mND0G8F4678vkiPJczNOAC4UyQm2N8w94kirFlfIAl7i402d6dbPWWAtrsjOFiuCvAJZOQE0pHTFsckHYDeCvhNgipQNxoAz8/8IPr5nbvH2jd+6AThJAE4AqwTdZKEBLDoDgU4+YVkPHIBoPwareOt/BkDexsMFAFnbzNJYm0IDnVwbt4uyur1kwL7Tp+iZM/08WT9Rc7DHUmuYTr/x+6o4ovvu9fjBbgR9JyA+omwwxvZI5ULg6ZW7y9FPf9QNwKm/CgCcKABovh8ByVy/UCtJq2f+X1yYJPGU27lIZLbuEWDsWBHesZeDz4iURLUWa1TE47LqK12fZmd3OXidFctqm92KatVs1jAEsNv6sdymaa2g8+xUL4I+Pn2beCgbLGWHI/h8G3oTr45iK86POlbBU9yKI/AcfLR+ouQwH9BfmmbLlTHboOnZ/T9+5vaf8FUaAThXsFOQ45mUcgZCWTAxe0UQ+urYMO1/37GtxQmoLCBtRSp30LrDp2SFdzYMgk/R+VNwvwR9mwQDsaspGSfJgYDYNTbp8psCQFJxEIBkQjDrxt8dXCUIY+COH5MVFPi8SOn2n/QYLZ9Gp0cxANIP5IvAkzVzxivRydnKNzBa8fddM84b6AFyAriMF2pajk9kYIeoClXmA3AQgr5NQEHMBqMVFMNaIOayNRL/vhlH3RZwmhbQQUcAasrVVGz4EtjCu/3dfb/ID3PbT7uKAZ/MhcIC0vqRTo4W0IBIEAmEtFwCYqjW03bcmdwBYeoWgetUbrR8snrloiR2drpACf+rD4D9EvTVjIJu7HBV+781X752Czj9lwUZkTEgcPoNPp5Nv4oBRhCG6dd+1DkMz1JIhR1BAHJ7zwqO3fIRRM5tmDK5CoQKsSgOeBYBKFZULTqcB9r6Ni5KYmd3WKDUA0BlhNLM8EbT1QBXBU72aI5ZjUcVOxz7WLkQ8d37vsart/uA6RcPsxNSAtAXHDYNC1AEpf9s01kKwuBwGU7HgVt/1jtD1e60fgQigSe/j5bQp+KYpGB+H62jT7P8/ZypBIC8Dhcx8eY9wF015abhmnoAyJ5WSrKeNgKO9SHxnT/LSasJBim5lRjWBEIVeROInKL1qunybRawLgASdEy74qjaNNzJCgqEEYzBGvK0297mAFSHEIB6ebKDgc8J1ksmV8t29f1en6L5v6cxIK5iK6Xne/5jCTiFcTqVn/r/tWDPWwXnEPTVgIKUHU7ljASawKefIwDpMdRxRB+wFgD+RREDJABpwSzz2c0LfxczVjkVKwaYgtBBezu3SvX08d39P5uO3QKahXMQciourZRAGKZWar/YZ1xXRPe8wQr2AUK7TvbOVTZBXx4MBECRnConUBSFEXT6mf/TK+/qmzAF/0UBOPqBZYF52HrTFCw2LH5G8UCzJEko5nZqmRnPh/uCXmpnVpDTsIPPwKApOaSA2QLDLSHf97iPx0tpISLfz7bl4iFfsUsnj+HZWEeOYDCDnDmCvZkEgedcCjxGseIhBYt3vx049HwMLRh8gA9gh2MoH9ABqKJzxf0McO7XlSAU4HzhYYFq+5D7hwBu/98OQLlIBCKnW39SlXNY+nqeiq2dkQg+gnGPb9/ZpT0lq6MV5D96gLCwgDmCwbdnCvZmCgY/dxy47xxg5SWuUjigYPHFbwA+fyGwfr2rXrMvPB+vp3L3GHCgi9JOHQCkRVPppeUBigXLFymyejYTB4YsgfA20ofRAlYB0FfAlvQqP0/TsX5PLOB5DNu471cmIwiBaRww/F01J+mz2pqChxUMZvpJlmBv3iTocsW4dzewfhkGFix+2febXDAeJO/YEILBB7pU1g8LQFo98QASVGYNQ6DZfEG3fnEqrgLhbf/HV15anbkFNCvohWSl9XPQ2XTM/2s3I4DwPIZwBEDfgitH0Ek6N6x+u/iD7T4g/YdBBYPpWHEaHlqwNw+AQa4Yj54JrJO+aQDB4pt+oCAyYvOPEIQDCgYfeF/9U3AbAMX7ItAlVtAspKZdz5SOlvA2pstxjES3wJ+92NgAGK2gwi78QoVfEhBeQACqNNP1RdoA18kKdgDhxkUI/zKIYDCnqyzB3jwAJnLFOEIW7QEEi1/1Y21ywVglCAcQDD5/Efj7M4CVrZ5AKlkhxeQUaxBI4nvFzxf8IfCVC4HV7cC6ZEX5nen3VX1vAGLZq8ysrvHY+QBwbGfI2E6JpLvdX+ksthpUvQrmX/sVDGZVUJZgb17vJHLFeGQcmCdVb5+Cxd/5xjZ6QzzMLOQBBIOfTV2Ps4HFHQ7CLQUQmUrV0rgKJMsCjsxGAqTn/hzw0EXA4tnAyg5gbTYBorKkUyLnkB9YVhTxu+kT13iccwtwdBewPAus+b2ar9xJAafqfgMQO4dh+J9+BHe5gqZZZzYok1JJUcpaR6bp93P+W/N6p0KuGIemgEWKgPQhWPxdP7NBLhiHKYHUp2DwpZ8rLOD8tmJQVplOLxAqmbRKC6EDYC7/CeCRPcCx3cDSrsISrs04CPm9ArZk55UvKAspYLqPaPdR4/H0g8DRHcDyVr/X6VabLHk2PhjpPVZY7d5xwF6CwS9y/4LbbVyQsEKIufGiKe0p2JvXOx3kinF0GjhOQY+oNRtljji9TQPf/fOV9IZY4Gq4D8Hgy/4W+Oo2YG5bUUy04vUcLCqSJVRWszJbNgxSmMau+q/Ao2cBR88EjtOqbgNWWaTkIFz3YiWrF4nAjtN0nBZrJnU+/8PA3CxwfMYB6LUra3oglL0tps6wlVha5rLiqd9AdDfB4Je6U0s/0BXTDYh80Sr2FOzNA2AXuWIszABL1JaKWq1R+nwGeM17OsoFY5XTVw/B4Cv+Djg0C8xvLYqJCECzgsxmZlq9T8e0XGUyaUizavPtxoFr/zvw2BnA0Z3A8e2FVV3x6c4sqwObckeyhiXAowUSADhD1XhceDMwx37lvU4XxVN2n3rJIocygkr/Vbs7fe+EdBLcfaXXQ3IPWIrpBB6XlnwpR76jYG9e7/SQKzarxM7qJFj8mg8UarMV9IZ4gvNDD8HgKx8HDs8A8zMFAFnPYQPDl0Co2g4fpDZLqKCxT0/7fhJ4fCdwbFvhRiwRgJruCOwUgCpeCvUjZmEFxhfk9W969kW/B8xvKQqnVgg+B6CB0MsI7P70AHgmd2n1NQ0rv7FvALIlVYK73MnQCDLThSGZoDpuP7uCeuX5n8zroB5yxThGnQ0CgyBMxY63Aq/5aBHG6EBviDlOLV0Eg1+0AByZLgbl+HRxnZXJoqqttA4ODovlJZVuSjTQFtq+NwNPbHMAzramdVpVs6wEoPtdNg37wJfvsYiJP9NFqvHY+7vAwjSwxAeNxVO8T6aNVRRRlT6hHrJ0Ovaw0WDJCKng7g86APvNB9wg2JvXO33IFWOBgn8EIf2nRLD4tbe1+AU7yAWbZeskGHwVdd2mgAUCcNKnJgLQrZ/V9/Jnn5JUYmnAE3hCmv3+t8AWQfSzyPK/POOgJgDdsgqA5nfJAvLdLV+bz0kK4RqPZ3wQWJxyAPqDVhZQyQr7gyaXI9axWCFVAGLvRUhV46PgLnUWBs0HbBPszeudPuWKsTRZAJDTo8l8ui/42juL5veQC7ZpsEow+OrZQlqVVuH4FLA8WVyDAOTAmHUQCAWQkOlsQAwDt/9/AE8SgPQpNa07+AhAA6HLXbb5Xr4IaAMfv/eGvP5NzyYA7UGjBWTWjh40v9fSyscHLtaxhJWxFVsNNAXH1khw983+DYPmA5aCvXkdNIBccemfceooAfhAAcA+6A2xLuAGucxrzgKOMexDfV9OwbS2BB/BEoqLSrBoYGgJ3E8qLcIEsP/ngCPuUy7S13L3wb6PU56/m/Xj4Ps0TKCXQA6AXuNeZY3HMz5QANAeND1kwcKXlj6wOZQ+b7R+Pi0PD0DeFAfk590CKg8qncfoFzIRVWVqfFfBhgn25vXOAHLFWCDbvPstBsJZ4LUPt+jdesgFg+qVptWq11bg2gtgfuLiRAAgQeg+oEmsOujsXb5SsAoCIN/3vx04OlNM6Yv0tdx1MKvK7/TFjVmeCD4HQQQhf159eV7/pmc/kwCcKABoeYvR0oept7SEoZQ0Tr1lPuPQFlAtO0nyAcWhpzw/FSjFzGjLx+RGvxzoSeC1hwsA9klvaFN5FAy+9mJgnhaQ0qqagglADo4c9AhCDpJPl5ZommQ8738HcGw6AJBW1VecZv0cePwOY0/wl1lAD/WUCx0mMlDLr8bjmb+Dwp3x4nkDYbD0thIO5aNtfmDi/xGEeRawxhs7Vb/q2huABQJwAlhyy2cC0xoggjAAUCWWAkksOiIY978TmOOqeqqwqAx3WGhHK06n7TDwOcAV/iipPAKjwgrZm2o8nkUA0gKmAHTrp+o9MTrEYvq44o9pZIOtgmu8mafCV72YAKT/RwAy5OPOuVlAAk9Oule6xQRTWUKlWtkU/IvAHAHti5oIwDK841ZPFtCmdr0U8PaC9hVultd4CIC8P2Ztt/m5/qC11TJXlJDGGpfGAmYODgFoCxACkLpuWh3KCgqE8gNVZK4KtxgjJAB/2X1Krao1rfN7CWZf3LSBT4uAEIyWBVpipL7GgwA0AW25GbGENBTRx3rm1M2w39mmrFVwjTd1Kn+VAZALEE5LtIDyMWUBvbLNLGHgd5H/V07BDp7r3uU+Jadgn3ptxekA5MBri0/Wp4wzBjDbCnkMWMqVpE8GJwLQqvfc0pqbkVj5aNk7gbCxgJno30cAjntowtXNaZ1suvSKNhsYTcVKmw9F5xGE+94dfEoP+JYhD/8OC8eIPUsUHokVVKB78XszbzAF4Pvd//PCKVGIpOAr78mn4DZOm8YC1jco+w6EFTDDPJqeCEBZBa5GffVbhmQ8DtZW5TYOvPhXip0GTuu22lTMLSw+aAVl9QhEWjurI/aQiLJkTMLsX9R3r/ymZ73fp1+37OU9hunXSkdl7T3QrhKCtlCM59k2i5CMMSIAGdqxEIwrmptzTsCEut5yilKoJLAcxCq3fe8tLCDBFwO+tKjyuxSCMdYEXoeDrHcHvu0tTwLzmwHA4N/Gh6zNCqqeOSxC2lb8tQSiMwbuqXIqAcjFh2JjBKGJyShQG6ygVbfJegULWBYcMR3rvb6oCRaQwFPgl1M5rR7/JtBZOIZWx/0+s4QeY5z/1/X2tFnAxPpFELaVkdLN8MWGVr4pCBsfMHN8bmTKfCjZ0Ncp456/x58zLzfw6Qf3ABd8pUgEYmqk5bGyek06IQl1bkXScnlN/u8L24Gdx1qVq91KQvrpgwaAAw9p+wnXPw1YjyWMGtDo2ASOFGMU7SIEUzdYD34vMPmXwLbHgdkFYAtlGiim6DpxJtvq9LtlVr/aWKEB8pUXAOOPAFPzwBTZ9r04vdQ9Ts4pAZ3cd+yHxgfMAOH+vcA69/9Uxijmz/AerYpdar1lNSMYzV+vWY/34I8DY58Gph8Bpo8A04vAFEFIknIHohGVR62QhFRSYjQE6qFri2z3iaPAhHNNlxKwArI0Q1IAxwfReacbC5gBPp66/5ICgLKCtqnsrKKlrFZUFPKOr7osMTtdsxzqQRZ93Q1MPARMPllohUxRqkEK6gShOP0S+dY2hlRv99y+ovRi7IiTnTvLqmg6xDPYpqAUgRgsoR7MxgJmgHD/c4E1FXu7FRRbvEgd7evXWlbPpp9EgUjiJpwe6zwOMlvpAWCMVusJYPIYMOlSDZRpoGiNxKzbdIQlXONMWJbGtw4svdgz3El47nzTRvPrrKptAJT6ZrzfintvAJgx4vsvdQvIXK5VYF3sUZxmJUvgA1FOvwF8spKyBtM1y6EepI4LqVMedbEaTp0EIKdPKh5FqYYqSxgo2jgFr13j6XXHnOiSZOeBVSvyC8qC2r05FVvVw9cAMAOA178AWPMp2LJaaekiCPXExwHw660n1oB/niGQazwOkkSepbJ/72I1x4CJ+cJ6lYI1riccrVicUuVSmIW82pkwnHHVOKbFsOozQGkFkwewnBES37ABYMaAX39ZAUCCb82nIlo+40p2gNnvsoKunxH1xGwA/LOzdQOQJPIuHzV2GBg7Cow7AI0l33XfjOsv6oVodes6ISbBsAZMX+kJxU56KY7pkmFVhOciuvTzSt05v0+ryuT/9gDrZNe4wPMsI7VJP3GcP7gUOOdvgL1rRYJ0ZI5IV3hV4/wrGYPPU3/AiRhYusy2K7mU999P+z90ObD7LuBZK0Xdkeq9NSX2+o4HLwfWlopFCC0fgciBMtAFC8CGrYXVoVjnU2G7rTXrzh4kfRzLY1kyGwBoeiGcPiXb5eAzdXWnazPCSScb4j3xfmav8Cx2p50lAMW0VXINitCogl2r9H2dcctWwQxQsn6ZTBbMNtcgdKIbiZj51VcBk38CXPxoQcfCUg8pjcYgZScw/momACnXyr4leBhs5QaBTHpf7X8dMPYJYO8XgAv9e8QJlAZZq8D4xSuANYKPJQn0AR2AHKy1MACKe9nfFI6IEqduEWoHIJ9wlsVKLekoMCa9EAegSTYQeM4TXco2SEMkAHEbBZoj4bbYtdyCVrFqGXgTSxgXYTZeHLi9AMjEQRCVUXP/n4KUaaT8vVTi+Rtg7GPAuYcAWlMCgUVkQfJ2Q12yBvPXMwHImhDWwf81imsTiLSEvHZkr+jY/p9CQRD4p8DOBwteItai05qn31FFdfLlFxYWgCDUIkRkj/TxbCEi/89jfPZ3X2VqYSJQbmUNQY3HQT7hbv2sLoerVwKQHNEEoCsm8R4MhPRjXUGzVEIKIoY7yaEYuY4dgGb5RXruoSgtSCLLarkICQ9f6QNykGjFdjsIBaI4kGlt8W+Rg5g0HJ8qAp47nihAzFpuWtPIMBZJlASILvR6fQ0DCVbJCkJOJCqnk4pGpb99tZ8MopyiKDX7WWDiwYKXiEQOehCrgKh+eJQ+EQHo1Lby/zRlyf8TIbf9XS5ftIb8I92YugH4ay2pLusorl7dAoonWtMwQSTdOFuQSLTGHyIC8kxSIQuA4hwU2WUAoO4/grBcDbsfWElSzg+JCoYDoEGM1ixSkHzgF/wG7y8sIa3J7JPAGWuFJSQIaU01iJHUiYP4e33BrPOHmG/JMaOfTZVYRhwGav87vWKPJ9/rSH4IOGO5sITqg/ggxXs4TOaBAECbeoOsgfl+DrQShFqcEIhyyt0MbMusEkx76iAZXKM8BvXiZAGlF+KaIbaadYpem4aDgpJZQz6YJABV5VcHAJZ0v4FxX6KG5UpYs0KnqjhRuagEVgPglYAl9ciHf8mdUrJh0Qx9vkDBzBywfbkYQIGwahA/kglATsHsDzKA0BATiPyZ4NEDwIeoa/uFYKKXL2f24nQoIgd9R3yQCMTFqwIAfdBWI7+yB5ZLECYLETd85YJl+2YAUNosLIel/xYlu4Jsl6bhNhD6it4WJCvA2Zc4Gxo73RcgJeOqFmGR6rcChLYACyGojmEYdj59KnZ+tIQRhH9IvWA2hiREjDeRI9Cly7fMF3EtWRFawhQIf5IJwE56wdTIYdt7tp9ys1K8JnoJvod9Wn682PNkP4hUy1ndWgstAtBDMLYN5/6PAc5DGNoF4SrZfN+4+IhT8jqwg2Cp8ThIJ5vfSWBXAVCrWN9SMxDK+skaOvhoAc8me654pmUB3f0wyt+E8FyRAGmPlOEoiSD2qgvmAKoOm52fAuiTDHSyIRxx+lI0QxxADubfF5vffMmSajrWlP7nmZ3dSy+4r/ZzAUEHnQ8R70HsXlK+PgJsW68G4XYGZj0EY2EYATCAT6tAhmE0DXcC4faapcwMgAIfLb0kuzT9Qmw5uwAAIABJREFUSi+EfeALkSrpBovbrQDnkm8wAo8/E3i+CCsZ98NCpAp8cUekZyBavI4ET/TnaAk/RQCyAXy6uNSPA0i+wMeB6ePA5HFgZq2wpNGK3FUDAHmv3fSCe7afX8CB4UNEEOolVi/3obastNwJ9cO5BOBKEQMsAcifHWzRAigWWAlCn5K2bQYAOe1KMjTIR2kRUhKVS7IrLia0v+3xwHMZMCbYNP0KfG79zAqK5DxOvyEuWu6VD5KSHy2YAEQAfpaRdl5UkuUctIpBnCIIl4psD03FtIIP1ADAlBuJM47EqqUX3LX9kSBQcuuyftK78xUkHyQ+RLqHZ3Fv1KcgLj5kAQ1s0Qo6IA1nHhNLQzA8ZxvBXuNx8DcS5UYpNnoYxsCnUIqvZo0F3wPTMa7Hv53HOJVbS/l+5bumX7d+5WLE44hxIRJB2NMCqj9ixwuE90svWCaIA6bAp959EKeWChAyA0PTOV2unGMQveCO7bfqHbcS4rJR7Ewqnw5AWhLuImg2uFQAXAVs8RGmntW4+g2hB3P79L/EJ9zGvqrxOPibiVihAOgrWQOf/EBfBcsPNBBqW9Hv6zzGqFzmoXz3B9AePgXiq6bgiv4YOB9QHS8AfpkAFMMjrWAcQA0iO9XJiQyAnos2vV7ESHOOQfWCO7Zf7F40mZFQScRKAYBaSU6vAVcTgN7xXHiUFpDTMK2dFh56912BTiDcvpkATIXzCL4g3WXTZ4jpGfjoF/oihL+fx+0yWUABLwIwtYKKIabgCzHQvi2ggBKn0McEQDaKT5cGkIOo6SuyYzEfjQB0EM5nZgAPoxe8of3sgSqCQM3jkdFLvpRvR13+7UVRuhUFSavNO6otwp88ZZ3+t4M6HLtch6OT9AG/q9cmtf//gV1JDYcnQ2zY6/YakfSrU+Pg1M45NqPt3IEtoM7WFHokyrWKkooglCMWLYjiUXMtK3g8Uzd1WL3gDe3vRRCoUEYCwGtYFxxqgA2E/jI20F5hhmQod98BHNnlxOTig1aGiDanO21yV4DygWuB8YeB6fnC9WEtiKVVKeE0ZGiXWczeJoWMIig5a9V5DA1ANoKDeDylZ9NSXxyAsiKawrQqmCv2HVf5e8aRoxfc1n7xs+khItAUvojvyWryxVcWJZksVSyZoQRA3dcAoHzax4Gj2wtu6FVKM7gMgti02jbV476oUJJs1j/AbA1mQ3Pm8eTRsoZDtR+xZKCiEKmMXTIeXHPGdhYArX8FwG4DGMEnAHIK4yvT58nWC2b73cexaZgWWaEKgU1gjNbPP7PvOYGsUSBkv3hBtmRWNzxjTk9RWktvxp6POj0vARjY9sWkFel8RWxegjIF4RjwAOnZWMPBTGjqvHmszxJOBUD3xyznL2bqROvoP3N3q84jG4C7M/PpcvMBef0cvV9k6hXv+2Yno5QfGArRbaCC0mWv2YtF3ecerNDhkNZIIsXQRv5dlTtGADJSz2gEE1EJQM//026HdIEZLC8B6A0tk0g1Ja8DuzJdphS82QBEZj5dbj7gxZN5er/IZI+67pscgE7QaDOUMyC0Wb8+gXjuR4F5J6YsaXnFhBoAGEVvUhb60jISgCQnoh/OLBgvIrL8v7DdFkEYM5dtNg97tvz5zJqzdfIBmJlPl5sP+DJP5xtW7xffnzeh7H+Z+3+RpkyWT1YxuURJYVtx6T0fCTocouQV85VkHRIGegEuEv/YKpkA/JceVmL8kv6t5/9pu62tfiPWcFQVEa0DZ9WcLJEPwMx8uvfnjT9IgZyj94t/ldeA/S9tMaGa9SNdmsIxbvVscVJ1GScoMt4UPwhAsmMZ0aXzQBsvdGRBjQz0FUpEJRAJQOq4KAnBdz+sfiPJ3bOYn8fsykyVWMfiN3BOzckS+QDMzKe7OW/88aqQzsfE5kH1fvGjeQ0wADodmVGwOeiMsUqHrGOnS4UFy9P/wAEojkEnI+IqOIJQNLgpCXhcmLAtD/D+kgQE235L93tj+YBqgTX9BiCeW/NedT4AmQ+YkU/3sbzxBymQuZhm8g1T+QbV+wWFdjKO/Te2mEFNlCb6gPF708VJ1TXHgKd91GnZpDfi1k/gM2vqU3DUnCuBmNQe3P9vw6pe229KOvB0K1k+ZS+rnrfM2AlA3JMZtah/EZKZT3drxuDz1O/yxAwu9JgJxr3lQfR+8aa8Buy/wdWQZAVl+ZzCrG3q9c/YrkmHy3IRYryAAqAkEBIlopJxNNUbER+fA/H+/+AAdP9PmS9dazicJybm7mlB8nR2dI1HvgVkOlZGPt2nM29GCamcGZjAwlQ+vvrV+8X/zGsAAUiLVPp/wd+zaTMFWw+/kAA0GQQnpCw5mDsAMIrcRB5mC/+MAffTwgfwKY2KfmCZ6ZIkUShrxXxBX4yYaV8Hzmcn13jUA8CMfDqWYeQcSkhVOl8U6uxH7xekrsg49h8oiCENgC5TUG5vKxxT8f2aRtOtcAKQ1s8soPuOVUIwpchNlEEIOyNSIrrvv3hwnckWIZPZsnbcDyzTpvg3lU8mpZQqozyfK74aj3wAKh1LgrsD5tMxiz/nkGD1sHq/YNFOxkEAcuW7oqmXlisuQOT7VV2jwi/kTgj1RkoZhBje8Z83SCAEEJZW0C3gff8tADCt4VASaWIBK0HI9q8BF5yUAMzIp8tNx5Jg9bB6v/jdDPSRns0BWIZeUitIo9IhHmhXTvzCPQddccnZ76U1V/IvC4SBCFyg26DFNg7c++Mhhb6qiCikT7WVUmr6lYn2nRKyrdZ51GMBlZIc07GUBdMjny6XCiUmpA6j94vMZbgBMFo552pu27PXAqXTyAUQcitOQjAm9xX0N9pIwIPmSCmH5QuPqER0L4kDYgp9zOUL6fYxkbZcFceyAreAF3GlV+NRDwAz8uksnT3jiILVSmpWNlhMze+k94vMZfgGAPJeHDjpCrgM01Tdry9OzvmYAzAqLVWIwEShwzbRwwSEn+MqP6bQK5tZlWyhjCCCsC19Xv7gOnBRbgp7cu/5AOyVjqVMmA75dJZ9nHF0yohWNlhMxKnS+0XmMtwAmFq4imnYbrEqNJPc+9kfd62RKh0On8qV9hXZ9askEPgAfI56ziocUgVbzGT28lEtRMoKtg7lBHtznfZNA+CQ+XQWM8k4uglWK/NLYKzS+8U9GReXD0g/Tyvh4Ne17Yb4Zbr6g6y7/aNWcoPpjKRTsJIags5IJwkEAv6en05S6GUBfRWsUExZyVZVQCQwrgN7Wfdd41GPBczIp8ODeXfTSbBa6YYxlY8/p3q/udc3C+jTbtvqt2oadnB2m4oNgMn0W0p+hYWHWbwg9yU/0Kb9EIy+5y2hiCit4UgKyTeAkN8Valk4Le/ldlONRz4AWWBRM6fdIPfHstw/G+SE5rMnVQ/kA5AkLHS0ak7V7reXfhgACaBqDtD3e/nmc5k9kA/A80JReq+U38zGVp3ObJo/BvAOD3dtwiWar9zEHsgHIGlFubqSx7+Jja36anLLcDvvgwA+NDpDfILv+qlzuXwAXuSjrkKemlO2e3U1uWUYnL8dwB/5e2apca9LNv+vsQfyAUheX4VguB+mzIsaG9ntqxhF4Xbe3QD+n7/uHLAW9wQ1tblMRQ/UA0CaHC7plXEh+q4T0OWcfhleYTSHBK0EH/mi+fcRuKQn4I6fWpeoB4AevCz3HOOm9yb3F5mBlZBNclYCj1aRfyfrbgPCTR6AzK+vD4CyglX7jpmN7HY66d1E0ctdIrEEE4wEIMlam+Pk7YF6AMj7EwAVbU82vTerCwhAXopJN9zVI+AYrOeULLZgErY2x8nZA/kAJGWr0naUWdFpy2cT+oCWjpdjLFxE5UzYIBBpEUX5nLnlvAktb76SPVAfAOUHpiAMm96bsVtCAMaKALICMyxDq6cXfycA+b/mOLl6oF4AiqBRIEzBp7/X2Af0+fi1XIioMIlAI+AIPIGPmeROWV3j1Zuvyu2B+gHoFfZiDS2lC0LiY52WUADkQoTTMH1BFSYRdHoRfKSu5v9qrizMHYPT+vx6ARhSuDcAzzmDo5ZGHT1PAKYMwQxME2jiSo/gEwBrrq+u41ZOy++oD4BaCcsXTPiSI3ey8s4KGoG8QwCMFM+0ggQhLR0BF19SXuD/ayakz7uR0/TsMcxg3SjfqWNA0hsrga/ojaq/8WPcC+YIk4Ke4CMSuB2XVht1Oj8zIfXlU8BtU8DhmYRXWdfrdF1fgr3+S8At48CD04DVjXQSDO70PTUnaJ5uOCwsIIFHSSFy1pKPWCDsZxCpw8UVgKSPxLXM937OzxxAljzcPAbcswU4Qh4V3UN8mKoeKm/bu78IfKJQa8VD48CylHQiL3O3/qg5Rf30BKACMtJXjXKQcfBSK8Dfqc3KVCwuN2VFGRnm/yKZtq4Re5ifyQQgM2A+BeB3GHaZBo5MAIue0l7Kt3cC4xhw+5eL7TuCkJk1jBtyerbUfYG5ExjZ/pqrxE5fAOrOq5SmowVIrRp1IyT2R6+fg0bgVYG4CsyZe2UsaiOGKXr4Sfp9k8CxCYAFSKyvXeY1o1BxQux91yMtfsHPutgnnyUuUvhc0ZsgUXib+nVkq6+ZKaABIHsgVZnuwD9sVo66rrR4ImdhLGSQ8zPL/JgBQxeU1ouWkO9PTgDzbgmXxrzMkatl3keivfG5x4r4IRcz5BfkO5vEZ0kgpIfBZ8yKjlL17syy0tMNcOn9dl4Fy6dLFabj1Mpvow9Ify+I4Nlo9Xt+ZqU9VdJpqZh4QDDyxUyYOYJwHDg+DhgI/WUVZl7aSEt93+GO9Ia2iuZKOfA7lhp9JpvAVy61w2mOwO5hmCgMHC1H9O24gu6UD9jP+ZmbtLRaSsei9SL4XDPbAEh/kGQ/pSUcc0lbApFWb67lQUhpVnLBsoKqqZclFMmUtrxPcwxl3X7vOCAtYLSCcugFQmqhdssH7HU+RznjiOlYXA8wqkOfkItTAom+oKygca4ES8jY+N3z7fSG4hfUtp3ihUHruVSsFy1iRvNP+1N7A5BdJACmVpAgZPhGOyCigEjlPLudn7kvFtOxuB4g6OjD8UWLRkCZFRwrLCEXJQQhp2K+37lQeBCRX1A7KPQto1prFEmSYn2mB9EAsO+kYfk8KQhZF8yjVz5gp/MztyOUjiW9bCUhEBhKRCCgSis45uQ/PhX/xfFWMgOnWu2gxB0TF/o0kEZ/kCDM1Ts+3RHYnwVUL6XhDFrAswfIB6w6P1MrTulY0sum1VICglKwCEACqvQFCUK3gHcsFQCM/ILayqP1k9JshVqrncMalOYYvgcGAyCvIwuod8YBJQmZpmGJeyRwkGw4n8jJOJQNw3idLFhMRNB0SgASTJyKoy/4ieXCeFfJBUeV2SoAclFyR0bbm1OHTUiN0/DTAwD7zQeM52dqj8VsGEkVE2jKetG7AEhQ0frJAv6RC0trC1skl+IWlNinGLbSaZg7Mc0xfA8MbgF1LQV1z08A2G8+oM7PVF9Ms2GUE0gQyp+Lwu2yagLgR9ZaYpkSypQ6a6Q2DCqzpkvietXIFdoZfuieGmcOD0DeP0HEbBhNwYPmA/L8zJQsATAKnguEqS+XTqkE4YfWWwCUFZTksYAYwZfIBeN9Tw0cjOwu8gDIZqsoSSvhEeQDiiGYFoyWiSDRypWgi69UP5sc5fIcquSCNeXqe2X9ZAHfM7Khe2pcOB+AT41+aO5iRD3QAHBEHd9ctuiBBoANEkbaAw0AR9r9zcUbADYYGGkPNAAcafc3F28A2GBgpD3QAHCk3d9cvAFgg4GR9kADwJF2f3PxBoANBkbaAw0AR9r9zcUbADYYGGkPNAAcafc3F28A2GBgpD3QAHCk3d9cfOxqYJ2au9RdPtdp/khoEOlglDYT39V1PzQFXLsMXAlgt9PCxJKPbufyf8/KHIPfBPAZABf79Xc5XQ0ZQ1Q7360NbxoHrlsDvs5ZRsgo0une06by6X1mZvtP99PNAp4F4LsBXA5gjw8EGTeqaGF4QhzQF80CX7cAvGIdeDYAfhdZ2sTKUcVrpE7nd31N5gj8e2dIo2osk7NZpMdK0Z19tv+bJ4F9K8D1ACj8yfNSikHeg+5Z969m57Y/8/ZP+dPLKZhP/rcA+AYAF7g1oRUhEMUzFMt6eSJfX78b2DkPfM0i8GIAX+uWlAMppreUUErn8p2gzTl+2flg/sDbTkvIOik+CP20//mzwAXzwDcCuNTPJeFXpEpM6QEjIHm/zTF8D7T5gATYNQCe69aAloRTGulfBESBSYNyxR5g/Bhw7hKwZwl4vk9LnM5JmsBzUyDGAX3B8G23Mz/g9BuUa/0IiutfMkj7zwKmngAuXSvOpUvAWYBtF4BTnspIj/O8zPaf7qdvWITw6eZA0JLQEhKEGgxZhUj/dz3NzSKwbR44exnYvVKcy+mM5Km0JhxInUtrGkmzCPicg3W5LMGkQiZZTm9xS9Z3+4m2o8C5c4X15pTKW2Lb+fCx7WLtjYxzqiql29Icw/dA5SqYf6RTTilg+lYCIXmICKQ4IK9wxfSJY8AZK8CuFWDnanEua9ZTAMsaCog3Dt92O/MvnRGBtGwkqKRmMEkqCaa+2k+0LQDTh4rP88UHj74kF1WaATo9QHQ7mmP4HugYhtEKj4PB6ZQ+FS0hQahpldPya1kXTOqNY8DscgG+HavAttUCvBxInitrkgL4lcO33c7spBdM3kAuSnq2nx9gQfAh4JyVwvrxwel2z3p4aMlzH6DM2z/lT+8aB+Q/OT4EEqckWQSBkGD6EQKQnDCLwBSnYgcf32fXioGUFawC4esyu7CXXnDP9tOCsyD4KLB1rmgvX7zfbu2WG/Jtme0/3U/vKxBNAMoi0KcjkATCN3HOEr3UAjDrwOP71rXixYEkeKMFlSX8ocwR6KUXTJ7AaNE2tF8WfA4Ye7Kw1mwvX/yZn+eKnvcrfzC6IK/ObP/pfnpfAGQnySoISBqUXyAASS1AK0JfagWYcRDOrAF66TxZQU7jBOEbM0egH71gcgXSFZAV54NQtj9YcNIpbONCyh8Ygi8CVospApDuB63g92W2/3Q/vW8AsqM4gLIKBBIH8bcJwMCNMX68BTqBb8s6sGWtsIA6jwDk662ZI9CvXjA5A6NVa2t/IAicnC/aGV+8T74IQPm/AmGuBc+8/VP+9IEAyLslAKMV/LgAyIUInfnjwPQqMOOgI/DstQ5Mr7UAqMF8V2YXDqoXXNl+EQQ6N9v29aKdesUpWJZbAPyPme0/3U8fGIDssDid/pUASCvCaXgJmFguAEfgEXT27gDkuwaUg/nbmSMwjF7whvbLhSDL5TwwvdRqo9oqHzACkCB8U2b7T/fThwIgO01T1IMCoAZxGRhbKoAXQUcQTjkI+a4B5e5FzjGsXvCG9gdqrLGFYrpVG/UuHzBOw2/LaXxzbh43DKeoJwlAHqLndSs4udoCoIBHQE45EPk3DuitmYOQoxdctp8+rFwIWsGFYiFFoLGNchcEQC6e+OJC5J2Z7T/dTx/aApYdJ37AyJK/DIwvFxYvWr0IwEn/H1Opco5sveDUhSAAF4HJpQJkWixp6k2n4IYfMGf0amDHev2I8+l4/UbvNw8Eozw72wJePOJ8und7EkKj9ztKGA1/7WwATo44n45pWI3e7/AAGPWZ2QBkYHCU+XTMfGGQmYIxjd7vqOE0+PXzATjifDrKtTZ6v4MP/MlyRj4AR5xPF+VaqZLJF1UzKdPV6P2eLDDr3I58AI44n07ZMARbo/d78gMubWE+AEecT8e9YOn2Uheu0fs9tUCYD8AR59MpG6bR+z21gKfW1gNAz4geRT5dTEZo9H5PPRDmAzBmRM8BJzqfLiYjSKKr0fs9dYBYDwBHmE9XtRfMsIz04aQZ1+j9npygrA+Akqs8wfl0BCCTWRq935MTYL1aVQ8Ao1zlAnAi8+kEQGZTNXq/vYb75Pt/fQAcUT5dBGCj93vyAaxXi+oDoFLyT3A+3Rcavd9eY3xS/z8fgCQX/LPR3SOzkon55jg1eyAfgD8M4NcAPD6aDmBtB1e4NMDNcer1QD4AbwbwxwDe4UvRE9wHZG1gNSXDLlwLNcep1QP5APxzzwj9IIAPnXhT5ORc5EYCA9HNcWr1QD4AmRH6FQBMTSZZH98ZmD5Bh5g1FopiNns1x6nTA/kAvAfAEwDudnI+EvQxPfkEzYfaCXRSBluQMB7YHKdGD+QDsBNBH/9+AkAobqTADGK7Inw1x8nfA/kA7EXQt8kgrGAGMfBxZ5Cv5ji5eyAfgL0I+r68uR0QmUFoBQU8vfNvzXHy9kA9AORoMw7CdGQCjoUZDwL4kv/+8OZ1gJhBIjGDgMh3vTavBc035/RAPgD7JegjODfhiMwgoqeJwNPPTaB6Ezq/hq+sB4AcXeXEP+ZhGVo9vRimIQD5v5oPAZCupgDI9wg8/qz/1Xz55usyeyAfgMMQ9GU2Op4eAchpOIJQQEz/VuPlm6/K7IH6AMjgGzdl6QtyX5jWjpQFevF3lq3xf6yhrOlIAUgQCojR8gmE+l9Nl2++JrMH6gEgR5UA5KYsc+AZmCbQCDi+IvgEQMob1XBEAHIajgBMLV+0kCdws6aGu3zqfkV9AGTwjftg3JRVVRAtHQEXX/wbAcoXP5d5CID8GoJKvqDAloKOoIz/y7x8c3pmD4zhaqwjRzCYyQg5gr2ZgsFTLweWr8XQgsXjbwLWrnNtMlKgNoLBmZAa7PTCAuYIBlMvlWQswwr2UlUw45jdDSx8HbD+Ctd+HVCwePKbgJV9aASDM8Yg59TWFDysYPBtmYK91IbNOHaPA/M7gUXKXA4hWDz79cA8+W0aweCMURj+1HYfcBjBYO54MMY3tGDv8I3nmWSHOzYOLJ0LLPGXAQWLz3oB8MQUsEa16kYwOG8whjh74yJkUMFgbsNlCfYO0epwissVY34bsHw2sEIRkAEEi/dcU0SP5qhF1ggG5w3GEGdXr4L5134Fg4kAjuDQgr1DtDqcUmZETwArZwAru4BVqsv0KVh8/o3F4v0QXZBGMDhvMIY4u3MYhv95Zh+Cu1xBcxuOU/HfeDIq5cv7FuwdotXhlCBXjOXZAnyrO4BV6in0IVh8wStLuWCsUAyvEQzOG5ABz+4eB+R/ewnu/kOP/3G/l4kJTERlljQtIot2e53/IwO2OPl4FLtcnCqAp9cahT56CBZf+LpSLhhz1N5qBIPzBmTAs/sLRHcTDKbiNHdBGGymOC/3hglEvgjAnoK9A7Y4+XgiV4zVWYDAs/etxaubYPFFP1QkLtCIP8neaASD8wZkwLP7AyC/tJNg8L/xLNBu+YBdBXsHbHEFAINcMVamgdWZAoRrfPdXm8KitLdmgYveWAq+2y7iMqfuRjA4b1AGOLt/APJLqwSD3+y5T1yI0AoSbAxMMzGV1o8/My2ro2DvAK2t+GgiV4zj4+3AIwDXtwBrVJeuECze+9aW4Dut4PxkIhYsdetGMDhvoDqcPRgA+SWp4O4veQ5Uv/mAGwR78+6rQq4Yq9PAOi2fA4/vBkKudKVU7VZw77uKvWFuZbtcMNb5v0YwOG9g+jx7cADyi6Pg7gccgIxlcA5TKhaD01yYKBmVFpBZMfx/m2Bvny3t8LGqoqTliZbVI+gMgHwnMAnCIFi897cLAAZ6QyzFzzSCwXkD1OPs4QDIL5XgLmk5JHk/SD5gKdibd38VcsVYGmuBTaAzEHLHgyCcaokB7/1IkUET5IKxwF5pBIPzBqbPs4cHIC/AaeqvPL9pmHxAE+zts6VdLCD/lcgVY3UyWD0Bj1ZwqgCggXA7sPfWAoAJvaEtZBrB4Lyx6efsPADyCtmCvf00s/NnOsgVY3m8BTRZPZuGBUACdArY+5lWDqGmYbIrLHEx0ggG5w1OH2fnA7CPizQfaXqgUw80AGywMdIeaAA40u5vLt4AsMHASHugAeBIu7+5eAPABgMj7YEGgCPt/ubiDQAbDIy0BxoAjrT7m4s3AGwwMNIeaAA40u5vLt4AsMHASHugAeBIu7+5eAPABgMj7YEGgCPt/ubiDQAbDIy0B8ZYNMbkX+ZekpuIiOQrPar+xs889HJg6jZg5jAwvVZ8B+ll9PlO5/Fc/o+ECjnHfi8zYfkvM5ulmp4qJXVqx5deD4zfAkw/CGxdAZgoHfuh131QkaI5hu8Bs4Ds8B0AWLnIRGCBsFfn87JffDMwdjOw5R5g8giwZa34jnQQUwDo99wBfJ4TM7COiNdlaj2rA/jeV/vfDeATAP4UGH8I2Lrc6gc+SHqY4oMZ74VSKM0xfA+UUzB/oBUUCKMl6zSQ/PsXqZD5KQC/A0w/DEwcAcYXgYnVwppwADuBkefnCim90FmBWXwnK87Uen53BI8sbuwqaz9p5UgnQhBS+ZN1zE8Ak0utviCwq8DI8/nx5hi+Bzb4gJzKZE1SEFZZgS9/2pWR/gTAJ4HJQ8DEMWB8ARhfBsaWCwDquwQKvvNgHXvOcYVbPFJPkw+dDxC/W1Y4tWDpw/Rlgo4lo1T4/KxTihDNpJwj3/UiMLXemprjffC7eWpzDN8DlYsQDiKtVxzEqoHkyX9HRizW+nIgaQnvAiaeBCbmC0s4tgSMu2rMePAR9X252jXklaTFU108K0MHav/nvJ6ZxVVk9OI7GR2IZoGQNc/HgbHgIwqILIVujuF7oOMqWFawCoRxkfEIB5CWgkREBCNf9wMTc8A4QciBWyoGz16rwNgaML5eWKpctYZL3N+TWLX0gvtuP0HHk2n16JDyxXmVhfU0qywbJbr5GSuXKxA/sV5Y9UYWdnjwyS3qKKgarWA69Wg6fjQOIK0HadnIjPVFB+AiME4AuiUkCFnESyCSkmAuU7Cjm15wX+2X2ifBRn9A8mKcW2UFjULVQcgVDl80u40SYh763FfvquhLCxitoBYUsoJfjXKttByMq9CKcHn4sPuCbgXNJwyWkECcz5Q376UX3LNncZyQAAADEklEQVT9fFgIJs6lBBwtn3Tt6FpIz4RWnuQxPh2XIGzm4CwQ9hWIFgBTK0gQHiIAJddKq0ELQh+KL1qUR4MvSEsoENIKrgALHNiMox+94K7tl9qnnMio8MSf6SNwGpYVjCDk/Ju7isq496fCqX0BkDeqlWwKwic1gAQSpzGREnFgREz01eALLvvq2Kfi45m6cf3qBXdsfxRbJMho8dimqOhEK8cXQRr9QVpvPoDNMXQP9A3ACELFxPh+jACkP0fLIKFCCRRqKuPUdqjlC9o07JZwKVNHeBC94DQcZO0XAAkmgotAk9QYrR9f/BvByYfMSATDVMzwTXMM3QMDAVAgVHCZ7/MaQK4QZUHiNCbBQlqUw74YCb7gcmYkelC9YFlwvVv7RRAorTuBkECU9asCID9/x9B935zYzyKkqpfiNHxcA0gLQgvBAaPVkCqm3h2AtC5m/RyEqzw/4xhGL3hD++MmslgqCbgUfLKAcRrmTlBzDN0DA1tAXUlWcDm1IOIIJAjlT/Fd05lbFQFwjdtgGcewesFt7Rc/Gx8iWjUCjGCT1YvWT1MwgUqrf3NG45tTbcu0aximWx9xENcEQHGbcYAEwtSXSqY0gnCdgeuMI0cvuGx/FUGgFhwEYrR80QckWN+X0fjm1DwAWv8RgJFilJZBznz0pQg+AZAAlVWh1GvGka0XzB0cCQi30aSGVa9AF62fLOB7MhrfnJoPwPER59Px+o3e76mL5Kwp2G57xPl0kxc3er+nLvyKtLmhfUC78RHn081ONnq/pzcAR5xPR9mRRu/31IVgvgUccT4dNaobvd/TGYAjzqejumqj93s6A3DE+XRUg2VSCjdaGr3fUw+I+VPwiPPpqJjO8J1Nw43e7ymHwHoAKMFd7QErAeEE5NNJMb3R+z3lsGcNzgfgiPPpomJ6o/d76oGwPgCOKJ8uKqY3er+nKwBHmE+noqRG7/fUA199U/AI8+kEwEbv93QHoEhZTnA+nYqSGr3fBoAtaiqBUImdm5hPJwA2er+nKwBHnE+X1gUzSbnR+z11wPj/AeCpPDD3t7rvAAAAAElFTkSuQmCC",mx="uniform sampler2D weightMap;varying vec2 vOffset0;varying vec2 vOffset1;void movec(const in bvec2 c,inout vec2 variable,const in vec2 value){if(c.x){variable.x=value.x;}if(c.y){variable.y=value.y;}}void movec(const in bvec4 c,inout vec4 variable,const in vec4 value){movec(c.xy,variable.xy,value.xy);movec(c.zw,variable.zw,value.zw);}void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){vec4 a;a.x=texture2D(weightMap,vOffset0).a;a.y=texture2D(weightMap,vOffset1).g;a.wz=texture2D(weightMap,uv).rb;vec4 color=inputColor;if(dot(a,vec4(1.0))>=1e-5){bool h=max(a.x,a.z)>max(a.y,a.w);vec4 blendingOffset=vec4(0.0,a.y,0.0,a.w);vec2 blendingWeight=a.yw;movec(bvec4(h),blendingOffset,vec4(a.x,0.0,a.z,0.0));movec(bvec2(h),blendingWeight,a.xz);blendingWeight/=dot(blendingWeight,vec2(1.0));vec4 blendingCoord=blendingOffset*vec4(texelSize,-texelSize)+uv.xyxy;color=blendingWeight.x*texture2D(inputBuffer,blendingCoord.xy);color+=blendingWeight.y*texture2D(inputBuffer,blendingCoord.zw);}outputColor=color;}",gx="varying vec2 vOffset0;varying vec2 vOffset1;void mainSupport(const in vec2 uv){vOffset0=uv+texelSize*vec2(1.0,0.0);vOffset1=uv+texelSize*vec2(0.0,1.0);}",vx=class extends nr{constructor({blendFunction:n=it.SRC,preset:e=Ns.MEDIUM,edgeDetectionMode:t=Mu.COLOR,predicationMode:i=lx.DISABLED}={}){super("SMAAEffect",mx,{vertexShader:gx,blendFunction:n,attributes:Gn.CONVOLUTION|Gn.DEPTH,uniforms:new Map([["weightMap",new be(null)]])});let s,r;arguments.length>1&&(s=arguments[0],r=arguments[1],arguments.length>2&&(e=arguments[2]),arguments.length>3&&(t=arguments[3])),this.renderTargetEdges=new bt(1,1,{depthBuffer:!1}),this.renderTargetEdges.texture.name="SMAA.Edges",this.renderTargetWeights=this.renderTargetEdges.clone(),this.renderTargetWeights.texture.name="SMAA.Weights",this.uniforms.get("weightMap").value=this.renderTargetWeights.texture,this.clearPass=new il(!0,!1,!1),this.clearPass.overrideClearColor=new ze(0),this.clearPass.overrideClearAlpha=1,this.edgeDetectionPass=new Sc(new hx),this.edgeDetectionMaterial.edgeDetectionMode=t,this.edgeDetectionMaterial.predicationMode=i,this.weightsPass=new Sc(new px);const a=new yg;a.onLoad=()=>{const o=new Ft(s);o.name="SMAA.Search",o.magFilter=Xt,o.minFilter=Xt,o.generateMipmaps=!1,o.needsUpdate=!0,o.flipY=!0,this.weightsMaterial.searchTexture=o;const l=new Ft(r);l.name="SMAA.Area",l.magFilter=At,l.minFilter=At,l.generateMipmaps=!1,l.needsUpdate=!0,l.flipY=!1,this.weightsMaterial.areaTexture=l,this.dispatchEvent({type:"load"})},a.itemStart("search"),a.itemStart("area"),s!==void 0&&r!==void 0?(a.itemEnd("search"),a.itemEnd("area")):typeof Image<"u"&&(s=new Image,r=new Image,s.addEventListener("load",()=>a.itemEnd("search")),r.addEventListener("load",()=>a.itemEnd("area")),s.src=_c,r.src=Tc),this.applyPreset(e)}get edgesTexture(){return this.renderTargetEdges.texture}getEdgesTexture(){return this.edgesTexture}get weightsTexture(){return this.renderTargetWeights.texture}getWeightsTexture(){return this.weightsTexture}get edgeDetectionMaterial(){return this.edgeDetectionPass.fullscreenMaterial}get colorEdgesMaterial(){return this.edgeDetectionMaterial}getEdgeDetectionMaterial(){return this.edgeDetectionMaterial}get weightsMaterial(){return this.weightsPass.fullscreenMaterial}getWeightsMaterial(){return this.weightsMaterial}setEdgeDetectionThreshold(n){this.edgeDetectionMaterial.edgeDetectionThreshold=n}setOrthogonalSearchSteps(n){this.weightsMaterial.orthogonalSearchSteps=n}applyPreset(n){const e=this.edgeDetectionMaterial,t=this.weightsMaterial;switch(n){case Ns.LOW:e.edgeDetectionThreshold=.15,t.orthogonalSearchSteps=4,t.diagonalDetection=!1,t.cornerDetection=!1;break;case Ns.MEDIUM:e.edgeDetectionThreshold=.1,t.orthogonalSearchSteps=8,t.diagonalDetection=!1,t.cornerDetection=!1;break;case Ns.HIGH:e.edgeDetectionThreshold=.1,t.orthogonalSearchSteps=16,t.diagonalSearchSteps=8,t.cornerRounding=25,t.diagonalDetection=!0,t.cornerDetection=!0;break;case Ns.ULTRA:e.edgeDetectionThreshold=.05,t.orthogonalSearchSteps=32,t.diagonalSearchSteps=16,t.cornerRounding=25,t.diagonalDetection=!0,t.cornerDetection=!0;break}}setDepthTexture(n,e=Vi){this.edgeDetectionMaterial.depthBuffer=n,this.edgeDetectionMaterial.depthPacking=e}update(n,e,t){this.clearPass.render(n,this.renderTargetEdges),this.edgeDetectionPass.render(n,e,this.renderTargetEdges),this.weightsPass.render(n,this.renderTargetEdges,this.renderTargetWeights)}setSize(n,e){this.edgeDetectionMaterial.setSize(n,e),this.weightsMaterial.setSize(n,e),this.renderTargetEdges.setSize(n,e),this.renderTargetWeights.setSize(n,e)}dispose(){const{searchTexture:n,areaTexture:e}=this.weightsMaterial;n!==null&&e!==null&&(n.dispose(),e.dispose()),super.dispose()}static get searchImageDataURL(){return _c}static get areaImageDataURL(){return Tc}},xx=`#include <packing>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
uniform lowp sampler2D luminanceBuffer0;uniform lowp sampler2D luminanceBuffer1;uniform float minLuminance;uniform float deltaTime;uniform float tau;varying vec2 vUv;void main(){float l0=unpackRGBAToFloat(texture2D(luminanceBuffer0,vUv));
#if __VERSION__ < 300
float l1=texture2DLodEXT(luminanceBuffer1,vUv,MIP_LEVEL_1X1).r;
#else
float l1=textureLod(luminanceBuffer1,vUv,MIP_LEVEL_1X1).r;
#endif
l0=max(minLuminance,l0);l1=max(minLuminance,l1);float adaptedLum=l0+(l1-l0)*(1.0-exp(-deltaTime*tau));gl_FragColor=(adaptedLum==1.0)?vec4(1.0):packFloatToRGBA(adaptedLum);}`,Mx=class extends yt{constructor(){super({name:"AdaptiveLuminanceMaterial",defines:{MIP_LEVEL_1X1:"0.0"},uniforms:{luminanceBuffer0:new be(null),luminanceBuffer1:new be(null),minLuminance:new be(.01),deltaTime:new be(0),tau:new be(1)},extensions:{shaderTextureLOD:!0},blending:Yt,toneMapped:!1,depthWrite:!1,depthTest:!1,fragmentShader:xx,vertexShader:nl})}set luminanceBuffer0(n){this.uniforms.luminanceBuffer0.value=n}setLuminanceBuffer0(n){this.uniforms.luminanceBuffer0.value=n}set luminanceBuffer1(n){this.uniforms.luminanceBuffer1.value=n}setLuminanceBuffer1(n){this.uniforms.luminanceBuffer1.value=n}set mipLevel1x1(n){this.defines.MIP_LEVEL_1X1=n.toFixed(1),this.needsUpdate=!0}setMipLevel1x1(n){this.mipLevel1x1=n}set deltaTime(n){this.uniforms.deltaTime.value=n}setDeltaTime(n){this.uniforms.deltaTime.value=n}get minLuminance(){return this.uniforms.minLuminance.value}set minLuminance(n){this.uniforms.minLuminance.value=n}getMinLuminance(){return this.uniforms.minLuminance.value}setMinLuminance(n){this.uniforms.minLuminance.value=n}get adaptationRate(){return this.uniforms.tau.value}set adaptationRate(n){this.uniforms.tau.value=n}getAdaptationRate(){return this.uniforms.tau.value}setAdaptationRate(n){this.uniforms.tau.value=n}},Ax=class extends on{constructor(n,{minLuminance:e=.01,adaptationRate:t=1}={}){super("AdaptiveLuminancePass"),this.fullscreenMaterial=new Mx,this.needsSwap=!1,this.renderTargetPrevious=new bt(1,1,{minFilter:Xt,magFilter:Xt,depthBuffer:!1}),this.renderTargetPrevious.texture.name="Luminance.Previous";const i=this.fullscreenMaterial;i.luminanceBuffer0=this.renderTargetPrevious.texture,i.luminanceBuffer1=n,i.minLuminance=e,i.adaptationRate=t,this.renderTargetAdapted=this.renderTargetPrevious.clone(),this.renderTargetAdapted.texture.name="Luminance.Adapted",this.copyPass=new vu(this.renderTargetPrevious,!1)}get texture(){return this.renderTargetAdapted.texture}getTexture(){return this.renderTargetAdapted.texture}set mipLevel1x1(n){this.fullscreenMaterial.mipLevel1x1=n}get adaptationRate(){return this.fullscreenMaterial.adaptationRate}set adaptationRate(n){this.fullscreenMaterial.adaptationRate=n}render(n,e,t,i,s){this.fullscreenMaterial.deltaTime=i,n.setRenderTarget(this.renderToScreen?null:this.renderTargetAdapted),n.render(this.scene,this.camera),this.copyPass.render(n,this.renderTargetAdapted)}},wx=`#include <tonemapping_pars_fragment>
uniform float whitePoint;
#if TONE_MAPPING_MODE == 2 || TONE_MAPPING_MODE == 3
uniform float middleGrey;
#if TONE_MAPPING_MODE == 3
uniform lowp sampler2D luminanceBuffer;
#else
uniform float averageLuminance;
#endif
vec3 Reinhard2ToneMapping(vec3 color){color*=toneMappingExposure;float l=luminance(color);
#if TONE_MAPPING_MODE == 3
float lumAvg=unpackRGBAToFloat(texture2D(luminanceBuffer,vec2(0.5)));
#else
float lumAvg=averageLuminance;
#endif
float lumScaled=(l*middleGrey)/max(lumAvg,1e-6);float lumCompressed=lumScaled*(1.0+lumScaled/(whitePoint*whitePoint));lumCompressed/=(1.0+lumScaled);return clamp(lumCompressed*color,0.0,1.0);}
#elif TONE_MAPPING_MODE == 4
#define A 0.15
#define B 0.50
#define C 0.10
#define D 0.20
#define E 0.02
#define F 0.30
vec3 Uncharted2Helper(const in vec3 x){return((x*(A*x+C*B)+D*E)/(x*(A*x+B)+D*F))-E/F;}vec3 Uncharted2ToneMapping(vec3 color){color*=toneMappingExposure;return clamp(Uncharted2Helper(color)/Uncharted2Helper(vec3(whitePoint)),0.0,1.0);}
#endif
void mainImage(const in vec4 inputColor,const in vec2 uv,out vec4 outputColor){
#if TONE_MAPPING_MODE == 2 || TONE_MAPPING_MODE == 3
outputColor=vec4(Reinhard2ToneMapping(inputColor.rgb),inputColor.a);
#elif TONE_MAPPING_MODE == 4
outputColor=vec4(Uncharted2ToneMapping(inputColor.rgb),inputColor.a);
#else
outputColor=vec4(toneMapping(inputColor.rgb),inputColor.a);
#endif
}`,yx=class extends nr{constructor({blendFunction:n=it.SRC,adaptive:e=!1,mode:t=e?an.REINHARD2_ADAPTIVE:an.AGX,resolution:i=256,maxLuminance:s=4,whitePoint:r=s,middleGrey:a=.6,minLuminance:o=.01,averageLuminance:l=1,adaptationRate:c=1}={}){super("ToneMappingEffect",wx,{blendFunction:n,uniforms:new Map([["luminanceBuffer",new be(null)],["maxLuminance",new be(s)],["whitePoint",new be(r)],["middleGrey",new be(a)],["averageLuminance",new be(l)]])}),this.renderTargetLuminance=new bt(1,1,{minFilter:$n,depthBuffer:!1}),this.renderTargetLuminance.texture.generateMipmaps=!0,this.renderTargetLuminance.texture.name="Luminance",this.luminancePass=new xu({renderTarget:this.renderTargetLuminance}),this.adaptiveLuminancePass=new Ax(this.luminancePass.texture,{minLuminance:o,adaptationRate:c}),this.uniforms.get("luminanceBuffer").value=this.adaptiveLuminancePass.texture,this.resolution=i,this.mode=t}get mode(){return Number(this.defines.get("TONE_MAPPING_MODE"))}set mode(n){if(this.mode===n)return;const t=ki.replace(/\D+/g,"")>=168?"CineonToneMapping(texel)":"OptimizedCineonToneMapping(texel)";switch(this.defines.clear(),this.defines.set("TONE_MAPPING_MODE",n.toFixed(0)),n){case an.LINEAR:this.defines.set("toneMapping(texel)","LinearToneMapping(texel)");break;case an.REINHARD:this.defines.set("toneMapping(texel)","ReinhardToneMapping(texel)");break;case an.CINEON:case an.OPTIMIZED_CINEON:this.defines.set("toneMapping(texel)",t);break;case an.ACES_FILMIC:this.defines.set("toneMapping(texel)","ACESFilmicToneMapping(texel)");break;case an.AGX:this.defines.set("toneMapping(texel)","AgXToneMapping(texel)");break;case an.NEUTRAL:this.defines.set("toneMapping(texel)","NeutralToneMapping(texel)");break;default:this.defines.set("toneMapping(texel)","texel");break}this.adaptiveLuminancePass.enabled=n===an.REINHARD2_ADAPTIVE,this.setChanged()}getMode(){return this.mode}setMode(n){this.mode=n}get whitePoint(){return this.uniforms.get("whitePoint").value}set whitePoint(n){this.uniforms.get("whitePoint").value=n}get middleGrey(){return this.uniforms.get("middleGrey").value}set middleGrey(n){this.uniforms.get("middleGrey").value=n}get averageLuminance(){return this.uniforms.get("averageLuminance").value}set averageLuminance(n){this.uniforms.get("averageLuminance").value=n}get adaptiveLuminanceMaterial(){return this.adaptiveLuminancePass.fullscreenMaterial}getAdaptiveLuminanceMaterial(){return this.adaptiveLuminanceMaterial}get resolution(){return this.luminancePass.resolution.width}set resolution(n){const e=Math.max(0,Math.ceil(Math.log2(n))),t=Math.pow(2,e);this.luminancePass.resolution.setPreferredSize(t,t),this.adaptiveLuminanceMaterial.mipLevel1x1=e}getResolution(){return this.resolution}setResolution(n){this.resolution=n}get adaptive(){return this.mode===an.REINHARD2_ADAPTIVE}set adaptive(n){this.mode=n?an.REINHARD2_ADAPTIVE:an.REINHARD2}get adaptationRate(){return this.adaptiveLuminanceMaterial.adaptationRate}set adaptationRate(n){this.adaptiveLuminanceMaterial.adaptationRate=n}get distinction(){return console.warn(this.name,"distinction was removed."),1}set distinction(n){console.warn(this.name,"distinction was removed.")}update(n,e,t){this.adaptiveLuminancePass.enabled&&(this.luminancePass.render(n,e),this.adaptiveLuminancePass.render(n,null,null,t))}initialize(n,e,t){this.adaptiveLuminancePass.initialize(n,e,t)}},Sx=`#include <common>
#include <packing>
#include <dithering_pars_fragment>
#define packFloatToRGBA(v) packDepthToRGBA(v)
#define unpackRGBAToFloat(v) unpackRGBAToDepth(v)
#ifdef FRAMEBUFFER_PRECISION_HIGH
uniform mediump sampler2D inputBuffer;
#else
uniform lowp sampler2D inputBuffer;
#endif
#if DEPTH_PACKING == 3201
uniform lowp sampler2D depthBuffer;
#elif defined(GL_FRAGMENT_PRECISION_HIGH)
uniform highp sampler2D depthBuffer;
#else
uniform mediump sampler2D depthBuffer;
#endif
uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;vec4 sRGBToLinear(const in vec4 value){return vec4(mix(pow(value.rgb*0.9478672986+vec3(0.0521327014),vec3(2.4)),value.rgb*0.0773993808,vec3(lessThanEqual(value.rgb,vec3(0.04045)))),value.a);}float readDepth(const in vec2 uv){
#if DEPTH_PACKING == 3201
float depth=unpackRGBAToDepth(texture2D(depthBuffer,uv));
#else
float depth=texture2D(depthBuffer,uv).r;
#endif
#if defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(LOG_DEPTH)
float d=pow(2.0,depth*log2(cameraFar+1.0))-1.0;float a=cameraFar/(cameraFar-cameraNear);float b=cameraFar*cameraNear/(cameraNear-cameraFar);depth=a+b/d;
#elif defined(USE_REVERSED_DEPTH_BUFFER)
depth=1.0-depth;
#endif
return depth;}float getViewZ(const in float depth){
#ifdef PERSPECTIVE_CAMERA
return perspectiveDepthToViewZ(depth,cameraNear,cameraFar);
#else
return orthographicDepthToViewZ(depth,cameraNear,cameraFar);
#endif
}vec3 RGBToHCV(const in vec3 RGB){vec4 P=mix(vec4(RGB.bg,-1.0,2.0/3.0),vec4(RGB.gb,0.0,-1.0/3.0),step(RGB.b,RGB.g));vec4 Q=mix(vec4(P.xyw,RGB.r),vec4(RGB.r,P.yzx),step(P.x,RGB.r));float C=Q.x-min(Q.w,Q.y);float H=abs((Q.w-Q.y)/(6.0*C+EPSILON)+Q.z);return vec3(H,C,Q.x);}vec3 RGBToHSL(const in vec3 RGB){vec3 HCV=RGBToHCV(RGB);float L=HCV.z-HCV.y*0.5;float S=HCV.y/(1.0-abs(L*2.0-1.0)+EPSILON);return vec3(HCV.x,S,L);}vec3 HueToRGB(const in float H){float R=abs(H*6.0-3.0)-1.0;float G=2.0-abs(H*6.0-2.0);float B=2.0-abs(H*6.0-4.0);return clamp(vec3(R,G,B),0.0,1.0);}vec3 HSLToRGB(const in vec3 HSL){vec3 RGB=HueToRGB(HSL.x);float C=(1.0-abs(2.0*HSL.z-1.0))*HSL.y;return(RGB-0.5)*C+HSL.z;}FRAGMENT_HEAD void main(){FRAGMENT_MAIN_UV vec4 color0=texture2D(inputBuffer,UV);vec4 color1=vec4(0.0);FRAGMENT_MAIN_IMAGE color0.a=clamp(color0.a,0.0,1.0);gl_FragColor=color0;
#ifdef ENCODE_OUTPUT
#include <colorspace_fragment>
#endif
#include <dithering_fragment>
}`,_x="uniform vec2 resolution;uniform vec2 texelSize;uniform float cameraNear;uniform float cameraFar;uniform float aspect;uniform float time;varying vec2 vUv;VERTEX_HEAD void main(){vUv=position.xy*0.5+0.5;VERTEX_MAIN_SUPPORT gl_Position=vec4(position.xy,1.0,1.0);}",Tx=class extends yt{constructor(n,e,t,i,s=!1){super({name:"EffectMaterial",defines:{THREE_REVISION:ki.replace(/\D+/g,""),DEPTH_PACKING:"0",ENCODE_OUTPUT:"1"},uniforms:{inputBuffer:new be(null),depthBuffer:new be(null),resolution:new be(new me),texelSize:new be(new me),cameraNear:new be(.3),cameraFar:new be(1e3),aspect:new be(1),time:new be(0)},blending:Yt,toneMapped:!1,depthWrite:!1,depthTest:!1,dithering:s}),n&&this.setShaderParts(n),e&&this.setDefines(e),t&&this.setUniforms(t),this.copyCameraSettings(i)}set inputBuffer(n){this.uniforms.inputBuffer.value=n}setInputBuffer(n){this.uniforms.inputBuffer.value=n}get depthBuffer(){return this.uniforms.depthBuffer.value}set depthBuffer(n){this.uniforms.depthBuffer.value=n}get depthPacking(){return Number(this.defines.DEPTH_PACKING)}set depthPacking(n){this.defines.DEPTH_PACKING=n.toFixed(0),this.needsUpdate=!0}setDepthBuffer(n,e=Vi){this.depthBuffer=n,this.depthPacking=e}setShaderData(n){this.setShaderParts(n.shaderParts),this.setDefines(n.defines),this.setUniforms(n.uniforms),this.setExtensions(n.extensions)}setShaderParts(n){return this.fragmentShader=Sx.replace(ut.FRAGMENT_HEAD,n.get(ut.FRAGMENT_HEAD)||"").replace(ut.FRAGMENT_MAIN_UV,n.get(ut.FRAGMENT_MAIN_UV)||"").replace(ut.FRAGMENT_MAIN_IMAGE,n.get(ut.FRAGMENT_MAIN_IMAGE)||""),this.vertexShader=_x.replace(ut.VERTEX_HEAD,n.get(ut.VERTEX_HEAD)||"").replace(ut.VERTEX_MAIN_SUPPORT,n.get(ut.VERTEX_MAIN_SUPPORT)||""),this.needsUpdate=!0,this}setDefines(n){for(const e of n.entries())this.defines[e[0]]=e[1];return this.needsUpdate=!0,this}setUniforms(n){for(const e of n.entries())this.uniforms[e[0]]=e[1];return this}setExtensions(n){this.extensions={};for(const e of n)this.extensions[e]=!0;return this}get encodeOutput(){return this.defines.ENCODE_OUTPUT!==void 0}set encodeOutput(n){this.encodeOutput!==n&&(n?this.defines.ENCODE_OUTPUT="1":delete this.defines.ENCODE_OUTPUT,this.needsUpdate=!0)}isOutputEncodingEnabled(n){return this.encodeOutput}setOutputEncodingEnabled(n){this.encodeOutput=n}get time(){return this.uniforms.time.value}set time(n){this.uniforms.time.value=n}setDeltaTime(n){this.uniforms.time.value+=n}adoptCameraSettings(n){this.copyCameraSettings(n)}copyCameraSettings(n){n&&(this.uniforms.cameraNear.value=n.near,this.uniforms.cameraFar.value=n.far,n instanceof jt?this.defines.PERSPECTIVE_CAMERA="1":delete this.defines.PERSPECTIVE_CAMERA,this.needsUpdate=!0)}setSize(n,e){const t=this.uniforms;t.resolution.value.set(n,e),t.texelSize.value.set(1/n,1/e),t.aspect.value=n/e}static get Section(){return ut}};function Ec(n,e,t){for(const i of e){const s="$1"+n+i.charAt(0).toUpperCase()+i.slice(1),r=new RegExp("([^\\.])(\\b"+i+"\\b)","g");for(const a of t.entries())a[1]!==null&&t.set(a[0],a[1].replace(r,s))}}function Ex(n,e,t){let i=e.getFragmentShader(),s=e.getVertexShader();const r=i!==void 0&&/mainImage/.test(i),a=i!==void 0&&/mainUv/.test(i);if(t.attributes|=e.getAttributes(),i===void 0)throw new Error(`Missing fragment shader (${e.name})`);if(a&&(t.attributes&Gn.CONVOLUTION)!==0)throw new Error(`Effects that transform UVs are incompatible with convolution effects (${e.name})`);if(!r&&!a)throw new Error(`Could not find mainImage or mainUv function (${e.name})`);{const o=/\w+\s+(\w+)\([\w\s,]*\)\s*{/g,l=t.shaderParts;let c=l.get(ut.FRAGMENT_HEAD)||"",h=l.get(ut.FRAGMENT_MAIN_UV)||"",u=l.get(ut.FRAGMENT_MAIN_IMAGE)||"",d=l.get(ut.VERTEX_HEAD)||"",p=l.get(ut.VERTEX_MAIN_SUPPORT)||"";const m=new Set,x=new Set;if(a&&(h+=`	${n}MainUv(UV);
`,t.uvTransformation=!0),s!==null&&/mainSupport/.test(s)){const A=/mainSupport *\([\w\s]*?uv\s*?\)/.test(s);p+=`	${n}MainSupport(`,p+=A?`vUv);
`:`);
`;for(const M of s.matchAll(/(?:varying\s+\w+\s+([\S\s]*?);)/g))for(const v of M[1].split(/\s*,\s*/))t.varyings.add(v),m.add(v),x.add(v);for(const M of s.matchAll(o))x.add(M[1])}for(const A of i.matchAll(o))x.add(A[1]);for(const A of e.defines.keys())x.add(A.replace(/\([\w\s,]*\)/g,""));for(const A of e.uniforms.keys())x.add(A);x.delete("while"),x.delete("for"),x.delete("if"),e.uniforms.forEach((A,M)=>t.uniforms.set(n+M.charAt(0).toUpperCase()+M.slice(1),A)),e.defines.forEach((A,M)=>t.defines.set(n+M.charAt(0).toUpperCase()+M.slice(1),A));const g=new Map([["fragment",i],["vertex",s]]);Ec(n,x,t.defines),Ec(n,x,g),i=g.get("fragment"),s=g.get("vertex");const f=e.blendMode;if(t.blendModes.set(f.blendFunction,f),r){e.inputColorSpace!==null&&e.inputColorSpace!==t.colorSpace&&(u+=e.inputColorSpace===ht?`color0 = sRGBTransferOETF(color0);
	`:`color0 = sRGBToLinear(color0);
	`),e.outputColorSpace!==Fn?t.colorSpace=e.outputColorSpace:e.inputColorSpace!==null&&(t.colorSpace=e.inputColorSpace);const A=/MainImage *\([\w\s,]*?depth[\w\s,]*?\)/;u+=`${n}MainImage(color0, UV, `,(t.attributes&Gn.DEPTH)!==0&&A.test(i)&&(u+="depth, ",t.readDepth=!0),u+=`color1);
	`;const M=n+"BlendOpacity";t.uniforms.set(M,f.opacity),u+=`color0 = blend${f.blendFunction}(color0, color1, ${M});

	`,c+=`uniform float ${M};

`}if(c+=i+`
`,s!==null&&(d+=s+`
`),l.set(ut.FRAGMENT_HEAD,c),l.set(ut.FRAGMENT_MAIN_UV,h),l.set(ut.FRAGMENT_MAIN_IMAGE,u),l.set(ut.VERTEX_HEAD,d),l.set(ut.VERTEX_MAIN_SUPPORT,p),e.extensions!==null)for(const A of e.extensions)t.extensions.add(A)}}var Va=class extends on{constructor(n,...e){super("EffectPass"),this.fullscreenMaterial=new Tx(null,null,null,n),this.listener=t=>this.handleEvent(t),this.effects=[],this.setEffects(e),this.skipRendering=!1,this.minTime=1,this.maxTime=Number.POSITIVE_INFINITY,this.timeScale=1}set mainScene(n){for(const e of this.effects)e.mainScene=n}set mainCamera(n){this.fullscreenMaterial.copyCameraSettings(n);for(const e of this.effects)e.mainCamera=n}get encodeOutput(){return this.fullscreenMaterial.encodeOutput}set encodeOutput(n){this.fullscreenMaterial.encodeOutput=n}get dithering(){return this.fullscreenMaterial.dithering}set dithering(n){const e=this.fullscreenMaterial;e.dithering=n,e.needsUpdate=!0}setEffects(n){for(const e of this.effects)e.removeEventListener("change",this.listener);this.effects=n.sort((e,t)=>t.attributes-e.attributes);for(const e of this.effects)e.addEventListener("change",this.listener)}updateMaterial(){const n=new uv;let e=0;for(const a of this.effects)if(a.blendMode.blendFunction===it.DST)n.attributes|=a.getAttributes()&Gn.DEPTH;else{if((n.attributes&a.getAttributes()&Gn.CONVOLUTION)!==0)throw new Error(`Convolution effects cannot be merged (${a.name})`);Ex("e"+e++,a,n)}let t=n.shaderParts.get(ut.FRAGMENT_HEAD),i=n.shaderParts.get(ut.FRAGMENT_MAIN_IMAGE),s=n.shaderParts.get(ut.FRAGMENT_MAIN_UV);const r=/\bblend\b/g;for(const a of n.blendModes.values())t+=a.getShaderCode().replace(r,`blend${a.blendFunction}`)+`
`;(n.attributes&Gn.DEPTH)!==0?(n.readDepth&&(i=`float depth = readDepth(UV);

	`+i),this.needsDepthTexture=this.getDepthTexture()===null):this.needsDepthTexture=!1,n.colorSpace===ht&&(i+=`color0 = sRGBToLinear(color0);
	`),n.uvTransformation?(s=`vec2 transformedUv = vUv;
`+s,n.defines.set("UV","transformedUv")):n.defines.set("UV","vUv"),n.shaderParts.set(ut.FRAGMENT_HEAD,t),n.shaderParts.set(ut.FRAGMENT_MAIN_IMAGE,i),n.shaderParts.set(ut.FRAGMENT_MAIN_UV,s);for(const[a,o]of n.shaderParts)o!==null&&n.shaderParts.set(a,o.trim().replace(/^#/,`
#`));this.skipRendering=e===0,this.needsSwap=!this.skipRendering,this.fullscreenMaterial.setShaderData(n)}recompile(){this.updateMaterial()}getDepthTexture(){return this.fullscreenMaterial.depthBuffer}setDepthTexture(n,e=Vi){this.fullscreenMaterial.depthBuffer=n,this.fullscreenMaterial.depthPacking=e;for(const t of this.effects)t.setDepthTexture(n,e)}render(n,e,t,i,s){for(const r of this.effects)r.update(n,e,i);if(!this.skipRendering||this.renderToScreen){const r=this.fullscreenMaterial;r.inputBuffer=e.texture,r.time+=i*this.timeScale,n.setRenderTarget(this.renderToScreen?null:t),n.render(this.scene,this.camera)}}setSize(n,e){this.fullscreenMaterial.setSize(n,e);for(const t of this.effects)t.setSize(n,e)}initialize(n,e,t){this.renderer=n;for(const i of this.effects)i.initialize(n,e,t);this.updateMaterial(),t!==void 0&&t!==Wt&&(this.fullscreenMaterial.defines.FRAMEBUFFER_PRECISION_HIGH="1")}dispose(){super.dispose();for(const n of this.effects)n.removeEventListener("change",this.listener),n.dispose()}handleEvent(n){switch(n.type){case"change":this.recompile();break}}};const bx=`
#include <packing>
uniform sampler2D sceneColor, sceneDepth, history, sunShadow;
uniform mat4 eyeToWorld, previousClip, sunMatrix;
uniform vec2 pixel, tanFov, clipRange, mistRange;
uniform vec3 mistColor, lightDir, lightColor;
uniform float frame, aoGain, fogDensity, mistGain, shaftGain, historyWeight, underwater;

float depthAt(vec2 uv) {
  float d = texture2D(sceneDepth, uv).r;
  return clipRange.x / mix(1., clipRange.x / clipRange.y, d);
}
vec3 eyePoint(vec2 uv) {
  return vec3((uv * 2. - 1.) * tanFov, -1.) * depthAt(uv);
}
vec2 projectEye(vec3 p) { return 0.5 - 0.5 * p.xy / (p.z * tanFov); }
bool outside(vec2 uv) { return any(greaterThan(abs(uv - .5), vec2(.4999))); }
vec3 axisDelta(vec3 p, vec2 uv, vec2 axis) {
  vec3 d = eyePoint(uv + axis) - p, e = p - eyePoint(uv - axis);
  return abs(d.z) < abs(e.z) ? d : e;
}
float haze(float height, float dist) {
  return smoothstep(mistRange.x, mistRange.y, height) * mistGain * smoothstep(26., 138., dist);
}

// Cosine integral over an unoccluded arc in the plane of a view-aligned slice.
float arc(float h, float n, float cosN) {
  return (cosN + 2. * h * sin(n) - cos(2. * h - n)) * .25;
}
vec3 diffuseLighting(vec3 P, vec3 N, vec3 V, vec3 albedo, vec2 uv, float noise) {
  float radius = min(1.65, .52 - P.z * .026);
  float pixels = clamp(radius / (-2. * P.z * tanFov.y * pixel.y), 4., 96.);
  float obscured = 0.;
  vec3 bounce = vec3(0.);
  for(int i = 0; i < 2; i++) {
    float a = 3.141593 * (noise + float(i) * .5);
    vec2 D = vec2(cos(a), sin(a));
    vec3 T = normalize(vec3(D, 0.) - V * dot(D, V.xy));
    vec2 projected = vec2(max(.001, dot(V, N)), dot(T, N));
    float len = length(projected);
    float cosN = clamp(projected.x / len, 0., 1.);
    float n = sign(projected.y) * acos(cosN);
    for(int side = -1; side <= 1; side += 2) {
      float s = float(side);
      float angle = s * n;
      float horizon = -sin(angle);
      for(int j = 0; j < 4; j++) {
        float f = (float(j) + .25 + .5 * noise) / 3.;
        float stride = j == 3 ? min(180., pixels * 4.) : 1. + f*f*pixels;
        vec2 q = uv + round(s * D * stride) * pixel;
        if(outside(q)) break;
        vec3 delta = eyePoint(q) - P;
        float r = max(.0001, length(delta));
        vec3 L = delta / r;
        float cosine = max(0., dot(N, L) - .055);
        if(cosine > 0.) {
          float falloff = 1. - smoothstep(.18 * radius, radius * 1.5, r);
          horizon = max(horizon, mix(-sin(angle), dot(V, L), falloff));
          vec3 incoming = clamp(texture2D(sceneColor, q).rgb, 0., 2.5);
          bounce += incoming * cosine / (1. + r*r*.13);
        }
      }
      float h = min(angle + 1.570796, acos(clamp(horizon, -1., 1.)));
      obscured += len * max(0., arc(angle + 1.570796, angle, cosN) - arc(h, angle, cosN));
    }
  }
  float ao = min(.56, obscured * .48 * aoGain);
  return min(albedo, vec3(.95)) * (bounce * .032 - ao);
}

vec3 glossy(vec3 P, vec3 V, vec3 N, vec4 surface, float noise) {
  // The opaque tile shader already includes the level's PMREM. Keep it on misses.
  float rough = surface.a;
  float nv = clamp(dot(N,V), 0., 1.);
  if (rough > .44 || nv < .015 || -P.z > 48.) return vec3(0.);
  vec3 R = reflect(-V, N);
  float reach = R.z > .001 ? min(25., (-P.z - clipRange.x) / R.z) : 25.;
  float start = .028 - P.z * .008;
  float prev = start;
  for (int i = 1; i <= 10; i++) {
    float t = start + (.055 - P.z * .008) * (exp2((float(i) + noise) * .8) - 1.);
    if(t > reach) break;
    vec3 S = P + R * t;
    vec2 uv = projectEye(S);
    if(outside(uv)) break;
    float gap = -S.z - depthAt(uv);
    if(gap >= 0.) {
      float lo = prev, hi = t;
      for(int k = 0; k < 4; k++) {
        float mid = .5 * (lo + hi);
        vec3 M = P + R * mid;
        if (-M.z > depthAt(projectEye(M))) hi = mid;
        else lo = mid;
      }
      S = P + R * hi;
      uv = projectEye(S);
      gap = -S.z - depthAt(uv);
      float confidence = 1. - smoothstep(.025, .12 + .045 * hi, abs(gap));
      confidence *= 1. - smoothstep(.38, .498, max(abs(uv.x-.5), abs(uv.y-.5)));
      confidence *= smoothstep(start, start*3., hi) * (1. - smoothstep(14.,25.,hi));
      float blur = clamp(rough * rough * hi / max(.1, -S.z) / pixel.y, .4, 9.);
      vec2 d = pixel * blur;
      vec3 reflected = texture2D(sceneColor, uv).rgb * .36
        + .16 * (texture2D(sceneColor, uv+d).rgb + texture2D(sceneColor, uv-d).rgb
          + texture2D(sceneColor, uv+vec2(d.x,-d.y)).rgb + texture2D(sceneColor, uv+vec2(-d.x,d.y)).rgb);
      float y = (eyeToWorld * vec4(S,1.)).y;
      float fog = 1. - exp(-pow(hi*fogDensity,2.));
      reflected = mix(min(reflected,vec3(3.)), mistColor, max(fog, haze(y, hi)));
      float fresnel = .043 + .957 * pow(1. - nv, 5.);
      return (reflected - surface.rgb) * fresnel * confidence * (1. - smoothstep(.12,.44,rough));
    }
    prev = t;
  }
  return vec3(0.);
}

vec3 scatter(vec3 P, vec3 world, float noise, vec3 color) {
  float dist = length(P);
  vec3 ray = world - eyeToWorld[3].xyz;
  float reach = min(dist, 64.);
  vec3 origin = (sunMatrix * eyeToWorld[3]).xyz;
  vec3 span = mat3(sunMatrix) * ray * (reach / dist);
  float sum = 0.;
  for (int i = 0; i < 8; i++) {
    float t = (float(i) + noise) * .125;
    vec3 q = origin + t * span;
    if(outside(q.xy) || q.z <= 0. || q.z >= 1.) continue;
    float z = unpackRGBAToDepth(texture2D(sunShadow, q.xy));
    sum += step(q.z - .00035, z) * exp(-t * reach * .025);
  }
  float forward = max(0., dot(ray / dist, lightDir));
  float shafts = shaftGain * sum * .125 * reach * (.0016 + .0035 * forward * forward);
  float mist = haze(world.y, dist) * .10 + .03 * (1. - exp(-dist * fogDensity * 2.));
  return (mistColor - color) * mist + lightColor * shafts;
}

void main() {
  vec2 uv = min((floor(gl_FragCoord.xy) * 2. + 1.5) * pixel, 1. - .5 * pixel);
  vec4 base = texture2D(sceneColor, uv);
  vec3 P = eyePoint(uv);
  vec3 world = (eyeToWorld * vec4(P,1.)).xyz;
  float noise = fract(52.9829189 * fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))) + frame*.618034);
  vec3 change = vec3(0.);
  if(-P.z < 85. && base.a < .99) {
    vec3 dx = axisDelta(P, uv, vec2(pixel.x,0.));
    vec3 dy = axisDelta(P, uv, vec2(0.,pixel.y));
    vec3 N = normalize(cross(dx,dy));
    vec3 V = normalize(-P);
    float fade = 1. - smoothstep(50.,85.,-P.z);
    change = diffuseLighting(P, N, V, base.rgb, uv, noise) * fade * (1. - .65 * underwater);
    change += glossy(P, V, N, base, noise) * (1. - underwater);
  }
  if(underwater < .99 && shaftGain > 0.) change += scatter(P, world, noise, base.rgb) * (1. - underwater);

  vec4 last = previousClip * vec4(world,1.);
  vec2 q = .5 + .5 * last.xy / max(last.w, .001);
  if(historyWeight > 0. && last.w > 0. && !outside(q)) {
    vec4 old = texture2D(history, q);
    float valid = 1. - smoothstep(.007, .027, abs(old.a - last.w) / max(.5, last.w));
    vec3 limit = .045 + .14 * min(vec3(1.),base.rgb);
    change = mix(change, clamp(old.rgb, change-limit, change+limit), valid * historyWeight);
  }
  gl_FragColor = vec4(change, -P.z);
}
`;function bc(){return new bt(1,1,{type:Dn,depthBuffer:!1})}class Cx extends on{constructor(e){super("ScreenLighting"),this.eye=e,this.needsDepthTexture=!0,this.needsSwap=!1,this.fullscreenMaterial=new yt({uniforms:this.params,depthTest:!1,depthWrite:!1,vertexShader:"void main(){ gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:bx})}front=bc();back=bc();rig;valid=!1;params={sceneColor:new be(null),sceneDepth:new be(null),history:new be(null),sunShadow:new be(null),sunMatrix:new be(new ot),eyeToWorld:new be(new ot),previousClip:new be(new ot),pixel:new be(new me),tanFov:new be(new me),clipRange:new be(new me),mistRange:new be(new me),mistColor:new be(new ze),lightColor:new be(new ze),lightDir:new be(new N),frame:new be(0),aoGain:new be(.9),fogDensity:new be(0),mistGain:new be(0),shaftGain:new be(0),historyWeight:new be(0),underwater:new be(0)};result=new be(this.front.texture);configure({envStyle:e,shadowRig:t}){this.valid=!1,this.rig=t;const i=this.params;i.fogDensity.value=e.fogDensity,i.mistGain.value=e.heightMistStrength??0,i.mistRange.value.set(e.heightMistStartY??45,e.heightMistEndY??150),i.mistColor.value.setHex(e.heightMistColor??e.fogColor),t&&(i.lightDir.value.copy(t.offset).normalize(),i.lightColor.value.copy(t.light.color))}update(e,t){Math.abs(e-this.params.underwater.value)>.05&&(this.valid=!1),this.params.underwater.value=e,this.params.aoGain.value=t}setDepthTexture(e){this.params.sceneDepth.value=e}setSize(e,t){this.params.pixel.value.set(1/e,1/t),this.front.setSize(Math.ceil(e/2),Math.ceil(t/2)),this.back.setSize(this.front.width,this.front.height),this.valid=!1}render(e,t){const i=this.params,s=this.eye,r=this.rig?.light.shadow;i.sunShadow.value=r?.map?.texture??null,i.shaftGain.value=r?.map?.54+.42*i.mistGain.value:0,r&&i.sunMatrix.value.copy(r.matrix),i.sceneColor.value=t.texture,i.eyeToWorld.value.copy(s.matrixWorld),i.tanFov.value.set(s.projectionMatrixInverse.elements[0],s.projectionMatrixInverse.elements[5]),i.clipRange.value.set(s.near,s.far),i.frame.value=(i.frame.value+1)%256,i.historyWeight.value=this.valid?.83:0,i.history.value=this.back.texture,e.setRenderTarget(this.front),e.render(this.scene,this.camera),i.previousClip.value.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),this.result.value=this.front.texture,[this.front,this.back]=[this.back,this.front],this.valid=!0}}const Dx=`
uniform float uTime;
uniform float uExposure;
uniform float uWarmthGrade;
uniform float uUnderwater;
uniform vec3 uUnderwaterTint;
uniform sampler2D uLighting;

vec3 resolveLighting(vec2 uv, float depth) {
  float z = cameraNear / mix(1., cameraNear / cameraFar, depth);
  vec2 p = uv * resolution * .5 - .75;
  vec2 f = fract(p);
  ivec2 size = textureSize(uLighting, 0);
  vec4 sum = vec4(0.);
  for (int i = 0; i < 4; ++i) {
    ivec2 corner = ivec2(i % 2, i / 2);
    ivec2 q = clamp(ivec2(floor(p)) + corner, ivec2(0), size - 1);
    vec4 tap = texelFetch(uLighting, q, 0);
    vec2 b = mix(1. - f, f, vec2(corner));
    float dz = (tap.a - z) / max(.018, z * .022);
    sum += vec4(tap.rgb, 1.) * (b.x * b.y / (1. + dz*dz));
  }
  return sum.rgb / max(.08, sum.w);
}

void mainImage(const in vec4 inputColor, const in vec2 uv, const in float depth, out vec4 outputColor) {
  vec3 col = max(vec3(0.), inputColor.rgb + resolveLighting(uv, depth));

  col *= uExposure;

  if (uWarmthGrade > 0.01) {
    vec3 warmTint = col * vec3(1.055, 1.008, 0.935) + vec3(0.007, 0.004, 0.0005);
    col = mix(col, warmTint, uWarmthGrade * 0.74);
  }

  if (uUnderwater > 0.001) {
    vec3 uwColor =
      col * mix(vec3(0.46, 0.86, 0.92), uUnderwaterTint * 4.0 + vec3(0.32, 0.72, 0.78), 0.45) +
      uUnderwaterTint * 0.34;
    float topShimmer = smoothstep(0.30, 1.0, uv.y)
      * (0.5 + 0.5 * sin(uv.x * 15.0 + uTime * 2.1) * cos(uv.y * 8.5 - uTime * 1.6));
    uwColor += vec3(0.022, 0.065, 0.076) * topShimmer * 0.42;
    col = mix(col, uwColor, uUnderwater * 0.84);
  }

  float peak = max(col.r, max(col.g, col.b));
  if (peak > 3.6) {
    float knee = 3.6 + log(1.0 + (peak - 3.6)) * 0.95;
    col *= (knee / peak);
  }

  outputColor = vec4(max(col, vec3(0.0)), 1.0);
}
`,Rx=`
uniform float uTime;
uniform float uUnderwater;
uniform float uWetLens;
uniform float uWetAge;
uniform sampler2D uContactMap;
uniform vec3 uContactGrid;
uniform vec3 uLensPosition;
uniform mat3 uLensPlane;
uniform float uDistortion;
uniform float uChromatic;
uniform float uGrain;
uniform float uVignette;

float filmHash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

vec2 hash22(vec2 p) {
  p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
  return fract(sin(p) * 43758.5453);
}

vec2 barrelDistort(vec2 uv, float k) {
  vec2 centered = uv - 0.5;
  float r2 = dot(centered, centered);
  vec2 distorted = centered * (1.0 + k * r2 + k * 0.28 * r2 * r2);
  distorted /= (1.0 + k * 0.23);
  return distorted + 0.5;
}

// xy = refractive slope, z = glint, w = rim occlusion. Column phase keeps each
// drop in the same moving coordinate system from adhesion to release.
vec4 droplets(vec2 uv, float scale, float seed, float mobility) {
  vec2 p = uv * vec2(resolution.x / resolution.y, 1.) * scale;
  p.x += seed;
  vec2 column = hash22(vec2(floor(p.x), seed));
  float t = max(0., uWetAge - (.09 + column.x * 1.35));
  float fall = mobility * (.095 * uWetAge + (.19 + .69 * column.y) * t*t);
  float y = p.y + fall + column.x;
  vec2 id = vec2(floor(p.x), floor(y));
  vec2 rnd = hash22(id + seed);
  vec2 local = fract(vec2(p.x,y)) - .5;
  float track = .046 * sin(6. * p.y + column.x * 48.) + .018 * sin(17. * p.y + seed);
  local.x -= (column.y - .5) * .48 + track;
  local.y -= (rnd.x - .5) * .24;
  float startY = (id.y + .5 + (rnd.x - .5) * .24 - column.x) / scale;
  float alive = step(.34, rnd.x) * step(startY, 1.02);
  float radius = mix(.052, .153, rnd.y*rnd.y) * (.42 + .58 * uWetLens);
  vec2 delta = local / radius;
  delta.y *= mix(.91, .59, min(1.,fall));
  delta.x *= 1. + .16 * delta.y;
  float r2 = dot(delta,delta);
  float body = (1. - smoothstep(.65, 1.16, r2)) * alive;
  vec2 glintPos = delta - vec2(-.29, .49);
  float glint = exp(-dot(glintPos,glintPos)*31.) + .24*exp(-22.*pow(abs(delta.y+.65),2.));
  float trail = (1. - smoothstep(.004,.024,abs(local.x))) * smoothstep(.01,.18,local.y)
              * (1. - smoothstep(.26,.365,local.y)) * min(1.,fall*3.) * alive;
  vec2 bend = -delta * body / scale * .37 + vec2(local.x*1.2,-.002) * trail;
  return vec4(bend, glint * body, body * (.06 + .34 * r2) + .04 * trail);
}

void mainImage(const in vec4 inputColor, const in vec2 screenUv, out vec4 outputColor) {
  vec2 uv = barrelDistort(screenUv, uDistortion);
  vec2 centered = uv - .5;
  float r2 = dot(centered,centered);
  float submerged = uUnderwater;
  float waterEdge = 0.;
  if (abs(uLensPosition.y) < 1. && uContactGrid.z > 0.) {
    // The exposed portion of the near plane follows the actual displaced
    // surface, including pitch, roll and ripples passing across the lens.
    vec3 p = uLensPosition + uLensPlane * vec3(centered * 2., 1.);
    float gap = p.y - texture2D(uContactMap, (p.xz-uContactGrid.xy)*uContactGrid.z+.5).r;
    float local = 1. - smoothstep(-.003, .003, gap);
    submerged = mix(local, uUnderwater, smoothstep(.065, .21, abs(gap)));
    waterEdge = 1. - smoothstep(.0003, .0036, abs(gap));
    uv.y -= waterEdge * .009;
  }
  if (submerged > .001) {
    uv += vec2(sin(uv.y * 13. + uTime*2.1), cos(uv.x * 11. + uTime*1.8)) * .003 * submerged;
  }

  float film = 0.;
  vec4 beads = vec4(0.);
  if (uWetLens > .001) {
    float t = uWetAge;
    float front = 1.15 - t * (1.04 + .44*t) + .055*sin(uv.x*27.+t*4.) + .028*sin(uv.x*59.-t*7.);
    float exposed = uWetLens * (1. - submerged);
    film = (1. - smoothstep(front-.18,front+.09,uv.y)) * exposed;
    float ridge = exp(-abs(front - uv.y)*29.) * exposed;
    vec2 flow = vec2(sin(uv.x * 38. + sin(uv.y*13.+t*9.)), sin(uv.y*22.+t*11.+uv.x*18.));
    uv += flow * film * .006 + vec2(.003*flow.x, -.018) * ridge;
    beads = (droplets(screenUv,5.2,7.2,1.2) + droplets(screenUv,10.5,32.1,.44)
           + droplets(screenUv,21.,61.3,.14) * .57) * exposed;
    uv += beads.xy * vec2(resolution.y / resolution.x, 1.);
  }
  vec2 ca = centered * (uChromatic + submerged * .0005 + film * .0023) * (.15 + r2 * 1.75);
  vec3 col = vec3(texture2D(inputBuffer,uv+ca).r, texture2D(inputBuffer,uv).g, texture2D(inputBuffer,uv-ca).b);
  col *= 1. - (submerged - uUnderwater) * vec3(.29, .09, .05);
  col = mix(col, col * .71 + vec3(.029,.076,.081), waterEdge);
  if (film > .001) {
    vec2 b = texelSize * (1. + 2. * film);
    vec3 blur = texture2D(inputBuffer,uv+b).rgb + texture2D(inputBuffer,uv-b).rgb
      + texture2D(inputBuffer,uv+vec2(-b.x,b.y)).rgb + texture2D(inputBuffer,uv+vec2(b.x,-b.y)).rgb;
    col = mix(col, .25 * blur, film * .50);
  }
  if (beads.w > .0) {
    vec3 sky = texture2D(inputBuffer, vec2(uv.x,.91)).rgb;
    col = col * (1. - beads.w) + beads.z * (.115 + .85 * sky);
  }

  float luma = dot(col, vec3(0.299, 0.587, 0.114));
  float shadowIso = mix(.95, .31, smoothstep(0., .45, luma)) * smoothstep(.0, .065, luma);
  float grain = (filmHash(uv * resolution + fract(uTime * 37.13) * 100.0) - 0.5) * uGrain * shadowIso;
  col += grain;

  float vigAmount = uVignette + uUnderwater * 0.12;
  float vig = 1.0 - smoothstep(0.26, 0.96, length(centered) * (1.12 + vigAmount * 0.40));
  col *= mix(1.0 - vigAmount, 1.0, vig);

  outputColor = vec4(clamp(col, 0.0, 1.0), inputColor.a);
}
`;class Px extends nr{constructor(e,t,i){super("LdrBodycamOpticsEffect",Rx,{blendFunction:it.NORMAL,uniforms:new Map([["uTime",new be(0)],["uUnderwater",new be(0)],["uWetLens",new be(0)],["uWetAge",new be(0)],["uContactMap",e.uContactMap],["uContactGrid",e.uContactGrid],["uLensPosition",new be(t.position)],["uLensPlane",new be(i)],["uDistortion",new be(.048)],["uChromatic",new be(48e-5)],["uGrain",new be(.009)],["uVignette",new be(.28)]])})}updateParams(e,t,i,s){this.uniforms.get("uTime").value=e,this.uniforms.get("uUnderwater").value=t,this.uniforms.get("uWetLens").value=i,this.uniforms.get("uWetAge").value=s}}function Ix(n,e,t,i){const s=new cv(n,{frameBufferType:Dn}),r=new ox(e,t),a=new Cx(t),o={uLighting:a.result,uTime:new be(0),uExposure:new be(1),uWarmthGrade:new be(0),uUnderwater:new be(0),uUnderwaterTint:new be(new ze)},l=new nr("HDRResolve",Dx,{blendFunction:it.NORMAL,attributes:Gn.DEPTH,uniforms:new Map(Object.entries(o))}),c=new ax({intensity:.36,luminanceThreshold:1.24,luminanceSmoothing:.35,resolutionScale:.5,mipmapBlur:!0,levels:5}),h=new yx({mode:an.ACES_FILMIC}),u=new Va(t,l,c,h),d=new et,p=new Px(i,t,d),m=new Va(t,p),x=new vx,g=new Va(t,x);return s.addPass(r),s.addPass(a),s.addPass(u),s.addPass(m),s.addPass(g),{composer:s,configure(f){a.configure(f)},update(f,A,M,v,_,w,T=.85,E=.36,S=0){a.update(A,T),o.uTime.value=f,o.uExposure.value=v,o.uWarmthGrade.value=_,o.uUnderwater.value=A,o.uUnderwaterTint.value.setHex(w),c.intensity=E*.54*Math.min(1,v);const y=t.matrixWorld.elements,b=t.near/t.projectionMatrix.elements[5],B=b*t.aspect;d.set(y[0]*B,y[4]*b,-y[8]*t.near,y[1]*B,y[5]*b,-y[9]*t.near,y[2]*B,y[6]*b,-y[10]*t.near),p.updateParams(f,A,M,S)},render(f){s.render(f)},resize(f,A){s.setSize(f,A)},dispose(){s.dispose()}}}const Bt=2.4,xi=()=>new Promise(n=>{requestAnimationFrame(()=>{window.setTimeout(n,0)})});function Ln(n,e,t,i,s,r,a=.86,o=.96){n.computeVertexNormals();const l=n.attributes.position,c=n.attributes.normal,h=new Float32Array(l.count*2),u=new Float32Array(l.count*3),d=Math.max(.15,r-s);for(let p=0;p<l.count;p++){const m=l.getX(p),x=l.getY(p),g=l.getZ(p),f=m+e,A=x+t,M=g+i,v=Math.abs(c.getX(p)),_=Math.abs(c.getY(p)),w=Math.abs(c.getZ(p));let T=0,E=0;_>.65?(T=f/Bt,E=M/Bt):v>=w?(T=M/Bt,E=A/Bt):(T=f/Bt,E=A/Bt),h[p*2]=T,h[p*2+1]=E;const S=se.clamp((A-s)/d,0,1),y=se.lerp(a,1,se.smoothstep(S,0,.35)),b=se.lerp(1,o,se.smoothstep(S,.72,1)),B=y*b;u[p*3]=B,u[p*3+1]=B,u[p*3+2]=B}return n.setAttribute("uv",new xt(h,2)),n.setAttribute("color",new xt(u,3)),n}function Os(n,e,t,i,s,r=!1,a=!0,o=0,l=0,c=!0){const h=n*.5,u=e*.5,d=Math.min(t*.5,h-.06),p=r?-u+.006:-Math.min(i*.5,u-.06),m=Math.min(r?-u+i:i*.5,u-.06),x=[],g=[],f=[],A=[],M=R=>{if(l<=.1)return 0;const P=Math.min(Math.abs(R),l*.95),I=l-Math.sqrt(Math.max(.01,l*l-P*P));return c?I:-I},v=R=>{if(l<=.1)return[0,0,1];const I=(c?-1:1)*R/l,F=Math.sqrt(Math.max(.01,1-I*I));return[I,0,F]},_=(R,P,I,F,z,O,H,Q,oe,ee,ve)=>{const W=[[R,Q],[P,oe],[I,ee],[R,Q],[I,ee],[F,ve]];for(const[Y,he]of W)x.push(Y[0],Y[1],Y[2]),g.push(z,O,H),Math.abs(O)>.5?f.push(Y[0]/Bt,Y[2]/Bt):Math.abs(z)>.5?f.push(Y[2]/Bt,Y[1]/Bt):f.push(Y[0]/Bt,Y[1]/Bt),A.push(he,he,he)},w=(R,P,I,F,z)=>{const O=(P-R)/z;for(let H=0;H<z;H++){const Q=R+H*O,oe=R+(H+1)*O,ee=M(Q),ve=M(oe),W=v((Q+oe)*.5);_([Q,I,ee],[oe,I,ve],[oe,F,ve],[Q,F,ee],W[0],W[1],W[2],.96,.96,.96,.96)}},T=l>.1?3:1,E=l>.1?2:1;!r&&p>-u+.005&&(w(-h,-d,-u,p,T),w(-d,d,-u,p,E),w(d,h,-u,p,T)),w(-h,-d,m,u,T),w(-d,d,m,u,E),w(d,h,m,u,T),w(-h,-d,p,m,T),w(d,h,p,m,T);const S=M(d),y=-s,b=[];if(o<=.12){const R=Math.min(s*.35,.52),P=Math.min(s*.65,.98),I=Math.min(s*.85,1.32);b.push([S,.96]),b.push([S-R,.76]),b.push([S-P,.12]),s>1.38?(b.push([S-I,0]),b.push([y,0])):b.push([y,0])}else b.push([S,.96]),b.push([y,o]);for(let R=0;R<b.length-1;R++){const[P,I]=b[R],[F,z]=b[R+1];_([-d,p,F],[-d,p,P],[d,p,P],[d,p,F],0,1,0,z,I,I,z),_([-d,m,P],[-d,m,F],[d,m,F],[d,m,P],0,-1,0,I*.92,z*.92,z*.92,I*.92),_([-d,p,F],[-d,m,F],[-d,m,P],[-d,p,P],1,0,0,z*.95,z*.95,I*.95,I*.95),_([d,p,P],[d,m,P],[d,m,F],[d,p,F],-1,0,0,I*.95,I*.95,z*.95,z*.95)}a&&_([-d,p,y],[d,p,y],[d,m,y],[-d,m,y],0,0,1,o,o,o,o);const B=new wt;return B.setAttribute("position",new je(x,3)),B.setAttribute("normal",new je(g,3)),B.setAttribute("uv",new je(f,2)),B.setAttribute("color",new je(A,3)),B}function Ur(n,e,t=!1){return new yt({uniforms:{uColor:{value:new ze(n)},uOpacity:{value:e},uTime:{value:0},uShimmer:{value:t?1:0}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying float vViewDist;
      void main() {
        vUv = uv;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        vNormalView = normalize(normalMatrix * normal);
        vViewDist = length(mvPos.xyz);
        vViewDir = -mvPos.xyz / max(vViewDist, 0.001);
        gl_Position = projectionMatrix * mvPos;
      }
    `,fragmentShader:`
      uniform vec3 uColor;
      uniform float uOpacity;
      uniform float uTime;
      uniform float uShimmer;
      varying vec2 vUv;
      varying vec3 vNormalView;
      varying vec3 vViewDir;
      varying float vViewDist;
      void main() {
        float topFade = smoothstep(1.0, 0.80, vUv.y);
        float bottomFade = smoothstep(0.0, 0.76, vUv.y);
        float fresnelEdge = pow(abs(dot(vNormalView, vViewDir)), 2.05);

        float camFade = smoothstep(0.6, 2.8, vViewDist);
        float streak = 1.0;
        if (uShimmer > 0.5) {
          float s1 = 0.68 + 0.32 * sin(vUv.x * 34.0 + uTime * 1.05);
          float s2 = 0.74 + 0.26 * sin(vUv.x * 58.0 - uTime * 1.45 + vUv.y * 3.8);
          streak = s1 * s2;
        } else {
          streak = 0.86 + 0.14 * sin(vUv.x * 18.0 + uTime * 0.28 + vUv.y * 2.5);
        }
        float alpha = topFade * bottomFade * fresnelEdge * camFade * streak * uOpacity;
        gl_FragColor = vec4(uColor, alpha);
      }
    `,transparent:!0,depthWrite:!1,blending:Xr,side:kt})}class Lx{group=new Nn;colliders=[];cylinders=[];rings=[];ladders=[];currents=[];disposables=[];animatedShaftMats=[];waterLights=[];globalWaterSunlit=0;materials;skylightMat;constructor(e,t=new ze(1.65,1.95,2.08)){this.materials=e,this.skylightMat=new tn({color:t,toneMapped:!1}),this.disposables.push(this.skylightMat)}registerWaterLight(e,t,i,s=1){this.waterLights.push({x:e,z:t,radius:i,strength:s})}setGlobalWaterIllumination(e){this.globalWaterSunlit=se.clamp(e,0,1)}createShadowKeyLight(e){const{color:t,intensity:i,offsetX:s,offsetY:r,offsetZ:a,frustumHalfSize:o=48,mapSize:l=4096}=e,c=new Eg(t,i);return c.position.set(s,r,a),c.target.position.set(0,0,0),c.castShadow=!0,c.shadow.mapSize.set(l,l),c.shadow.camera.left=-o,c.shadow.camera.right=o,c.shadow.camera.top=o,c.shadow.camera.bottom=-o,c.shadow.camera.near=2,c.shadow.camera.far=Math.hypot(s,r,a)+o*1.8,c.shadow.bias=-35e-5,c.shadow.normalBias=.032,this.group.add(c,c.target),{light:c,offset:new N(s,r,a),frustumHalfSize:o}}addBlock(e,t,i,s,r,a,o=this.materials.whiteTile,l={}){const{collide:c=!0,castShadow:h=!0,receiveShadow:u=!0,surface:d="tile",climbable:p=!0,blocksWater:m=!0,aoBottom:x=.86,aoTop:g=.96}=l,f=t-e,A=s-i,M=a-r,v=(e+t)*.5,_=(i+s)*.5,w=(r+a)*.5,T=new Kt(f,A,M);Ln(T,v,_,w,i,s,x,g),this.disposables.push(T);const E=new Ne(T,o);return E.position.set(v,_,w),E.castShadow=h,E.receiveShadow=u,E.userData.tileBoxBounds={minX:e,maxX:t,minY:i,maxY:s,minZ:r,maxZ:a,aoBottom:x,aoTop:g},this.group.add(E),c&&this.colliders.push({minX:e,maxX:t,minY:i,maxY:s,minZ:r,maxZ:a,surface:d,climbable:p,blocksWater:m}),E}addCylinderColumn(e,t,i,s,r,a=this.materials.whiteTile,o=!0,l=!0,c=!0,h=32){const u=r-s,d=(s+r)*.5,p=new Et(i,i,u,h,1),m=p.attributes.position,x=p.attributes.uv,g=new Float32Array(m.count*3),f=2*Math.PI*i,A=Math.max(1,Math.round(f/Bt)),M=u/Bt;for(let _=0;_<m.count;_++){x.setXY(_,x.getX(_)*A,x.getY(_)*M);const w=m.getY(_)+d,T=se.clamp((w-s)/Math.max(.1,u),0,1),E=se.lerp(.84,1,se.smoothstep(T,0,.25))*se.lerp(1,.92,se.smoothstep(T,.82,1));g[_*3]=E,g[_*3+1]=E,g[_*3+2]=E}x.needsUpdate=!0,p.setAttribute("color",new xt(g,3)),this.disposables.push(p);const v=new Ne(p,a);if(v.position.set(e,d,t),v.castShadow=l,v.receiveShadow=!0,this.group.add(v),c&&u>2.2){const _=new Et(i*1.14,i*1.18,.34,h);Ln(_,e,s+.17,t,s,s+.4,.85,.96);const w=new Et(i*1.18,i*1.12,.32,h);Ln(w,e,r-.16,t,r-.4,r,.92,.95),this.disposables.push(_,w);const T=new Ne(_,a);T.position.set(e,s+.17,t),T.castShadow=l,T.receiveShadow=!0;const E=new Ne(w,a);E.position.set(e,r-.16,t),E.castShadow=l,E.receiveShadow=!0,this.group.add(T,E)}return o&&this.cylinders.push({cx:e,cz:t,radius:i,minY:s,maxY:r}),v}addRecessedTiledWallGrid(e){const{axis:t,wallFacePos:i,inwardSign:s,alongMin:r,alongMax:a,minY:o,maxY:l,stepAlong:c,stepY:h,winW:u,winH:d,recessDepth:p=2,mat:m=this.materials.whiteTile,exclusions:x=[]}=e,g=Math.max(1,Math.round((a-r)/c)),f=Math.max(1,Math.round((l-o)/h)),A=(a-r)/g,M=(l-o)/f,v=Os(A+.01,M+.01,u,d,p,!1,!0,0,0,!0),_=new Kt(A+.01,M+.01,.35);Ln(_,0,0,0,-M*.5,M*.5,.94,.96),this.disposables.push(v,_);const w=t==="X"?s>0?0:Math.PI:s>0?Math.PI*.5:-Math.PI*.5,T=[],E=[],S=new Mt;for(let y=0;y<f;y++){const b=o+(y+.5)*M;for(let B=0;B<g;B++){const R=r+(B+.5)*A;let P=null;for(let I=0;I<x.length;I++){const F=x[I];if(R+A*.48>F.aMin&&R-A*.48<F.aMax&&b+M*.48>F.yMin&&b-M*.48<F.yMax){P=F;break}}t==="X"?S.position.set(R,b,i):S.position.set(i,b,R),S.rotation.set(0,w,0),S.scale.set(1,1,1),P?P.solidFill&&(t==="X"?S.position.set(R,b,i-s*.175):S.position.set(i-s*.175,b,R),S.updateMatrix(),E.push(S.matrix.clone())):(S.updateMatrix(),T.push(S.matrix.clone()))}}if(T.length>0){const y=new Nt(v,m,T.length);for(let b=0;b<T.length;b++)y.setMatrixAt(b,T[b]);y.instanceMatrix.needsUpdate=!0,y.receiveShadow=!0,y.frustumCulled=!1,this.group.add(y)}if(E.length>0){const y=new Nt(_,m,E.length);for(let b=0;b<E.length;b++)y.setMatrixAt(b,E[b]);y.instanceMatrix.needsUpdate=!0,y.receiveShadow=!0,y.frustumCulled=!1,this.group.add(y)}}addRecessedCylinderWallGrid(e){const{cx:t,cz:i,radius:s,facingInward:r,minY:a,maxY:o,stepY:l,countPerRing:c,winW:h,winH:u,recessDepth:d=2,mat:p=this.materials.whiteTile,startAngle:m=0,endAngle:x=Math.PI*2,excludeAngles:g=[],pinpointLightEveryN:f=0,pinpointColor:A=15923452}=e,M=Math.abs(x-m)>=Math.PI*2-.001,v=Math.max(1,Math.round((o-a)/l)),_=(o-a)/v,w=2*s*Math.sin(Math.PI/c)+.06,T=Math.min(h,w-.35),E=Math.min(u,_-.35),S=Os(w,_+.02,T,E,d,!1,!0,0,s,r);this.disposables.push(S);const y=(I,F)=>{let z=(I-F)%(Math.PI*2);return z>Math.PI&&(z-=Math.PI*2),z<-Math.PI&&(z+=Math.PI*2),Math.abs(z)},b=I=>{if(M)return!0;const F=x-m;if(F<=0)return!1;let z=(I-m)%(Math.PI*2);return z<0&&(z+=Math.PI*2),z<=F+1e-4},B=[],R=[],P=new Mt;for(let I=0;I<v;I++){const F=a+(I+.5)*_;for(let z=0;z<c;z++){const O=z/c*Math.PI*2;if(!b(O))continue;let H=!1;for(const Y of g)if(F+_*.45>Y.minY&&F-_*.45<Y.maxY&&y(O,Y.angle)<Y.halfArc){H=!0;break}if(H)continue;const Q=t+Math.cos(O)*s,oe=i+Math.sin(O)*s,ee=r?-Math.cos(O):Math.cos(O),ve=r?-Math.sin(O):Math.sin(O),W=Math.atan2(ee,ve);if(P.position.set(Q,F,oe),P.rotation.set(0,W,0),P.scale.set(1,1,1),P.updateMatrix(),B.push(P.matrix.clone()),f>0&&(z+I*5)%f===0){const Y=r?s+d*.65:s-d*.65;R.push({x:t+Math.cos(O)*Y,y:F,z:i+Math.sin(O)*Y,rotY:W})}}}if(B.length>0){const I=new Nt(S,p,B.length);for(let F=0;F<B.length;F++)I.setMatrixAt(F,B[F]);I.instanceMatrix.needsUpdate=!0,I.receiveShadow=!0,I.frustumCulled=!1,this.group.add(I)}if(R.length>0){const I=new Lt(T*.55,E*.42),F=new ze(A),z=new tn({color:new ze(F.r*2.1,F.g*2.1,F.b*2.1),toneMapped:!1});this.disposables.push(I,z);const O=new Nt(I,z,R.length);for(let H=0;H<R.length;H++){const Q=R[H];P.position.set(Q.x,Q.y,Q.z),P.rotation.set(0,Q.rotY,0),P.updateMatrix(),O.setMatrixAt(H,P.matrix)}O.instanceMatrix.needsUpdate=!0,O.frustumCulled=!1,this.group.add(O)}}addRecessedBalconyCorridorRing(e){const{cx:t,cz:i,radius:s,floorY:r,bandHeight:a,count:o,doorW:l,doorH:c,corridorDepth:h,mat:u=this.materials.whiteTile,openAngles:d=[]}=e,p=2*s*Math.sin(Math.PI/o)+.08,m=Os(p,a+.02,l,c,h,!0,!0,0,s,!0),x=Os(p,a+.02,l,c,h,!0,!1,0,s,!0);this.disposables.push(m,x);const g=(E,S)=>{let y=(E-S)%(Math.PI*2);return y>Math.PI&&(y-=Math.PI*2),y<-Math.PI&&(y+=Math.PI*2),Math.abs(y)},f=[],A=[],M=new Mt,v=r+a*.5;for(let E=0;E<o;E++){const S=E/o*Math.PI*2,y=d.some(P=>g(S,P.angle)<=P.halfArc),b=t+Math.cos(S)*s,B=i+Math.sin(S)*s,R=Math.atan2(-Math.cos(S),-Math.sin(S));M.position.set(b,v,B),M.rotation.set(0,R,0),M.scale.set(1,1,1),M.updateMatrix(),y?A.push(M.matrix.clone()):f.push(M.matrix.clone())}if(f.length>0){const E=new Nt(m,u,f.length);for(let S=0;S<f.length;S++)E.setMatrixAt(S,f[S]);E.instanceMatrix.needsUpdate=!0,E.receiveShadow=!0,E.frustumCulled=!1,this.group.add(E)}if(A.length>0){const E=new Nt(x,u,A.length);for(let S=0;S<A.length;S++)E.setMatrixAt(S,A[S]);E.instanceMatrix.needsUpdate=!0,E.receiveShadow=!0,E.frustumCulled=!1,this.group.add(E)}const _=Math.PI/o,w=Math.max(.42,(2*s*Math.sin(_)-l)*.5*.48),T=Math.max(2,Math.ceil(h/2.2));for(let E=0;E<o;E++){const S=(E+.5)/o*Math.PI*2,y=Math.cos(S),b=Math.sin(S);for(let B=1;B<=T;B++){const R=s+h*B/T;this.cylinders.push({cx:t+y*R,cz:i+b*R,radius:w,minY:r,maxY:r+c})}}}addCofferedWhiteSkylightGrid(e){const{ceilingY:t,spacing:i,panelSize:s,gridHalfCount:r,centerX:a,centerZ:o,clipRadius:l,panelColor:c=new ze().setRGB(2.35,2.48,2.55),beamDepth:h=1.6,beamMat:u=this.materials.whiteTile}=e,d=[];for(let M=-r;M<=r;M++)for(let v=-r;v<=r;v++){const _=a+v*i,w=o+M*i;l&&Math.hypot(_-a,w-o)>l+i*.4||d.push([_,w])}if(d.length===0)return;const p=Os(i+.02,i+.02,s,s,h,!1,!1,.85);p.rotateX(Math.PI/2);const m=new Lt(s+.04,s+.04);m.rotateX(Math.PI/2);const x=new tn({color:c,toneMapped:!1});this.disposables.push(p,m,x);const g=new Nt(p,u,d.length),f=new Nt(m,x,d.length),A=new Mt;for(let M=0;M<d.length;M++){const[v,_]=d[M];A.position.set(v,t,_),A.rotation.set(0,0,0),A.updateMatrix(),g.setMatrixAt(M,A.matrix),A.position.set(v,t+h-.04,_),A.updateMatrix(),f.setMatrixAt(M,A.matrix)}g.instanceMatrix.needsUpdate=!0,f.instanceMatrix.needsUpdate=!0,g.frustumCulled=!1,f.frustumCulled=!1,this.group.add(g,f),this.setGlobalWaterIllumination(.62)}addHollowCylinderShell(e){const{cx:t,cz:i,radius:s,thickness:r,minY:a,maxY:o,segments:l=72,mat:c=this.materials.whiteTile,openings:h=[],collide:u=!0,castShadow:d=!1}=e,p=s,m=s+r;if(h.length===0)this.addCurvedWallArc({cx:t,cz:i,rInner:p,rOuter:m,startAngle:0,endAngle:Math.PI*2,minY:a,maxY:o,segments:l,mat:c,collide:!1,castShadow:d});else{const x=new Set([a,o]);for(const f of h)x.add(se.clamp(f.minY,a,o)),x.add(se.clamp(f.maxY,a,o));const g=Array.from(x).sort((f,A)=>f-A);for(let f=0;f<g.length-1;f++){const A=g[f],M=g[f+1];if(M-A<.05)continue;const v=(A+M)*.5,_=h.filter(w=>v>w.minY+.01&&v<w.maxY-.01).map(w=>{let T=w.angle-w.halfArc,E=w.angle+w.halfArc;for(;T<0;)T+=Math.PI*2,E+=Math.PI*2;return{a0:T,a1:E}}).sort((w,T)=>w.a0-T.a0);if(_.length===0)this.addCurvedWallArc({cx:t,cz:i,rInner:p,rOuter:m,startAngle:0,endAngle:Math.PI*2,minY:A,maxY:M,segments:l,mat:c,collide:!1,castShadow:d});else{const w=[];for(const S of _)S.a1>Math.PI*2?(w.push([S.a0,Math.PI*2]),w.push([0,S.a1-Math.PI*2])):w.push([S.a0,S.a1]);w.sort((S,y)=>S[0]-y[0]);const T=[];for(const S of w)T.length===0||S[0]>T[T.length-1][1]?T.push([S[0],S[1]]):T[T.length-1][1]=Math.max(T[T.length-1][1],S[1]);let E=0;for(const[S,y]of T){if(S-E>.01){const b=Math.max(4,Math.ceil((S-E)/(Math.PI*2)*l));this.addCurvedWallArc({cx:t,cz:i,rInner:p,rOuter:m,startAngle:E,endAngle:S,minY:A,maxY:M,segments:b,mat:c,collide:!1,castShadow:d})}E=Math.max(E,y)}if(Math.PI*2-E>.01){const S=Math.max(4,Math.ceil((Math.PI*2-E)/(Math.PI*2)*l));this.addCurvedWallArc({cx:t,cz:i,rInner:p,rOuter:m,startAngle:E,endAngle:Math.PI*2,minY:A,maxY:M,segments:S,mat:c,collide:!1,castShadow:d})}}}}u&&this.cylinders.push({cx:t,cz:i,radius:p,minY:a,maxY:o,inverted:!0,thickness:r,openings:h})}addCircularWalkwayRing(e){const{cx:t,cz:i,rInner:s,rOuter:r,minY:a,maxY:o,startAngle:l=0,endAngle:c=Math.PI*2,segments:h=56,mat:u=this.materials.whiteTile,collide:d=!0,blocksWater:p=!1,castShadow:m=!0,visual:x=!0,useExactRing:g=!1}=e,f=x?this.addCurvedWallArc({cx:t,cz:i,rInner:s,rOuter:r,startAngle:l,endAngle:c,minY:a,maxY:o,segments:h,mat:u,collide:!1,castShadow:m}):null;if(d)if(g)this.rings.push({cx:t,cz:i,rInner:s,rOuter:r,minY:a,maxY:o,startAngle:l,endAngle:c,climbable:!0,blocksWater:p});else{const A=c-l,M=(s+r)*.5,v=r-s,_=Math.max(12,Math.ceil(Math.abs(A)*M/Math.max(1.25,v*.55))),w=A/_;for(let T=0;T<_;T++){const E=l+T*w,S=E+w,y=(E+S)*.5,b=t+Math.cos(y)*M,B=i+Math.sin(y)*M,R=Math.abs(w)*r,P=Math.max(v*.52,R*.56),I=Math.abs(Math.cos(y))*(v*.5)+Math.abs(Math.sin(y))*(R*.55),F=Math.abs(Math.sin(y))*(v*.5)+Math.abs(Math.cos(y))*(R*.55),z=Math.min(P,Math.max(.55,I)),O=Math.min(P,Math.max(.55,F));this.colliders.push({minX:b-z,maxX:b+z,minY:a,maxY:o,minZ:B-O,maxZ:B+O,climbable:!0,blocksWater:p})}}return f}addWaterCascadeSheet(e){const{x:t,z:i,width:s,topY:r,bottomY:a,rotY:o}=e,l=Math.max(.2,r-a),c=new Lt(s,l,8,8);this.disposables.push(c);const h=new Ne(c,this.materials.waterSheetMat);return h.position.set(t,(r+a)*.5,i),h.rotation.y=o,h.renderOrder=3,this.group.add(h),h}addSmoothArchedWall(e){const{orientation:t,planeMin:i,planeMax:s,spanMin:r,spanMax:a,openCenter:o,openWidth:l,floorY:c,springY:h,topY:u,mat:d=this.materials.whiteTile,castShadow:p=!0,collide:m=!0}=e,x=l*.5,g=s-i,f=o-x,A=o+x,M=Math.max(.25,u-h-.25),v=Math.min(x,M),_=h+v,w=new Ks;w.moveTo(r,c),w.lineTo(f,c),w.lineTo(f,h),v<x-.01?w.absellipse(o,h,x,v,Math.PI,0,!0,0):w.absarc(o,h,x,Math.PI,0,!0),w.lineTo(A,c),w.lineTo(a,c),w.lineTo(a,u),w.lineTo(r,u),w.closePath();const T=new ws(w,{depth:g,bevelEnabled:!1,curveSegments:28});if(t==="Z"){T.translate(0,0,i),Ln(T,0,0,0,c,u,.86,.96),this.disposables.push(T);const y=new Ne(T,d);y.castShadow=p,y.receiveShadow=!0,this.group.add(y),m&&(f>r+.05&&this.colliders.push({minX:r,maxX:f,minY:c,maxY:u,minZ:i,maxZ:s,climbable:!1}),a>A+.05&&this.colliders.push({minX:A,maxX:a,minY:c,maxY:u,minZ:i,maxZ:s,climbable:!1}),this.colliders.push({minX:f,maxX:A,minY:_-.12,maxY:u,minZ:i,maxZ:s,climbable:!1,blocksWater:!1}));return}const E=T.attributes.position;for(let y=0;y<E.count;y++){const b=E.getX(y),B=E.getY(y),R=E.getZ(y);E.setXYZ(y,i+R,B,b)}if(T.index){const y=T.index;for(let b=0;b<y.count;b+=3){const B=y.getX(b+1),R=y.getX(b+2);y.setX(b+1,R),y.setX(b+2,B)}}else for(let y=0;y<E.count;y+=3){const b=E.getX(y+1),B=E.getY(y+1),R=E.getZ(y+1),P=E.getX(y+2),I=E.getY(y+2),F=E.getZ(y+2);E.setXYZ(y+1,P,I,F),E.setXYZ(y+2,b,B,R)}E.needsUpdate=!0,Ln(T,0,0,0,c,u,.86,.96),this.disposables.push(T);const S=new Ne(T,d);S.castShadow=p,S.receiveShadow=!0,this.group.add(S),m&&(f>r+.05&&this.colliders.push({minX:i,maxX:s,minY:c,maxY:u,minZ:r,maxZ:f,climbable:!1}),a>A+.05&&this.colliders.push({minX:i,maxX:s,minY:c,maxY:u,minZ:A,maxZ:a,climbable:!1}),this.colliders.push({minX:i,maxX:s,minY:_-.12,maxY:u,minZ:f,maxZ:A,climbable:!1,blocksWater:!1}))}addCurvedWallArc(e){const{cx:t,cz:i,rInner:s,rOuter:r,startAngle:a,endAngle:o,minY:l,maxY:c,segments:h=28,mat:u=this.materials.whiteTile,collide:d=!0,castShadow:p=!0}=e,m=c-l,x=new Ks,g=o-a,f=Math.max(8,h);for(let S=0;S<=f;S++){const y=a+g*S/f,b=Math.cos(y)*r,B=-Math.sin(y)*r;S===0?x.moveTo(b,B):x.lineTo(b,B)}for(let S=f;S>=0;S--){const y=a+g*S/f,b=Math.cos(y)*s,B=-Math.sin(y)*s;x.lineTo(b,B)}x.closePath();const A=new ws(x,{depth:m,bevelEnabled:!1,curveSegments:1});A.rotateX(-Math.PI/2),A.translate(t,l,i),A.computeVertexNormals();const M=A.attributes.position,v=A.attributes.normal,_=new Float32Array(M.count*2),w=new Float32Array(M.count*3),T=(s+r)*.5;for(let S=0;S<M.count;S++){const y=M.getX(S),b=M.getY(S),B=M.getZ(S);if(Math.abs(v.getY(S))>.65)_[S*2]=y/Bt,_[S*2+1]=B/Bt;else{const z=Math.atan2(B-i,y-t)*T;_[S*2]=z/Bt,_[S*2+1]=b/Bt}const P=se.clamp((b-l)/Math.max(.1,m),0,1),I=se.lerp(.85,1,se.smoothstep(P,0,.32))*se.lerp(1,.94,se.smoothstep(P,.78,1));w[S*3]=I,w[S*3+1]=I,w[S*3+2]=I}A.setAttribute("uv",new xt(_,2)),A.setAttribute("color",new xt(w,3)),this.disposables.push(A);const E=new Ne(A,u);if(E.castShadow=p,E.receiveShadow=!0,this.group.add(E),d){const y=Math.max(.25,r-s)*.52,b=Math.abs(g)*T,B=Math.max(4,Math.ceil(b/Math.max(.35,y*1.1)));for(let R=0;R<=B;R++){const P=a+g*R/B;this.cylinders.push({cx:t+Math.cos(P)*T,cz:i+Math.sin(P)*T,radius:y,minY:l,maxY:c})}}return E}addGlassBlockWall(e){const{axis:t,planePos:i,thickness:s=.28,startAlong:r,endAlong:a,minY:o,maxY:l,lightColor:c=14676726,lightIntensity:h=28,lightDistance:u=22,inwardSign:d=1,withLights:p=!0}=e,m=Math.min(r,a),x=Math.max(r,a),g=s*.5,f=.28;if(t==="Z"){if(this.addBlock(i-g-.06,i+g+.06,o,o+f,m,x,this.materials.whiteTile,{climbable:!1}),this.addBlock(i-g-.06,i+g+.06,l-f,l,m,x,this.materials.whiteTile,{climbable:!1}),this.addBlock(i-g,i+g,o+f,l-f,m,x,this.materials.glassBlock,{climbable:!1,surface:"glass",castShadow:!1}),p){const A=x-m,M=Math.max(1,Math.round(A/8.5));for(let v=0;v<M;v++){const _=m+(v+.5)/M*A,w=i+d*1.4,T=new pn(c,h,u,1.45);T.position.set(w,(o+l)*.5,_),this.group.add(T),this.registerWaterLight(w+d*2.5,_,u*.65,.85)}}}else if(this.addBlock(m,x,o,o+f,i-g-.06,i+g+.06,this.materials.whiteTile,{climbable:!1}),this.addBlock(m,x,l-f,l,i-g-.06,i+g+.06,this.materials.whiteTile,{climbable:!1}),this.addBlock(m,x,o+f,l-f,i-g,i+g,this.materials.glassBlock,{climbable:!1,surface:"glass",castShadow:!1}),p){const A=x-m,M=Math.max(1,Math.round(A/8.5));for(let v=0;v<M;v++){const _=m+(v+.5)/M*A,w=i+d*1.4,T=new pn(c,h,u,1.45);T.position.set(_,(o+l)*.5,w),this.group.add(T),this.registerWaterLight(_,w+d*2.5,u*.65,.85)}}}addStaircase(e){const{axis:t,startPos:i,endPos:s,crossMin:r,crossMax:a,startY:o,endY:l,baseY:c,steps:h,mat:u=this.materials.whiteTile,castShadow:d=!0}=e,p=(s-i)/h,m=(l-o)/h;for(let x=0;x<h;x++){const g=i+x*p,f=i+(x+1)*p,A=Math.min(g,f),M=Math.max(g,f),v=o+(x+1)*m;t==="-Z"||t==="+Z"?this.addBlock(r,a,c,v,A,M,u,{collide:!0,castShadow:d,climbable:!0,aoBottom:.86,aoTop:.98}):this.addBlock(A,M,c,v,r,a,u,{collide:!0,castShadow:d,climbable:!0,aoBottom:.86,aoTop:.98})}}addSpiralStaircase(e){const{cx:t,cz:i,coreRadius:s,outerRadius:r,startAngle:a,totalAngle:o,startY:l,endY:c,steps:h,mat:u=this.materials.whiteTile}=e,d=o/h,p=(c-l)/h;for(let m=0;m<h;m++){const x=a+m*d,g=x+d*1.08,f=l+(m+1)*p,A=m<4?Math.min(l-.6,-1.2):f-Math.max(.62,Math.abs(p)*2.6),M=Math.min(x,g),v=Math.max(x,g);this.addCurvedWallArc({cx:t,cz:i,rInner:s*.96,rOuter:r,startAngle:M,endAngle:v,minY:A,maxY:f,segments:5,mat:u,collide:!1,castShadow:!0});const _=(x+g)*.5,w=(s+r)*.5,T=t+Math.cos(_)*w,E=i+Math.sin(_)*w,S=Math.max(.65,(r-s)*.48);this.colliders.push({minX:T-S,maxX:T+S,minY:A,maxY:f,minZ:E-S,maxZ:E+S,climbable:!0})}}addChromePoolLadder(e){const{x:t,z:i,normalX:s,normalZ:r,minY:a,maxY:o,topExitOffset:l=.85,topExitX:c,topExitZ:h,deckReturn:u=!0,style:d="chrome"}=e,p=d==="steel"?this.materials.weatheredSteel:this.materials.chromeMetal,m=Math.hypot(s,r)||1,x=s/m,g=r/m,f=d==="steel"?.54:.58,A=.18,M=d==="steel"?.028:.025,v=d==="steel"?.017:.018,_=.24,w=o+.54,T=A-_*2,E=new Nn;E.userData.staticMergeableGroup=!0,this.group.add(E),E.position.set(t,0,i),E.rotation.y=Math.atan2(x,g);const S=u?w:o+.92,y=S-a,b=new Et(M,M,y,12),B=new Et(v,v,f,10);B.rotateZ(Math.PI/2);const R=A+.05,P=new Et(M*.72,M*.72,R,10);P.rotateX(Math.PI/2);const I=new Et(.058,.062,.028,14);I.rotateX(Math.PI/2);const F=new er(M,10,8);this.disposables.push(b,B,P,I,F);let z=null,O=null,H=null;if(u){z=new el(_,M,12,22,Math.PI);const Y=w-(o-.02);O=new Et(M,M,Y,12),H=new Et(.062,.068,.032,16),this.disposables.push(z,O,H)}const Q=[],oe=o-a,ee=Math.max(2,Math.ceil(oe/2.6)+1);for(let Y=0;Y<ee;Y++){const he=ee===1?.5:Y/(ee-1);Q.push(se.lerp(a+.16,o-.14,he))}for(const Y of[-1,1]){const he=Y*(f*.5),de=new Ne(b,p);de.position.set(he,(a+S)*.5,A),de.castShadow=!0,E.add(de);const De=new Ne(F,p);if(De.position.set(he,a,A),E.add(De),u&&z&&O&&H){const Ae=new Ne(z,p);Ae.rotation.y=Math.PI/2,Ae.position.set(he,w,A-_),Ae.castShadow=!0,E.add(Ae);const Ce=w-(o-.02),He=new Ne(O,p);He.position.set(he,o-.02+Ce*.5,T),He.castShadow=!0,E.add(He);const le=new Ne(H,p);le.position.set(he,o+.014,T),E.add(le)}else{const Ae=new Ne(F,p);Ae.position.set(he,S,A),E.add(Ae)}for(const Ae of Q){const Ce=new Ne(P,p);Ce.position.set(he,Ae,(A-.05)*.5),Ce.castShadow=!0,E.add(Ce);const He=new Ne(I,p);He.position.set(he,Ae,.012),E.add(He)}}const ve=.32,W=Math.max(3,Math.floor((o-a-.22)/ve));for(let Y=0;Y<=W;Y++){const he=a+.24+Y*ve;if(he>o-.08)break;const de=new Ne(B,p);de.position.set(0,he,A),de.castShadow=!0,E.add(de)}this.ladders.push({x:t+x*(A+.42),z:i+g*(A+.42),normalX:x,normalZ:g,minY:a,maxY:o,topExitX:c??t-x*l,topExitY:o+.02,topExitZ:h??i-g*l,material:d})}addChromeHandrail(e){const{axis:t,crossPos:i,startAlong:s,endAlong:r,deckY:a,height:o=1.04,collide:l=!1}=e,c=Math.min(s,r),h=Math.max(s,r),u=h-c;if(u<.3)return;const d=this.materials.chromeMetal,p=new Et(.024,.024,u,10),m=new Et(.016,.016,u,8);t==="X"?(p.rotateZ(Math.PI/2),m.rotateZ(Math.PI/2)):(p.rotateX(Math.PI/2),m.rotateX(Math.PI/2));const x=new Et(.022,.022,o,10),g=new Et(.052,.056,.024,12);this.disposables.push(p,m,x,g);const f=(c+h)*.5,A=new Ne(p,d),M=new Ne(m,d);t==="X"?(A.position.set(f,a+o,i),M.position.set(f,a+o*.52,i)):(A.position.set(i,a+o,f),M.position.set(i,a+o*.52,f)),A.castShadow=!0,this.group.add(A,M);const v=Math.max(2,Math.ceil(u/2.6)+1);for(let _=0;_<v;_++){const w=c+u*_/(v-1),T=new Ne(x,d),E=new Ne(g,d);t==="X"?(T.position.set(w,a+o*.5,i),E.position.set(w,a+.012,i)):(T.position.set(i,a+o*.5,w),E.position.set(i,a+.012,w)),T.castShadow=!0,this.group.add(T,E)}l&&(t==="X"?this.colliders.push({minX:c,maxX:h,minY:a,maxY:a+o,minZ:i-.08,maxZ:i+.08,climbable:!1,blocksWater:!1}):this.colliders.push({minX:i-.08,maxX:i+.08,minY:a,maxY:a+o,minZ:c,maxZ:h,climbable:!1,blocksWater:!1}))}addSubmergedPoolDrain(e,t,i,s=1.35){const r=new Lt(s+.28,s+.28);r.rotateX(-Math.PI/2),Ln(r,e,t+.008,i,t,t+.2,.9,.95);const a=new Lt(s,s);a.rotateX(-Math.PI/2),this.disposables.push(r,a);const o=new Ne(r,this.materials.accentTile);o.position.set(e,t+.008,i),o.receiveShadow=!0;const l=new Ne(a,this.materials.stainlessGrate);l.position.set(e,t+.014,i),l.receiveShadow=!0,this.group.add(o,l)}addWallVentGrate(e,t,i,s,r,a=1.1,o=.52){const l=new Lt(a,o);this.disposables.push(l);const c=new Ne(l,this.materials.stainlessGrate);c.position.set(e+s*.02,t,i+r*.02),c.rotation.y=Math.atan2(s,r),c.receiveShadow=!0,this.group.add(c)}addRecessedUnderwaterLamp(e){const{x:t,y:i,z:s,normalX:r,normalZ:a,color:o=8450296,intensity:l=18,distance:c=18,withBeam:h=!0}=e,u=new jr(.18,.26,20),d=new Kr(.18,20),p=new ze(o),m=new tn({color:new ze(p.r*2.1,p.g*2.1,p.b*2.1),toneMapped:!1});this.disposables.push(u,d,m);const x=Math.atan2(r,a),g=new Ne(u,this.materials.chromeMetal);g.position.set(t+r*.02,i,s+a*.02),g.rotation.y=x;const f=new Ne(d,m);f.position.set(t+r*.024,i,s+a*.024),f.rotation.y=x,this.group.add(g,f);const A=new pn(o,l,c,1.5);if(A.position.set(t+r*.45,i,s+a*.45),this.group.add(A),this.registerWaterLight(t+r*2.2,s+a*2.2,c*.65,.65),h){const M=Math.min(9.5,c*.48),v=new Et(.18,1.45,M,18,1,!0);v.rotateX(Math.PI/2);const _=Ur(o,.11,!0);this.disposables.push(v,_),this.animatedShaftMats.push(_);const w=new Ne(v,_);w.position.set(t+r*(M*.5+.08),i,s+a*(M*.5+.08)),w.rotation.y=x,w.renderOrder=1,this.group.add(w)}}addLonelyDoor(e){const{x:t,floorY:i,z:s,normalX:r,normalZ:a,ajarAngle:o=0,glowColor:l=16770744,glowIntensity:c=0}=e,h=new Nn;h.position.set(t,i,s),h.rotation.y=Math.atan2(r,a),this.group.add(h);const u=1.48,d=2.68,p=u*.5,m=new Kt(.18,d+.18,.28),x=new Kt(u+.36,.18,.28),g=new Kt(u-.04,d-.03,.09),f=new er(.052,14,10);this.disposables.push(m,x,g,f);const A=new Ne(m,this.materials.chromeMetal);A.position.set(-p-.09,(d+.18)*.5,.04),A.castShadow=!0;const M=new Ne(m,this.materials.chromeMetal);M.position.set(p+.09,(d+.18)*.5,.04),M.castShadow=!0;const v=new Ne(x,this.materials.chromeMetal);v.position.set(0,d+.09,.04),v.castShadow=!0,h.add(A,M,v);const _=new Nn;_.position.set(-p+.02,0,.06),_.rotation.y=o,h.add(_);const w=new Ne(g,this.materials.paintedDoor);w.position.set(p-.02,d*.5,0),w.castShadow=!0,w.receiveShadow=!0;const T=new Ne(f,this.materials.brushedBrass);if(T.position.set(u-.2,1.12,.08),_.add(w,T),c>.1){const E=new pn(l,c,16,1.45);E.position.set(0,1.8,.65),h.add(E)}return _}addSkylightWell(e){const{cx:t,cz:i,w:s,d:r,ceilingY:a,wellHeight:o,beamLength:l,lightColor:c=16773340,lightIntensity:h,lightDistance:u,bounceColor:d=15265769,bounceIntensity:p=4.2,shaftColor:m=16772048,shaftOpacity:x=.11,castShadow:g=!1,tiltX:f=0,tiltZ:A=0,underwaterBeamDepth:M=0,useGlassBlocks:v=!1}=e,_=.36,w=a+o;this.addBlock(t-s/2-_,t-s/2,a,w,i-r/2,i+r/2,this.materials.whiteTile,{collide:!1}),this.addBlock(t+s/2,t+s/2+_,a,w,i-r/2,i+r/2,this.materials.whiteTile,{collide:!1}),this.addBlock(t-s/2-_,t+s/2+_,a,w,i-r/2-_,i-r/2,this.materials.whiteTile,{collide:!1}),this.addBlock(t-s/2-_,t+s/2+_,a,w,i+r/2,i+r/2+_,this.materials.whiteTile,{collide:!1});const T=new Lt(s,r);T.rotateX(Math.PI/2),this.disposables.push(T);const E=new Ne(T,v?this.materials.glassBlock:this.skylightMat);E.position.set(t,w-.04,i),this.group.add(E);const S=new Fo(c,h,u,Math.PI*.44,.82,1.45);S.position.set(t,a+o*.45,i);const y=t+f*l,b=i+A*l;if(S.target.position.set(y,-1.2,b),g&&(S.castShadow=!0,S.shadow.mapSize.set(1024,1024),S.shadow.bias=-42e-5,S.shadow.normalBias=.032,S.shadow.camera.near=.8,S.shadow.camera.far=u),this.group.add(S,S.target),this.registerWaterLight(y,b,Math.max(s,r)*1.45+6.5,1),p>.1){const B=new pn(d,p,u*.85,1.5);B.position.set(t+f*2.2,Math.min(a-2,4),i+A*2.2),this.group.add(B)}if(x>.005){const B=Math.min(s,r)*.46,R=B*1.85,P=new Et(B,R,l,24,1,!0),I=Ur(m,x,!1);this.disposables.push(P,I),this.animatedShaftMats.push(I);const F=new Ne(P,I);if(F.position.set(t+f*l*.45,a-l*.5+.2,i+A*l*.45),F.rotation.z=-f*.45,F.rotation.x=A*.45,F.renderOrder=3,this.group.add(F),M>.2){const z=new Et(B*1.15,B*2.05,M,24,1,!0),O=Ur(m,Math.min(.22,x*1.35),!0);this.disposables.push(z,O),this.animatedShaftMats.push(O);const H=new Ne(z,O);H.position.set(t+f*l*.65,-M*.5-.04,i+A*l*.65),H.renderOrder=1,this.group.add(H)}}}addRecessedCeilingLight(e){const{x:t,ceilingY:i,z:s,w:r=1.8,d:a=1.8,color:o=15398650,intensity:l=28,distance:c=24,hdrScale:h=1.9,circular:u=!1}=e,d=new ze(o),p=new tn({color:new ze(d.r*h,d.g*h,d.b*h),toneMapped:!1});if(u){const m=r*.5,x=new jr(m,m+.09,20);x.rotateX(Math.PI/2);const g=new Kr(m,20);g.rotateX(Math.PI/2),this.disposables.push(x,g,p);const f=new Ne(x,this.materials.chromeMetal);f.position.set(t,i-.015,s);const A=new Ne(g,p);A.position.set(t,i-.022,s),this.group.add(f,A)}else{const m=new Kt(r+.22,.1,a+.22),x=new Lt(r,a);x.rotateX(Math.PI/2),this.disposables.push(m,x,p);const g=new Ne(m,this.materials.chromeMetal);g.position.set(t,i+.02,s);const f=new Ne(x,p);f.position.set(t,i-.032,s),this.group.add(g,f)}if(l>.1){const m=new pn(o,l,c,1.48);return m.position.set(t,i-.55,s),this.group.add(m),this.registerWaterLight(t,s,c*.55,Math.min(.85,l/42)),m}return null}buildQuadPrism(e,t,i,s,r=!0,a=.86,o=.97){const{p000:l,p100:c,p010:h,p110:u,p001:d,p101:p,p011:m,p111:x}=e,g=[],f=(v,_,w,T)=>{g.push(v[0],v[1],v[2],_[0],_[1],_[2],w[0],w[1],w[2],v[0],v[1],v[2],w[0],w[1],w[2],T[0],T[1],T[2])};f(h,m,x,u),f(l,c,p,d),f(d,p,x,m),f(c,l,h,u),f(p,c,u,x),f(l,d,m,h);const A=new wt;A.setAttribute("position",new je(g,3)),Ln(A,0,0,0,t,i,a,o),this.disposables.push(A);const M=new Ne(A,s);return M.castShadow=r,M.receiveShadow=!0,this.group.add(M),M}addSlopedRamp(e){const{axis:t,startPos:i,endPos:s,crossMin:r,crossMax:a,startY:o,endY:l,baseY:c,slabThickness:h=.72,mat:u=this.materials.whiteTile,castShadow:d=!0,blocksWater:p}=e,m=Math.min(i,s),x=Math.max(i,s),g=s>=i,f=g?o:l,A=g?l:o,M=c!==void 0?Math.min(c,f-.12):f-h,v=c!==void 0?Math.min(c,A-.12):A-h,_=Math.min(M,v),w=Math.max(f,A);t==="+Z"||t==="-Z"?this.buildQuadPrism({p000:[r,M,m],p100:[a,M,m],p010:[r,f,m],p110:[a,f,m],p001:[r,v,x],p101:[a,v,x],p011:[r,A,x],p111:[a,A,x]},_,w,u,d):this.buildQuadPrism({p000:[m,M,r],p100:[x,v,r],p010:[m,f,r],p110:[x,A,r],p001:[m,M,a],p101:[x,v,a],p011:[m,f,a],p111:[x,A,a]},_,w,u,d);const T=Math.abs(A-f),E=Math.max(8,Math.ceil(T/.14)),S=(x-m)/E,y=Math.min(.06,S*.2);for(let b=0;b<E;b++){const B=(b+.5)/E,R=se.lerp(f,A,B),P=c!==void 0?Math.min(c,R-.15):R-h,I=m+b*S-(b>0?y:0),F=m+(b+1)*S+(b<E-1?y:0),z=p??(P<st+.1&&R>st-.04);t==="+Z"||t==="-Z"?this.colliders.push({minX:r,maxX:a,minY:P,maxY:R,minZ:I,maxZ:F,climbable:!0,blocksWater:z}):this.colliders.push({minX:I,maxX:F,minY:P,maxY:R,minZ:r,maxZ:a,climbable:!0,blocksWater:z})}}addInfiniteCeilingLightGrid(e){const{minX:t,maxX:i,minZ:s,maxZ:r,ceilingY:a,spacingX:o=5.6,spacingZ:l=5.6,panelW:c=1.95,panelD:h=1.95,panelColor:u=new ze(2.45,2.68,2.82),slabThickness:d=.8,lightColor:p=15267580,lightIntensity:m=42,lightDistance:x=42,lightGridStride:g=5,collide:f=!0,mat:A=this.materials.whiteTile,excludeRects:M=[]}=e;M.length===0?this.addBlock(t,i,a,a+d,s,r,A,{collide:f,climbable:!1,blocksWater:!1,castShadow:!1}):this.addCeilingWithCutouts(t,i,s,r,a,M.map(y=>({cx:(y.minX+y.maxX)*.5,cz:(y.minZ+y.maxZ)*.5,w:y.maxX-y.minX,d:y.maxZ-y.minZ})),A);const v=Math.max(1,Math.floor((i-t)/o)),_=Math.max(1,Math.floor((r-s)/l)),w=(t+i)*.5-(v-1)*o*.5,T=(s+r)*.5-(_-1)*l*.5,E=[],S=[];for(let y=0;y<_;y++){const b=T+y*l;for(let B=0;B<v;B++){const R=w+B*o;M.some(I=>R+c*.55>I.minX&&R-c*.55<I.maxX&&b+h*.55>I.minZ&&b-h*.55<I.maxZ)||(E.push([R,b]),m>0&&g>0&&B%g===Math.floor(g/2)&&y%g===Math.floor(g/2)&&S.push([R,b]))}}if(E.length>0){const y=new Kt(c+.16,.05,h+.16),b=new Lt(c,h);b.rotateX(Math.PI/2);const B=new tn({color:u,toneMapped:!1});this.disposables.push(y,b,B);const R=new Nt(y,this.materials.chromeMetal,E.length),P=new Nt(b,B,E.length),I=new Mt;for(let F=0;F<E.length;F++){const[z,O]=E[F];I.position.set(z,a-.012,O),I.rotation.set(0,0,0),I.scale.set(1,1,1),I.updateMatrix(),R.setMatrixAt(F,I.matrix),I.position.set(z,a-.042,O),I.updateMatrix(),P.setMatrixAt(F,I.matrix)}R.instanceMatrix.needsUpdate=!0,P.instanceMatrix.needsUpdate=!0,R.frustumCulled=!1,P.frustumCulled=!1,this.group.add(R,P)}for(const[y,b]of S){const B=new pn(p,m,x,1.38);B.position.set(y,a-.75,b),this.group.add(B),this.registerWaterLight(y,b,x*.65,.78)}}addPillWall(e){const{axis:t,centerCross:i,startAlong:s,endAlong:r,thickness:a,minY:o,maxY:l,roundStart:c=!0,roundEnd:h=!0,mat:u=this.materials.whiteTile,castShadow:d=!0,blocksWater:p=!0}=e,m=a*.5,x=Math.min(s,r),g=Math.max(s,r),f=c?x+m:x,A=h?g-m:g;if(A>f+.02&&(t==="Z"?this.addBlock(i-m,i+m,o,l,f,A,u,{collide:!0,climbable:!1,castShadow:d,blocksWater:p}):this.addBlock(f,A,o,l,i-m,i+m,u,{collide:!0,climbable:!1,castShadow:d,blocksWater:p})),c){const M=t==="Z"?i:f,v=t==="Z"?f:i;this.addCylinderColumn(M,v,m,o,l,u,!0,d,!1,28)}if(h){const M=t==="Z"?i:A,v=t==="Z"?A:i;this.addCylinderColumn(M,v,m,o,l,u,!0,d,!1,28)}}addPrecisionSpiralStaircase(e){const{cx:t,cz:i,coreRadius:s,outerRadius:r,startAngle:a,totalAngle:o,startY:l,endY:c,steps:h,treadThickness:u=.28,solidBottomSteps:d=4,mat:p=this.materials.whiteTile}=e,m=o/h,x=(c-l)/h,g=r-s,f=Math.abs(m)*((s+r)*.5),A=Math.max(.46,Math.min(1.4,f*.68)),M=Math.max(2,Math.ceil(g/(A*1.25)));for(let v=0;v<h;v++){const _=a+v*m,w=_+m*1.18,T=l+(v+1)*x,E=v<d?Math.min(l-.55,-.65):T-Math.max(u,Math.abs(x)*1.45),S=Math.min(_,w),y=Math.max(_,w);this.addCurvedWallArc({cx:t,cz:i,rInner:s*.94,rOuter:r,startAngle:S,endAngle:y,minY:E,maxY:T,segments:5,mat:p,collide:!1,castShadow:!0});const b=(_+w)*.5;for(let B=0;B<M;B++){const R=M===1?.5:(B+.5)/M,P=se.lerp(s+Math.min(.35,A*.5),r-Math.min(.35,A*.5),R),I=t+Math.cos(b)*P,F=i+Math.sin(b)*P;this.colliders.push({minX:I-A,maxX:I+A,minY:E,maxY:T,minZ:F-A,maxZ:F+A,climbable:!0,blocksWater:E<st&&T>st})}}}addSlantedWallWithSkylights(e){const{alongAxis:t,alongMin:i,alongMax:s,baseCross:r,topCross:a,minY:o,maxY:l,outwardSign:c,wallThickness:h=1.6,skylights:u=[],mat:d=this.materials.whiteTile,collide:p=!0}=e,m=M=>se.lerp(r,a,M),x=M=>se.lerp(o,l,M),g=(M,v,_,w,T=h)=>{if(v-M<.04||w-_<.005)return;const E=m(_),S=m(w),y=E+c*T,b=S+c*T,B=x(_),R=x(w),P=Math.min(E,y),I=Math.max(E,y),F=Math.min(S,b),z=Math.max(S,b);t==="Z"?this.buildQuadPrism({p000:[P,B,M],p100:[I,B,M],p010:[F,R,M],p110:[z,R,M],p001:[P,B,v],p101:[I,B,v],p011:[F,R,v],p111:[z,R,v]},o,l,d,!0):this.buildQuadPrism({p000:[M,B,P],p100:[v,B,P],p010:[M,R,F],p110:[v,R,F],p001:[M,B,I],p101:[v,B,I],p011:[M,R,z],p111:[v,R,z]},o,l,d,!0)},f=[...u].sort((M,v)=>M.start-v.start);let A=i;for(const M of f){const v=se.clamp(M.start,i,s),_=se.clamp(M.end,i,s);v>A+.04&&g(A,v,0,1),M.tMin>.01&&g(v,_,0,M.tMin),M.tMax<.99&&g(v,_,M.tMax,1);const w=M.recessDepth??2.2,T=new tn({color:new ze(2.45,2.38,2.15),toneMapped:!1,side:kt});this.disposables.push(T);const E=m(M.tMin)+c*w,S=m(M.tMax)+c*w,y=x(M.tMin),b=x(M.tMax);g(v,v+.28,M.tMin,M.tMax,w),g(_-.28,_,M.tMin,M.tMax,w),g(v,_,Math.max(0,M.tMin-.04),M.tMin,w),g(v,_,M.tMax,Math.min(1,M.tMax+.04),w);const B=v+.24,R=_-.24,P=E-c*.08,I=S-c*.08,F=t==="Z"?[P,y,B,P,y,R,I,b,R,P,y,B,I,b,R,I,b,B]:[B,y,P,R,y,P,R,b,I,B,y,P,R,b,I,B,b,I],z=new wt;z.setAttribute("position",new je(F,3)),z.computeVertexNormals(),this.disposables.push(z);const O=new Ne(z,T);this.group.add(O);const H=Math.max(.6,R-B),Q=(v+_)*.5,oe=(E+S)*.5,ee=(y+b)*.5,ve=M.lightIntensity??135;if(ve>0){const Y=new Fo(M.lightColor??16773330,ve,M.lightDistance??46,Math.PI*.44,.78,1.35),he=-c*1.4,de=m(M.tMin)-c*6.5;t==="Z"?(Y.position.set(oe+he,ee,Q),Y.target.position.set(de,-.5,Q),this.registerWaterLight(de,Q,14,.92)):(Y.position.set(Q,ee,oe+he),Y.target.position.set(Q,-.5,de),this.registerWaterLight(Q,de,14,.92)),this.group.add(Y,Y.target)}const W=M.shaftOpacity??.095;if(W>.005){const Y=t==="Z"?new N(oe-c*.6,ee,Q):new N(Q,ee,oe-c*.6),he=t==="Z"?new N(m(M.tMin)-c*6.2,-.2,Q):new N(Q,-.2,m(M.tMin)-c*6.2),de=new N().subVectors(Y,he),De=Math.max(4,de.length()),Ae=new Et(H*.34,H*.68,De,16,1,!0),Ce=Ur(M.shaftColor??16772304,W,!1);this.disposables.push(Ae,Ce),this.animatedShaftMats.push(Ce);const He=new Ne(Ae,Ce);He.position.copy(Y).add(he).multiplyScalar(.5),He.quaternion.setFromUnitVectors(new N(0,1,0),de.normalize()),He.renderOrder=3,this.group.add(He)}A=Math.max(A,_)}if(A<s-.04&&g(A,s,0,1),p){const M=Math.max(8,Math.ceil((l-o)/.65));for(let v=0;v<M;v++){const _=v/M,w=(v+1)/M,T=x(_),E=x(w),S=c>0?Math.min(m(_),m(w)):Math.max(m(_),m(w)),y=S+c*h,b=Math.min(S,y),B=Math.max(S,y),R=T<st+.1&&E>st-.04;t==="Z"?this.colliders.push({minX:b,maxX:B,minY:T,maxY:E,minZ:i,maxZ:s,climbable:!1,blocksWater:R}):this.colliders.push({minX:i,maxX:s,minY:T,maxY:E,minZ:b,maxZ:B,climbable:!1,blocksWater:R})}}}addPerforatedDeckGrid(e){const{minX:t,maxX:i,minZ:s,maxZ:r,deckMinY:a,deckMaxY:o,cutouts:l,mat:c=this.materials.whiteTile,copingHeight:h=.14,copingWidth:u=.42,copingMat:d=this.materials.whiteTile,blocksWater:p=a<st+.1&&o>st-.04}=e,m=new Set([t,i]),x=new Set([s,r]);for(const A of l)m.add(se.clamp(A.minX,t,i)),m.add(se.clamp(A.maxX,t,i)),x.add(se.clamp(A.minZ,s,r)),x.add(se.clamp(A.maxZ,s,r));const g=Array.from(m).sort((A,M)=>A-M),f=Array.from(x).sort((A,M)=>A-M);for(let A=0;A<f.length-1;A++){const M=f[A],v=f[A+1];if(v-M<.02)continue;const _=(M+v)*.5;let w=null;for(let T=0;T<g.length-1;T++){const E=g[T],S=g[T+1];if(S-E<.02)continue;const y=(E+S)*.5;l.some(B=>y>B.minX+.005&&y<B.maxX-.005&&_>B.minZ+.005&&_<B.maxZ-.005)?w!==null&&(this.addBlock(w,E,a,o,M,v,c,{collide:!0,climbable:!0,blocksWater:p}),w=null):w===null&&(w=E)}w!==null&&this.addBlock(w,g[g.length-1],a,o,M,v,c,{collide:!0,climbable:!0,blocksWater:p})}if(h>.01)for(const A of l){const M=u,v=h;this.addBlock(A.minX-M,A.maxX+M,o,o+v,A.minZ-M,A.minZ,d,{collide:!0,climbable:!0,blocksWater:!1}),this.addBlock(A.minX-M,A.maxX+M,o,o+v,A.maxZ,A.maxZ+M,d,{collide:!0,climbable:!0,blocksWater:!1}),this.addBlock(A.minX-M,A.minX,o,o+v,A.minZ,A.maxZ,d,{collide:!0,climbable:!0,blocksWater:!1}),this.addBlock(A.maxX,A.maxX+M,o,o+v,A.minZ,A.maxZ,d,{collide:!0,climbable:!0,blocksWater:!1})}}addMirroredCofferedCeiling(e){const{minX:t,maxX:i,minZ:s,maxZ:r,ceilingY:a,cofferDepth:o,cutouts:l,openShafts:c=[],mat:h=this.materials.whiteTile,litCoffers:u=!0,cofferLightColor:d=new ze(1.85,1.82,1.66)}=e,p=[...l,...c];this.addCeilingWithCutouts(t,i,s,r,a,p.map(g=>({cx:(g.minX+g.maxX)*.5,cz:(g.minZ+g.maxZ)*.5,w:g.maxX-g.minX,d:g.maxZ-g.minZ})),h);const m=.42,x=u?new tn({color:d,toneMapped:!1}):null;x&&this.disposables.push(x);for(const g of l)if(this.addBlock(g.minX-m,g.minX,a+.72,a+o,g.minZ,g.maxZ,h,{collide:!1,castShadow:!1}),this.addBlock(g.maxX,g.maxX+m,a+.72,a+o,g.minZ,g.maxZ,h,{collide:!1,castShadow:!1}),this.addBlock(g.minX-m,g.maxX+m,a+.72,a+o,g.minZ-m,g.minZ,h,{collide:!1,castShadow:!1}),this.addBlock(g.minX-m,g.maxX+m,a+.72,a+o,g.maxZ,g.maxZ+m,h,{collide:!1,castShadow:!1}),this.addBlock(g.minX-m,g.maxX+m,a+o,a+o+.42,g.minZ-m,g.maxZ+m,h,{collide:!1,blocksWater:!1,castShadow:!1}),x){const f=Math.max(1,(g.maxX-g.minX)*.72),A=Math.max(1,(g.maxZ-g.minZ)*.72),M=new Lt(f,A);M.rotateX(Math.PI/2),this.disposables.push(M);const v=new Ne(M,x);v.position.set((g.minX+g.maxX)*.5,a+o-.04,(g.minZ+g.maxZ)*.5),this.group.add(v)}}addCeilingWithCutouts(e,t,i,s,r,a,o=this.materials.whiteTile){if(a.length===0){this.addBlock(e,t,r,r+.72,i,s,o,{collide:!0,climbable:!1,blocksWater:!1});return}const c=new Set([e,t]),h=new Set([i,s]);for(const p of a)c.add(se.clamp(p.cx-p.w*.5,e,t)),c.add(se.clamp(p.cx+p.w*.5,e,t)),h.add(se.clamp(p.cz-p.d*.5,i,s)),h.add(se.clamp(p.cz+p.d*.5,i,s));const u=Array.from(c).sort((p,m)=>p-m),d=Array.from(h).sort((p,m)=>p-m);for(let p=0;p<d.length-1;p++){const m=d[p],x=d[p+1];if(x-m<.02)continue;const g=(m+x)*.5;let f=null;for(let A=0;A<u.length-1;A++){const M=u[A],v=u[A+1];if(v-M<.02)continue;const _=(M+v)*.5;a.some(T=>_>T.cx-T.w*.5+.005&&_<T.cx+T.w*.5-.005&&g>T.cz-T.d*.5+.005&&g<T.cz+T.d*.5-.005)?f!==null&&(this.addBlock(f,M,r,r+.72,m,x,o,{collide:!0,climbable:!1,blocksWater:!1}),f=null):f===null&&(f=M)}f!==null&&this.addBlock(f,u[u.length-1],r,r+.72,m,x,o,{collide:!0,climbable:!1,blocksWater:!1})}}optimizeStaticMeshes(){this.group.updateMatrixWorld(!0);const e=[],t=[],i=new ai,s=v=>{for(const _ of v.children){if(_ instanceof Nt){_.count>0&&(_.computeBoundingBox(),i.copy(_.boundingBox).applyMatrix4(_.matrixWorld),_.userData.worldMinY=i.min.y,_.userData.worldMaxY=i.max.y);continue}if(_ instanceof Nn&&_.userData.staticMergeableGroup===!0){s(_),t.push(_);continue}_ instanceof Ne&&_.visible&&!Array.isArray(_.material)&&!(_.material instanceof yt)&&!_.material.transparent&&_.geometry&&_.geometry.attributes.position&&(_.geometry.boundingBox||_.geometry.computeBoundingBox(),i.copy(_.geometry.boundingBox).applyMatrix4(_.matrixWorld),e.push({mesh:_,parent:v,cx:(i.min.x+i.max.x)*.5,cz:(i.min.z+i.max.z)*.5,minY:i.min.y,maxY:i.max.y}))}};s(this.group);const r=[];for(const v of e){const _=v.mesh,w=_.userData.tileBoxBounds;w&&Math.abs(_.quaternion.w)>.9999&&_.scale.x===1&&_.scale.y===1&&_.scale.z===1?r.push({mesh:_,min:[w.minX,w.minY,w.minZ],max:[w.maxX,w.maxY,w.maxZ],meta:w}):_.geometry instanceof Kt&&Math.abs(_.quaternion.w)>.9999&&_.geometry.boundingBox&&(i.copy(_.geometry.boundingBox).applyMatrix4(_.matrixWorld),r.push({mesh:_,min:[i.min.x,i.min.y,i.min.z],max:[i.max.x,i.max.y,i.max.z],meta:null}))}const a=10,o=.025,l=.015,c=v=>{if(v.length<=1)return v;v.sort((w,T)=>w[0]-T[0]);const _=[v[0]];for(let w=1;w<v.length;w++){const T=v[w],E=_[_.length-1];T[0]<=E[1]+.012?T[1]>E[1]&&(E[1]=T[1]):_.push(T)}return _},h=(v,_)=>{for(let w=0;w<v.length;w++)if(_>=v[w][0]&&_<=v[w][1])return!0;return!1},u=[],d=(v,_,w,T,E,S,y,b)=>{const B=[];for(const R of u){if(R.min[v]>_+o||R.max[v]<_-o)continue;if(T<0){if(R.min[w]>=E-l||R.max[w]<E-o)continue}else if(R.max[w]<=E+l||R.min[w]>E+o)continue;const P=Math.max(y,R.min[S]),I=Math.min(b,R.max[S]);I-P>.02&&B.push([P,I])}return c(B)},p=(v,_,w,T)=>{if(!(_<=w+.03||_>=T-.03)){for(let E=0;E<v.length;E++)if(Math.abs(v[E]-_)<.025)return;v.push(_)}},m=[{nAxis:0,nSign:1,uAxis:2,vAxis:1,flipWinding:!0},{nAxis:0,nSign:-1,uAxis:2,vAxis:1,flipWinding:!1},{nAxis:1,nSign:1,uAxis:0,vAxis:2,flipWinding:!0},{nAxis:1,nSign:-1,uAxis:0,vAxis:2,flipWinding:!1},{nAxis:2,nSign:1,uAxis:0,vAxis:1,flipWinding:!1},{nAxis:2,nSign:-1,uAxis:0,vAxis:1,flipWinding:!0}];for(let v=0;v<r.length;v++){const _=r[v],w=_.meta;if(!w)continue;u.length=0;for(const O of r)O!==_&&(O.min[0]>_.max[0]+o||O.max[0]<_.min[0]-o||O.min[1]>_.max[1]+o||O.max[1]<_.min[1]-o||O.min[2]>_.max[2]+o||O.max[2]<_.min[2]-o||u.push(O));const T=(w.minX+w.maxX)*.5,E=(w.minY+w.maxY)*.5,S=(w.minZ+w.maxZ)*.5,y=Math.max(.15,w.maxY-w.minY),b=[],B=[],R=[],P=[],I=[],F=[];for(let O=0;O<m.length;O++){const H=m[O],Q=H.nSign>0?_.max[H.nAxis]:_.min[H.nAxis],oe=_.min[H.uAxis],ee=_.max[H.uAxis],ve=_.min[H.vAxis],W=_.max[H.vAxis];if(ee-oe<.005||W-ve<.005)continue;const Y=d(H.nAxis,Q,H.uAxis,-1,oe,H.vAxis,ve,W),he=d(H.nAxis,Q,H.uAxis,1,ee,H.vAxis,ve,W),de=d(H.nAxis,Q,H.vAxis,-1,ve,H.uAxis,oe,ee),De=d(H.nAxis,Q,H.vAxis,1,W,H.uAxis,oe,ee),Ae=[oe,ee],Ce=[ve,W];for(const Z of de)p(Ae,Z[0],oe,ee),p(Ae,Z[1],oe,ee);for(const Z of De)p(Ae,Z[0],oe,ee),p(Ae,Z[1],oe,ee);for(const Z of Y)p(Ce,Z[0],ve,W),p(Ce,Z[1],ve,W);for(const Z of he)p(Ce,Z[0],ve,W),p(Ce,Z[1],ve,W);Ae.sort((Z,j)=>Z-j),Ce.sort((Z,j)=>Z-j);const He=H.nAxis===0?H.nSign:0,le=H.nAxis===1?H.nSign:0,$=H.nAxis===2?H.nSign:0,U=[0,0,0];U[H.nAxis]=Q;for(let Z=0;Z<Ce.length-1;Z++){const j=Ce[Z],ue=Ce[Z+1],Me=(j+ue)*.5,Fe=!h(Y,Me),ye=!h(he,Me);for(let L=0;L<Ae.length-1;L++){const D=Ae[L],q=Ae[L+1],re=(D+q)*.5,ce=!h(de,re),ae=!h(De,re),Re=b.length/3,ne=[[D,j],[q,j],[q,ue],[D,ue]];for(let te=0;te<4;te++){const Le=ne[te][0],pe=ne[te][1];U[H.uAxis]=Le,U[H.vAxis]=pe,b.push(U[0]-T,U[1]-E,U[2]-S),B.push(He,le,$),R.push(Le/Bt,pe/Bt);const Pe=se.clamp((U[1]-w.minY)/y,0,1),Ve=se.lerp(w.aoBottom,1,se.smoothstep(Pe,0,.35)),Qe=se.lerp(1,w.aoTop,se.smoothstep(Pe,.72,1)),Oe=Ve*Qe;P.push(Oe,Oe,Oe),I.push(Fe?Le-oe:a,ye?ee-Le:a,ce?pe-ve:a,ae?W-pe:a)}H.flipWinding?F.push(Re,Re+3,Re+2,Re,Re+2,Re+1):F.push(Re,Re+1,Re+2,Re,Re+2,Re+3)}}}const z=new wt;z.setAttribute("position",new je(b,3)),z.setAttribute("normal",new je(B,3)),z.setAttribute("uv",new je(R,2)),z.setAttribute("color",new je(P,3)),z.setAttribute("aEdgeDist",new je(I,4)),z.setIndex(F),z.computeBoundingBox(),z.computeBoundingSphere(),_.mesh.geometry=z,this.disposables.push(z)}const x=56,g=new Map;for(const v of e){const _=v.mesh.material,w=v.mesh.geometry.boundingBox;if(Math.max(w.max.x-w.min.x,w.max.z-w.min.z)>180){v.mesh.userData.worldMinY=v.minY,v.mesh.userData.worldMaxY=v.maxY;continue}const E=Math.floor(v.cx/x),S=Math.floor(v.cz/x),y=`${_.uuid}|${v.mesh.castShadow?1:0}|${v.mesh.receiveShadow?1:0}|${E}|${S}`;let b=g.get(y);b||(b=[],g.set(y,b)),b.push(v)}const f=new N,A=new N,M=new et;for(const v of g.values()){if(v.length<2){v[0].mesh.userData.worldMinY=v[0].minY,v[0].mesh.userData.worldMaxY=v[0].maxY;continue}let _=0,w=0,T=!1,E=!1,S=!1;for(const ve of v){const W=ve.mesh.geometry,Y=W.attributes.position.count;_+=Y,w+=W.index?W.index.count:Y,W.attributes.color&&(T=!0),W.attributes.uv&&(E=!0),W.attributes.aEdgeDist&&(S=!0)}const y=new Float32Array(_*3),b=new Float32Array(_*3),B=E?new Float32Array(_*2):null,R=T?new Float32Array(_*3):null,P=S?new Float32Array(_*4):null,I=_>65535?new Uint32Array(w):new Uint16Array(w);let F=0,z=0,O=1/0,H=-1/0;for(const ve of v){const W=ve.mesh,Y=W.geometry;Y.attributes.normal||Y.computeVertexNormals();const he=Y.attributes.position,de=Y.attributes.normal,De=Y.attributes.uv,Ae=Y.attributes.color,Ce=Y.attributes.aEdgeDist,He=he.count,le=W.matrixWorld;M.getNormalMatrix(le);for(let $=0;$<He;$++){f.fromBufferAttribute(he,$).applyMatrix4(le);const U=(F+$)*3;if(y[U]=f.x,y[U+1]=f.y,y[U+2]=f.z,f.y<O&&(O=f.y),f.y>H&&(H=f.y),A.fromBufferAttribute(de,$).applyMatrix3(M).normalize(),b[U]=A.x,b[U+1]=A.y,b[U+2]=A.z,B){const Z=(F+$)*2;B[Z]=De?De.getX($):0,B[Z+1]=De?De.getY($):0}if(R&&(R[U]=Ae?Ae.getX($):.96,R[U+1]=Ae?Ae.getY($):.96,R[U+2]=Ae?Ae.getZ($):.96),P){const Z=(F+$)*4;Ce?(P[Z]=Ce.getX($),P[Z+1]=Ce.getY($),P[Z+2]=Ce.getZ($),P[Z+3]=Ce.getW($)):(P[Z]=a,P[Z+1]=a,P[Z+2]=a,P[Z+3]=a)}}if(Y.index){const $=Y.index,U=$.count;for(let Z=0;Z<U;Z++)I[z+Z]=$.getX(Z)+F;z+=U}else{for(let $=0;$<He;$++)I[z+$]=F+$;z+=He}F+=He,ve.parent.remove(W)}const Q=new wt;Q.setAttribute("position",new xt(y,3)),Q.setAttribute("normal",new xt(b,3)),B&&Q.setAttribute("uv",new xt(B,2)),R&&Q.setAttribute("color",new xt(R,3)),P&&Q.setAttribute("aEdgeDist",new xt(P,4)),Q.setIndex(new xt(I,1)),Q.computeBoundingSphere(),Q.computeBoundingBox(),this.disposables.push(Q);const oe=v[0].mesh,ee=new Ne(Q,oe.material);ee.castShadow=oe.castShadow,ee.receiveShadow=oe.receiveShadow,ee.userData.worldMinY=O,ee.userData.worldMaxY=H,this.group.add(ee)}for(const v of t)v.children.length===0&&v.parent&&v.parent.remove(v)}async bakeLevelFieldAsync(e,t){this.optimizeStaticMeshes();const i=t?.resolution??192;let s=1/0,r=-1/0,a=1/0,o=-1/0;if(t)s=t.centerX-t.sizeX*.5,r=t.centerX+t.sizeX*.5,a=t.centerZ-t.sizeZ*.5,o=t.centerZ+t.sizeZ*.5;else{for(const I of this.colliders)I.maxX-I.minX>360||(s=Math.min(s,I.minX-8),r=Math.max(r,I.maxX+8),a=Math.min(a,I.minZ-8),o=Math.max(o,I.maxZ+8));Number.isFinite(s)||(s=-160,r=160,a=-160,o=160)}const l=(s+r)*.5,c=(a+o)*.5,h=Math.max(40,r-s),u=Math.max(40,o-a),d=new Float32Array(i*i),p=new Float32Array(i*i),m=new Float32Array(i*i),x=new Float32Array(i*i),g=this.colliders.filter(I=>I.blocksWater!==!1&&I.maxY>st-.04&&I.minY<st+.6),f=this.colliders.filter(I=>I.maxY<=st+.02),A=this.rings.filter(I=>I.maxY<=st+.02),M=this.rings.filter(I=>I.blocksWater!==!1&&I.maxY>st-.04&&I.minY<st+.6),v=(I,F,z)=>{const O=I-z.cx,H=F-z.cz;if(Math.abs(O)>z.rOuter||Math.abs(H)>z.rOuter)return!1;const Q=Math.hypot(O,H);if(Q<z.rInner||Q>z.rOuter)return!1;const oe=z.startAngle??0,ee=z.endAngle??Math.PI*2;if(Math.abs(ee-oe)>=Math.PI*2-.002)return!0;const ve=Math.min(oe,ee),W=Math.abs(ee-oe);let Y=(Math.atan2(H,O)-ve)%(Math.PI*2);return Y<0&&(Y+=Math.PI*2),Y<=W},_=this.colliders.filter(I=>I.minY>1.8&&I.minY<7.2&&I.maxX-I.minX<280),w=this.cylinders.filter(I=>!I.inverted&&I.maxY>st-.04&&I.minY<st+.6),T=Math.ceil(i/6);for(let I=0;I<i;I+=T){const F=Math.min(i,I+T);for(let z=I;z<F;z++){const O=c+((z+.5)/i-.5)*u,H=W=>O>=W.minZ&&O<=W.maxZ,Q=f.filter(H),oe=g.filter(H),ee=_.filter(H),ve=w.filter(W=>Math.abs(O-W.cz)<=W.radius);for(let W=0;W<i;W++){const Y=l+((W+.5)/i-.5)*h,he=z*i+W;let de=-36;for(const $ of Q)Y>=$.minX&&Y<=$.maxX&&$.maxY>de&&(de=$.maxY);for(let $=0;$<A.length;$++){const U=A[$];U.maxY>de&&v(Y,O,U)&&(de=U.maxY)}let De=!1;for(const $ of oe)if(Y>=$.minX&&Y<=$.maxX){De=!0;break}if(!De){for(let $=0;$<M.length;$++)if(v(Y,O,M[$])){De=!0;break}}if(!De)for(const $ of ve){const U=Y-$.cx,Z=O-$.cz;if(U*U+Z*Z<=$.radius*$.radius){De=!0;break}}const Ae=Math.max(0,st-de),Ce=!De&&Ae>.04?1:0;d[he]=Ce,x[he]=se.clamp(Ae/12,0,1);let He=this.globalWaterSunlit;for(let $=0;$<this.waterLights.length;$++){const U=this.waterLights[$],Z=(Y-U.x)*(Y-U.x)+(O-U.z)*(O-U.z),j=U.radius*U.radius;if(Z<j){const ue=1-Math.sqrt(Z/j);He=Math.max(He,ue*ue*U.strength)}}p[he]=Ce*se.clamp(He,0,1);let le=.94;for(const $ of ee)if(Y>=$.minX&&Y<=$.maxX){const U=se.clamp(($.minY-2.2)/5,0,1);le=Math.min(le,.72+.22*U)}le=Math.min(1,le+He*.14),m[he]=le}}e?.(F/i*.78),await xi()}const E=(I,F)=>{let z=I,O=new Float32Array(i*i);for(let H=0;H<F;H++){for(let Q=0;Q<i;Q++){const oe=Q*i;for(let ee=0;ee<i;ee++){const ve=Math.max(0,ee-2),W=Math.max(0,ee-1),Y=Math.min(i-1,ee+1),he=Math.min(i-1,ee+2);O[oe+ee]=z[oe+ve]*.0625+z[oe+W]*.25+z[oe+ee]*.375+z[oe+Y]*.25+z[oe+he]*.0625}}for(let Q=0;Q<i;Q++){const oe=Math.max(0,Q-2)*i,ee=Math.max(0,Q-1)*i,ve=Q*i,W=Math.min(i-1,Q+1)*i,Y=Math.min(i-1,Q+2)*i;for(let he=0;he<i;he++)z[ve+he]=O[oe+he]*.0625+O[ee+he]*.25+O[ve+he]*.375+O[W+he]*.25+O[Y+he]*.0625}}return z},S=E(d,2),y=E(p,3),b=E(m,3),B=E(x,2);e?.(.95),await xi();const R=new Uint8Array(i*i*4);for(let I=0;I<i*i;I++){const F=I*4;R[F]=Math.round(se.clamp(S[I],0,1)*255),R[F+1]=Math.round(se.clamp(y[I],0,1)*255),R[F+2]=Math.round(se.clamp(b[I],0,1)*255),R[F+3]=Math.round(se.clamp(B[I],0,1)*255)}const P=new Ts(R,i,i,Vt);return P.minFilter=At,P.magFilter=At,P.wrapS=vn,P.wrapT=vn,P.needsUpdate=!0,this.disposables.push(P),e?.(1),{texture:P,centerX:l,centerZ:c,sizeX:h,sizeZ:u,depthGrid:B,gridRes:i}}updateAnimatedShafts(e){for(let t=0;t<this.animatedShaftMats.length;t++)this.animatedShaftMats[t].uniforms.uTime.value=e}dispose(){for(const e of this.disposables)e.dispose()}}const yn=268,Jt=76,cs=64,Yr=67,vi=24,Au=2*Math.PI,fn=6,ys=6.72,ds=6,Rt=ys+(ds-1)*fn,mn=-.72,gn=yn+Jt,zn=yn-Jt,Bn=gn+64,Bx=new N(0,mn,Bn-6),Ux=[{id:"inlet",label:"STAGE 01 · FLOODED PASSAGE",minX:-6,maxX:6,minZ:gn,maxZ:Bn},{id:"descent",label:"STAGE 01 · THE LIGHT TUNNEL",minX:-6,maxX:6,minZ:86,maxZ:zn},{id:"crown",label:"STAGE 01 · THE LAST GALLERY",minX:-Jt,maxX:Jt,minZ:zn,maxZ:gn,minY:Rt-.1},{id:"arcades",label:"STAGE 01 · THE RISING ARCADES",minX:-Jt,maxX:Jt,minZ:zn,maxZ:gn,minY:1},{id:"well",label:"STAGE 01 · THE TIDAL WELL",minX:-Jt,maxX:Jt,minZ:zn,maxZ:gn}],zs={collide:!1,castShadow:!1},wu={climbable:!1},ti=(n,e,t)=>new N(n*Math.cos(e),t,yn+n*Math.sin(e));function Fx(n){const{accentTile:e,cobaltMosaicTile:t,stainlessGrate:i,whiteTile:s}=n.materials;n.addBlock(-4,4,-2,mn,gn,Bn,s),n.addBlock(-5,5,-2,6,Bn,Bn+1,e,wu),n.addSmoothArchedWall({orientation:"Z",planeMin:gn-.15,planeMax:Bn,spanMin:-5,spanMax:5,openCenter:0,openWidth:8,floorY:-2,springY:2.4,topY:6});for(const r of[-1,1]){const a=3.98*r;n.addBlock(a-.03,a+.03,-.74,.48,gn,Bn,t,zs),n.addBlock(a-.04,a+.04,.52,.61,gn,Bn,e,zs);const o=2.55*r;n.addBlock(o-.12,o+.12,mn,mn+.012,gn,Bn,t,zs),n.addChromeHandrail({axis:"Z",crossPos:3.38*r,startAlong:gn+.6,endAlong:Bn-.4,deckY:mn,height:1.48,collide:!0})}for(let r=0;r<8;r++){const a=gn+r*8;n.addSmoothArchedWall({orientation:"Z",planeMin:a,planeMax:a+.56,spanMin:-4.2,spanMax:4.2,openCenter:0,openWidth:7.2,floorY:mn,springY:2.2,topY:5.7,mat:r%4===0?e:s}),n.addBlock(-3.6,3.6,mn,mn+.016,a+.14,a+.42,i,zs),n.addRecessedCeilingLight({x:0,z:a+4,ceilingY:5.69,w:.54,d:4.8,color:r%2?16773835:14024703,hdrScale:3,intensity:0});for(const o of[-1,1]){const l=o*3.59;n.addBlock(l-.04,l+.04,.95,1.78,a+.18,a+.38,n.skylightMat,zs)}n.registerWaterLight(0,a+4,8,.72)}}const Ri=zn-4,In=1.2,Cc=.8,yu=.08,Su=192;function Nx(n,e){const{whiteTile:t,accentTile:i}=n.materials,s=86.4,r=s+4.8,a=zn-.4,o=2,l=192,c=w=>se.lerp(Cc,In,se.smoothstep(w,r,r+42)),h=w=>se.lerp(e,Rt,se.clamp((w-r)/(Ri-r),0,1)),u=w=>.19+.61*Math.exp(-Math.min(w-s,a-w)/2.3);n.addSmoothArchedWall({orientation:"Z",planeMin:a,planeMax:zn-.04,spanMin:-1.6,spanMax:1.6,openCenter:0,openWidth:2*In,floorY:Rt,springY:Rt+o,topY:Rt+3.6,mat:i}),n.addSmoothArchedWall({orientation:"Z",planeMin:86,planeMax:s,spanMin:-22,spanMax:22,openCenter:0,openWidth:2*Cc,floorY:e,springY:e+o,topY:e+8});const d=zn-yu,p=d+In*Math.tan(Math.PI/Su),m=new Ks([new me(-In,-Ri),new me(In,-Ri),new me(In,-p),new me(0,-d),new me(-In,-p)]),x=new ws(m,{depth:.94,bevelEnabled:!1});x.rotateX(-Math.PI/2).translate(0,Rt-.94,0),n.colliders.push({minX:-In,maxX:In,minY:Rt-.94,maxY:Rt,minZ:Ri,maxZ:zn,climbable:!0});const g=[],f=[],A=56,M=A+3,v=[s,s+.6,s+1.2,s+2.4,r];for(let w=1;w<=l;w++)v.push(se.lerp(r,Ri,w/l));v.push(Ri+1.2,a-1.2,a-.6,a);for(const[w,T]of v.entries()){const E=c(T),S=h(T);g.push(-E,S-.25,T);for(let B=0;B<=A;B++){const R=B*Math.PI/A;g.push(-E*Math.cos(R),S+o+E*Math.sin(R),T)}if(g.push(E,S-.25,T),!w)continue;const y=v[w-1];for(let B=0;B<M-1;B++){const R=(w-1)*M+B;f.push(R,R+1,R+M,R+1,R+M+1,R+M)}if(y<Ri){const B=u((y+T)/2);n.addBlock(-E,E,-.5,h(y),y,T,t,{aoTop:B,aoBottom:B})}const b=c(y);for(const B of[-1,1])n.colliders.push({minX:B<0?-2:b,maxX:B<0?-b:2,minY:h(y),maxY:S+4,minZ:y,maxZ:T,climbable:!1});n.colliders.push({minX:-E,maxX:E,minY:h(y)+o+b-.18,maxY:S+4,minZ:y,maxZ:T,climbable:!1,blocksWater:!1})}const _=new wt;_.setAttribute("position",new je(g,3)),_.setIndex(f);for(const w of[x,_]){Ln(w,0,0,0,e,Rt);const{position:T,color:E}=w.attributes;for(let y=0;y<T.count;y++){const b=u(Math.min(T.getZ(y),a));E.setXYZ(y,b,b,b)}const S=new Ne(w,t);S.castShadow=S.receiveShadow=!0,n.group.add(S),n.disposables.push(w)}}function Ox(n){const{whiteTile:e,cobaltMosaicTile:t}=n.materials,i=Au/vi,s=72,r=s*Math.tan(i/2),a=new Ks;a.moveTo(-r,0),a.lineTo(-r+.95,0),a.lineTo(-r+.95,2.45),a.absellipse(0,2.45,r-.95,2.36,Math.PI,0,!0,0),a.lineTo(r-.95,0),a.lineTo(r,0),a.lineTo(r,fn),a.lineTo(-r,fn),a.closePath();const o=new ws(a,{depth:1.3,bevelEnabled:!1,curveSegments:12});Ln(o,0,0,0,0,fn,.68,.95);const l=new Nt(o,e,vi*ds);l.castShadow=l.receiveShadow=!0;const c=new Kt(4.8,.08,.35),h=new Nt(c,n.skylightMat,vi*ds-1);let u=0;const d=new Mt;n.group.add(l,h),n.disposables.push(o,c,l,h);for(let w=0;w<ds;w++){const T=ys+w*fn;n.addCircularWalkwayRing({cx:0,cz:yn,rInner:Yr,rOuter:Jt+yu,minY:T-.94,maxY:T,segments:Su,useExactRing:!0}),n.addCircularWalkwayRing({cx:0,cz:yn,rInner:Yr-.04,rOuter:Yr+.1,minY:T-.74,maxY:T-.46,segments:192,collide:!1,castShadow:!1,mat:t});for(let E=0;E<vi;E++){const S=E*i,y=w*vi+E;d.rotation.y=-Math.PI/2-S,d.position.copy(ti(s,S,T)),d.updateMatrix(),l.setMatrixAt(y,d.matrix),!(w===ds-1&&E===vi*.75)&&(d.position.copy(ti(74,S,T+5.02)),d.updateMatrix(),h.setMatrixAt(u++,d.matrix))}}for(let w=0;w<vi;w++){const T=ti((s-.65)/Math.cos(i/2),(w+.5)*i,0);n.cylinders.push({cx:T.x,cz:T.z,minY:ys,maxY:Rt+fn,radius:1.12})}const p=634,m=[new me(76.1,-.94),new me(67,-.94),new me(67,0),new me(76.1,0)],x=new $o(m.reverse(),96),g=new Float32Array(x.attributes.position.count*3);for(let w=0;w<g.length;w+=3){const T=Math.hypot(x.attributes.position.getX(w/3),x.attributes.position.getZ(w/3));g.fill(T<70?.96:.1,w,w+3)}x.setAttribute("color",new xt(g,3));const f=new Nt(x,e,p);for(let w=0;w<p;w++)f.setMatrixAt(w,new ot().makeTranslation(0,Rt+(w+1)*fn,yn));n.group.add(f),n.disposables.push(f,x);const A=Rt+p*fn,M=new tn({color:1649460,side:Pt}),v=new Et(Jt,Jt,A-Rt-fn,96,1,!0),_=new Ne(v,M);_.position.set(0,(A+Rt+fn)/2,yn),n.group.add(_),n.disposables.push(M,v);for(let w=0;w<vi;w++){const T=(w+.5)*i,E=ti(s,T,0);n.addCylinderColumn(E.x,E.z,1.1,Rt+fn,A,e,!1,!1,!1,10)}}function zx(n){const{whiteTile:e,chromeMetal:t}=n.materials,i=new Et(.051,.051,1,8,1,!0);n.disposables.push(i);const s=new N(0,1,0),r=(a,o)=>{const l=new Ne(i,t);l.position.lerpVectors(a,o,.5),l.scale.y=a.distanceTo(o),l.quaternion.setFromUnitVectors(s,o.clone().sub(a).normalize()),n.group.add(l)};for(const a of[-1,1]){const o=d=>Math.PI/2-a*d/cs,l=(d,p,m)=>{const x=o(d),g=o(p);n.addCircularWalkwayRing({cx:0,cz:yn,rInner:61,rOuter:Yr+.015,minY:m-.62,maxY:m,startAngle:Math.min(x,g),endAngle:Math.max(x,g),useExactRing:!0,segments:8})},c=(d,p,m,x,g)=>{const f=Math.ceil((m-p)/2);let A=ti(d,o(p),x+1);for(let M=0;M<=f;M++){const v=o(se.lerp(p,m,M/f)),_=se.lerp(x,g,M/f),w=ti(d,v,_+1);if(r(ti(d,v,_-.08),w),M){r(A,w);const T=o(se.lerp(p,m,(M-1)/f));n.rings.push({cx:0,cz:yn,rInner:d-.05,rOuter:d+.05,startAngle:Math.min(T,v),endAngle:Math.max(T,v),minY:A.y-1,maxY:_+1,climbable:!1,blocksWater:!1})}A=w}};let h=6,u=mn;for(let d=0;d<ds;d++){const p=ys+d*fn,m=d===0?14:12,x=(p-u)/(m*3);for(let g=0;g<3;g++){const A=h+8,M=g===2?p:u+m*x;for(let _=0;_<m;_++)l(h+_*8/m,h+(_+1)*8/m,u+(_+1)*x);const v=A+(g===2?3:2);l(A,v,M);for(const _ of[61.18,66.8])c(_,h,A,u,M),(_<cs||g<2)&&c(_,A,v,M,M);if(g===2){const _=ti(cs,o((A+v)/2),M);n.addCylinderColumn(_.x,_.z,.85,-12,M-.62,e,!0,!0,!1)}u=M,h=v}}l(h,Math.PI*cs,Rt),c(61.18,h,Math.PI*cs,Rt,Rt)}}function Gx(n,e){const{accentTile:t,whiteTile:i}=n.materials,s={cx:0,cz:yn};n.addBlock(-77,77,-13,-12,zn-1,gn+1,t,wu),n.addHollowCylinderShell({...s,radius:Jt,thickness:2,minY:-12,maxY:ys,segments:192,openings:[{angle:Math.PI/2,halfArc:Math.asin(4/Jt),minY:mn,maxY:5.8}]}),n.addHollowCylinderShell({...s,radius:Jt,thickness:2,minY:ys,maxY:Rt+fn,segments:192,mat:t,openings:[{angle:-Math.PI/2,halfArc:Math.asin(In/Jt),minY:Rt-.45,maxY:Rt+3.4}]}),n.addCircularWalkwayRing({...s,rInner:59,rOuter:Jt+.1,minY:-12,maxY:mn,mat:i,segments:192,useExactRing:!0});for(let r=0;r<5;r++)n.addCircularWalkwayRing({...s,rInner:58.5-r*.5,rOuter:59-r*.5,minY:-12,maxY:mn-(r+1)*.18,segments:192,useExactRing:!0});for(let r=0;r<8;r++){const a=r*Au/8,o=ti(56.5,a,0);n.addChromePoolLadder({x:o.x,z:o.z,normalX:-Math.cos(a),normalZ:-Math.sin(a),minY:-3.8,maxY:mn-.54,topExitOffset:1.12})}n.registerWaterLight(0,yn,93,1),n.registerWaterLight(0,yn+cs,22,.88),Fx(n),Ox(n),zx(n),Nx(n,e)}function Hx(n,e){const t=(u,d,p,m,x)=>{const g=new pn(p,m,x,1.35);return g.position.set(0,d,u),n.group.add(g),g},i=[t(398,3.6,11661823,21,19),t(378,3.6,16770749,21,19),t(358,3.6,11661823,21,19),t(331,9,12842495,92,47),t(266,48,16775654,510,140),t(225,40.4,16771781,80,42)],s=[],r=[],a=new ai;for(const u of n.group.children)u instanceof Ne&&(a.setFromObject(u),a.min.z>185&&s.push(u),a.max.z<90&&r.push(u));const o=i.map(u=>u.intensity),l=e.map(u=>u.intensity);for(const u of e)u.visible=!1;let c=!0,h=!0;return u=>{if(c!==u>82){c=u>82;for(const m of s)m.visible=c}if(h!==u<208){h=u<208;for(const m of r)m.visible=h}const d=u>148,p=se.smoothstep(Math.abs(u-148),0,18);for(let m=0;m<i.length;m++)i[m].visible=d,e[m].visible=!d,i[m].intensity=o[m]*p,e[m].intensity=l[m]*p}}function Fr(n,e,t){const i=n.attributes.position;n.computeBoundingBox();const s=n.boundingBox,r=s.min.y,a=Math.max(.001,s.max.y-s.min.y),o=new Float32Array(i.count*3);for(let l=0;l<i.count;l++){const c=se.clamp((i.getY(l)-r)/a,0,1),h=se.lerp(e,t,c);o[l*3]=h,o[l*3+1]=h,o[l*3+2]=h}return n.setAttribute("color",new xt(o,3)),n}function Nr(n){const{radius:e,bandHeight:t,recessDepth:i,startAngle:s,endAngle:r,segments:a,facingInward:o,includeBottomSoffit:l=!0}=n,c=-t*.5,h=t*.5,u=o?e+i:e-i,d=.4,p=[],m=[],x=[],g=[],f=(M,v,_,w,T,E,S,y,b,B,R,P)=>{p.push(M[0],M[1],M[2],T[0],T[1],T[2],b[0],b[1],b[2]),m.push(w[0],w[1],w[2],y[0],y[1],y[2],P[0],P[1],P[2]),x.push(_[0],_[1],S[0],S[1],R[0],R[1]),g.push(v,v,v,E,E,E,B,B,B)};for(let M=0;M<a;M++){const v=se.lerp(s,r,M/a),_=se.lerp(s,r,(M+1)/a),w=Math.cos(v),T=Math.sin(v),E=Math.cos(_),S=Math.sin(_),y=[w*e,c,T*e],b=[E*e,c,S*e],B=[E*e,h,S*e],R=[w*e,h,T*e],P=v*e/d,I=_*e/d,F=c/d,z=h/d,O=o?[-w,0,-T]:[w,0,T],H=o?[-E,0,-S]:[E,0,S];if(o?(f(y,.96,[P,F],O,b,.96,[I,F],H,B,.96,[I,z],H),f(y,.96,[P,F],O,B,.96,[I,z],H,R,.96,[P,z],O)):(f(y,.96,[P,F],O,B,.96,[I,z],H,b,.96,[I,F],H),f(y,.96,[P,F],O,R,.96,[P,z],O,B,.96,[I,z],H)),l){const Q=[w*u,c,T*u],oe=[E*u,c,S*u],ee=[0,-1,0],ve=i/d;o?(f(y,.88,[P,0],ee,oe,0,[I,ve],ee,b,.88,[I,0],ee),f(y,.88,[P,0],ee,Q,0,[P,ve],ee,oe,0,[I,ve],ee)):(f(y,.88,[P,0],ee,b,.88,[I,0],ee,oe,0,[I,ve],ee),f(y,.88,[P,0],ee,oe,0,[I,ve],ee,Q,0,[P,ve],ee))}}const A=new wt;return A.setAttribute("position",new je(p,3)),A.setAttribute("normal",new je(m,3)),A.setAttribute("uv",new je(x,2)),A.setAttribute("color",new je(g,3)),A}function Or(n,e,t){const i=n*.5,s=e*.5,r=.4,a=[],o=[],l=[],c=[],h=(d,p,m,x,g,f,A,M,v,_,w)=>{const T=[[d,p],[m,x],[g,f],[d,p],[g,f],[A,M]];for(const[E,S]of T)a.push(E[0],E[1],E[2]),o.push(v,_,w),Math.abs(v)>.5?l.push(E[2]/r,E[1]/r):l.push(E[0]/r,E[1]/r),c.push(S,S,S)};h([-i,-s,0],.96,[i,-s,0],.96,[i,s,0],.96,[-i,s,0],.96,0,0,1),h([-i,-s,-t],0,[-i,-s,0],.88,[-i,s,0],.88,[-i,s,-t],0,-1,0,0),h([i,-s,0],.88,[i,-s,-t],0,[i,s,-t],0,[i,s,0],.88,1,0,0);const u=new wt;return u.setAttribute("position",new je(a,3)),u.setAttribute("normal",new je(o,3)),u.setAttribute("uv",new je(l,2)),u.setAttribute("color",new je(c,3)),u}async function kx(n,e){e?.(.04,"CARVING THE GORGE...");const t=new Lx(n,new ze(2.45,2.52,2.58)),i=t.createShadowKeyLight({color:15135482,intensity:2.5,offsetX:-24,offsetY:145,offsetZ:28,frustumHalfSize:108}),s=-34,r=.72,a=17.5,o=34.5,l=3.8,c=3.8+42*l,h=958,u=c+h*l,d=3.6,p=2+45*d,m=1e3,x=p+m*d,g=152,f=8-g,A=g-13,M=A-9,v=192,_=2*Math.PI/v,w=v/4,T=4.5*_,E={angle:Math.PI/2,halfArc:T,minY:s,maxY:c},S={angle:-Math.PI/2,halfArc:2.5*_,minY:o-.2,maxY:o+18},y=f-g,b=y-34,B={centerX:0,centerZ:98,sizeX:640,sizeZ:872,resolution:384};t.addBlock(-160,160,s-2,s,b-8,98,n.accentTile,{climbable:!1});const R=54,P=56,I=63;t.addBlock(-5.5,5.5,s,r,72,86),t.addBlock(-3.2,3.2,s,r,f+g-.1,72),t.addBlock(-22,22,r+8,p,86,86.4,n.whiteTile,{climbable:!1}),t.addBlock(-22,22,s,r,86,86.4,n.whiteTile,{climbable:!1});for(const K of[-28.5,28.5])t.addBlock(K-7.5,K+7.5,s,p,5,26,n.whiteTile,{climbable:!1});t.addChromePoolLadder({x:-3.2,z:54,normalX:-1,normalZ:0,minY:-6,maxY:r,topExitOffset:.9,deckReturn:!0,style:"chrome"}),t.addChromePoolLadder({x:3.2,z:54,normalX:1,normalZ:0,minY:-6,maxY:r,topExitOffset:.9,deckReturn:!0,style:"chrome"}),t.addCylinderColumn(-I,P,R-2.2,s,p,n.whiteTile,!0,!1,!1,48),t.addRecessedCylinderWallGrid({cx:-I,cz:P,radius:R,facingInward:!1,minY:2,maxY:p,stepY:d,countPerRing:72,winW:1.35,winH:1.75,recessDepth:2.2,mat:n.whiteTile,startAngle:-Math.PI*.42,endAngle:Math.PI*.42}),t.addCylinderColumn(I,P,R-2.2,s,p,n.whiteTile,!0,!1,!1,48),t.addRecessedCylinderWallGrid({cx:I,cz:P,radius:R,facingInward:!1,minY:2,maxY:p,stepY:d,countPerRing:72,winW:1.35,winH:1.75,recessDepth:2.2,mat:n.whiteTile,startAngle:Math.PI*.58,endAngle:Math.PI*1.42}),e?.(.22,"CARVING THE 304M ROTUNDA..."),await xi(),t.addHollowCylinderShell({cx:0,cz:f,radius:g,thickness:3.2,minY:s,maxY:3.8,segments:v,mat:n.whiteTile,openings:[E],collide:!0,castShadow:!1}),t.cylinders.push({cx:0,cz:f,radius:g,minY:3.8,maxY:c+2,inverted:!0,thickness:3.2,openings:[E,S]});const F=1.45,z=1.85,O=2.5;t.addRecessedCylinderWallGrid({cx:0,cz:f,radius:g,facingInward:!0,minY:3.8,maxY:c,stepY:l,countPerRing:v,winW:F,winH:z,recessDepth:O,mat:n.whiteTile,excludeAngles:[E,S],pinpointLightEveryN:29,pinpointColor:15398138}),e?.(.32,"EXTENDING 1,000 IDENTICAL PERFORATED STORIES TO 3,804M..."),await xi();const H=new Mt,Q=u-c,oe=c+Q*.5,ee=E.angle+T,ve=E.angle+Math.PI*2-T,W=l-z,he=2*g*Math.sin(Math.PI/v)-F+.08,de=Fr(new Et(g+O,g+O,Q,64,1,!0,T,Math.PI*2-T*2),0,0),De=n.accentTile.clone();De.side=Pt,t.disposables.push(de,De);const Ae=new Ne(de,De);Ae.position.set(0,oe,f),Ae.frustumCulled=!1,t.group.add(Ae);const Ce=Nr({radius:g,bandHeight:W*.5,recessDepth:O,startAngle:ee,endAngle:ve,segments:v-9,facingInward:!0,includeBottomSoffit:!1});t.disposables.push(Ce);const He=new Ne(Ce,n.whiteTile);He.position.set(0,c+W*.25,f),He.frustumCulled=!1,t.group.add(He);const le=Nr({radius:g,bandHeight:W,recessDepth:O,startAngle:ee,endAngle:ve,segments:v-9,facingInward:!0,includeBottomSoffit:!0});t.disposables.push(le);const $=new Nt(le,n.whiteTile,h);for(let K=0;K<h;K++){const we=c+(K+1)*l;H.position.set(0,we,f),H.rotation.set(0,0,0),H.scale.set(1,1,1),H.updateMatrix(),$.setMatrixAt(K,H.matrix)}$.instanceMatrix.needsUpdate=!0,$.frustumCulled=!1,t.group.add($);const U=Or(he,Q,O);t.disposables.push(U);const Z=[];for(let K=0;K<v;K++){if(Math.abs(K+.5-w)<=4.5)continue;const we=(K+.5)*_,Ue=g+.008;H.position.set(Math.cos(we)*Ue,oe,f+Math.sin(we)*Ue),H.rotation.set(0,Math.atan2(-Math.cos(we),-Math.sin(we)),0),H.scale.set(1,1,1),H.updateMatrix(),Z.push(H.matrix.clone())}const j=new Nt(U,n.whiteTile,Z.length);for(let K=0;K<Z.length;K++)j.setMatrixAt(K,Z[K]);j.instanceMatrix.needsUpdate=!0,j.frustumCulled=!1,t.group.add(j);const ue=Or(he*.5,Q,O);t.disposables.push(ue);for(const K of[ve-_/4,ee+_/4]){const we=g+.008,Ue=new Ne(ue,n.whiteTile);Ue.position.set(Math.cos(K)*we,oe,f+Math.sin(K)*we),Ue.rotation.set(0,Math.atan2(-Math.cos(K),-Math.sin(K)),0),Ue.frustumCulled=!1,t.group.add(Ue)}const Me=new Lt(F*.55,z*.42),Fe=new tn({color:new ze(1.9,2.05,2.18),toneMapped:!1});t.disposables.push(Me,Fe);const ye=[];for(let K=0;K<Math.min(h,760);K++){const we=c+(K+.5)*l;for(let Ue=0;Ue<v;Ue++){if(Math.abs(Ue-w)<=4||(Ue+(K+42)*5)%29!==0)continue;const C=Ue*_,G=g+O*.65;H.position.set(Math.cos(C)*G,we,f+Math.sin(C)*G),H.rotation.set(0,Math.atan2(-Math.cos(C),-Math.sin(C)),0),H.scale.set(1,1,1),H.updateMatrix(),ye.push(H.matrix.clone())}}const L=new Nt(Me,Fe,ye.length);for(let K=0;K<ye.length;K++)L.setMatrixAt(K,ye[K]);L.instanceMatrix.needsUpdate=!0,L.frustumCulled=!1,t.group.add(L);const D=x-p,q=p+D*.5,re=72,ce=Math.PI*2/re,ae=1.35,Re=1.75,ne=2.2,te=d-Re,pe=2*R*Math.sin(Math.PI/re)-ae+.08,Pe=Fr(new Et(R-ne,R-ne,D,48,1,!0),0,0);t.disposables.push(Pe);for(const K of[-I,I]){const we=new Ne(Pe,n.accentTile);we.position.set(K,q,P),we.frustumCulled=!1,t.group.add(we)}const Ve=[{gx:-I,a0:-15.5*ce,a1:15.5*ce,iMin:-15,iMax:14,edgeA:-15.25*ce,edgeB:15.25*ce},{gx:I,a0:20.5*ce,a1:51.5*ce,iMin:21,iMax:50,edgeA:20.75*ce,edgeB:51.25*ce}],Qe=Or(pe,D,ne),Oe=Or(pe*.5,D,ne);t.disposables.push(Qe,Oe);const Ke=[];for(const K of Ve){const we=Nr({radius:R,bandHeight:te*.5,recessDepth:ne,startAngle:K.a0,endAngle:K.a1,segments:31,facingInward:!1,includeBottomSoffit:!1}),Ue=Nr({radius:R,bandHeight:te,recessDepth:ne,startAngle:K.a0,endAngle:K.a1,segments:31,facingInward:!1,includeBottomSoffit:!0});t.disposables.push(we,Ue);const C=new Ne(we,n.whiteTile);C.position.set(K.gx,p+te*.25,P),C.frustumCulled=!1,t.group.add(C);const G=new Nt(Ue,n.whiteTile,m);for(let X=0;X<m;X++)H.position.set(K.gx,p+(X+1)*d,P),H.rotation.set(0,0,0),H.scale.set(1,1,1),H.updateMatrix(),G.setMatrixAt(X,H.matrix);G.instanceMatrix.needsUpdate=!0,G.frustumCulled=!1,t.group.add(G);for(let X=K.iMin;X<=K.iMax;X++){const J=(X+.5)*ce,V=R-.008;H.position.set(K.gx+Math.cos(J)*V,q,P+Math.sin(J)*V),H.rotation.set(0,Math.atan2(Math.cos(J),Math.sin(J)),0),H.scale.set(1,1,1),H.updateMatrix(),Ke.push(H.matrix.clone())}for(const X of[K.edgeA,K.edgeB]){const J=R-.008,V=new Ne(Oe,n.whiteTile);V.position.set(K.gx+Math.cos(X)*J,q,P+Math.sin(X)*J),V.rotation.set(0,Math.atan2(Math.cos(X),Math.sin(X)),0),V.frustumCulled=!1,t.group.add(V)}}const ge=new Nt(Qe,n.whiteTile,Ke.length);for(let K=0;K<Ke.length;K++)ge.setMatrixAt(K,Ke[K]);ge.instanceMatrix.needsUpdate=!0,ge.frustumCulled=!1,t.group.add(ge);const Ze=Fr(new Kt(44,D,3.2),.94,.96),k=Fr(new Kt(15,D,21),.94,.96);t.disposables.push(Ze,k);const Se=new Ne(Ze,n.whiteTile);Se.position.set(0,q,87.6),Se.frustumCulled=!1,t.group.add(Se);for(const K of[-28.5,28.5]){const we=new Ne(k,n.whiteTile);we.position.set(K,q,15.5),we.frustumCulled=!1,t.group.add(we)}const ie=(K,we,Ue,C,G=0,X=Math.PI*2)=>{t.addCircularWalkwayRing({cx:0,cz:f,rInner:K,rOuter:we,minY:Ue,maxY:C,startAngle:G,endAngle:X,segments:Math.max(2,Math.ceil((X-G)*we/3)),useExactRing:!0,blocksWater:Ue<0&&C>0})};ie(M,A+.2,s,-.36),ie(A,g+.15,s,r);for(let K=1;K<6;K++)ie(A-(6-K)*.42,A-(5-K)*.42,-.38,-.36+K*.18);for(let K=0;K<16;K++){if(K===4)continue;const we=K*Math.PI/8,Ue=Math.cos(we),C=Math.sin(we);t.addChromePoolLadder({x:Ue*M,z:f+C*M,normalX:-Ue,normalZ:-C,minY:-2.4,maxY:-.36,topExitOffset:1})}e?.(.5,"FILLING THE SUNKEN BATHS..."),await xi();const fe=19;t.addBlock(-3.2,3.2,-.54,r,f+fe,f+A+.1);for(const K of[45,92]){const we=f+K;for(const Ue of[-1,1]){const C=Ue*5.6;t.addBlock(C-2.4,C+2.4,-.54,r,we-4,we+4),t.addChromePoolLadder({x:Ue*8,z:we,normalX:Ue,normalZ:0,minY:-2.2,maxY:r}),t.addCylinderColumn(C,we,1.15,s,-.54,n.whiteTile)}}const Ie=new Et(.027,.027,1,8,1,!0),Ee=new N(0,1,0);t.disposables.push(Ie);function We(K,we){const Ue=new Ne(Ie,n.chromeMetal);Ue.position.lerpVectors(K,we,.5),Ue.scale.y=K.distanceTo(we),Ue.quaternion.setFromUnitVectors(Ee,we.clone().sub(K).normalize()),t.group.add(Ue)}const rt={x:0,z:f,width:10,length:14,surfaceY:o-.18,floorY:o-1.02};function gt(K,we,Ue,C,G){const X=C-.65,J=[{minX:-K,maxX:K,minZ:f-we,maxZ:f+we}];if(Ue===o)for(const Te of[-6.5,6.5]){J.push({minX:Te-.9,maxX:Te+.9,minZ:f-11,maxZ:f-9});for(const Be of[-1,1])t.addChromeHandrail({axis:"Z",crossPos:Te+Be*.96,startAlong:f-11,endAlong:f-8.94,deckY:Ue,collide:!0});t.addChromeHandrail({axis:"X",crossPos:f-8.94,startAlong:Te-.96,endAlong:Te+.96,deckY:Ue,collide:!0})}t.addPerforatedDeckGrid({minX:-fe,maxX:fe,minZ:f-fe,maxZ:f+fe,deckMinY:X,deckMaxY:Ue,copingHeight:0,cutouts:J});const V=Ue===o?.08:0;t.addBlock(-K,K,X,C-V,f-we,f+we),V&&t.addBlock(-K,K,C-V,C,f-we,f+we,n.accentTile);const xe=.4*(G-1),_e=(Ue-C)/G;for(const Te of[-1,1]){const Be=f+Te*we;t.addStaircase({axis:Te>0?"-Z":"+Z",startPos:Be,endPos:Be-Te*xe,crossMin:-K,crossMax:K,startY:Ue,endY:C+_e,baseY:X,steps:G-1});const Ye={collide:!1,castShadow:!1},qe=Be+Te*.37;t.addBlock(-K-.45,K+.45,Ue,Ue+.012,qe-.085,qe+.085,n.stainlessGrate,Ye);const ke=Te*(K+.37);t.addBlock(ke-.085,ke+.085,Ue,Ue+.012,f-we-.28,f+we+.28,n.stainlessGrate,Ye);for(const ct of[-K+1,K-1]){const Gt=new N(ct,Ue,Be+Te*.6),at=new N(ct,Ue+.94,Be),Xe=new N(ct,C+.94,Be-Te*xe);We(Gt,new N(ct,at.y,Gt.z)),We(new N(ct,at.y,Gt.z),at),We(at,Xe),We(Xe,new N(ct,C,Xe.z))}t.addSubmergedPoolDrain(0,C,Be-Te*(xe+1),.55);const $e=Te*K;t.addRecessedUnderwaterLamp({x:$e,z:f,y:C+.32,normalX:-Te,normalZ:0,intensity:4,distance:9,withBeam:!1});const pt=$e-Te*.55;t.addBlock(pt-.1,pt+.1,C,C+.008,f-we+xe,f+we-xe,n.cobaltMosaicTile,Ye)}}gt(10,12,r,-.54,7),gt(rt.width/2,rt.length/2,o,rt.floorY,6);for(const K of[-1,1])t.addChromePoolLadder({x:K*10,z:f+4,normalX:-K,normalZ:0,minY:-.5,maxY:r}),t.addChromePoolLadder({x:K*5,z:f+2,normalX:-K,normalZ:0,minY:rt.floorY,maxY:o}),t.addChromePoolLadder({x:K*fe,z:f,normalX:K,normalZ:0,minY:-2.3,maxY:r});for(const[K,we]of[[-1,-1],[1,-1],[-1,1],[1,1]])t.addBlock(K<0?-19:10.5,K<0?-10.5:19,s,36,f+(we<0?-19:10.5),f+(we<0?-10.5:19),n.whiteTile,{climbable:!1}),t.addBlock(K<0?-16.5:9.5,K<0?-9.5:16.5,36,78,f+(we<0?-16.5:9.5),f+(we<0?-9.5:16.5),n.whiteTile,{climbable:!1,blocksWater:!1}),t.addBlock(K<0?-13.8:8.5,K<0?-8.5:13.8,78,132,f+(we<0?-13.8:8.5),f+(we<0?-8.5:13.8),n.whiteTile,{climbable:!1,blocksWater:!1}),t.addBlock(K<0?-11.4:7.8,K<0?-7.8:11.4,132,196,f+(we<0?-11.4:7.8),f+(we<0?-7.8:11.4),n.whiteTile,{climbable:!1,blocksWater:!1,collide:!1});for(const K of[-1,1]){const we=K*15;for(const Ue of["X","Z"]){const C=we+(Ue==="Z"?f:0),G=Ue==="X"?f:0;t.addSmoothArchedWall({orientation:Ue,planeMin:C-2,planeMax:C+2,spanMin:G-11,spanMax:G+11,openCenter:G,openWidth:16,floorY:r,springY:19,topY:rt.floorY-.65})}for(const Ue of[-6,6])t.addBlock(Math.min(K*17,K*19.4),Math.max(K*17,K*19.4),31.8,32.9,f+Ue-1.2,f+Ue+1.2),t.addWaterCascadeSheet({x:K*19.36,z:f+Ue,width:2,topY:32.6,bottomY:-.3,rotY:K*Math.PI/2})}t.addPerforatedDeckGrid({minX:-14.5,maxX:14.5,minZ:f-14.5,maxZ:f+14.5,deckMinY:a-.9,deckMaxY:a,cutouts:[{minX:-8.5,maxX:8.5,minZ:f-8.5,maxZ:f+8.5}],mat:n.whiteTile,copingHeight:0,blocksWater:!1}),t.addChromeHandrail({axis:"X",crossPos:f-8.65,startAlong:-8.5,endAlong:8.5,deckY:a,collide:!0}),t.addChromeHandrail({axis:"X",crossPos:f+8.65,startAlong:-8.5,endAlong:8.5,deckY:a,collide:!0}),e?.(.64,"LINKING THE GALLERIES AND ROOFTOP BATH..."),await xi();const Je=g-7,St=Je-2.5,vt=(K,we)=>Math.PI/2-K*we/St;function ln(K,we,Ue,C,G){const X=(_e,Te)=>new N(K*Math.cos(_e),Te,f+K*Math.sin(_e)),J=Math.ceil(Math.abs(Ue-we)*K/2.4);let V=X(we,C+1);for(let _e=0;_e<=J;_e++){const Te=se.lerp(we,Ue,_e/J),Be=se.lerp(C,G,_e/J),Ye=X(Te,Be+1);if(We(X(Te,Be-.02),Ye),_e){We(V,Ye);const qe=Ye.clone();qe.y-=.48,V.y-=.48,We(V,qe)}V=Ye}const xe=Math.max(1,Math.ceil(Math.abs(G-C)/.4));for(let _e=0;_e<xe;_e++){const Te=se.lerp(we,Ue,_e/xe),Be=se.lerp(we,Ue,(_e+1)/xe);t.rings.push({cx:0,cz:f,rInner:K-.045,rOuter:K+.045,startAngle:Math.min(Te,Be),endAngle:Math.max(Te,Be),minY:se.lerp(C,G,_e/xe),maxY:se.lerp(C,G,(_e+1)/xe)+1,climbable:!1,blocksWater:!1})}}function Dt(K,we,Ue,C){const xe=(C-Ue)/96,_e=(Te,Be,Ye)=>{const qe=vt(K,Te),ke=vt(K,Be);ie(St-2.5,Je,Ye-.52,Ye,Math.min(qe,ke),Math.max(qe,ke))};for(let Te=0;Te<6;Te++){const Be=Ue+Te*16*xe,Ye=Be+16*xe,qe=we+16*.38;for(let $e=0;$e<16;$e++)_e(we+$e*.38,we+($e+1)*.38,Be+($e+1)*xe);_e(qe,qe+2.32,Ye);const ke=vt(K,qe+2.32/2);t.addCylinderColumn(St*Math.cos(ke),f+St*Math.sin(ke),.52,r,Ye-.52,n.whiteTile,!0,!0,!1);for(const $e of[St-2.32,St+2.32])ln($e,vt(K,we),vt(K,qe),Be,Ye),(Te<5||$e<St)&&ln($e,vt(K,qe),vt(K,qe+2.32),Ye,Ye);we=qe+2.32}}for(const K of[a,o]){const we=K===a?60:116,Ue=Je+.14,C=2.7/Ue,G=Math.PI*1.5;ln(Ue,vt(-1,we+14),Math.PI-C,K,K),ln(Ue,2*Math.PI+C,vt(1,we+14)+2*Math.PI,K,K),K===a?ln(Ue,Math.PI+C,2*Math.PI-C,K,K):(ln(Ue,Math.PI+C,G-3.4/Ue,K,K),ln(Ue,G+3.4/Ue,2*Math.PI-C,K,K)),ie(Je,g+.1,K-1,K,vt(-1,we),vt(1,we)+2*Math.PI)}for(const K of[-1,1]){t.addChromeHandrail({axis:"Z",crossPos:K*8.65,startAlong:f-8.65,endAlong:f+8.65,deckY:a,collide:!0}),Dt(K,16,r,a);const we=vt(K,66.4),Ue=vt(K,72);ie(St-2.5,Je,a-.7,a,Math.min(we,Ue),Math.max(we,Ue)),Dt(K,72,a,o);const C=vt(K,122.4),G=vt(K,130);ie(St-2.5,Je,o-.7,o,Math.min(C,G),Math.max(C,G));for(const[X,J,V]of[[r,a,14.5],[a,o,-11]]){const xe=K*6.5;t.addBlock(xe-.63,xe+.63,X,J-.8,f+V-.75,f+V),t.addChromePoolLadder({x:xe,z:f+V,normalX:0,normalZ:1,minY:X,maxY:J,topExitOffset:1.1,style:"steel"})}for(const X of[a,o]){const J=K*(X===o?fe:14.5),V=K*(Je+.1);t.addBlock(Math.min(J,V),Math.max(J,V),X-.9,X,f-2.6,f+2.6);for(const xe of[-2.48,2.48])t.addChromeHandrail({axis:"X",crossPos:f+xe,startAlong:K*19,endAlong:K*Je,deckY:X,collide:!0})}t.addChromeHandrail({axis:"Z",crossPos:K*3.15,startAlong:f-Je,endAlong:f-fe,deckY:o,collide:!0});for(const X of[f-61,f-105])t.addCylinderColumn(K*2.72,X,.68,s,o-1,n.whiteTile);for(const X of[-1,1]){const J=K*78,V=f+X*2.18;t.addCylinderColumn(J,V,.6,s,a-.9,n.whiteTile),t.addCylinderColumn(J,V,.42,a,o-.9,n.whiteTile)}}t.addBlock(-3.3,3.3,o-1,o,f-Je-.1,f-fe),t.addChromeHandrail({axis:"X",crossPos:f+fe-.14,startAlong:-10.5,endAlong:10.5,deckY:o,collide:!0}),e?.(.76,"CONSTRUCTING ZENITH ARCHIVE VAULT & DRAMATIC CHASM LIGHTING..."),await xi();const Tt=o+18.7;t.addBlock(-11,11,o-1.2,o,b,y+8.5,n.whiteTile,{climbable:!0,blocksWater:!1}),t.addBlock(-13,-10.8,o-1.2,Tt+1.5,b-2,y+1,n.whiteTile,{climbable:!1,blocksWater:!1}),t.addBlock(10.8,13,o-1.2,Tt+1.5,b-2,y+1,n.whiteTile,{climbable:!1,blocksWater:!1}),t.addBlock(-13,13,o-1.2,Tt+1.5,b-2.4,b,n.whiteTile,{climbable:!1,blocksWater:!1}),t.addSmoothArchedWall({orientation:"Z",planeMin:b-.8,planeMax:b+2,spanMin:-11,spanMax:11,openCenter:0,openWidth:9.8,floorY:o,springY:o+8.5,topY:Tt+1.5}),t.addBlock(-5.4,5.4,o,o+14.5,b-.5,b+.4,n.glassBlock,{climbable:!1,castShadow:!1}),t.addCeilingWithCutouts(-13.5,13.5,b-2,y+1.5,Tt,[{cx:0,cz:(y+b)*.5,w:14,d:22}]),t.addSkylightWell({cx:0,cz:(y+b)*.5,w:14,d:22,ceilingY:Tt,wellHeight:5.5,beamLength:24,lightColor:16775404,lightIntensity:320,lightDistance:86,bounceColor:16052452,bounceIntensity:56,shaftColor:16775402,shaftOpacity:.13});const Zt=new pn(14479094,180,115,1.15);Zt.position.set(0,32,54),t.group.add(Zt);const nn=new pn(16185596,155,210,1.12);nn.position.set(0,74,f),t.group.add(nn);const cn=new pn(16774368,28,72,1.23);cn.position.set(0,46,f),t.group.add(cn);const sn=new pn(10676466,83,75,1.22);sn.position.set(0,14,f),t.group.add(sn);const rn=[];for(let K=0;K<6;K++){const we=K/6*Math.PI*2,Ue=new pn(13165808,145,118,1.2);Ue.position.set(Math.cos(we)*110,26,f+Math.sin(we)*110),t.group.add(Ue),rn.push(Ue)}t.registerWaterLight(0,f,72,.9),t.registerWaterLight(0,56,36,.78),e?.(.78,"RAISING THE TIDAL WELL..."),await xi(),Gx(t,r);const xn=await t.bakeLevelFieldAsync(K=>e?.(.84+K*.16,"BAKING MONOLITHIC CHASM FIELD..."),B),Vn=Hx(t,rn),oi=[...Ux,{id:"s1-gorge",label:"STAGE 01 · INFINITE PERFORATED CHASM GORGE",minX:-28,maxX:28,minZ:8,maxZ:90},{id:"s1-vault",label:"STAGE 01 · ZENITH ARCHIVE VAULT",minX:-16,maxX:16,minZ:b-4,maxZ:y+2,minY:28},{id:"s1-crown",label:"STAGE 01 · ROOFTOP BATH (34.5M)",minX:-24,maxX:24,minZ:f-24,maxZ:f+24,minY:28},{id:"s1-high",label:"STAGE 01 · HIGH CHASM SKY-RING (34.5M)",minX:-g,maxX:g,minZ:y,maxZ:8,minY:28},{id:"s1-mid",label:"STAGE 01 · MID-CHASM CLIFF GALLERIES (17.5M)",minX:-g,maxX:g,minZ:y,maxZ:8,minY:12,maxY:28},{id:"s1-bath",label:"STAGE 01 · SUNKEN BATH",minX:-14,maxX:14,minZ:f-14,maxZ:f+14,minY:-1},{id:"s1-chasm",label:"STAGE 01 · THE INFINITE MONOLITHIC CHASM",minX:-160,maxX:160,minZ:y-4,maxZ:90}];return{index:0,code:"STAGE 01",title:"THE MONOLITHIC CHASM",subtitle:"THE TIDAL WELL // FOLLOW THE RISING ARCADES",group:t.group,colliders:t.colliders,cylinders:t.cylinders,rings:t.rings,ladders:t.ladders,currents:t.currents,zones:oi,exitTrigger:{minX:-5.6,maxX:5.6,minY:o-.5,maxY:o+13,minZ:b-1.5,maxZ:b+5.5},spawnPosition:Bx.clone(),spawnYaw:0,fieldData:xn,shadowRig:i,waterStyle:{agitationLevel:3,absorption:[.84,.24,.2],deepColor:[.002,.014,.022],shallowColor:[.08,.54,.58],reflectionTint:[.92,.96,1],waveAmplitude:.24,choppiness:.34,waveSpeed:1.04,turbulence:.72,depthWaveDamping:.48,foamStrength:0,sunDirection:[-.2,.96,.18],sunSpecularColor:[.94,.98,1.04],specularIntensity:.92,wetBandHeight:.72,causticStrength:.68,wallBounceCaustic:.28,underwaterFogColor:134934,underwaterFogDensity:.112,planeCenter:[0,B.centerZ],planeSize:[660,820],upperBath:rt},envStyle:{fogColor:9349304,fogDensity:.00105,heightMistColor:10138820,heightMistStartY:180,heightMistEndY:2200,heightMistStrength:.94,indirectFillColor:12768478,indirectFillIntensity:.105,envPreset:"monolith-chasm",envIntensity:.36,baseExposure:.78,warmthGrade:.04,grimeStrength:.06,glassGlowColor:16774368,glassGlowIntensity:.82,ssaoIntensity:.94,bloomIntensity:.44,cameraFar:4600,tileTint:16054266,accentTint:5400690,causticTint:8448240,defaultFlashlightOn:!1},update(K,we){Vn(we.z),t.updateAnimatedShafts(K)},dispose(){t.dispose()}}}const Pi=()=>new Promise(n=>{requestAnimationFrame(()=>{window.setTimeout(n,0)})});function Vx(n,e){const t=new Ro(n),i=new Qs,r={"overcast-mist":{bg:10794170,wall:10530998,bounceFloor:9412774,panel:15267578,grid:!1},"abyss-courtyard":{bg:9743026,wall:10006198,bounceFloor:1453106,panel:15135992,grid:!0},"silo-purgatory":{bg:10268856,wall:10794686,bounceFloor:1188392,panel:15792380,grid:!0},"azure-horizon":{bg:8820900,wall:7506070,bounceFloor:1716288,panel:13951206,grid:!1},"basilica-zenith":{bg:11845828,wall:11582656,bounceFloor:7244948,panel:16775406,grid:!1},"infinite-grid":{bg:11716304,wall:11584204,bounceFloor:1188908,panel:16055295,grid:!0},"aqueduct-canal":{bg:11847888,wall:11715788,bounceFloor:1586236,panel:15923967,grid:!0},"warm-emerald":{bg:12766392,wall:13685950,bounceFloor:4360302,panel:16774876,grid:!1},"golden-gallery":{bg:13946032,wall:14603448,bounceFloor:4883042,panel:16773836,grid:!1},"monolith-chasm":{bg:6057592,wall:8558242,bounceFloor:924708,panel:15267066,grid:!1}}[e];i.background=new ze(r.bg);const a=new tn({color:r.panel}),o=new tn({color:r.wall}),l=new tn({color:r.bounceFloor}),c=r.grid?3.8:9.6,h=new Lt(c,c);if(r.grid)for(const x of[-5.2,0,5.2])for(const g of[-5.2,0,5.2]){const f=new Ne(h,a);f.position.set(x,6.2,g),f.rotation.x=Math.PI/2,i.add(f)}else{const x=new Ne(h,a);x.position.set(0,6.2,-1.5),x.rotation.x=Math.PI/2,i.add(x)}const u=new Lt(18,12);for(const[x,g,f]of[[-8.5,0,Math.PI/2],[8.5,0,-Math.PI/2],[0,-8.5,0],[0,8.5,Math.PI]]){const A=new Ne(u,o);A.position.set(x,.5,g),A.rotation.y=f,i.add(A)}const d=new Lt(18,18),p=new Ne(d,l);p.position.set(0,-5.2,0),p.rotation.x=-Math.PI/2,i.add(p);const m=t.fromScene(i,.039);return h.dispose(),u.dispose(),d.dispose(),a.dispose(),o.dispose(),l.dispose(),t.dispose(),m.texture}function Wx(){const n=new er(1050,36,24),e=new yt({uniforms:{uTime:{value:0},uTopColor:{value:new ze(6056564)},uHorizonColor:{value:new ze(10135986)},uSunColor:{value:new ze(13688034)},uSunDir:{value:new N(.35,.72,.28).normalize()},uCloudCoverage:{value:0}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uTopColor;
      uniform vec3 uHorizonColor;
      uniform vec3 uSunColor;
      uniform vec3 uSunDir;
      uniform float uCloudCoverage;
      varying vec3 vDir;

      float skyHash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float skyNoise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(skyHash(i), skyHash(i + vec2(1.0, 0.0)), u.x),
          mix(skyHash(i + vec2(0.0, 1.0)), skyHash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float skyFbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 5; i++) {
          v += a * skyNoise(p);
          p = p * 2.04 + vec2(13.7, -9.2);
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y, 0.0, 1.0);
        vec3 sky = mix(uHorizonColor, uTopColor, pow(h, 0.55));

        if (uCloudCoverage > 0.01) {
          vec2 cloudUv = d.xz / (max(d.y, 0.06) + 0.16) * 1.45 + vec2(uTime * 0.008, -uTime * 0.005);
          float c1 = skyFbm(cloudUv);
          float c2 = skyFbm(cloudUv * 2.15 - vec2(uTime * 0.006, uTime * 0.004));
          float cloudDensity = smoothstep(0.28, 0.82, c1 * 0.68 + c2 * 0.32);
          vec3 cloudDark = uTopColor * 0.72;
          vec3 cloudLight = mix(uHorizonColor, uSunColor, 0.35) * 1.04;
          vec3 cloudCol = mix(cloudLight, cloudDark, cloudDensity);
          float horizonFade = smoothstep(0.01, 0.24, h);
          sky = mix(sky, cloudCol, horizonFade * uCloudCoverage * 0.86);
        }

        float sunAmt = max(dot(d, normalize(uSunDir)), 0.0);
        float diffuseBreak = mix(0.38, 0.14, uCloudCoverage);
        sky += uSunColor * pow(sunAmt, 6.0) * diffuseBreak;
        gl_FragColor = vec4(sky, 1.0);
      }
    `,side:Pt,depthWrite:!1,fog:!1}),t=new Ne(n,e);return t.visible=!1,t.frustumCulled=!1,{mesh:t,configure(i){t.visible=!!i.hasSkyDome,i.hasSkyDome&&(i.skyTopColor!==void 0&&e.uniforms.uTopColor.value.setHex(i.skyTopColor),i.skyHorizonColor!==void 0&&e.uniforms.uHorizonColor.value.setHex(i.skyHorizonColor),i.skySunColor!==void 0&&e.uniforms.uSunColor.value.setHex(i.skySunColor),i.skySunDir&&e.uniforms.uSunDir.value.set(...i.skySunDir).normalize(),e.uniforms.uCloudCoverage.value=i.skyCloudCoverage??0)},update(i){t.visible&&(e.uniforms.uTime.value=i)},dispose(){n.dispose(),e.dispose()}}}function Yx(n){const t=new Float32Array(1680),i=new Float32Array(560),s=new Float32Array(560);for(let d=0;d<560;d++)t[d*3]=(Math.random()-.5)*16,t[d*3+1]=-Math.random()*14-.08,t[d*3+2]=(Math.random()-.5)*16,i[d]=.06+Math.random()*.2,s[d]=Math.random()*Math.PI*2;const r=new wt;r.setAttribute("position",new xt(t,3));const a=document.createElement("canvas");a.width=64,a.height=64;const o=a.getContext("2d"),l=o.createRadialGradient(32,32,2,32,32,30);l.addColorStop(0,"rgba(220, 250, 255, 0.95)"),l.addColorStop(.45,"rgba(135, 218, 228, 0.45)"),l.addColorStop(1,"rgba(60, 140, 155, 0.0)"),o.fillStyle=l,o.fillRect(0,0,64,64);const c=new ia(a),h=new ou({map:c,size:.055,transparent:!0,opacity:0,depthWrite:!1,blending:Xr,color:new ze(10939378)}),u=new V0(r,h);return u.frustumCulled=!1,n.add(u),{update(d,p,m,x){if(h.opacity=x*.56,u.visible=x>.01,!u.visible)return;const g=r.attributes.position,f=g.array,A=14,M=A*.5;for(let v=0;v<560;v++){const _=v*3;let w=f[_],T=f[_+1],E=f[_+2];T+=i[v]*d,w+=Math.sin(p*.78+s[v])*.06*d,E+=Math.cos(p*.68+s[v])*.06*d,w-m.x>M&&(w-=A),w-m.x<-M&&(w+=A),E-m.z>M&&(E-=A),E-m.z<-M&&(E+=A),T>st-.06&&(T=Math.max(-36,m.y-5.2)),T<m.y-6&&(T=Math.min(st-.14,m.y+4.8)),f[_]=w,f[_+1]=T,f[_+2]=E}g.needsUpdate=!0},dispose(){r.dispose(),h.dispose(),c.dispose()}}}const Gs=new N,Xx=new N(0,1,0),Ii=new N,Wa=new N,Ya=new N;function Dc(n,e){if(!n)return;const t=n.light.shadow.mapSize.x||4096,i=n.frustumHalfSize*2/t;Gs.copy(n.offset).normalize().negate(),Ii.crossVectors(Gs,Xx),Ii.lengthSq()<1e-4?Ii.set(1,0,0):Ii.normalize(),Wa.crossVectors(Ii,Gs).normalize();const s=Math.round(e.dot(Ii)/i)*i,r=Math.round(e.dot(Wa)/i)*i,a=e.dot(Gs);Ya.set(0,0,0).addScaledVector(Ii,s).addScaledVector(Wa,r).addScaledVector(Gs,a),n.light.target.position.copy(Ya),n.light.position.copy(Ya).add(n.offset),n.light.target.updateMatrixWorld()}function Zx(n){const e=Math.floor(n/3600),t=Math.floor(n%3600/60),i=Math.floor(n%60);return`${String(e).padStart(2,"0")}:${String(t).padStart(2,"0")}:${String(i).padStart(2,"0")}`}async function qx(n,e,t){const i=new bt(1,1),s=n.getRenderTarget(),r=n.clippingPlanes,a=new Qs;try{n.setRenderTarget(i),n.clippingPlanes=[new jn(new N(0,1,0))],n.render(a,t),n.compile(e,t),n.clippingPlanes=r,n.render(a,t),await n.compileAsync(e,t)}finally{n.clippingPlanes=r,n.setRenderTarget(s),i.dispose()}}async function Qx(){const n=document.getElementById("app"),e=document.getElementById("scene-canvas"),t=document.getElementById("loader"),i=document.getElementById("loader-fill"),s=document.getElementById("loader-pct"),r=document.getElementById("loader-status"),a=document.getElementById("overlay"),o=document.getElementById("glass-card"),l=document.getElementById("enter-btn"),c=document.getElementById("cam-hud"),h=document.getElementById("cam-zone"),u=document.getElementById("cam-time"),d=document.getElementById("hint-bar"),p=document.getElementById("ladder-hint"),m=document.getElementById("chapter-banner"),x=document.getElementById("chapter-code"),g=document.getElementById("chapter-title"),f=document.getElementById("chapter-sub"),A=document.getElementById("finale-card"),M=(ne,te)=>{const Le=Math.max(0,Math.min(100,Math.round(ne)));i.style.width=`${Le}%`,s.textContent=`${Le}%`,r.textContent=te};M(2,"INITIALIZING WEBGL2 HDR PIPELINE...");const v=Ig();await Pi();const _=new H0({canvas:e,antialias:!1,powerPreference:"high-performance"});_.setPixelRatio(Math.min(window.devicePixelRatio,2)),_.setSize(window.innerWidth,window.innerHeight),_.shadowMap.enabled=!0,_.shadowMap.type=Pc,_.toneMapping=ni,_.localClippingEnabled=!0;const w=new Qs,T=new ze(12768474),E=new ze(669760);let S=.0118,y=.082;const b=new na(T.getHex(),S);w.fog=b,w.background=T.clone();const B=new bg(14543084,.065);w.add(B);const R=Wx();w.add(R.mesh);const P=new jt(74,window.innerWidth/window.innerHeight,.08,4600);M(6,"SYNTHESIZING GLAZED PORCELAIN & MOSAIC MAPS..."),await Pi();const I=Yg(window.innerWidth,window.innerHeight,T,S);w.add(I.mesh,I.bathMesh);const F=zg(I.contact,await v);M(46,"INITIALIZING HYDRODYNAMIC WAVE & POST-PROCESSING PIPELINE..."),await Pi();const z=Yx(w),O=new tv,H=Ix(_,w,P,I.contact),Q=new Map,oe=ne=>{let te=Q.get(ne);return te||(te=Vx(_,ne),Q.set(ne,te)),te};new URLSearchParams(window.location.search);const ee=await kx(F,(ne,te)=>{M(48+ne*32,te)});w.add(ee.group);let ve=1,W=1,Y=.56,he=.06,de=.9,De=.36,Ae=!1,Ce=null,He=null,le=!1,$=!1;o.addEventListener("click",ne=>{ne.stopPropagation()});const U=ne=>{x.textContent=ne.code,g.textContent=ne.title,f.textContent=ne.subtitle,m.classList.remove("hidden"),He!==null&&window.clearTimeout(He),He=window.setTimeout(()=>{m.classList.add("hidden")},3800)},Z=ne=>{const te=ne.envStyle,Le=ne.waterStyle;T.setHex(te.fogColor),S=te.fogDensity,E.setHex(Le.underwaterFogColor),y=Le.underwaterFogDensity,B.color.setHex(te.indirectFillColor),B.intensity=te.indirectFillIntensity,w.environment=oe(te.envPreset),w.environmentIntensity=te.envIntensity,P.far=te.cameraFar??4600,R.mesh.scale.setScalar(Math.min(1,P.far/1100)),P.updateProjectionMatrix(),H.configure(ne),R.configure(te),I.applyStyle(Le,ne.fieldData,ne.spawnPosition.x,ne.spawnPosition.z),F.configureForLevel({tileTint:te.tileTint,accentTint:te.accentTint,wetBandHeight:Le.wetBandHeight,causticStrength:Le.causticStrength,wallBounceCaustic:Le.wallBounceCaustic,waveAmplitude:Le.waveAmplitude,waterAgitation:I.getAgitationLevel(),keyLightDir:ne.shadowRig?.offset??new N(...Le.sunDirection),grimeStrength:te.grimeStrength,causticColor:new ze(te.causticTint??8055007),glassGlowColor:te.glassGlowColor??14216948,glassGlowIntensity:te.glassGlowIntensity??.55,heightMistColor:te.heightMistColor??te.fogColor,heightMistStartY:te.heightMistStartY??45,heightMistEndY:te.heightMistEndY??150,heightMistStrength:te.heightMistStrength??0,fieldData:ne.fieldData}),O.resetSoundscape(),W=te.baseExposure,ve=W,b.color.copy(T),b.density=S,w.background instanceof ze&&w.background.copy(b.color),he=te.warmthGrade,de=te.ssaoIntensity??.9,De=te.bloomIntensity??.36,Y=te.hasSkyDome||te.envPreset==="monolith-chasm"||te.envPreset==="silo-purgatory"?.62:te.envPreset==="overcast-mist"||te.envPreset==="basilica-zenith"||te.envPreset==="warm-emerald"||te.envPreset==="golden-gallery"||te.envPreset==="infinite-grid"||te.envPreset==="aqueduct-canal"?.56:.36,Dc(ne.shadowRig,ne.spawnPosition)};M(82,"GENERATING ENVIRONMENT REFLECTION CUBEMAPS..."),await Pi(),Z(ee);const j=new qg(P,w,e,ee.spawnPosition,ee.colliders,ee.cylinders,ee.ladders,ee.currents,ee.zones,{onRipple:(ne,te,Le,pe)=>I.addRipple(ne,te,Le,pe),onFootstep:(ne,te,Le)=>O.playFootstep(ne,te,Le),onWadeStep:(ne,te,Le)=>O.playWadeStep(ne,te,Le),onSwimStroke:(ne,te)=>O.playSwimStroke(ne,te),onWaterSplash:ne=>O.playSplash(ne),onSubmerge:ne=>O.playSubmerge(ne),onEmerge:()=>O.playEmerge(),onLadderStep:(ne,te,Le)=>O.playLadderStep(ne,te,Le),onMantle:ne=>O.playMantle(ne),onFlashlightToggle:()=>O.playFlashlightClick(),onPointerLockChange:ne=>{ne?(a.classList.add("hidden"),c.classList.remove("hidden"),l.textContent="[ RESUME EXPLORATION ]",le||(le=!0,U(ee),d.classList.remove("hidden"),Ce!==null&&window.clearTimeout(Ce),Ce=window.setTimeout(()=>{d.classList.add("hidden")},7200))):(Ae||a.classList.remove("hidden"),c.classList.add("hidden"),d.classList.add("hidden"),p.classList.add("hidden"))}},ee.rings??[]);function ue(){j.loadLevel(ee.colliders,ee.cylinders,ee.ladders,ee.currents,ee.zones,ee.spawnPosition,ee.spawnYaw,ee.envStyle.defaultFlashlightOn,ee.rings??[])}ue(),M(88,"PRE-COMPILING GPU SHADERS..."),await Pi(),await qx(_,w,P),M(94,"WARMING REFLECTION & POST-PROCESSING TARGETS..."),await Pi();const Me=new N(0,0,-1);I.update(_,w,P,.016,0,j.position,j.velocity,0,j.flashlight.position,Me,0),H.update(0,0,0,ve,he,ee.waterStyle.underwaterFogColor,de,De),H.render(.016),M(100,"STAGE 01 READY"),await Pi(),a.classList.remove("hidden"),t.classList.add("done"),window.setTimeout(()=>{t.remove()},600),window.addEventListener("keydown",ne=>{ne.code!=="KeyR"||!Ae||ne.repeat||(Ae=!1,A.classList.add("hidden"),Z(ee),ue(),L=0,j.enterAndLock(),U(ee),c.classList.remove("hidden"))});const Fe=()=>{O.init(),j.enterAndLock()};l.addEventListener("click",ne=>{ne.stopPropagation(),Fe()}),a.addEventListener("click",Fe),e.addEventListener("click",()=>{Ae||Fe()}),window.addEventListener("resize",()=>{const ne=window.innerWidth,te=window.innerHeight;P.aspect=ne/te,P.updateProjectionMatrix(),_.setSize(ne,te),I.resize(ne,te),H.resize(ne,te)}),document.addEventListener("visibilitychange",()=>{$=document.hidden,$||ye.getDelta()}),n.addEventListener("contentvisibilityautostatechange",ne=>{const te=ne;typeof te.skipped=="boolean"&&($=te.skipped,$||ye.getDelta())});const ye=new Cg;let L=0,D="",q=-1,re=!1;const ce=new N,ae=(ne,te,Le)=>{F.update(te),R.update(te);const pe=j.update(ne,te,I.sampleWavePhysics,Y);if(le||(P.rotation.y=ee.spawnYaw+Math.sin(te*.22)*.06,P.rotation.x=-.04+Math.cos(te*.17)*.02),ee.update(te,P.position),Dc(ee.shadowRig,P.position),!Ae&&j.playing){const ge=ee.exitTrigger,Ze=pe.position;Ze.x>=ge.minX&&Ze.x<=ge.maxX&&Ze.y>=ge.minY&&Ze.y<=ge.maxY&&Ze.z>=ge.minZ&&Ze.z<=ge.maxZ&&(Ae=!0,O.fadeOutToSilence(),c.classList.add("hidden"),p.classList.add("hidden"),A.classList.remove("hidden"))}const Pe=j.playing&&pe.nearLadder&&!Ae;Pe!==re&&(re=Pe,p.classList.toggle("hidden",!Pe));const Ve=pe.isUnderwater?1:0;L+=(Ve-L)*(1-Math.exp(-9*ne)),b.color.copy(T).lerp(E,L),b.density=se.lerp(S,y,L),w.background instanceof ze&&w.background.copy(b.color),R.mesh.visible&&R.mesh.position.copy(P.position);const Qe=se.clamp(W*(.98/(.62+pe.estimatedLuminance*.68)),.74,1.34);ve+=(Qe-ve)*(1-Math.exp(-1.55*ne)),z.update(ne,te,P.position,L),O.updateSpatial({camera:P,isUnderwater:pe.isUnderwater,waterDepthAtFeet:pe.waterDepthAtFeet,dt:ne,elapsedTime:te,waveAmplitude:ee.waterStyle.waveAmplitude,hasOpenSky:!!ee.envStyle.hasSkyDome,colliders:ee.colliders,cylinders:ee.cylinders});const Oe=pe.waterDepthAtFeet>.06?1:0;j.getFlashlightWorldDirection(ce),I.update(_,w,P,ne,te,j.position,j.velocity,Oe,j.flashlight.position,ce,j.getFlashlightNormalizedIntensity()),H.update(te,L,pe.wetLensIntensity,ve,he,ee.waterStyle.underwaterFogColor,de,De,pe.wetLensElapsed),H.render(ne),pe.zoneLabel!==D&&(D=pe.zoneLabel,h.textContent=pe.zoneLabel);const Ke=Math.floor(te);return Ke!==q&&(q=Ke,u.textContent=Zx(Ke)),pe},Re=()=>{requestAnimationFrame(Re),!$&&ae(Math.min(ye.getDelta(),.05),ye.elapsedTime)};Re()}Qx();
