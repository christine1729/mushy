(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,29523,(e,t,i)=>{"use strict";function n(e,t,i){i=i||2;var n,u,p,m,_,y,x,b=t&&t.length,w=b?t[0]*i:e.length,P=r(e,0,w,i,!0),C=[];if(!P||P.next===P.prev)return C;if(b&&(P=function(e,t,i,n){var a,d,h,u,p,m=[];for(a=0,d=t.length;a<d;a++)h=t[a]*n,u=a<d-1?t[a+1]*n:e.length,(p=r(e,h,u,n,!1))===p.next&&(p.steiner=!0),m.push(function(e){var t=e,i=e;do(t.x<i.x||t.x===i.x&&t.y<i.y)&&(i=t),t=t.next;while(t!==e)return i}(p));for(m.sort(o),a=0;a<m.length;a++)i=function(e,t){var i=function(e,t){var i,n,r,s=t,o=e.x,a=e.y,d=-1/0;do{if(a<=s.y&&a>=s.next.y&&s.next.y!==s.y){var h=s.x+(a-s.y)*(s.next.x-s.x)/(s.next.y-s.y);if(h<=o&&h>d&&(d=h,r=s.x<s.next.x?s:s.next,h===o))return r}s=s.next}while(s!==t)if(!r)return null;var u,p=r,g=r.x,m=r.y,v=1/0;s=r;do{o>=s.x&&s.x>=g&&o!==s.x&&l(a<m?o:d,a,g,m,a<m?d:o,a,s.x,s.y)&&(u=Math.abs(a-s.y)/(o-s.x),f(s,e)&&(u<v||u===v&&(s.x>r.x||s.x===r.x&&(i=r,n=s,0>c(i.prev,i,n.prev)&&0>c(n.next,i,i.next))))&&(r=s,v=u)),s=s.next}while(s!==p)return r}(e,t);if(!i)return t;var n=g(i,e);return s(n,n.next),s(i,i.next)}(m[a],i);return i}(e,t,P,i)),e.length>80*i){n=p=e[0],u=m=e[1];for(var S=i;S<w;S+=i)_=e[S],y=e[S+1],_<n&&(n=_),y<u&&(u=y),_>p&&(p=_),y>m&&(m=y);x=0!==(x=Math.max(p-n,m-u))?32767/x:0}return function e(t,i,n,r,o,u,p){if(t){!p&&u&&function(e,t,i,n){var r=e;do 0===r.z&&(r.z=a(r.x,r.y,t,i,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==e)r.prevZ.nextZ=null,r.prevZ=null,function(e){var t,i,n,r,s,o,a,l,c=1;do{for(i=e,e=null,s=null,o=0;i;){for(o++,n=i,a=0,t=0;t<c&&(a++,n=n.nextZ);t++);for(l=c;a>0||l>0&&n;)0!==a&&(0===l||!n||i.z<=n.z)?(r=i,i=i.nextZ,a--):(r=n,n=n.nextZ,l--),s?s.nextZ=r:e=r,r.prevZ=s,s=r;i=n}s.nextZ=null,c*=2}while(o>1)}(r)}(t,r,o,u);for(var m,_,y=t;t.prev!==t.next;){if(m=t.prev,_=t.next,u?function(e,t,i,n){var r=e.prev,s=e.next;if(c(r,e,s)>=0)return!1;for(var o=r.x,d=e.x,h=s.x,u=r.y,p=e.y,f=s.y,g=o<d?o<h?o:h:d<h?d:h,m=u<p?u<f?u:f:p<f?p:f,v=o>d?o>h?o:h:d>h?d:h,_=u>p?u>f?u:f:p>f?p:f,y=a(g,m,t,i,n),x=a(v,_,t,i,n),b=e.prevZ,w=e.nextZ;b&&b.z>=y&&w&&w.z<=x;){if(b.x>=g&&b.x<=v&&b.y>=m&&b.y<=_&&b!==r&&b!==s&&l(o,u,d,p,h,f,b.x,b.y)&&c(b.prev,b,b.next)>=0||(b=b.prevZ,w.x>=g&&w.x<=v&&w.y>=m&&w.y<=_&&w!==r&&w!==s&&l(o,u,d,p,h,f,w.x,w.y)&&c(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;b&&b.z>=y;){if(b.x>=g&&b.x<=v&&b.y>=m&&b.y<=_&&b!==r&&b!==s&&l(o,u,d,p,h,f,b.x,b.y)&&c(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;w&&w.z<=x;){if(w.x>=g&&w.x<=v&&w.y>=m&&w.y<=_&&w!==r&&w!==s&&l(o,u,d,p,h,f,w.x,w.y)&&c(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}(t,r,o,u):function(e){var t=e.prev,i=e.next;if(c(t,e,i)>=0)return!1;for(var n=t.x,r=e.x,s=i.x,o=t.y,a=e.y,d=i.y,h=n<r?n<s?n:s:r<s?r:s,u=o<a?o<d?o:d:a<d?a:d,p=n>r?n>s?n:s:r>s?r:s,f=o>a?o>d?o:d:a>d?a:d,g=i.next;g!==t;){if(g.x>=h&&g.x<=p&&g.y>=u&&g.y<=f&&l(n,o,r,a,s,d,g.x,g.y)&&c(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}(t)){i.push(m.i/n|0),i.push(t.i/n|0),i.push(_.i/n|0),v(t),t=_.next,y=_.next;continue}if((t=_)===y){p?1===p?e(t=function(e,t,i){var n=e;do{var r=n.prev,o=n.next.next;!d(r,o)&&h(r,n,n.next,o)&&f(r,o)&&f(o,r)&&(t.push(r.i/i|0),t.push(n.i/i|0),t.push(o.i/i|0),v(n),v(n.next),n=e=o),n=n.next}while(n!==e)return s(n)}(s(t),i,n),i,n,r,o,u,2):2===p&&function(t,i,n,r,o,a){var l=t;do{for(var u,p,m=l.next.next;m!==l.prev;){if(l.i!==m.i&&(u=l,p=m,u.next.i!==p.i&&u.prev.i!==p.i&&!function(e,t){var i=e;do{if(i.i!==e.i&&i.next.i!==e.i&&i.i!==t.i&&i.next.i!==t.i&&h(i,i.next,e,t))return!0;i=i.next}while(i!==e)return!1}(u,p)&&(f(u,p)&&f(p,u)&&function(e,t){var i=e,n=!1,r=(e.x+t.x)/2,s=(e.y+t.y)/2;do i.y>s!=i.next.y>s&&i.next.y!==i.y&&r<(i.next.x-i.x)*(s-i.y)/(i.next.y-i.y)+i.x&&(n=!n),i=i.next;while(i!==e)return n}(u,p)&&(c(u.prev,u,p.prev)||c(u,p.prev,p))||d(u,p)&&c(u.prev,u,u.next)>0&&c(p.prev,p,p.next)>0))){var v=g(l,m);l=s(l,l.next),v=s(v,v.next),e(l,i,n,r,o,a,0),e(v,i,n,r,o,a,0);return}m=m.next}l=l.next}while(l!==t)}(t,i,n,r,o,u):e(s(t),i,n,r,o,u,1);break}}}}(P,C,i,n,u,x,0),C}function r(e,t,i,n,r){var s,o;if(r===y(e,t,i,n)>0)for(s=t;s<i;s+=n)o=m(s,e[s],e[s+1],o);else for(s=i-n;s>=t;s-=n)o=m(s,e[s],e[s+1],o);return o&&d(o,o.next)&&(v(o),o=o.next),o}function s(e,t){if(!e)return e;t||(t=e);var i,n=e;do if(i=!1,!n.steiner&&(d(n,n.next)||0===c(n.prev,n,n.next))){if(v(n),(n=t=n.prev)===n.next)break;i=!0}else n=n.next;while(i||n!==t)return t}function o(e,t){return e.x-t.x}function a(e,t,i,n,r){return(e=((e=((e=((e=((e=(e-i)*r|0)|e<<8)&0xff00ff)|e<<4)&0xf0f0f0f)|e<<2)&0x33333333)|e<<1)&0x55555555)|(t=((t=((t=((t=((t=(t-n)*r|0)|t<<8)&0xff00ff)|t<<4)&0xf0f0f0f)|t<<2)&0x33333333)|t<<1)&0x55555555)<<1}function l(e,t,i,n,r,s,o,a){return(r-o)*(t-a)>=(e-o)*(s-a)&&(e-o)*(n-a)>=(i-o)*(t-a)&&(i-o)*(s-a)>=(r-o)*(n-a)}function c(e,t,i){return(t.y-e.y)*(i.x-t.x)-(t.x-e.x)*(i.y-t.y)}function d(e,t){return e.x===t.x&&e.y===t.y}function h(e,t,i,n){var r=p(c(e,t,i)),s=p(c(e,t,n)),o=p(c(i,n,e)),a=p(c(i,n,t));return!!(r!==s&&o!==a||0===r&&u(e,i,t)||0===s&&u(e,n,t)||0===o&&u(i,e,n)||0===a&&u(i,t,n))}function u(e,t,i){return t.x<=Math.max(e.x,i.x)&&t.x>=Math.min(e.x,i.x)&&t.y<=Math.max(e.y,i.y)&&t.y>=Math.min(e.y,i.y)}function p(e){return e>0?1:e<0?-1:0}function f(e,t){return 0>c(e.prev,e,e.next)?c(e,t,e.next)>=0&&c(e,e.prev,t)>=0:0>c(e,t,e.prev)||0>c(e,e.next,t)}function g(e,t){var i=new _(e.i,e.x,e.y),n=new _(t.i,t.x,t.y),r=e.next,s=t.prev;return e.next=t,t.prev=e,i.next=r,r.prev=i,n.next=i,i.prev=n,s.next=n,n.prev=s,n}function m(e,t,i,n){var r=new _(e,t,i);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function v(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function _(e,t,i){this.i=e,this.x=t,this.y=i,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function y(e,t,i,n){for(var r=0,s=t,o=i-n;s<i;s+=n)r+=(e[o]-e[s])*(e[s+1]+e[o+1]),o=s;return r}t.exports=n,t.exports.default=n,n.deviation=function(e,t,i,n){var r=t&&t.length,s=r?t[0]*i:e.length,o=Math.abs(y(e,0,s,i));if(r)for(var a=0,l=t.length;a<l;a++){var c=t[a]*i,d=a<l-1?t[a+1]*i:e.length;o-=Math.abs(y(e,c,d,i))}var h=0;for(a=0;a<n.length;a+=3){var u=n[a]*i,p=n[a+1]*i,f=n[a+2]*i;h+=Math.abs((e[u]-e[f])*(e[p+1]-e[u+1])-(e[u]-e[p])*(e[f+1]-e[u+1]))}return 0===o&&0===h?0:Math.abs((h-o)/o)},n.flatten=function(e){for(var t=e[0][0].length,i={vertices:[],holes:[],dimensions:t},n=0,r=0;r<e.length;r++){for(var s=0;s<e[r].length;s++)for(var o=0;o<t;o++)i.vertices.push(e[r][s][o]);r>0&&(n+=e[r-1].length,i.holes.push(n))}return i}},10207,e=>{"use strict";let t,i,n,r,s,o,a,l,c,d,h,u;var p,f,g,m,v,_,y,x,b=e.i(15574),w=e.i(37327),P=e.i(19917),C=e.i(61567);let S={name:"calendar-range",size:24,node:[["rect",{x:"3",y:"3",width:"18",height:"18",rx:"2",key:"h1oib"}],["path",{d:"M16 2v3",key:"otl347"}],["path",{d:"M3 9h18",key:"1pudct"}],["path",{d:"M8 2v3",key:"1ioesn"}],["path",{d:"M17 13h-6",key:"1qbiup"}],["path",{d:"M13 17H7",key:"1x38vv"}],["path",{d:"M7 13h.01",key:"1vezk1"}],["path",{d:"M17 17h.01",key:"1sd3ek"}]]};S.node;let E=(0,C.f)(S);var M=e.i(66467);let L={name:"layers",size:24,node:[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],aliases:["layers-3"]};L.node;let k=(0,C.f)(L),A={name:"list-tree",size:24,node:[["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M13 12h8",key:"h98zly"}],["path",{d:"M13 19h8",key:"c3s6r1"}],["path",{d:"M3 10a2 2 0 0 0 2 2h3",key:"1npucw"}],["path",{d:"M3 5v12a2 2 0 0 0 2 2h3",key:"x1gjn2"}]]};A.node;let j=(0,C.f)(A),T={name:"locate-fixed",size:24,node:[["line",{x1:"2",x2:"5",y1:"12",y2:"12",key:"bvdh0s"}],["line",{x1:"19",x2:"22",y1:"12",y2:"12",key:"1tbv5k"}],["line",{x1:"12",x2:"12",y1:"2",y2:"5",key:"11lu5j"}],["line",{x1:"12",x2:"12",y1:"19",y2:"22",key:"x3vr5v"}],["circle",{cx:"12",cy:"12",r:"7",key:"fim9np"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};T.node;let O=(0,C.f)(T),I={name:"map-pinned",size:24,node:[["path",{d:"M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 01-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0112 0",key:"61byd1"}],["path",{d:"M4.474 15h-.197a1 1 0 00-.969.753l-1.097 4.35a1.5 1.5 0 001.444 1.898L20.344 22a1.5 1.5 0 001.446-1.897l-1.098-4.35a1 1 0 00-.969-.753h-.197",key:"1m5apm"}],["circle",{cx:"12",cy:"8",r:"2",key:"1822b1"}]]};I.node;let R=(0,C.f)(I);var z=e.i(24983);let N={name:"sliders-horizontal",size:24,node:[["path",{d:"M10 5H3",key:"1qgfaw"}],["path",{d:"M12 19H3",key:"yhmn1j"}],["path",{d:"M14 3v4",key:"1sua03"}],["path",{d:"M16 17v4",key:"1q0r14"}],["path",{d:"M21 12h-9",key:"1o4lsq"}],["path",{d:"M21 19h-5",key:"1rlt1p"}],["path",{d:"M21 5h-7",key:"1oszz2"}],["path",{d:"M8 10v4",key:"tgpxqk"}],["path",{d:"M8 12H3",key:"a7s4jb"}]]};N.node;let D=(0,C.f)(N);var B=e.i(42615),F=e.i(59159),U=e.i(2389),V=e.i(9138),W=e.i(59146),G=e.i(10230);let $=/^\d{4}-\d{2}-\d{2}$/,H=(e,t)=>Math.round(e*10**t)/10**t,q="ns.lastRegion";var Y=e.i(88051),Z=e.i(61573),X=e.i(17658);e.i(43003);var K=e.i(11125);let J=[Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array],Q=new Uint32Array(96);class ee{static from(e){if(!e||void 0===e.byteLength||e.buffer)throw Error("Data must be an instance of ArrayBuffer or SharedArrayBuffer.");let[t,i]=new Uint8Array(e,0,2);if(219!==t)throw Error("Data does not appear to be in a KDBush format.");let n=i>>4;if(1!==n)throw Error(`Got v${n} data when expected v1.`);let r=J[15&i];if(!r)throw Error("Unrecognized array type.");let[s]=new Uint16Array(e,2,1),[o]=new Uint32Array(e,4,1);return new ee(o,s,r,void 0,e)}constructor(e,t=64,i=Float64Array,n=ArrayBuffer,r){if(isNaN(e)||e<0)throw Error(`Unexpected numItems value: ${e}.`);this.numItems=+e,this.nodeSize=Math.min(Math.max(+t,2),65535),this.ArrayType=i,this.IndexArrayType=e<65536?Uint16Array:Uint32Array;let s=J.indexOf(this.ArrayType),o=2*e*this.ArrayType.BYTES_PER_ELEMENT,a=e*this.IndexArrayType.BYTES_PER_ELEMENT,l=(8-a%8)%8;if(s<0)throw Error(`Unexpected typed array class: ${i}.`);if(r)this.data=r,this.ids=new this.IndexArrayType(r,8,e),this.coords=new i(r,8+a+l,2*e),this._pos=2*e,this._finished=!0;else{let r=this.data=new n(8+o+a+l);this.ids=new this.IndexArrayType(r,8,e),this.coords=new i(r,8+a+l,2*e),this._pos=0,this._finished=!1,new Uint8Array(r,0,2).set([219,16+s]),new Uint16Array(r,2,1)[0]=t,new Uint32Array(r,4,1)[0]=e}}add(e,t){let i=this._pos>>1;return this.ids[i]=i,this.coords[this._pos++]=e,this.coords[this._pos++]=t,i}finish(){let e=this._pos>>1;if(e!==this.numItems)throw Error(`Added ${e} items when expected ${this.numItems}.`);return function e(t,i,n,r,s,o){if(s-r<=n)return;let a=r+s>>1;(function e(t,i,n,r,s,o){for(;s>r;){if(s-r>600){let a=s-r+1,l=n-r+1,c=Math.log(a),d=.5*Math.exp(2*c/3),h=.5*Math.sqrt(c*d*(a-d)/a)*(l-a/2<0?-1:1),u=Math.max(r,Math.floor(n-l*d/a+h)),p=Math.min(s,Math.floor(n+(a-l)*d/a+h));e(t,i,n,u,p,o)}let a=i[2*n+o],l=r,c=s;for(et(t,i,r,n),i[2*s+o]>a&&et(t,i,r,s);l<c;){for(et(t,i,l,c),l++,c--;i[2*l+o]<a;)l++;for(;i[2*c+o]>a;)c--}i[2*r+o]===a?et(t,i,r,c):et(t,i,++c,s),c<=n&&(r=c+1),n<=c&&(s=c-1)}})(t,i,a,r,s,o),e(t,i,n,r,a-1,1-o),e(t,i,n,a+1,s,1-o)}(this.ids,this.coords,this.nodeSize,0,this.numItems-1,0),this._finished=!0,this}range(e,t,i,n){if(!this._finished)throw Error("Data not yet indexed - call index.finish().");let{ids:r,coords:s,nodeSize:o}=this;Q[0]=0,Q[1]=r.length-1,Q[2]=0;let a=3,l=[];for(;a>0;){let c=Q[--a],d=Q[--a],h=Q[--a];if(d-h<=o){for(let o=h;o<=d;o++){let a=s[2*o],c=s[2*o+1];a>=e&&a<=i&&c>=t&&c<=n&&l.push(r[o])}continue}let u=h+d>>1,p=s[2*u],f=s[2*u+1];p>=e&&p<=i&&f>=t&&f<=n&&l.push(r[u]),(0===c?e<=p:t<=f)&&(Q[a++]=h,Q[a++]=u-1,Q[a++]=1-c),(0===c?i>=p:n>=f)&&(Q[a++]=u+1,Q[a++]=d,Q[a++]=1-c)}return l}within(e,t,i){let n=[];return this.withinInto(e,t,i,n),n}withinInto(e,t,i,n){if(!this._finished)throw Error("Data not yet indexed - call index.finish().");let{ids:r,coords:s,nodeSize:o}=this;Q[0]=0,Q[1]=r.length-1,Q[2]=0;let a=3,l=0,c=i*i;for(;a>0;){let d=Q[--a],h=Q[--a],u=Q[--a];if(h-u<=o){for(let i=u;i<=h;i++)en(s[2*i],s[2*i+1],e,t)<=c&&(n[l++]=r[i]);continue}let p=u+h>>1,f=s[2*p],g=s[2*p+1];en(f,g,e,t)<=c&&(n[l++]=r[p]),(0===d?e-i<=f:t-i<=g)&&(Q[a++]=u,Q[a++]=p-1,Q[a++]=1-d),(0===d?e+i>=f:t+i>=g)&&(Q[a++]=p+1,Q[a++]=h,Q[a++]=1-d)}return l}}function et(e,t,i,n){ei(e,i,n),ei(t,2*i,2*n),ei(t,2*i+1,2*n+1)}function ei(e,t,i){let n=e[t];e[t]=e[i],e[i]=n}function en(e,t,i,n){let r=e-i,s=t-n;return r*r+s*s}let er={minZoom:0,maxZoom:16,minPoints:2,radius:40,extent:512,nodeSize:64,log:!1,generateId:!1,reduce:null,map:e=>e},es=1/0x40000000,eo=e=>(e-.5)*0x40000000,ea=e=>e*es+.5;class el{constructor(e){let t=this.options=Object.assign(Object.create(er),e);t.maxZoom=Math.min(t.maxZoom,30),t.minZoom=Math.min(t.minZoom,t.maxZoom),this.trees=Array(t.maxZoom+1),this.stride=t.reduce?7:6,this.clusterProps=[]}load(e){let{log:t,minZoom:i,maxZoom:n}=this.options;t&&console.time("total time");let r=n+1,s=`z${r}: ${e.length} points`;t&&console.time(s);let o=this.stride,a=e.length;for(let t of e){let e=t.geometry;e&&"MultiPoint"===e.type&&(a+=e.coordinates.length-1)}this.numPoints=a;let l=this.props=Array(a),c=this.coords=new Float64Array(2*a),d=null,h=new Int32Array(a*o),u=0,p=0;for(let t of e){let e=t.geometry;if(!e){p++;continue}let i=e.coordinates,n="MultiPoint"===e.type;for(let e=0,s=n?i.length:1;e<s;e++,p++){let[s,f]=n?i[e]:i,g=ed(s),m=eh(f);c[2*p]=g,c[2*p+1]=m,h[u]=eo(g),h[u+1]=eo(m),h[u+2]=r,h[u+3]=p,h[u+4]=-1,h[u+5]=1,l[p]=t.properties,void 0!==t.id&&(d||(d=Array(a)),d[p]=t.id),u+=o}}this.ids=d;let f=u===h.length?h:h.subarray(0,u),g=u/o;this.trees[n+1]=this._createTree(f,g),t&&console.timeEnd(s);let m=null;for(let e=n;e>=i;e--){let i=performance.now(),n=m||new Int32Array(g*o);m=null;let r=this._cluster(f,g,e,n);r===g?(this.trees[e]=this.trees[e+1],m=n):(this.trees[e]=this._createTree(n,r),f=n,g=r),t&&console.log(`z${e}: ${this.trees[e].numItems} clusters in ${(performance.now()-i).toFixed(2)}ms`)}return t&&console.timeEnd("total time"),this}getClusters(e,t){let i=((e[0]+180)%360+360)%360-180,n=Math.max(-90,Math.min(90,e[1])),r=180===e[2]?180:((e[2]+180)%360+360)%360-180,s=Math.max(-90,Math.min(90,e[3]));if(e[2]-e[0]>=360)i=-180,r=180;else if(i>r){let e=this.getClusters([i,n,180,s],t),o=this.getClusters([-180,n,r,s],t);return e.concat(o)}let o=this.trees[this._limitZoom(t)],a=o.range(eo(ed(i)),eo(eh(s)),eo(ed(r)),eo(eh(n))),l=o.data,c=[];for(let e of a)c.push(this._featureJSON(l,this.stride*e));return c}getChildren(e){let t=this._getOriginId(e),i=this._getOriginZoom(e),n="No cluster with the specified id.",r=this.trees[i];if(!r)throw Error(n);let s=r.data;if(t>=r.numItems)throw Error(n);let o=this.options.radius/(this.options.extent*Math.pow(2,i-1)),a=s[t*this.stride],l=s[t*this.stride+1],c=r.within(a,l,0x40000000*o),d=[];for(let t of c){let i=t*this.stride;s[i+4]===e&&d.push(this._featureJSON(s,i))}if(0===d.length)throw Error(n);return d}getLeaves(e,t,i){t=t||10,i=i||0;let n=[];return this._appendLeaves(n,e,t,i,0),n}getTile(e,t,i){return this._getTile(e,t,i,!1)}getTileRaw(e,t,i){return this._getTile(e,t,i,!0)}_getTile(e,t,i,n){let r=this.trees[this._limitZoom(e)],s=Math.pow(2,e),{extent:o,radius:a}=this.options,l=a/o,c=eo((i-l)/s),d=eo((i+1+l)/s),h={features:[]};return this._addTileFeatures(r.range(eo((t-l)/s),c,eo((t+1+l)/s),d),r.data,t,i,s,h,n),0===t&&this._addTileFeatures(r.range(eo(1-l/s),c,eo(1),d),r.data,s,i,s,h,n),t===s-1&&this._addTileFeatures(r.range(eo(0),c,eo(l/s),d),r.data,-1,i,s,h,n),h.features.length?h:null}getClusterExpansionZoom(e){let t=this._getOriginZoom(e)-1;for(;t<=this.options.maxZoom;){let i=this.getChildren(e);if(t++,1!==i.length)break;e=i[0].properties.cluster_id}return t}_appendLeaves(e,t,i,n,r){for(let s of this.getChildren(t)){let t=s.properties;if(t&&t.cluster?r+t.point_count<=n?r+=t.point_count:r=this._appendLeaves(e,t.cluster_id,i,n,r):r<n?r++:e.push(s),e.length===i)break}return r}_createTree(e,t){let i=new ee(t,this.options.nodeSize,Int32Array),n=this.stride;for(let r=0;r<t;r++)i.add(e[r*n],e[r*n+1]);return i.finish(),i.data=e,i}_addTileFeatures(e,t,i,n,r,s,o){for(let a of e){let e,l,c,d=a*this.stride,h=t[d+5]>1;if(h)e=ec(t,d,this.clusterProps),l=ea(t[d]),c=ea(t[d+1]);else{let i=t[d+3];e=this.props[i],l=this.coords[2*i],c=this.coords[2*i+1]}let u=Math.round(this.options.extent*(l*r-i)),p=Math.round(this.options.extent*(c*r-n)),f=o?{type:4,x:u,y:p,tags:e}:{type:1,geometry:[[u,p]],tags:e},g=t[d+3],m=h||this.options.generateId?g:this.ids?this.ids[g]:void 0;void 0!==m&&(f.id=m),s.features.push(f)}}_limitZoom(e){return Math.max(this.options.minZoom,Math.min(Math.floor(+e),this.options.maxZoom+1))}_cluster(e,t,i,n){let{radius:r,extent:s,reduce:o,minPoints:a,maxZoom:l}=this.options,c=r/(s*(1<<i))*0x40000000,d=l+1,h=this.trees[i+1],u=this.stride,p=t*u,f=new Uint32Array(t),g=0;for(let t=0;t<p;t+=u){if(e[t+2]<=i)continue;e[t+2]=i;let r=e[t],s=e[t+1],l=h.withinInto(r,s,c,f),p=e[t+5],m=p;for(let t=0;t<l;t++){let n=f[t]*u;e[n+2]>i&&(m+=e[n+5])}if(m>p&&m>=a){let a,c=r*p,h=s*p,v=-1,_=(t/u<<5)+(i+1)+this.numPoints;for(let n=0;n<l;n++){let r=f[n]*u;if(e[r+2]<=i)continue;e[r+2]=i;let s=e[r+5];c+=e[r]*s,h+=e[r+1]*s,e[r+4]=_,o&&(a||(a=this._map(e,t,!0),v=this.clusterProps.length,this.clusterProps.push(a)),o(a,this._map(e,r)))}e[t+4]=_,n[g]=c/m,n[g+1]=h/m,n[g+2]=d,n[g+3]=_,n[g+4]=-1,n[g+5]=m,o&&(n[g+6]=v),g+=u}else{for(let i=0;i<u;i++)n[g+i]=e[t+i];if(g+=u,m>1)for(let t=0;t<l;t++){let r=f[t]*u;if(!(e[r+2]<=i)){e[r+2]=i;for(let t=0;t<u;t++)n[g+t]=e[r+t];g+=u}}}}return g/u}_getOriginId(e){return e-this.numPoints>>5}_getOriginZoom(e){return(e-this.numPoints)%32}_featureJSON(e,t){let i=e[t+3],n=e[t+5]>1,r=n?i:this.ids?this.ids[i]:void 0,s={type:"Feature",properties:n?ec(e,t,this.clusterProps):this.props[i],geometry:{type:"Point",coordinates:n?[(ea(e[t])-.5)*360,eu(ea(e[t+1]))]:[(this.coords[2*i]-.5)*360,eu(this.coords[2*i+1])]}};return void 0!==r&&(s.id=r),s}_map(e,t,i){if(e[t+5]>1){let n=this.clusterProps[e[t+6]];return i?Object.assign({},n):n}let n=this.props[e[t+3]],r=this.options.map(n);return i&&r===n?Object.assign({},r):r}}function ec(e,t,i){let n=e[t+5],r=n>=1e4?`${Math.round(n/1e3)}k`:n>=1e3?`${Math.round(n/100)/10}k`:n,s=e[t+6];return Object.assign(-1===s?{}:Object.assign({},i[s]),{cluster:!0,cluster_id:e[t+3],point_count:n,point_count_abbreviated:r})}function ed(e){return e/360+.5}function eh(e){let t=Math.sin(e*Math.PI/180),i=.5-.25*Math.log((1+t)/(1-t))/Math.PI;return i<0?0:i>1?1:i}function eu(e){return 360*Math.atan(Math.exp((180-360*e)*Math.PI/180))/Math.PI-90}var ep=e.i(85402),ef=e.i(21069);function eg(e,t){let i=[],n=[];for(let r of t)(e.obscured[r]?n:i).push(r);return[Uint32Array.from(i),Uint32Array.from(n)]}function em(e,t){let i=new Map;for(let n of t){let t=(0,ep.E)(e.lat[n],e.lng[n],4),r=i.get(t);r||i.set(t,r={sx:0,sy:0,acc:[],n:0,i:n}),r.sx+=e.lng[n],r.sy+=e.lat[n],r.n++,Number.isFinite(e.acc[n])&&r.acc.push(e.acc[n]),e.day[n]>e.day[r.i]&&(r.i=n)}return Array.from(i.values(),e=>{let t=e.acc.sort((e,t)=>e-t);return{lng:e.sx/e.n,lat:e.sy/e.n,n:e.n,radius:t.length?t[t.length>>1]:22e3,i:e.i}})}var ev=e.i(74017);function e_(e){return"ready"===e.status?e.data:null}let ey=(0,P.createContext)(null);function ex({children:e}){let t,i,n,r,s,o,a,l,c,d,h,u,p,f,g,m,v,_,y,x,b,w,C,S,E,M,L,k,A,j,T=(t=(0,W.m)(e=>e.region),i=(0,W.m)(e=>e.layers),n=(0,W.m)(e=>e.species),r=(0,W.m)(e=>e.dateFrom),s=(0,W.m)(e=>e.dateTo),o=(0,W.m)(e=>e.search),a=(0,W.m)(e=>e.habitatSpecies),l=(0,W.m)(e=>e.terrainMode),c=(0,K.F)(t),d=(0,K.g)(),h=e_(c),u=(0,P.useMemo)(()=>h?function(e,t,i=new Date){let n=(0,W.g)(i),r=t.dateFrom?(0,ef.P)(t.dateFrom):void 0,s=t.dateTo?(0,ef.P)(t.dateTo):void 0,o=new Set(e.taxa.filter(e=>"toxic"===e.group).map(e=>(0,ef.h)(e))),a=t.species.filter(e=>o.has(e)),l=t.species.filter(e=>!o.has(e)),c={species:t.species.length&&!l.length?["__none__"]:l,search:t.search,excludeGroups:["toxic"]},d=(0,ef.f)(e,c),h=(0,ef.f)(e,{...c,fromDay:r,toDay:s}),u=Math.max(n.fromDay,r??-1/0),p=Math.min(n.toDay,s??1/0),f=[],g=[];for(let t of h){let i=e.day[t];i>=u&&i<=p?f.push(t):g.push(t)}let[m,v]=eg(e,Uint32Array.from(g)),[_,y]=eg(e,Uint32Array.from(f)),x=(0,ef.f)(e,{species:a,groups:["toxic"],search:t.search,fromDay:r,toDay:s}),[b,w]=eg(e,x);return{allDates:d,main:h,historicalPrecise:m,historicalObscured:v,recentPrecise:_,recentObscured:y,toxicPrecise:b,toxicObscured:w,recent:n}}(h,{species:n,dateFrom:r,dateTo:s,search:o}):null,[h,n,r,s,o]),p=(0,K.s)(i.trees_observed.on?t:null),f=(0,K.L)(i.weather.on?t:null),g=e_(d),m=(0,P.useMemo)(()=>n.filter(e=>!g||g.bySlug.get(e)?.group!=="toxic"),[n,g]),_=0===(v=(0,P.useMemo)(()=>a&&a!==W.q?[a]:m.length?m.slice(0,8):[],[a,m])).length?"none":1===v.length?"single":"composite",y=(0,K.k)(i.habitat.on?t:null,v),x=(0,K.p)(i.terrain.on?t:null),b=(0,K.n)(t),w=(0,K.c)(V.paths.vegetation(t)),C=(0,K.c)(V.paths.contours(t)),S=(0,K.c)(V.paths.trails(t)),E=(0,K.c)(V.paths.trailLabels(t)),M=(0,K.c)(V.paths.boundaries(t)),L=(0,K.c)(i.terrain.on?V.paths.terrainPng(t,l):null),k=(0,ev.C)(t),A=(0,ev.K)(t),j=(0,P.useMemo)(()=>({veg:!!w,contours:!!C,trails:!!S,trailLabels:!!E,boundaries:!!M,terrainMeta:e_(x),terrainPng:{[l]:!!L}}),[w,C,S,E,M,x,l,L]),{region:t,obsState:c,tbl:h,views:u,speciesState:d,treesState:p,weatherState:f,habitatState:y,habitatTargets:v,habitatMode:_,terrainMetaState:x,boundariesState:b,avail:j,probes:{veg:w,contours:C,trails:S,boundaries:M,terrainPng:L},journal:k,routes:A});return(0,P.createElement)(ey.Provider,{value:T},e)}function eb(){let e=(0,P.useContext)(ey);if(!e)throw Error("useMapDataCtx outside MapDataProvider");return e}var ew=e.i(76648),eP=e.i(95028),eC=e.i(51975),eS=e.i(3647),eE=e.i(49381),eM=e.i(24293),eL=e.i(73075);function ek({ramp:e,lo:t,hi:i,unit:n,className:r}){return(0,b.jsxs)("div",{className:r,children:[(0,b.jsx)("div",{className:"h-2.5 overflow-hidden rounded-sm ring-1 ring-inset ring-black/10",style:{background:(0,eL.X)(e)}}),(0,b.jsxs)("div",{className:"num mt-0.5 flex justify-between gap-2 text-[11.5px] text-ink-600",children:[(0,b.jsx)("span",{children:t}),n&&(0,b.jsx)("span",{className:"text-ink-500",children:n}),(0,b.jsx)("span",{children:i})]})]})}function eA({w:e}){let{t}=(0,U.W)(),i=function(e,t=Date.now()){let i=e?.updated_at?Date.parse(e.updated_at):0/0;return Number.isFinite(i)?Math.max(0,(t-i)/36e5):null}(e);return null==i||i<=24?null:(0,b.jsxs)("p",{className:"flex items-start gap-1 rounded-md bg-chanterelle-100 px-2 py-1 text-[11.5px] leading-snug text-chanterelle-700 ring-1 ring-inset ring-chanterelle-400/40",role:"status",children:[(0,b.jsx)(B.f,{size:12,className:"mt-0.5 shrink-0"}),t("map.weatherStale",{h:Math.round(i)})]})}let ej={p7:80,p14:140,p30:260};var eT=e.i(54038),eO=e.i(86128),eI=e.i(61004);function eR({eyebrow:e,title:t,badge:i,sub:n}){return(0,b.jsxs)("div",{className:"topo-veil px-4 pt-4 pb-3",children:[(0,b.jsxs)("div",{className:"mb-1 flex items-center gap-2",children:[(0,b.jsx)("span",{className:"eyebrow",children:e}),i]}),(0,b.jsx)("h2",{className:"font-display text-[21px] leading-tight text-forest-900",children:t}),n&&(0,b.jsx)("div",{className:"mt-0.5 text-[12.5px] text-ink-600",children:n})]})}function ez({region:e,h3:t,species:i,lngLat:n}){let{t:r,fmtDate:s}=(0,U.W)(),o=(0,K.g)(),a=(0,W.m)(e=>e.species),l=i===W.q,c=l?a.filter(e=>"ready"!==o.status||o.data.bySlug.get(e)?.group!=="toxic"):[],d=(0,K.k)(l?e:null,c),h=(0,K.b)(e,!l&&i?i:null),u=l?d.byH3?.get(t)??void 0:"ready"===h.status?h.data.byH3.get(t):void 0,p=(l?d.parts.find(e=>e.slug===u?.sp)?.state:h)??h,f="ready"===o.status?o.data.bySlug.get(l?u?.sp??"":i):void 0,g=function(){let{t:e,locale:t}=(0,U.W)(),i=(0,eI.H)();return n=>{let[r,...s]=n.split(":"),o=s.join(":");if("host"===r){let e=i(o);return(0,b.jsxs)(b.Fragment,{children:["zh"===t?"宿主":"Host",": ",(0,b.jsx)("span",{className:"sci",children:e.sci}),e.common?` (${e.common})`:""]})}return"veg"===r?`${"zh"===t?"植被":"Vegetation"}: ${e(`vegClass.${o}`)}`:"twi"===r?`TWI: ${o}`:"obs"===r?`${"zh"===t?"观察":"Observations"}: ${o.replace(/_/g," ")}`:n.replace(/_/g," ")}}(),m=l?d.parts.map(e=>({slug:e.slug,c:"ready"===e.state.status?e.state.data.byH3.get(t):void 0,sci:"ready"===o.status?o.data.bySlug.get(e.slug)?.scientific_name:e.slug})).sort((e,t)=>(t.c?.suit??-1)-(e.c?.suit??-1)):[],v=l?d.status:h.status;return(0,b.jsxs)("div",{children:[(0,b.jsx)(eR,{eyebrow:r("detail.habitatCell"),badge:(0,b.jsx)(X.K,{}),title:l?r("map.habitatComposite"):f?(0,b.jsx)(X.u,{name:f.scientific_name}):i,sub:(0,b.jsxs)("span",{className:"num text-[11.5px]",children:["H3 ",t]})}),l&&m.length>0&&(0,b.jsx)(eI.V,{title:r("filters.species"),children:(0,b.jsxs)("table",{className:"w-full text-[12px]",children:[(0,b.jsx)("thead",{className:"text-[11.5px] text-ink-500",children:(0,b.jsxs)("tr",{children:[(0,b.jsx)("th",{className:"text-left font-medium"}),(0,b.jsx)("th",{className:"text-right font-medium",children:r("scores.suit").split(" ")[0]}),(0,b.jsx)("th",{className:"text-right font-medium",children:r("scores.fruit").split(" ")[0]})]})}),(0,b.jsx)("tbody",{children:m.map(e=>(0,b.jsxs)("tr",{className:e.slug===u?.sp?"font-semibold":"",children:[(0,b.jsx)("td",{className:"py-0.5 pr-2",children:(0,b.jsx)(X.u,{name:e.sci??e.slug})}),(0,b.jsx)("td",{className:"num text-right",children:e.c?.suit!=null?e.c.suit.toFixed(2):"—"}),(0,b.jsx)("td",{className:"num text-right",children:e.c?.fruit!=null?e.c.fruit.toFixed(2):"—"})]},e.slug))})]})}),(0,b.jsx)(eI.V,{title:r("map.scoreComponents"),children:"loading"===v?(0,b.jsx)(X.E,{}):"ready"!==v?(0,b.jsx)(X.M,{tone:"model",compact:!0}):u?(0,b.jsxs)("div",{children:[G.m.map(e=>(0,b.jsx)(X.N,{value:u[e],label:r(`scores.${e}`),hint:r(`scores.${e}Hint`)},e)),(0,b.jsx)("p",{className:"mt-1.5 rounded-md bg-modeled-100/70 px-2.5 py-1.5 text-[11.5px] leading-snug text-modeled-600",children:r("scores.notProbability")})]}):(0,b.jsx)("p",{className:"text-[12px] text-ink-500",children:r("scores.notProbability")})}),"ready"===p.status&&p.data.file.factors?.[t]&&(0,b.jsx)(eI.V,{title:r("scores.factors"),children:(0,b.jsx)("ul",{className:"space-y-0.5 text-[12.5px] text-ink-800",children:p.data.file.factors[t].map(e=>(0,b.jsxs)("li",{className:"flex gap-1.5",children:[(0,b.jsx)("span",{className:"mt-[7px] h-1 w-1 shrink-0 rounded-full bg-chanterelle-600"}),(0,b.jsx)("span",{children:g(e)})]},e))})}),"ready"===p.status&&p.data.file.outlook?.length?(0,b.jsxs)(eI.V,{title:r("scores.outlook"),right:(0,b.jsx)("span",{className:"text-[11.5px] text-ink-500",children:r("map.outlookAxis")}),children:[(0,b.jsxs)("div",{className:"relative flex h-24 items-end gap-1 border-b border-l border-ivory-400 pl-1",children:[(0,b.jsx)("span",{className:"num absolute -left-0.5 top-0 -translate-x-full pr-1 text-[11px] text-ink-400",children:"1"}),(0,b.jsx)("span",{className:"num absolute -left-0.5 bottom-0 -translate-x-full pr-1 text-[11px] text-ink-400",children:"0"}),p.data.file.outlook.map(e=>(0,b.jsxs)("div",{className:"flex h-full flex-1 flex-col items-center justify-end gap-0.5",children:[(0,b.jsx)("span",{className:"num text-[11px] text-ink-700",children:e.fruit_index.toFixed(2)}),(0,b.jsx)("div",{className:"w-full rounded-t-sm bg-[#fe9929]",style:{height:`${Math.max(3,60*e.fruit_index)}px`},title:`${e.date}: ${e.fruit_index.toFixed(2)}`})]},e.date))]}),(0,b.jsx)("div",{className:"mt-0.5 flex gap-1 pl-1",children:p.data.file.outlook.map(e=>(0,b.jsx)("span",{className:"num flex-1 text-center text-[11px] text-ink-500",children:s(e.date,{weekday:"short"})},e.date))})]}):null,"ready"===p.status&&(0,b.jsx)(eI.V,{title:r("scores.model"),children:(0,b.jsxs)("dl",{children:[(0,b.jsx)(X._,{k:r("scores.model"),v:p.data.file.model,mono:!0}),(0,b.jsx)(X._,{k:r("common.generated"),v:s(p.data.file.generated_at)}),p.data.file.weather_as_of&&(0,b.jsx)(X._,{k:"Weather as of",v:s(p.data.file.weather_as_of)})]})}),(0,b.jsx)(eI.V,{title:r("detail.terrainHere"),children:(0,b.jsx)(eI.K,{region:e,lng:n[0],lat:n[1]})}),(0,b.jsx)(eI.V,{title:r("access.title"),children:(0,b.jsx)(eI.F,{region:e,lng:n[0],lat:n[1]})})]})}function eN({region:e,props:t,lngLat:i}){let{t:n}=(0,U.W)(),r=String(t.kind??"trail"),s=t.foot_allowed,o=t.osm_id;return(0,b.jsxs)("div",{children:[(0,b.jsx)(eR,{eyebrow:n("detail.trailInfo"),badge:(0,b.jsx)(eS.f,{size:13,className:"text-ink-400"}),title:String(t.name||n("trail.unnamed")),sub:n(`trail.kinds.${r}`)}),(0,b.jsxs)(eI.V,{title:n("detail.trailInfo"),children:[(0,b.jsxs)("dl",{children:[(0,b.jsx)(X._,{k:n("trail.footAllowed"),v:n(!0===s||"true"===s?"common.yes":!1===s||"false"===s?"common.no":"common.unknown")}),(0,b.jsx)(X._,{k:n("trail.access"),v:String(t.access??"—")}),(0,b.jsx)(X._,{k:n("trail.surface"),v:String(t.surface??"—")}),(0,b.jsx)(X._,{k:n("common.source"),v:String(t.source??"OpenStreetMap")})]}),null!=o&&(0,b.jsxs)("a",{href:`https://www.openstreetmap.org/way/${String(o).replace(/^w/,"")}`,target:"_blank",rel:"noopener noreferrer",className:"mt-1 inline-flex items-center gap-1 text-[12px] font-medium text-forest-700 hover:underline",children:["OpenStreetMap ",(0,b.jsx)(eC.f,{size:11})]})]}),(0,b.jsx)(eI.V,{title:n("access.title"),children:(0,b.jsx)(eI.F,{region:e,lng:i[0],lat:i[1]})}),(0,b.jsx)(eI.V,{title:n("detail.terrainHere"),children:(0,b.jsx)(eI.K,{region:e,lng:i[0],lat:i[1]})})]})}function eD({region:e,props:t,lngLat:i}){let{t:n,pick:r,fmtDate:s}=(0,U.W)(),o=(0,K.N)(),a=t.reg_unit_id||t.unit_id,l="ready"===o.status?o.data.units.find(e=>e.unit_id===a):void 0,c="ready"===o.status&&l?(o.data.closures??[]).filter(e=>e.unit_id===l.unit_id&&e.status_as_of?.status!=="ended"):[],d=l?.status??t.status??"unknown";return(0,b.jsxs)("div",{children:[(0,b.jsx)(eR,{eyebrow:n("detail.boundaryInfo"),title:l?r(l.name):String(t.name??"—"),sub:l?.agency??String(t.agency??"")}),(0,b.jsxs)(eI.V,{title:n("access.title"),children:[(0,b.jsx)(X.H,{status:d}),l?(0,b.jsxs)("div",{className:"mt-2 space-y-2 text-[12.5px] leading-snug text-ink-800",children:[l.limits&&(0,b.jsxs)("div",{children:[(0,b.jsx)("div",{className:"eyebrow",children:n("access.limits")}),(0,b.jsx)("p",{children:r(l.limits)})]}),l.rules&&(0,b.jsxs)("div",{children:[(0,b.jsx)("div",{className:"eyebrow",children:n("access.rules")}),(0,b.jsx)("p",{children:r(l.rules)})]}),l.permit&&(0,b.jsxs)("div",{children:[(0,b.jsx)("div",{className:"eyebrow",children:n("access.permit")}),(0,b.jsxs)("p",{children:[l.permit.required?n("common.yes"):n("common.no"),l.permit.how?` — ${r(l.permit.how)}`:""]}),l.permit.url&&(0,b.jsxs)("a",{className:"inline-flex items-center gap-1 font-medium text-forest-700 hover:underline",href:l.permit.url,target:"_blank",rel:"noopener noreferrer",children:[l.permit.url.replace(/^https?:\/\//,"").slice(0,48)," ",(0,b.jsx)(eC.f,{size:10})]})]}),l.commercial&&(0,b.jsx)(X._,{k:n("access.commercial"),v:l.commercial}),(0,b.jsx)(X._,{k:n("access.confidence"),v:l.confidence.replace("_"," ")}),l.notes&&(0,b.jsx)("p",{className:"text-[12px] text-ink-600 italic",children:r(l.notes)})]}):(0,b.jsx)("p",{className:"mt-2 text-[12px] text-ink-500 italic",children:"ready"===o.status?r(o.data.default.message):n("access.absenceNote")})]}),c.length>0&&(0,b.jsx)(eI.V,{title:n("access.temporarily_closed"),children:(0,b.jsx)("ul",{className:"space-y-2",children:c.map(e=>(0,b.jsxs)("li",{className:"rounded-md bg-toxic-100/60 px-2.5 py-1.5 text-[12px] leading-snug ring-1 ring-inset ring-toxic-500/25",children:[(0,b.jsx)("div",{className:"font-medium text-toxic-700",children:r(e.title)}),e.geometry_description&&(0,b.jsx)("div",{className:"text-ink-700",children:r(e.geometry_description)}),(0,b.jsxs)("div",{className:"num text-[11.5px] text-ink-500",children:[e.start?s(e.start):"…"," – ",e.end?s(e.end):"…",e.status_as_of?` \xb7 ${e.status_as_of.status} (${s(e.status_as_of.date)})`:""]}),e.source?.url&&(0,b.jsxs)("a",{href:e.source.url,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1 text-[11.5px] font-medium text-forest-700 hover:underline",children:[e.source.title," ",(0,b.jsx)(eC.f,{size:10})]})]},e.closure_id))})}),l?.sources?.length?(0,b.jsxs)(eI.V,{title:n("common.sources"),children:[(0,b.jsx)("ul",{className:"space-y-2",children:l.sources.map((e,t)=>(0,b.jsxs)("li",{className:"text-[12px] leading-snug",children:[(0,b.jsxs)("a",{href:e.url,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1 font-medium text-forest-700 hover:underline",children:[e.title," ",(0,b.jsx)(eC.f,{size:10})]}),(0,b.jsxs)("div",{className:"text-[11.5px] text-ink-400",children:[e.publisher,e.accessed&&` \xb7 ${n("common.verified")} ${s(e.accessed)}`]}),e.quote&&(0,b.jsxs)("blockquote",{className:"mt-0.5 border-l-2 border-ivory-400 pl-2 text-[11.5px] text-ink-600 italic",children:["“",e.quote,"”"]})]},`${t}-${e.url}`))}),"ready"===o.status&&(0,b.jsxs)("p",{className:"mt-2 text-[11.5px] text-ink-400",children:[n("common.verified")," ",s(o.data.verified_at)]})]}):null,(0,b.jsxs)(eI.V,{title:n("common.source"),children:[(0,b.jsxs)("dl",{children:[(0,b.jsx)(X._,{k:"unit_id",v:String(t.unit_id??"—"),mono:!0}),null!=t.access_type&&(0,b.jsx)(X._,{k:"Access type",v:String(t.access_type)}),(0,b.jsx)(X._,{k:n("common.source"),v:String(t.source??"—")})]}),"string"==typeof t.source_url&&(0,b.jsxs)("a",{href:t.source_url,target:"_blank",rel:"noopener noreferrer",className:"mt-1 inline-flex items-center gap-1 text-[12px] font-medium text-forest-700 hover:underline",children:[n("common.openSource")," ",(0,b.jsx)(eC.f,{size:10})]})]}),(0,b.jsx)(eI.V,{title:n("trail.nearest"),children:(0,b.jsx)(eI.G,{region:e,lng:i[0],lat:i[1]})})]})}function eB({region:e,pointId:t}){let{t:i,fmtNum:n,fmtDate:r}=(0,U.W)(),s=(0,K.L)(e);if("ready"!==s.status)return(0,b.jsx)("div",{className:"p-4",children:"loading"===s.status?(0,b.jsx)(X.E,{}):(0,b.jsx)(X.M,{})});let o=s.data,a=o.points.find(e=>e.id===t),l=o.daily.series[t],c=o.daily.dates,d=l?.precip_mm??[],h=Math.max(5,...d.map(e=>e??0));return(0,b.jsxs)("div",{children:[(0,b.jsx)(eR,{eyebrow:i("layers.weather"),badge:(0,b.jsx)(X.K,{}),title:a?.name??t,sub:(0,b.jsxs)("span",{className:"num text-[11.5px]",children:[a?`${a.lat.toFixed(3)}, ${a.lng.toFixed(3)}`:"",a?.elev_m!=null?` \xb7 ${n(a.elev_m)} m`:""]})}),(0,b.jsxs)(eI.V,{title:i("weather.p14"),children:[(0,b.jsx)("dl",{className:"grid grid-cols-2 gap-x-4",children:["p7","p14","p30","soil"].map(e=>{let r=(0,eT.e)(o,t,e);return(0,b.jsx)(X._,{k:i(`weather.${e}`),v:null==r.value?"—":"soil"===e?r.value.toFixed(3):`${n(r.value)} mm`,mono:!0},e)})}),(0,b.jsx)("div",{className:"mt-2 flex h-14 items-end gap-px","aria-label":"daily precipitation",children:d.map((e,t)=>(0,b.jsx)("div",{className:c[t]>=o.daily.forecast_from?"hatch flex-1 bg-modeled-100":"flex-1 bg-[#2e7096]",style:{height:null==e?1:`${Math.max(1,e/h*56)}px`,opacity:null==e?.25:1},title:`${c[t]}: ${null==e?"null":e.toFixed(1)} mm`},t))}),(0,b.jsxs)("div",{className:"num mt-0.5 flex justify-between text-[11.5px] text-ink-400",children:[(0,b.jsx)("span",{children:c[0]}),(0,b.jsx)("span",{children:i("weather.forecast",{date:r(o.daily.forecast_from)})})]}),(0,b.jsxs)("p",{className:"mt-1.5 text-[11.5px] text-ink-400",children:[(0,eT.f)(o)," · ",i("common.updated")," ",r(o.updated_at,{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"})]}),(0,b.jsx)(eA,{w:o})]}),a&&(0,b.jsx)(eI.V,{title:i("access.title"),children:(0,b.jsx)(eI.F,{region:e,lng:a.lng,lat:a.lat,compact:!0})})]})}function eF({region:e,id:t}){let{t:i,fmtDate:n}=(0,U.W)(),r=(0,ev.C)(e),s=r.items.find(e=>e.id===t);return s?(0,b.jsxs)("div",{children:[(0,b.jsx)(eR,{eyebrow:i("detail.journalEntry"),badge:(0,b.jsx)(X.G,{}),title:s.species_slug?(0,b.jsx)(X.u,{name:s.species_guess??s.species_slug}):s.species_guess||"—",sub:n(s.observed_at)}),(0,b.jsxs)(eI.V,{title:i("detail.observation"),children:[(0,b.jsxs)("dl",{children:[(0,b.jsx)(X._,{k:i("detail.accuracy"),v:null==s.accuracy_m?"—":(0,eO.j)(s.accuracy_m),mono:!0}),(0,b.jsx)(X._,{k:"ID",v:s.id_confidence??"—"})]}),s.notes&&(0,b.jsx)("p",{className:"mt-1 text-[12.5px] text-ink-800",children:s.notes}),(0,b.jsxs)(eP.default,{href:`/journal/?id=${encodeURIComponent(s.id)}`,className:"mt-2 inline-flex items-center gap-1 text-[12px] font-medium text-forest-700 hover:underline",children:[(0,b.jsx)(eE.f,{size:12})," ",i("nav.journal")," →"]})]}),(0,b.jsx)(eI.V,{title:i("access.title"),children:(0,b.jsx)(eI.F,{region:e,lng:s.lng,lat:s.lat,compact:!0})})]}):(0,b.jsx)("div",{className:"p-4",children:"loading"===r.status?(0,b.jsx)(X.E,{}):(0,b.jsx)(X.M,{})})}function eU({region:e,id:t}){let{t:i,fmtNum:n}=(0,U.W)(),r=(0,ev.K)(e),s=r.items.find(e=>e.id===t);return s?(0,b.jsxs)("div",{children:[(0,b.jsx)(eR,{eyebrow:i("layers.saved_routes"),badge:(0,b.jsx)(eM.f,{size:13,className:"text-ink-400"}),title:s.name,sub:s.trailheadName??void 0}),(0,b.jsxs)(eI.V,{title:i("nav.routes"),children:[(0,b.jsxs)("dl",{children:[(0,b.jsx)(X._,{k:"Distance",v:(0,eO.j)(s.distanceM),mono:!0}),(0,b.jsx)(X._,{k:"Gain",v:`${n(s.gainM)} m`,mono:!0}),(0,b.jsx)(X._,{k:"Duration",v:`${n(s.durationMin)} min`,mono:!0})]}),(0,b.jsxs)(eP.default,{href:`/routes/?id=${encodeURIComponent(s.id)}`,className:"mt-2 inline-flex items-center gap-1 text-[12px] font-medium text-forest-700 hover:underline",children:[i("nav.routes")," →"]})]})]}):(0,b.jsx)("div",{className:"p-4",children:"loading"===r.status?(0,b.jsx)(X.E,{}):(0,b.jsx)(X.M,{})})}function eV(){let e=(0,W.m)(e=>e.selection),t=(0,W.m)(e=>e.region),{tbl:i,obsState:n}=eb(),r=(0,K.s)(e?.kind==="tree"?t:null);if(!e)return null;switch(e.kind){case"observation":if(!i)return(0,b.jsx)("div",{className:"p-4",children:"loading"===n.status?(0,b.jsx)(X.E,{}):(0,b.jsx)(X.M,{})});return(0,b.jsx)(ew.B,{tbl:i,id:e.id,region:t},e.id);case"tree":{let i=e_(r);if(!i)return(0,b.jsx)("div",{className:"p-4",children:(0,b.jsx)(X.E,{})});return(0,b.jsx)(ew.B,{tbl:i,id:e.id,region:t,kind:"tree"},e.id)}case"hex":return(0,b.jsx)(ez,{region:t,h3:e.h3,species:e.species,lngLat:e.lngLat});case"trail":return(0,b.jsx)(eN,{region:t,props:e.props,lngLat:e.lngLat});case"boundary":return(0,b.jsx)(eD,{region:t,props:e.props,lngLat:e.lngLat});case"weather":return(0,b.jsx)(eB,{region:t,pointId:e.pointId});case"journal":return(0,b.jsx)(eF,{region:t,id:e.id});case"route":return(0,b.jsx)(eU,{region:t,id:e.id})}}function eW(){let{t:e}=(0,U.W)(),t=(0,W.m)(e=>e.selection),i=(0,W.m)(e=>e.select);return t?(0,b.jsxs)("aside",{className:"paper pointer-events-auto relative flex max-h-full w-[360px] flex-col overflow-hidden rounded-2xl ring-1 ring-ivory-300","aria-label":e("mobile.details"),children:[(0,b.jsx)("button",{onClick:()=>i(null),"aria-label":e("common.close"),className:"absolute top-2 right-2 z-10 rounded-full bg-ivory-50/90 p-1.5 text-ink-700 shadow ring-1 ring-ivory-300 hover:text-ink-900",children:(0,b.jsx)(F.X,{size:14})}),(0,b.jsx)("div",{className:"min-h-0 flex-1 overflow-y-auto scroll-quiet",children:(0,b.jsx)(eV,{})})]}):null}var eG=e.i(58586);let e$=1,eH=1;class eq{time=0;channels=new Map;animations=new Map;playing=!1;lastEngineTime=-1;addChannel(e){let{delay:t=0,duration:i=1/0,rate:n=1,repeat:r=1}=e,s=e$++,o={time:0,delay:t,duration:i,rate:n,repeat:r};return this._setChannelTime(o,this.time),this.channels.set(s,o),s}removeChannel(e){for(let[t,i]of(this.channels.delete(e),this.animations))i.channel===e&&this.detachAnimation(t)}isFinished(e){let t=this.channels.get(e);return void 0!==t&&this.time>=t.delay+t.duration*t.repeat}getTime(e){if(void 0===e)return this.time;let t=this.channels.get(e);return void 0===t?-1:t.time}setTime(e){for(let t of(this.time=Math.max(0,e),this.channels.values()))this._setChannelTime(t,this.time);for(let e of this.animations.values()){let{animation:t,channel:i}=e;t.setTime(this.getTime(i))}}play(){this.playing=!0}pause(){this.playing=!1,this.lastEngineTime=-1}reset(){this.setTime(0)}attachAnimation(e,t){let i=eH++;return this.animations.set(i,{animation:e,channel:t}),e.setTime(this.getTime(t)),i}detachAnimation(e){this.animations.delete(e)}update(e){this.playing&&(-1===this.lastEngineTime&&(this.lastEngineTime=e),this.setTime(this.time+(e-this.lastEngineTime)),this.lastEngineTime=e)}_setChannelTime(e,t){let i=t-e.delay;i>=e.duration*e.repeat?e.time=e.duration*e.rate:(e.time=Math.max(0,i)%e.duration,e.time*=e.rate)}}var eY=e.i(38100);Uint32Array.BYTES_PER_ELEMENT,eK("colors");let eZ=eK("floatColors");eJ("colors");let eX=eJ("floatColors");function eK(e){return`\
layout(std140) uniform ${e}Uniforms {
  float useByteColors;
} ${e};

vec3 ${e}_normalize(vec3 inputColor) {
  return ${e}.useByteColors > 0.5 ? inputColor / 255.0 : inputColor;
}

vec4 ${e}_normalize(vec4 inputColor) {
  return ${e}.useByteColors > 0.5 ? inputColor / 255.0 : inputColor;
}

vec4 ${e}_premultiplyAlpha(vec4 inputColor) {
  return vec4(inputColor.rgb * inputColor.a, inputColor.a);
}

vec4 ${e}_unpremultiplyAlpha(vec4 inputColor) {
  return inputColor.a > 0.0 ? vec4(inputColor.rgb / inputColor.a, inputColor.a) : vec4(0.0);
}

vec4 ${e}_premultiply_alpha(vec4 inputColor) {
  return ${e}_premultiplyAlpha(inputColor);
}

vec4 ${e}_unpremultiply_alpha(vec4 inputColor) {
  return ${e}_unpremultiplyAlpha(inputColor);
}
`}function eJ(e){return`\
struct ${e}Uniforms {
  useByteColors: f32
};

@group(0) @binding(auto) var<uniform> ${e} : ${e}Uniforms;

fn ${e}_normalize(inputColor: vec3<f32>) -> vec3<f32> {
  return select(inputColor, inputColor / 255.0, ${e}.useByteColors > 0.5);
}

fn ${e}_normalize4(inputColor: vec4<f32>) -> vec4<f32> {
  return select(inputColor, inputColor / 255.0, ${e}.useByteColors > 0.5);
}

fn ${e}_premultiplyAlpha(inputColor: vec4<f32>) -> vec4<f32> {
  return vec4<f32>(inputColor.rgb * inputColor.a, inputColor.a);
}

fn ${e}_unpremultiplyAlpha(inputColor: vec4<f32>) -> vec4<f32> {
  return select(
    vec4<f32>(0.0),
    vec4<f32>(inputColor.rgb / inputColor.a, inputColor.a),
    inputColor.a > 0.0
  );
}

fn ${e}_premultiply_alpha(inputColor: vec4<f32>) -> vec4<f32> {
  return ${e}_premultiplyAlpha(inputColor);
}

fn ${e}_unpremultiply_alpha(inputColor: vec4<f32>) -> vec4<f32> {
  return ${e}_unpremultiplyAlpha(inputColor);
}
`}let eQ={name:"floatColors",props:{},uniforms:{},vs:eZ,fs:eZ,source:eX,uniformTypes:{useByteColors:"f32"},defaultUniforms:{useByteColors:!0}};var e0=e.i(60164);let e1=`\
precision highp int;

// #if (defined(SHADER_TYPE_FRAGMENT) && defined(LIGHTING_FRAGMENT)) || (defined(SHADER_TYPE_VERTEX) && defined(LIGHTING_VERTEX))
struct AmbientLight {
  vec3 color;
};

struct PointLight {
  vec3 color;
  vec3 position;
  vec3 attenuation; // 2nd order x:Constant-y:Linear-z:Exponential
};

struct SpotLight {
  vec3 color;
  vec3 position;
  vec3 direction;
  vec3 attenuation;
  vec2 coneCos;
};

struct DirectionalLight {
  vec3 color;
  vec3 direction;
};

struct UniformLight {
  vec3 color;
  vec3 position;
  vec3 direction;
  vec3 attenuation;
  vec2 coneCos;
};

layout(std140) uniform lightingUniforms {
  int enabled;
  int directionalLightCount;
  int pointLightCount;
  int spotLightCount;
  vec3 ambientColor;
  UniformLight lights[5];
} lighting;

PointLight lighting_getPointLight(int index) {
  UniformLight light = lighting.lights[index];
  return PointLight(light.color, light.position, light.attenuation);
}

SpotLight lighting_getSpotLight(int index) {
  UniformLight light = lighting.lights[lighting.pointLightCount + index];
  return SpotLight(light.color, light.position, light.direction, light.attenuation, light.coneCos);
}

DirectionalLight lighting_getDirectionalLight(int index) {
  UniformLight light =
    lighting.lights[lighting.pointLightCount + lighting.spotLightCount + index];
  return DirectionalLight(light.color, light.direction);
}

float getPointLightAttenuation(PointLight pointLight, float distance) {
  return pointLight.attenuation.x
       + pointLight.attenuation.y * distance
       + pointLight.attenuation.z * distance * distance;
}

float getSpotLightAttenuation(SpotLight spotLight, vec3 positionWorldspace) {
  vec3 light_direction = normalize(positionWorldspace - spotLight.position);
  float coneFactor = smoothstep(
    spotLight.coneCos.y,
    spotLight.coneCos.x,
    dot(normalize(spotLight.direction), light_direction)
  );
  float distanceAttenuation = getPointLightAttenuation(
    PointLight(spotLight.color, spotLight.position, spotLight.attenuation),
    distance(spotLight.position, positionWorldspace)
  );
  return distanceAttenuation / max(coneFactor, 0.0001);
}

// #endif
`,e2=`\
// #if (defined(SHADER_TYPE_FRAGMENT) && defined(LIGHTING_FRAGMENT)) || (defined(SHADER_TYPE_VERTEX) && defined(LIGHTING_VERTEX))
const MAX_LIGHTS: i32 = 5;

struct AmbientLight {
  color: vec3<f32>,
};

struct PointLight {
  color: vec3<f32>,
  position: vec3<f32>,
  attenuation: vec3<f32>, // 2nd order x:Constant-y:Linear-z:Exponential
};

struct SpotLight {
  color: vec3<f32>,
  position: vec3<f32>,
  direction: vec3<f32>,
  attenuation: vec3<f32>,
  coneCos: vec2<f32>,
};

struct DirectionalLight {
  color: vec3<f32>,
  direction: vec3<f32>,
};

struct UniformLight {
  color: vec3<f32>,
  position: vec3<f32>,
  direction: vec3<f32>,
  attenuation: vec3<f32>,
  coneCos: vec2<f32>,
};

struct lightingUniforms {
  enabled: i32,
  directionalLightCount: i32,
  pointLightCount: i32,
  spotLightCount: i32,
  ambientColor: vec3<f32>,
  lights: array<UniformLight, 5>,
};

@group(2) @binding(auto) var<uniform> lighting : lightingUniforms;

fn lighting_getPointLight(index: i32) -> PointLight {
  let light = lighting.lights[index];
  return PointLight(light.color, light.position, light.attenuation);
}

fn lighting_getSpotLight(index: i32) -> SpotLight {
  let light = lighting.lights[lighting.pointLightCount + index];
  return SpotLight(light.color, light.position, light.direction, light.attenuation, light.coneCos);
}

fn lighting_getDirectionalLight(index: i32) -> DirectionalLight {
  let light = lighting.lights[lighting.pointLightCount + lighting.spotLightCount + index];
  return DirectionalLight(light.color, light.direction);
}

fn getPointLightAttenuation(pointLight: PointLight, distance: f32) -> f32 {
  return pointLight.attenuation.x
       + pointLight.attenuation.y * distance
       + pointLight.attenuation.z * distance * distance;
}

fn getSpotLightAttenuation(spotLight: SpotLight, positionWorldspace: vec3<f32>) -> f32 {
  let lightDirection = normalize(positionWorldspace - spotLight.position);
  let coneFactor = smoothstep(
    spotLight.coneCos.y,
    spotLight.coneCos.x,
    dot(normalize(spotLight.direction), lightDirection)
  );
  let distanceAttenuation = getPointLightAttenuation(
    PointLight(spotLight.color, spotLight.position, spotLight.attenuation),
    distance(spotLight.position, positionWorldspace)
  );
  return distanceAttenuation / max(coneFactor, 0.0001);
}
`;function e3(e,t=!0){return e??t}function e4(e=[0,0,0],t=!0){return t?e.map(e=>e/255):[...e]}let e6={props:{},uniforms:{},name:"lighting",defines:{},uniformTypes:{enabled:"i32",directionalLightCount:"i32",pointLightCount:"i32",spotLightCount:"i32",ambientColor:"vec3<f32>",lights:[{color:"vec3<f32>",position:"vec3<f32>",direction:"vec3<f32>",attenuation:"vec3<f32>",coneCos:"vec2<f32>"},5]},defaultUniforms:e8(),bindingLayout:[{name:"lighting",group:2}],firstBindingSlot:0,source:e2,vs:e1,fs:e1,getUniforms:function(e,t={}){if(!(e=e?{...e}:e))return e8();e.lights&&(e={...e,...function(e){let t={pointLights:[],spotLights:[],directionalLights:[]};for(let i of e||[])switch(i.type){case"ambient":t.ambientLight=i;break;case"directional":t.directionalLights?.push(i);break;case"point":t.pointLights?.push(i);break;case"spot":t.spotLights?.push(i)}return t}(e.lights),lights:void 0});let{useByteColors:i,ambientLight:n,pointLights:r,spotLights:s,directionalLights:o}=e||{};if(!(n||r&&r.length>0||s&&s.length>0||o&&o.length>0))return{...e8(),enabled:0};let a={...e8(),...function({useByteColors:e,ambientLight:t,pointLights:i=[],spotLights:n=[],directionalLights:r=[]}){let s=e7(),o=0,a=0,l=0,c=0;for(let t of i){if(o>=5)break;s[o]={...s[o],color:e5(t,e),position:t.position,attenuation:t.attenuation||[1,0,0]},o++,a++}for(let t of n){var d;if(o>=5)break;s[o]={...s[o],color:e5(t,e),position:t.position,direction:t.direction,attenuation:t.attenuation||[1,0,0],coneCos:[Math.cos((d=t).innerConeAngle??0),Math.cos(d.outerConeAngle??Math.PI/4)]},o++,l++}for(let t of r){if(o>=5)break;s[o]={...s[o],color:e5(t,e),direction:t.direction},o++,c++}return i.length+n.length+r.length>5&&e0.f.warn("MAX_LIGHTS exceeded, truncating to 5")(),{ambientColor:e5(t,e),directionalLightCount:c,pointLightCount:a,spotLightCount:l,lights:s}}({useByteColors:i,ambientLight:n,pointLights:r,spotLights:s,directionalLights:o})};return void 0!==e.enabled&&(a.enabled=+!!e.enabled),a}};function e5(e={},t){let{color:i=[0,0,0],intensity:n=1}=e;return e4(i,e3(t,!0)).map(e=>e*n)}function e8(){return{enabled:1,directionalLightCount:0,pointLightCount:0,spotLightCount:0,ambientColor:[.1,.1,.1],lights:e7()}}function e7(){return Array.from({length:5},()=>({color:[1,1,1],position:[1,1,2],direction:[1,1,1],attenuation:[1,0,0],coneCos:[1,0]}))}let e9=`\
layout(std140) uniform phongMaterialUniforms {
  uniform bool unlit;
  uniform float ambient;
  uniform float diffuse;
  uniform float shininess;
  uniform vec3  specularColor;
} material;
`,te=`\
layout(std140) uniform phongMaterialUniforms {
  uniform bool unlit;
  uniform float ambient;
  uniform float diffuse;
  uniform float shininess;
  uniform vec3  specularColor;
} material;

vec3 lighting_getLightColor(vec3 surfaceColor, vec3 light_direction, vec3 view_direction, vec3 normal_worldspace, vec3 color) {
  vec3 halfway_direction = normalize(light_direction + view_direction);
  float lambertian = dot(light_direction, normal_worldspace);
  float specular = 0.0;
  if (lambertian > 0.0) {
    float specular_angle = max(dot(normal_worldspace, halfway_direction), 0.0);
    specular = pow(specular_angle, material.shininess);
  }
  lambertian = max(lambertian, 0.0);
  return (lambertian * material.diffuse * surfaceColor + specular * floatColors_normalize(material.specularColor)) * color;
}

vec3 lighting_getLightColor(vec3 surfaceColor, vec3 cameraPosition, vec3 position_worldspace, vec3 normal_worldspace) {
  vec3 lightColor = surfaceColor;

  if (material.unlit) {
    return surfaceColor;
  }

  if (lighting.enabled == 0) {
    return lightColor;
  }

  vec3 view_direction = normalize(cameraPosition - position_worldspace);
  lightColor = material.ambient * surfaceColor * lighting.ambientColor;

  for (int i = 0; i < lighting.pointLightCount; i++) {
    PointLight pointLight = lighting_getPointLight(i);
    vec3 light_position_worldspace = pointLight.position;
    vec3 light_direction = normalize(light_position_worldspace - position_worldspace);
    float light_attenuation = getPointLightAttenuation(pointLight, distance(light_position_worldspace, position_worldspace));
    lightColor += lighting_getLightColor(surfaceColor, light_direction, view_direction, normal_worldspace, pointLight.color / light_attenuation);
  }

  for (int i = 0; i < lighting.spotLightCount; i++) {
    SpotLight spotLight = lighting_getSpotLight(i);
    vec3 light_position_worldspace = spotLight.position;
    vec3 light_direction = normalize(light_position_worldspace - position_worldspace);
    float light_attenuation = getSpotLightAttenuation(spotLight, position_worldspace);
    lightColor += lighting_getLightColor(surfaceColor, light_direction, view_direction, normal_worldspace, spotLight.color / light_attenuation);
  }

  for (int i = 0; i < lighting.directionalLightCount; i++) {
    DirectionalLight directionalLight = lighting_getDirectionalLight(i);
    lightColor += lighting_getLightColor(surfaceColor, -directionalLight.direction, view_direction, normal_worldspace, directionalLight.color);
  }
  
  return lightColor;
}
`,tt=`\
struct phongMaterialUniforms {
  unlit: u32,
  ambient: f32,
  diffuse: f32,
  shininess: f32,
  specularColor: vec3<f32>,
};

@group(3) @binding(auto) var<uniform> phongMaterial : phongMaterialUniforms;

fn lighting_getLightColor(surfaceColor: vec3<f32>, light_direction: vec3<f32>, view_direction: vec3<f32>, normal_worldspace: vec3<f32>, color: vec3<f32>) -> vec3<f32> {
  let halfway_direction: vec3<f32> = normalize(light_direction + view_direction);
  var lambertian: f32 = dot(light_direction, normal_worldspace);
  var specular: f32 = 0.0;
  if (lambertian > 0.0) {
    let specular_angle = max(dot(normal_worldspace, halfway_direction), 0.0);
    specular = pow(specular_angle, phongMaterial.shininess);
  }
  lambertian = max(lambertian, 0.0);
  return (
    lambertian * phongMaterial.diffuse * surfaceColor +
    specular * floatColors_normalize(phongMaterial.specularColor)
  ) * color;
}

fn lighting_getLightColor2(surfaceColor: vec3<f32>, cameraPosition: vec3<f32>, position_worldspace: vec3<f32>, normal_worldspace: vec3<f32>) -> vec3<f32> {
  var lightColor: vec3<f32> = surfaceColor;

  if (phongMaterial.unlit != 0u) {
    return surfaceColor;
  }

  if (lighting.enabled == 0) {
    return lightColor;
  }

  let view_direction: vec3<f32> = normalize(cameraPosition - position_worldspace);
  lightColor = phongMaterial.ambient * surfaceColor * lighting.ambientColor;

  for (var i: i32 = 0; i < lighting.pointLightCount; i++) {
    let pointLight: PointLight = lighting_getPointLight(i);
    let light_position_worldspace: vec3<f32> = pointLight.position;
    let light_direction: vec3<f32> = normalize(light_position_worldspace - position_worldspace);
    let light_attenuation = getPointLightAttenuation(
      pointLight,
      distance(light_position_worldspace, position_worldspace)
    );
    lightColor += lighting_getLightColor(
      surfaceColor,
      light_direction,
      view_direction,
      normal_worldspace,
      pointLight.color / light_attenuation
    );
  }

  for (var i: i32 = 0; i < lighting.spotLightCount; i++) {
    let spotLight: SpotLight = lighting_getSpotLight(i);
    let light_position_worldspace: vec3<f32> = spotLight.position;
    let light_direction: vec3<f32> = normalize(light_position_worldspace - position_worldspace);
    let light_attenuation = getSpotLightAttenuation(spotLight, position_worldspace);
    lightColor += lighting_getLightColor(
      surfaceColor,
      light_direction,
      view_direction,
      normal_worldspace,
      spotLight.color / light_attenuation
    );
  }

  for (var i: i32 = 0; i < lighting.directionalLightCount; i++) {
    let directionalLight: DirectionalLight = lighting_getDirectionalLight(i);
    lightColor += lighting_getLightColor(surfaceColor, -directionalLight.direction, view_direction, normal_worldspace, directionalLight.color);
  }  
  
  return lightColor;
}

fn lighting_getSpecularLightColor(cameraPosition: vec3<f32>, position_worldspace: vec3<f32>, normal_worldspace: vec3<f32>) -> vec3<f32>{
  var lightColor = vec3<f32>(0, 0, 0);
  let surfaceColor = vec3<f32>(0, 0, 0);

  if (lighting.enabled != 0) {
    let view_direction = normalize(cameraPosition - position_worldspace);

    for (var i: i32 = 0; i < lighting.pointLightCount; i++) {
      let pointLight: PointLight = lighting_getPointLight(i);
      let light_position_worldspace: vec3<f32> = pointLight.position;
      let light_direction: vec3<f32> = normalize(light_position_worldspace - position_worldspace);
      let light_attenuation = getPointLightAttenuation(
        pointLight,
        distance(light_position_worldspace, position_worldspace)
      );
      lightColor += lighting_getLightColor(
        surfaceColor,
        light_direction,
        view_direction,
        normal_worldspace,
        pointLight.color / light_attenuation
      );
    }

    for (var i: i32 = 0; i < lighting.spotLightCount; i++) {
      let spotLight: SpotLight = lighting_getSpotLight(i);
      let light_position_worldspace: vec3<f32> = spotLight.position;
      let light_direction: vec3<f32> = normalize(light_position_worldspace - position_worldspace);
      let light_attenuation = getSpotLightAttenuation(spotLight, position_worldspace);
      lightColor += lighting_getLightColor(
        surfaceColor,
        light_direction,
        view_direction,
        normal_worldspace,
        spotLight.color / light_attenuation
      );
    }

    for (var i: i32 = 0; i < lighting.directionalLightCount; i++) {
        let directionalLight: DirectionalLight = lighting_getDirectionalLight(i);
        lightColor += lighting_getLightColor(surfaceColor, -directionalLight.direction, view_direction, normal_worldspace, directionalLight.color);
    }
  }
  return lightColor;
}
`,ti={props:{},name:"gouraudMaterial",bindingLayout:[{name:"gouraudMaterial",group:3}],vs:te.replace("phongMaterial","gouraudMaterial"),fs:e9.replace("phongMaterial","gouraudMaterial"),source:tt.replaceAll("phongMaterial","gouraudMaterial"),defines:{LIGHTING_VERTEX:!0},dependencies:[e6,eQ],uniformTypes:{unlit:"i32",ambient:"f32",diffuse:"f32",shininess:"f32",specularColor:"vec3<f32>"},defaultUniforms:{unlit:!1,ambient:.35,diffuse:.6,shininess:32,specularColor:[38.25,38.25,38.25]},getUniforms:e=>({...ti.defaultUniforms,...e})},tn={name:"phongMaterial",firstBindingSlot:0,bindingLayout:[{name:"phongMaterial",group:3}],dependencies:[e6,eQ],source:tt,vs:e9,fs:te,defines:{LIGHTING_FRAGMENT:!0},uniformTypes:{unlit:"i32",ambient:"f32",diffuse:"f32",shininess:"f32",specularColor:"vec3<f32>"},defaultUniforms:{unlit:!1,ambient:.35,diffuse:.6,shininess:32,specularColor:[38.25,38.25,38.25]},getUniforms:e=>({...tn.defaultUniforms,...e})},tr=`\
layout(std140) uniform layerUniforms {
  uniform float opacity;
} layer;
`,ts={name:"layer",source:`\
struct LayerUniforms {
  opacity: f32,
};

@group(0) @binding(auto)
var<uniform> layer: LayerUniforms;
`,vs:tr,fs:tr,getUniforms:e=>({opacity:Math.pow(e.opacity,1/2.2)}),uniformTypes:{opacity:"f32"}},to={name:"color",dependencies:[],source:`

@must_use
fn deckgl_premultiplied_alpha(fragColor: vec4<f32>) -> vec4<f32> {
    return vec4(fragColor.rgb * fragColor.a, fragColor.a); 
};
`,getUniforms:e=>({})},ta="#define SMOOTH_EDGE_RADIUS 0.5",tl={name:"geometry",source:`\
const SMOOTH_EDGE_RADIUS: f32 = 0.5;

struct VertexGeometry {
  position: vec4<f32>,
  worldPosition: vec3<f32>,
  worldPositionAlt: vec3<f32>,
  normal: vec3<f32>,
  uv: vec2<f32>,
  pickingColor: vec3<f32>,
};

var<private> geometry_: VertexGeometry = VertexGeometry(
  vec4<f32>(0.0, 0.0, 1.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0),
  vec2<f32>(0.0, 0.0),
  vec3<f32>(0.0, 0.0, 0.0)
);

struct FragmentGeometry {
  uv: vec2<f32>,
};

var<private> fragmentGeometry: FragmentGeometry;

fn smoothedge(edge: f32, x: f32) -> f32 {
  return smoothstep(edge - SMOOTH_EDGE_RADIUS, edge + SMOOTH_EDGE_RADIUS, x);
}
`,vs:`\
${ta}

struct VertexGeometry {
  vec4 position;
  vec3 worldPosition;
  vec3 worldPositionAlt;
  vec3 normal;
  vec2 uv;
  vec3 pickingColor;
} geometry = VertexGeometry(
  vec4(0.0, 0.0, 1.0, 0.0),
  vec3(0.0),
  vec3(0.0),
  vec3(0.0),
  vec2(0.0),
  vec3(0.0)
);
`,fs:`\
${ta}

struct FragmentGeometry {
  vec2 uv;
};
FragmentGeometry geometry;

float smoothedge(float edge, float x) {
  return smoothstep(edge - SMOOTH_EDGE_RADIUS, edge + SMOOTH_EDGE_RADIUS, x);
}
`};var tc=e.i(24694);let td="u">typeof Float32Array?Float32Array:Array;function th(e,t){if(e===t){let i=t[1],n=t[2],r=t[3],s=t[6],o=t[7],a=t[11];e[1]=t[4],e[2]=t[8],e[3]=t[12],e[4]=i,e[6]=t[9],e[7]=t[13],e[8]=n,e[9]=s,e[11]=t[14],e[12]=r,e[13]=o,e[14]=a}else e[0]=t[0],e[1]=t[4],e[2]=t[8],e[3]=t[12],e[4]=t[1],e[5]=t[5],e[6]=t[9],e[7]=t[13],e[8]=t[2],e[9]=t[6],e[10]=t[10],e[11]=t[14],e[12]=t[3],e[13]=t[7],e[14]=t[11],e[15]=t[15];return e}function tu(e,t){let i=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],h=t[9],u=t[10],p=t[11],f=t[12],g=t[13],m=t[14],v=t[15],_=i*a-n*o,y=i*l-r*o,x=i*c-s*o,b=n*l-r*a,w=n*c-s*a,P=r*c-s*l,C=d*g-h*f,S=d*m-u*f,E=d*v-p*f,M=h*m-u*g,L=h*v-p*g,k=u*v-p*m,A=_*k-y*L+x*M+b*E-w*S+P*C;return A?(A=1/A,e[0]=(a*k-l*L+c*M)*A,e[1]=(r*L-n*k-s*M)*A,e[2]=(g*P-m*w+v*b)*A,e[3]=(u*w-h*P-p*b)*A,e[4]=(l*E-o*k-c*S)*A,e[5]=(i*k-r*E+s*S)*A,e[6]=(m*x-f*P-v*y)*A,e[7]=(d*P-u*x+p*y)*A,e[8]=(o*L-a*E+c*C)*A,e[9]=(n*E-i*L-s*C)*A,e[10]=(f*w-g*x+v*_)*A,e[11]=(h*x-d*w-p*_)*A,e[12]=(a*S-o*M-l*C)*A,e[13]=(i*M-n*S+r*C)*A,e[14]=(g*y-f*b-m*_)*A,e[15]=(d*b-h*y+u*_)*A,e):null}function tp(e){let t=e[0],i=e[1],n=e[2],r=e[3],s=e[4],o=e[5],a=e[6],l=e[7],c=e[8],d=e[9],h=e[10],u=e[11],p=e[12],f=e[13],g=e[14],m=e[15],v=t*o-i*s,_=t*a-n*s,y=i*a-n*o,x=c*f-d*p,b=c*g-h*p,w=d*g-h*f;return l*(t*w-i*b+n*x)-r*(s*w-o*b+a*x)+m*(c*y-d*_+h*v)-u*(p*y-f*_+g*v)}function tf(e,t,i){let n=t[0],r=t[1],s=t[2],o=t[3],a=t[4],l=t[5],c=t[6],d=t[7],h=t[8],u=t[9],p=t[10],f=t[11],g=t[12],m=t[13],v=t[14],_=t[15],y=i[0],x=i[1],b=i[2],w=i[3];return e[0]=y*n+x*a+b*h+w*g,e[1]=y*r+x*l+b*u+w*m,e[2]=y*s+x*c+b*p+w*v,e[3]=y*o+x*d+b*f+w*_,y=i[4],x=i[5],b=i[6],w=i[7],e[4]=y*n+x*a+b*h+w*g,e[5]=y*r+x*l+b*u+w*m,e[6]=y*s+x*c+b*p+w*v,e[7]=y*o+x*d+b*f+w*_,y=i[8],x=i[9],b=i[10],w=i[11],e[8]=y*n+x*a+b*h+w*g,e[9]=y*r+x*l+b*u+w*m,e[10]=y*s+x*c+b*p+w*v,e[11]=y*o+x*d+b*f+w*_,y=i[12],x=i[13],b=i[14],w=i[15],e[12]=y*n+x*a+b*h+w*g,e[13]=y*r+x*l+b*u+w*m,e[14]=y*s+x*c+b*p+w*v,e[15]=y*o+x*d+b*f+w*_,e}function tg(e,t,i){let n,r,s,o,a,l,c,d,h,u,p,f,g=i[0],m=i[1],v=i[2];return t===e?(e[12]=t[0]*g+t[4]*m+t[8]*v+t[12],e[13]=t[1]*g+t[5]*m+t[9]*v+t[13],e[14]=t[2]*g+t[6]*m+t[10]*v+t[14],e[15]=t[3]*g+t[7]*m+t[11]*v+t[15]):(n=t[0],r=t[1],s=t[2],o=t[3],a=t[4],l=t[5],c=t[6],d=t[7],h=t[8],u=t[9],p=t[10],f=t[11],e[0]=n,e[1]=r,e[2]=s,e[3]=o,e[4]=a,e[5]=l,e[6]=c,e[7]=d,e[8]=h,e[9]=u,e[10]=p,e[11]=f,e[12]=n*g+a*m+h*v+t[12],e[13]=r*g+l*m+u*v+t[13],e[14]=s*g+c*m+p*v+t[14],e[15]=o*g+d*m+f*v+t[15]),e}function tm(e,t,i){let n=i[0],r=i[1],s=i[2];return e[0]=t[0]*n,e[1]=t[1]*n,e[2]=t[2]*n,e[3]=t[3]*n,e[4]=t[4]*r,e[5]=t[5]*r,e[6]=t[6]*r,e[7]=t[7]*r,e[8]=t[8]*s,e[9]=t[9]*s,e[10]=t[10]*s,e[11]=t[11]*s,e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15],e}function tv(e,t,i,n){let r,s,o,a,l,c,d,h,u,p,f,g,m,v,_,y,x,b,w,P,C,S,E,M,L=n[0],k=n[1],A=n[2],j=Math.sqrt(L*L+k*k+A*A);return j<1e-6?null:(L*=j=1/j,k*=j,A*=j,s=Math.sin(i),o=1-(r=Math.cos(i)),a=t[0],l=t[1],c=t[2],d=t[3],h=t[4],u=t[5],p=t[6],f=t[7],g=t[8],m=t[9],v=t[10],_=t[11],y=L*L*o+r,x=k*L*o+A*s,b=A*L*o-k*s,w=L*k*o-A*s,P=k*k*o+r,C=A*k*o+L*s,S=L*A*o+k*s,E=k*A*o-L*s,M=A*A*o+r,e[0]=a*y+h*x+g*b,e[1]=l*y+u*x+m*b,e[2]=c*y+p*x+v*b,e[3]=d*y+f*x+_*b,e[4]=a*w+h*P+g*C,e[5]=l*w+u*P+m*C,e[6]=c*w+p*P+v*C,e[7]=d*w+f*P+_*C,e[8]=a*S+h*E+g*M,e[9]=l*S+u*E+m*M,e[10]=c*S+p*E+v*M,e[11]=d*S+f*E+_*M,t!==e&&(e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e)}function t_(e,t,i){let n=Math.sin(i),r=Math.cos(i),s=t[4],o=t[5],a=t[6],l=t[7],c=t[8],d=t[9],h=t[10],u=t[11];return t!==e&&(e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[4]=s*r+c*n,e[5]=o*r+d*n,e[6]=a*r+h*n,e[7]=l*r+u*n,e[8]=c*r-s*n,e[9]=d*r-o*n,e[10]=h*r-a*n,e[11]=u*r-l*n,e}function ty(e,t,i){let n=Math.sin(i),r=Math.cos(i),s=t[0],o=t[1],a=t[2],l=t[3],c=t[8],d=t[9],h=t[10],u=t[11];return t!==e&&(e[4]=t[4],e[5]=t[5],e[6]=t[6],e[7]=t[7],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=s*r-c*n,e[1]=o*r-d*n,e[2]=a*r-h*n,e[3]=l*r-u*n,e[8]=s*n+c*r,e[9]=o*n+d*r,e[10]=a*n+h*r,e[11]=l*n+u*r,e}function tx(e,t,i){let n=Math.sin(i),r=Math.cos(i),s=t[0],o=t[1],a=t[2],l=t[3],c=t[4],d=t[5],h=t[6],u=t[7];return t!==e&&(e[8]=t[8],e[9]=t[9],e[10]=t[10],e[11]=t[11],e[12]=t[12],e[13]=t[13],e[14]=t[14],e[15]=t[15]),e[0]=s*r+c*n,e[1]=o*r+d*n,e[2]=a*r+h*n,e[3]=l*r+u*n,e[4]=c*r-s*n,e[5]=d*r-o*n,e[6]=h*r-a*n,e[7]=u*r-l*n,e}function tb(e,t){let i=t[0],n=t[1],r=t[2],s=t[3],o=i+i,a=n+n,l=r+r,c=i*o,d=n*o,h=n*a,u=r*o,p=r*a,f=r*l,g=s*o,m=s*a,v=s*l;return e[0]=1-h-f,e[1]=d+v,e[2]=u-m,e[3]=0,e[4]=d-v,e[5]=1-c-f,e[6]=p+g,e[7]=0,e[8]=u+m,e[9]=p-g,e[10]=1-c-h,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}function tw(e,t,i,n,r,s,o){let a=1/(i-t),l=1/(r-n),c=1/(s-o);return e[0]=2*s*a,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=2*s*l,e[6]=0,e[7]=0,e[8]=(i+t)*a,e[9]=(r+n)*l,e[10]=(o+s)*c,e[11]=-1,e[12]=0,e[13]=0,e[14]=o*s*2*c,e[15]=0,e}let tP=function(e,t,i,n,r){let s=1/Math.tan(t/2);if(e[0]=s/i,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=s,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[11]=-1,e[12]=0,e[13]=0,e[15]=0,null!=r&&1/0!==r){let t=1/(n-r);e[10]=(r+n)*t,e[14]=2*r*n*t}else e[10]=-1,e[14]=-2*n;return e},tC=function(e,t,i,n,r,s,o){let a=1/(t-i),l=1/(n-r),c=1/(s-o);return e[0]=-2*a,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=-2*l,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=2*c,e[11]=0,e[12]=(t+i)*a,e[13]=(r+n)*l,e[14]=(o+s)*c,e[15]=1,e};function tS(e,t,i,n){let r,s,o,a,l,c,d,h,u,p,f=t[0],g=t[1],m=t[2],v=n[0],_=n[1],y=n[2],x=i[0],b=i[1],w=i[2];if(1e-6>Math.abs(f-x)&&1e-6>Math.abs(g-b)&&1e-6>Math.abs(m-w))return e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=1,e[6]=0,e[7]=0,e[8]=0,e[9]=0,e[10]=1,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e;return r=1/Math.sqrt((h=f-x)*h+(u=g-b)*u+(p=m-w)*p),h*=r,u*=r,p*=r,(r=Math.sqrt((s=_*p-y*u)*s+(o=y*h-v*p)*o+(a=v*u-_*h)*a))?(s*=r=1/r,o*=r,a*=r):(s=0,o=0,a=0),(r=Math.sqrt((l=u*a-p*o)*l+(c=p*s-h*a)*c+(d=h*o-u*s)*d))?(l*=r=1/r,c*=r,d*=r):(l=0,c=0,d=0),e[0]=s,e[1]=l,e[2]=h,e[3]=0,e[4]=o,e[5]=c,e[6]=u,e[7]=0,e[8]=a,e[9]=d,e[10]=p,e[11]=0,e[12]=-(s*f+o*g+a*m),e[13]=-(l*f+c*g+d*m),e[14]=-(h*f+u*g+p*m),e[15]=1,e}e.s(["determinant",0,tp,"fromQuat",0,tb,"frustum",0,tw,"invert",0,tu,"lookAt",0,tS,"multiply",0,tf,"ortho",0,tC,"perspective",0,tP,"rotate",0,tv,"rotateX",0,t_,"rotateY",0,ty,"rotateZ",0,tx,"scale",0,tm,"translate",0,tg,"transpose",0,th],7694);var tE=e.i(7694),tE=tE;function tM(e,t,i){return e[0]=t[0]+i[0],e[1]=t[1]+i[1],e[2]=t[2]+i[2],e[3]=t[3]+i[3],e}function tL(e,t,i){return e[0]=t[0]*i,e[1]=t[1]*i,e[2]=t[2]*i,e[3]=t[3]*i,e}function tk(e){let t=e[0],i=e[1],n=e[2],r=e[3];return Math.sqrt(t*t+i*i+n*n+r*r)}function tA(e){let t=e[0],i=e[1],n=e[2],r=e[3];return t*t+i*i+n*n+r*r}function tj(e,t){let i=t[0],n=t[1],r=t[2],s=t[3],o=i*i+n*n+r*r+s*s;return o>0&&(o=1/Math.sqrt(o)),e[0]=i*o,e[1]=n*o,e[2]=r*o,e[3]=s*o,e}function tT(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]+e[3]*t[3]}function tO(e,t,i,n){let r=t[0],s=t[1],o=t[2],a=t[3];return e[0]=r+n*(i[0]-r),e[1]=s+n*(i[1]-s),e[2]=o+n*(i[2]-o),e[3]=a+n*(i[3]-a),e}function tI(e,t,i){let n=t[0],r=t[1],s=t[2],o=t[3];return e[0]=i[0]*n+i[4]*r+i[8]*s+i[12]*o,e[1]=i[1]*n+i[5]*r+i[9]*s+i[13]*o,e[2]=i[2]*n+i[6]*r+i[10]*s+i[14]*o,e[3]=i[3]*n+i[7]*r+i[11]*s+i[15]*o,e}function tR(e,t,i){let n=t[0],r=t[1],s=t[2],o=i[0],a=i[1],l=i[2],c=i[3],d=c*n+a*s-l*r,h=c*r+l*n-o*s,u=c*s+o*r-a*n,p=-o*n-a*r-l*s;return e[0]=d*c+-(p*o)+-(h*l)- -(u*a),e[1]=h*c+-(p*a)+-(u*o)- -(d*l),e[2]=u*c+-(p*l)+-(d*a)- -(h*o),e[3]=t[3],e}o=new td(4),td!=Float32Array&&(o[0]=0,o[1]=0,o[2]=0,o[3]=0),e.s(["add",0,tM,"clone",0,function(e){let t=new td(4);return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t},"copy",0,function(e,t){return e[0]=t[0],e[1]=t[1],e[2]=t[2],e[3]=t[3],e},"dot",0,tT,"exactEquals",0,function(e,t){return e[0]===t[0]&&e[1]===t[1]&&e[2]===t[2]&&e[3]===t[3]},"fromValues",0,function(e,t,i,n){let r=new td(4);return r[0]=e,r[1]=t,r[2]=i,r[3]=n,r},"length",0,tk,"lerp",0,tO,"normalize",0,tj,"scale",0,tL,"set",0,function(e,t,i,n,r){return e[0]=t,e[1]=i,e[2]=n,e[3]=r,e},"squaredLength",0,tA,"transformMat4",0,tI,"transformQuat",0,tR],26411);var tz=e.i(26411),tz=tz,tN=e.i(87011);let tD=new tN.f({id:"deck"});(p=v||(v={}))[p.Start=1]="Start",p[p.Move=2]="Move",p[p.End=4]="End",p[p.Cancel=8]="Cancel",(f=_||(_={}))[f.None=0]="None",f[f.Left=1]="Left",f[f.Right=2]="Right",f[f.Up=4]="Up",f[f.Down=8]="Down",f[f.Horizontal=3]="Horizontal",f[f.Vertical=12]="Vertical",f[f.All=15]="All",(g=y||(y={}))[g.Possible=1]="Possible",g[g.Began=2]="Began",g[g.Changed=4]="Changed",g[g.Ended=8]="Ended",g[g.Recognized=8]="Recognized",g[g.Cancelled=16]="Cancelled",g[g.Failed=32]="Failed";let tB="manipulation",tF="none",tU="pan-x",tV="pan-y";class tW{constructor(e,t){this.actions="",this.manager=e,this.set(t)}set(e){"compute"===e&&(e=this.compute()),this.manager.element&&(this.manager.element.style.touchAction=e,this.actions=e)}update(){this.set(this.manager.options.touchAction)}compute(){let e=[];for(let t of this.manager.recognizers)t.options.enable&&(e=e.concat(t.getTouchAction()));var t=e.join(" ");if(t.includes(tF))return tF;let i=t.includes(tU),n=t.includes(tV);return i&&n?tF:i||n?i?tU:tV:t.includes(tB)?tB:"auto"}}function tG(e){return e.trim().split(/\s+/g)}function t$(e,t,i){if(e)for(let n of tG(t))e.addEventListener(n,i,!1)}function tH(e,t,i){if(e)for(let n of tG(t))e.removeEventListener(n,i,!1)}function tq(e){return(e.ownerDocument||e).defaultView}function tY(e){let t=e.length;if(1===t)return{x:Math.round(e[0].clientX),y:Math.round(e[0].clientY)};let i=0,n=0,r=0;for(;r<t;)i+=e[r].clientX,n+=e[r].clientY,r++;return{x:Math.round(i/t),y:Math.round(n/t)}}function tZ(e){let t=[],i=0;for(;i<e.pointers.length;)t[i]={clientX:Math.round(e.pointers[i].clientX),clientY:Math.round(e.pointers[i].clientY)},i++;return{timeStamp:Date.now(),pointers:t,center:tY(t),deltaX:e.deltaX,deltaY:e.deltaY}}function tX(e,t){let i=t.x-e.x,n=t.y-e.y;return Math.sqrt(i*i+n*n)}function tK(e,t){let i=t.clientX-e.clientX,n=t.clientY-e.clientY;return Math.sqrt(i*i+n*n)}function tJ(e,t){let i=t.clientX-e.clientX;return 180*Math.atan2(t.clientY-e.clientY,i)/Math.PI}function tQ(e,t){return e===t?_.None:Math.abs(e)>=Math.abs(t)?e<0?_.Left:_.Right:t<0?_.Up:_.Down}function t0(e,t,i){return{x:t/e||0,y:i/e||0}}function t1(e,t){return"pointerId"in e?e.pointerId:t}function t2(e,t){e.movementOrigin=new Map(t.map((e,t)=>[t1(e,t),{clientX:e.clientX,clientY:e.clientY}])),e.firstMovementTime=void 0}class t3{constructor(e){this.evEl="",this.evWin="",this.evTarget="",this.domHandler=e=>{this.manager.options.enable&&this.handler(e)},this.manager=e,this.element=e.element,this.target=e.options.inputTarget||e.element}callback(e,t){var i;let n,r,s,o,a;i=this.manager,n=t.pointers.length,r=t.changedPointers.length,s=e&v.Start&&n-r==0,o=e&(v.End|v.Cancel)&&n-r==0,t.isFirst=!!s,t.isFinal=!!o,s&&(i.session={}),t.eventType=e,a=function(e,t){var i,n;let r,s,o,a,l,{session:c}=e,{pointers:d}=t,{length:h}=d;c.firstInput||(c.firstInput=tZ(t)),h>1&&!c.firstMultiple?c.firstMultiple=tZ(t):1===h&&(c.firstMultiple=!1);let{firstInput:u,firstMultiple:p}=c,f=p?p.center:u.center,g=t.center=tY(d);t.timeStamp=Date.now(),t.deltaTime=t.timeStamp-u.timeStamp;let m=t.pointers.map(t1);if(c.movementOrigin?.size===m.length&&m.every(e=>c.movementOrigin.has(e))||t2(c,t.pointers),t.distancePerPointer=t.pointers.map((e,t)=>tK(c.movementOrigin.get(m[t]),e)),t.eventType&v.Move&&t.distancePerPointer.some(e=>e>0)&&(c.firstMovementTime??(c.firstMovementTime=t.timeStamp)),t.movementDeltaTime=void 0===c.firstMovementTime?0:t.timeStamp-c.firstMovementTime,t.eventType&(v.End|v.Cancel)){let e=t.changedPointers.map(e=>t1(e,t.pointers.indexOf(e)));t2(c,t.pointers.filter((t,i)=>!e.includes(m[i])))}r=g.x-f.x,t.angle=180*Math.atan2(g.y-f.y,r)/Math.PI,t.distance=tX(f,g);let{deltaX:_,deltaY:y}=(s=t.center,o=c.offsetDelta,a=c.prevDelta,l=c.prevInput,(t.eventType===v.Start||l?.eventType===v.End)&&(a=c.prevDelta={x:l?.deltaX||0,y:l?.deltaY||0},o=c.offsetDelta={x:s.x,y:s.y}),{deltaX:a.x+(s.x-o.x),deltaY:a.y+(s.y-o.y)});t.deltaX=_,t.deltaY=y,t.offsetDirection=tQ(t.deltaX,t.deltaY);let x=t0(t.deltaTime,t.deltaX,t.deltaY);t.overallVelocityX=x.x,t.overallVelocityY=x.y,t.overallVelocity=Math.abs(x.x)>Math.abs(x.y)?x.x:x.y,t.scale=p?(i=p.pointers,tK(d[0],d[1])/tK(i[0],i[1])):1,t.rotation=p?(n=p.pointers,tJ(d[1],d[0])-tJ(n[1],n[0])):0,t.maxPointers=c.prevInput?t.pointers.length>c.prevInput.maxPointers?t.pointers.length:c.prevInput.maxPointers:t.pointers.length;let b=e.element;return function(e,t){let i=e;for(;i;){if(i===t)return!0;i=i.parentNode}return!1}(t.srcEvent.target,b)&&(b=t.srcEvent.target),t.target=b,!function(e,t){let i,n,r,s,o=e.lastInterval||t,a=t.timeStamp-o.timeStamp;if(t.eventType!==v.Cancel&&(a>25||void 0===o.velocity)){let l=t.deltaX-o.deltaX,c=t.deltaY-o.deltaY,d=t0(a,l,c);n=d.x,r=d.y,i=Math.abs(d.x)>Math.abs(d.y)?d.x:d.y,s=tQ(l,c),e.lastInterval=t}else i=o.velocity,n=o.velocityX,r=o.velocityY,s=o.direction;t.velocity=i,t.velocityX=n,t.velocityY=r,t.direction=s}(c,t),t}(i,t),i.emit("hammer.input",a),i.recognize(a),i.session.prevInput=a}init(){t$(this.element,this.evEl,this.domHandler),t$(this.target,this.evTarget,this.domHandler),t$(tq(this.element),this.evWin,this.domHandler)}destroy(){tH(this.element,this.evEl,this.domHandler),tH(this.target,this.evTarget,this.domHandler),tH(tq(this.element),this.evWin,this.domHandler)}}let t4={pointerdown:v.Start,pointermove:v.Move,pointerup:v.End,pointercancel:v.Cancel,pointerout:v.Cancel};class t6 extends t3{constructor(e){super(e),this.evEl="pointerdown",this.evWin="pointermove pointerup pointercancel",this.store=this.manager.session.pointerEvents=[],this.init()}handler(e){let{store:t}=this,i=!1,n=t4[e.type],r=e.pointerType,s="touch"===r,o=t.findIndex(t=>t.pointerId===e.pointerId);n&v.Start&&(e.buttons||s)?o<0&&(t.push(e),o=t.length-1):n&(v.End|v.Cancel)&&(i=!0),!(o<0)&&(t[o]=e,this.callback(n,{pointers:t,changedPointers:[e],eventType:n,pointerType:r,srcEvent:e}),i&&t.splice(o,1))}}let t5=["","webkit","Moz","MS","ms","o"],t8={touchAction:"compute",enable:!0,inputTarget:null,cssProps:{userSelect:"none",userDrag:"none",touchCallout:"none",tapHighlightColor:"rgba(0,0,0,0)"}};class t7{constructor(e,t){this.options={...t8,...t,cssProps:{...t8.cssProps,...t.cssProps},inputTarget:t.inputTarget||e},this.handlers={},this.session={},this.recognizers=[],this.oldCssProps={},this.element=e,this.input=new t6(this),this.touchAction=new tW(this,this.options.touchAction),this.toggleCssProps(!0)}set(e){return Object.assign(this.options,e),e.touchAction&&this.touchAction.update(),e.inputTarget&&(this.input.destroy(),this.input.target=e.inputTarget,this.input.init()),this}stop(e){this.session.stopped=e?2:1}recognize(e){let t,{session:i}=this;if(i.stopped)return;this.session.prevented&&e.srcEvent.preventDefault();let{recognizers:n}=this,{curRecognizer:r}=i;(!r||r&&r.state&y.Recognized)&&(r=i.curRecognizer=null);let s=0;for(;s<n.length;)t=n[s],2!==i.stopped&&(!r||t===r||t.canRecognizeWith(r))?t.recognize(e):t.reset(),!r&&t.state&(y.Began|y.Changed|y.Ended)&&(r=i.curRecognizer=t),s++}get(e){let{recognizers:t}=this;for(let i=0;i<t.length;i++)if(t[i].options.event===e)return t[i];return null}add(e){if(Array.isArray(e)){for(let t of e)this.add(t);return this}let t=this.get(e.options.event);return t&&this.remove(t),this.recognizers.push(e),e.manager=this,this.touchAction.update(),e}remove(e){if(Array.isArray(e)){for(let t of e)this.remove(t);return this}let t="string"==typeof e?this.get(e):e;if(t){let{recognizers:e}=this,i=e.indexOf(t);-1!==i&&(e.splice(i,1),this.touchAction.update())}return this}on(e,t){if(!e||!t)return;let{handlers:i}=this;for(let n of tG(e))i[n]=i[n]||[],i[n].push(t)}off(e,t){if(!e)return;let{handlers:i}=this;for(let n of tG(e))t?i[n]&&i[n].splice(i[n].indexOf(t),1):delete i[n]}emit(e,t){let i=this.handlers[e]&&this.handlers[e].slice();if(!i||!i.length)return;t.type=e,t.preventDefault=function(){t.srcEvent.preventDefault()};let n=0;for(;n<i.length;)i[n](t),n++}destroy(){this.toggleCssProps(!1),this.handlers={},this.session={},this.input.destroy(),this.element=null}toggleCssProps(e){let{element:t}=this;if(t){for(let[i,n]of Object.entries(this.options.cssProps)){let r=function(e,t){let i=t[0].toUpperCase()+t.slice(1);for(let n of t5){let r=n?n+i:t;if(r in e)return r}}(t.style,i);e?(this.oldCssProps[r]=t.style[r],t.style[r]=n):t.style[r]=this.oldCssProps[r]||""}e||(this.oldCssProps={})}}}let t9=1;function ie(e){return e&y.Cancelled?"cancel":e&y.Ended?"end":e&y.Changed?"move":e&y.Began?"start":""}class it{constructor(e){this.options=e,this.id=t9++,this.state=y.Possible,this.simultaneous={},this.requireFail=[]}set(e){return Object.assign(this.options,e),this.manager.touchAction.update(),this}recognizeWith(e){let t;if(Array.isArray(e)){for(let t of e)this.recognizeWith(t);return this}if("string"==typeof e){if(!(t=this.manager.get(e)))throw Error(`Cannot find recognizer ${e}`)}else t=e;let{simultaneous:i}=this;return i[t.id]||(i[t.id]=t,t.recognizeWith(this)),this}dropRecognizeWith(e){let t;if(Array.isArray(e)){for(let t of e)this.dropRecognizeWith(t);return this}return(t="string"==typeof e?this.manager.get(e):e)&&delete this.simultaneous[t.id],this}requireFailure(e){let t;if(Array.isArray(e)){for(let t of e)this.requireFailure(t);return this}if("string"==typeof e){if(!(t=this.manager.get(e)))throw Error(`Cannot find recognizer ${e}`)}else t=e;let{requireFail:i}=this;return -1===i.indexOf(t)&&(i.push(t),t.requireFailure(this)),this}dropRequireFailure(e){let t;if(Array.isArray(e)){for(let t of e)this.dropRequireFailure(t);return this}if(t="string"==typeof e?this.manager.get(e):e){let e=this.requireFail.indexOf(t);e>-1&&this.requireFail.splice(e,1)}return this}hasRequireFailures(){return!!this.requireFail.find(e=>e.options.enable)}canRecognizeWith(e){return!!this.simultaneous[e.id]}emit(e){if(!e)return;let{state:t}=this;t<y.Ended&&this.manager.emit(this.options.event+ie(t),e),this.manager.emit(this.options.event,e),e.additionalEvent&&this.manager.emit(e.additionalEvent,e),t>=y.Ended&&this.manager.emit(this.options.event+ie(t),e)}tryEmit(e){this.canEmit()?this.emit(e):this.state=y.Failed}canEmit(){let e=0;for(;e<this.requireFail.length;){if(!(this.requireFail[e].state&(y.Failed|y.Possible)))return!1;e++}return!0}recognize(e){let t={...e};if(!this.options.enable){this.reset(),this.state=y.Failed;return}this.state&(y.Recognized|y.Cancelled|y.Failed)&&(this.state=y.Possible),this.state=this.process(t),this.state&(y.Began|y.Changed|y.Ended|y.Cancelled)&&this.tryEmit(t)}getEventNames(){return[this.options.event]}reset(){}}class ii extends it{attrTest(e){let t=this.options.pointers;return 0===t||e.pointers.length===t}coherentTest(e){let t=this.options.coherent;return!t?.length||t.some(t=>{var i,n;return i=e,(void 0===(n=t).distance||i.distance>=n.distance)&&(void 0===n.distancePerPointer||i.distancePerPointer.length>0&&i.distancePerPointer.every(e=>e>=n.distancePerPointer))&&(void 0===n.movementDeltaTime||i.movementDeltaTime>=n.movementDeltaTime)&&(void 0===n.rotation||Math.abs(((i.rotation+180)%360+360)%360-180)>=n.rotation)&&(void 0===n.scale||Math.abs(i.scale-1)>=n.scale)})}process(e){let{state:t}=this,{eventType:i}=e,n=t&(y.Began|y.Changed),r=this.attrTest(e);return n&&(i&v.Cancel||!r)?t|y.Cancelled:n||r?i&v.End?t|y.Ended:t&y.Began?t|y.Changed:y.Began:y.Failed}}let ir=["","start","move","end","cancel"];class is extends it{constructor(e={}){super({enable:!0,event:"tap",pointers:1,taps:1,interval:300,time:250,threshold:9,posThreshold:10,...e}),this.pTime=null,this.pCenter=null,this._timer=null,this._input=null,this.count=0}getTouchAction(){return[tB]}process(e){let{options:t}=this,i=e.pointers.length===t.pointers,n=e.distance<t.threshold,r=e.deltaTime<t.time;if(this.reset(),e.eventType&v.Start&&0===this.count)return this.failTimeout();if(n&&r&&i){if(e.eventType!==v.End)return this.failTimeout();let i=!this.pTime||e.timeStamp-this.pTime<t.interval,n=!this.pCenter||tX(this.pCenter,e.center)<t.posThreshold;if(this.pTime=e.timeStamp,this.pCenter=e.center,n&&i?this.count+=1:this.count=1,this._input=e,0==this.count%t.taps)return this.hasRequireFailures()?(this._timer=setTimeout(()=>{this.state=y.Recognized,this.tryEmit(this._input)},t.interval),y.Began):y.Recognized}return y.Failed}failTimeout(){return this._timer=setTimeout(()=>{this.state=y.Failed},this.options.interval),y.Failed}reset(){clearTimeout(this._timer)}emit(e){this.state===y.Recognized&&(e.tapCount=this.count,this.manager.emit(this.options.event,e))}}class io extends ii{constructor(){super(...arguments),this.wheelSession=null,this.wheelSessionUnsubscribe=null,this.handleWheelSessionEvent=e=>{"trackpad"===e.device&&this.handleTrackpadEvent(e)}}set(e){let{wheelSession:t,...i}=e;return t&&t!==this.wheelSession&&(this.wheelSessionUnsubscribe?.(),this.wheelSessionUnsubscribe=null,this.wheelSession=t),super.set(i),this.updateWheelSessionSubscription(),this}getTrackpadInput(e,t={}){let{srcEvent:i}=e,n=t.deltaX??e.deltaX,r=t.deltaY??e.deltaY,s=tQ(n,r),o=Math.sqrt(e.deltaX*e.deltaX+e.deltaY*e.deltaY);return{pointers:[i,i],changedPointers:[i,i],pointerType:"trackpad",srcEvent:i,eventType:e.eventType,timeStamp:e.timeStamp,deltaTime:e.deltaTime,center:e.center,deltaX:n,deltaY:r,angle:180*Math.atan2(r,n)/Math.PI,distance:Math.sqrt(n*n+r*r),distancePerPointer:[o,o],movementDeltaTime:e.deltaTime,scale:1,rotation:0,direction:s,offsetDirection:s,velocity:e.velocity,velocityX:e.velocityX,velocityY:e.velocityY,overallVelocity:e.overallVelocity,overallVelocityX:e.overallVelocityX,overallVelocityY:e.overallVelocityY,maxPointers:2,target:i.target||this.manager.element,additionalEvent:"",...t}}updateWheelSessionSubscription(){let e=!!(this.wheelSession&&this.options.enable&&this.options.trackpad&&2===this.options.pointers);e&&!this.wheelSessionUnsubscribe?this.wheelSessionUnsubscribe=this.wheelSession.on(this.handleWheelSessionEvent):!e&&this.wheelSessionUnsubscribe&&(this.wheelSessionUnsubscribe(),this.wheelSessionUnsubscribe=null)}}let ia=["","start","move","end","cancel","up","down","left","right"];class il extends io{constructor(e={}){super({enable:!0,pointers:1,event:"pan",threshold:10,direction:_.All,trackpad:!1,coherent:[],...e}),this.trackpadGesture=!1,this.pX=null,this.pY=null}getTouchAction(){let{options:{direction:e}}=this,t=[];return e&_.Horizontal&&t.push(tV),e&_.Vertical&&t.push(tU),t}getEventNames(){return ia.map(e=>this.options.event+e)}directionTest(e){let{options:t}=this,i=!0,{distance:n}=e,{direction:r}=e,s=e.deltaX,o=e.deltaY;return r&t.direction||(t.direction&_.Horizontal?(r=0===s?_.None:s<0?_.Left:_.Right,i=s!==this.pX,n=Math.abs(e.deltaX)):(r=0===o?_.None:o<0?_.Up:_.Down,i=o!==this.pY,n=Math.abs(e.deltaY))),e.direction=r,i&&n>t.threshold&&!!(r&t.direction)}attrTest(e){let t=!!(this.state&y.Began),i=!(this.options.coherent?.length&&e.eventType&(v.End|v.Cancel));return super.attrTest(e)&&(t||i&&this.coherentTest(e)&&this.directionTest(e))}emit(e){this.pX=e.deltaX,this.pY=e.deltaY;let t=_[e.direction].toLowerCase();t&&(e.additionalEvent=this.options.event+t),super.emit(e)}handleTrackpadEvent(e){e.isFirst&&(this.trackpadGesture=!e.srcEvent.ctrlKey,!this.trackpadGesture&&this.state&(y.Recognized|y.Cancelled|y.Failed)&&(this.state=y.Possible)),this.trackpadGesture&&(this.recognize(this.getTrackpadInput(e,{deltaX:-e.deltaX,deltaY:-e.deltaY,velocity:-e.velocity,velocityX:-e.velocityX,velocityY:-e.velocityY,overallVelocity:-e.overallVelocity,overallVelocityX:-e.overallVelocityX,overallVelocityY:-e.overallVelocityY})),e.isFinal&&(this.trackpadGesture=!1))}}let ic=["","start","move","end","cancel","in","out"];class id{constructor(e,t,i){this.element=e,this.callback=t,this.options=i}listen(e,t){t?this.element.addEventListener(e,this.handleEvent,{passive:!1}):this.element.removeEventListener(e,this.handleEvent)}}let ih="u">typeof navigator&&navigator.userAgent?navigator.userAgent.toLowerCase():"";"u">typeof window&&window;let iu=-1!==ih.indexOf("firefox");class ip extends id{constructor(e,t,i){i.enable=i.enable??!1,super(e,t,i),this.handleEvent=e=>{if(!this.options.enable)return;let t=e.deltaY;globalThis.WheelEvent&&(iu&&e.deltaMode===globalThis.WheelEvent.DOM_DELTA_PIXEL&&(t/=globalThis.devicePixelRatio),e.deltaMode===globalThis.WheelEvent.DOM_DELTA_LINE&&(t*=40)),e.shiftKey&&t&&(t*=.25),this.callback({type:"wheel",center:{x:e.clientX,y:e.clientY},delta:-t,device:this.options.wheelSession?.device??"unknown",srcEvent:e,pointerType:"mouse",target:e.target})},i.enable&&(this.wheelSessionUnsubscribe=this.options.wheelSession?.on(()=>{}),this.listen("wheel",!0))}destroy(){this.listen("wheel",!1),this.wheelSessionUnsubscribe?.(),this.wheelSessionUnsubscribe=void 0}enableEventType(e,t){"wheel"===e&&this.options.enable!==t&&(this.options.enable=t,t&&!this.wheelSessionUnsubscribe&&(this.wheelSessionUnsubscribe=this.options.wheelSession?.on(()=>{})),this.listen("wheel",t),t||(this.wheelSessionUnsubscribe?.(),this.wheelSessionUnsubscribe=void 0))}}let ig={classificationDelay:32,endDelay:80};class im{constructor(e,t={}){this.subscriptions=new Map,this.session=null,this.classificationTimer=null,this.endTimer=null,this.pressedControlKeys=new Set,this.listeningForControlKeys=!1,this.handleEvent=e=>{var t,i;let n,r;if(!this.hasSubscribers)return"unknown";let s=(t=e,i=this.pressedControlKeys.size>0,n=t.deltaX,r=t.deltaY,1===t.deltaMode&&(n*=40,r*=40),{event:t,timeStamp:t.timeStamp,deltaX:n,deltaY:r,isControlKeyDown:i}),o=this.session;if(o&&s.timeStamp-o.lastTimeStamp>=this.options.endDelay){if(this.end(),!this.hasSubscribers)return"unknown";o=null}o?(this.scheduleEnd(),this.addSample(o,s)):(o=this.startPendingSession(s),this.scheduleEnd());let{device:a}=o;return"unknown"===a&&"unknown"!==(a=iv(o.samples,!1))&&this.begin(o,a),a},this.finishClassification=()=>{if(this.classificationTimer=null,!this.session||"unknown"!==this.session.device)return;let e=this.session,t=iv(e.samples,!0);this.begin(e,"unknown"===t?"mouse":t)},this.end=()=>{if(!this.session)return;if("unknown"===this.session.device){let e=this.session,t=iv(e.samples,!0);this.begin(e,"unknown"===t?"mouse":t)}if(!this.session)return;let e=this.session;this.emit(v.End,e.lastEvent),this.reset()},this.handleKeyDown=e=>{"Control"===e.key&&this.pressedControlKeys.add(e.code||e.key)},this.handleKeyUp=e=>{"Control"===e.key&&(e.code?this.pressedControlKeys.delete(e.code):this.pressedControlKeys.clear())},this.handleWindowBlur=()=>{this.pressedControlKeys.clear()},this.element=e,this.options={...ig,...t},this.element?.addEventListener("wheel",this.handleEvent,{passive:!0})}get hasSubscribers(){return this.subscriptions.size>0}get device(){return this.session?.device??"unknown"}on(e){let t={listener:e};return this.subscriptions.set(e,t),this.updateControlKeyEventListeners(),()=>{this.subscriptions.get(e)===t&&this.off(e)}}off(e){this.subscriptions.delete(e),this.updateControlKeyEventListeners(),this.hasSubscribers||this.reset()}cancel(){let e=this.session;e&&"unknown"!==e.device&&this.emit(v.Cancel,e.lastEvent),this.reset()}destroy(){this.cancel(),this.subscriptions.clear(),this.updateControlKeyEventListeners(),this.element?.removeEventListener("wheel",this.handleEvent)}startPendingSession(e){let t={samples:[e],device:"unknown",firstTimeStamp:e.timeStamp,lastTimeStamp:e.timeStamp,totalDeltaX:e.deltaX,totalDeltaY:e.deltaY,velocityX:0,velocityY:0,lastEvent:e.event};return this.session=t,this.classificationTimer=globalThis.setTimeout(this.finishClassification,this.options.classificationDelay),t}addSample(e,t){if(e.samples.push(t),e.lastTimeStamp=t.timeStamp,e.lastEvent=t.event,e.totalDeltaX+=t.deltaX,e.totalDeltaY+=t.deltaY,"unknown"!==e.device){let i=e.samples[e.samples.length-2],n=t.timeStamp-i.timeStamp;e.velocityX=n>0?t.deltaX/n:0,e.velocityY=n>0?t.deltaY/n:0,this.emit(v.Move,t.event,{velocityX:e.velocityX,velocityY:e.velocityY})}}begin(e,t){e.device=t,this.clearClassificationTimer(),this.emit(v.Start,e.samples[0].event);let i=e.lastTimeStamp-e.firstTimeStamp;e.velocityX=i>0?e.totalDeltaX/i:0,e.velocityY=i>0?e.totalDeltaY/i:0,this.emit(v.Move,e.lastEvent,{velocityX:e.velocityX,velocityY:e.velocityY})}scheduleEnd(){this.clearEndTimer(),this.endTimer=globalThis.setTimeout(this.end,this.options.endDelay)}emit(e,t,i){let n=this.session;if(!n||"unknown"===n.device)return;let r=e===v.Start,s=e===v.End||e===v.Cancel,o=r?n.firstTimeStamp:n.lastTimeStamp,a=r?0:Math.max(0,o-n.firstTimeStamp),l=r?0:n.totalDeltaX,c=r?0:n.totalDeltaY,d=a>0?l/a:0,h=a>0?c/a:0,u=r?0:i?.velocityX??n.velocityX,p=r?0:i?.velocityY??n.velocityY,f={eventType:e,device:n.device,srcEvent:t,timeStamp:o,center:{x:t.clientX,y:t.clientY},deltaX:l,deltaY:c,deltaTime:a,velocity:Math.abs(u)>Math.abs(p)?u:p,velocityX:u,velocityY:p,overallVelocity:Math.abs(d)>Math.abs(h)?d:h,overallVelocityX:d,overallVelocityY:h,isFirst:r,isFinal:s};for(let{listener:e}of[...this.subscriptions.values()])e(f)}reset(){this.clearClassificationTimer(),this.clearEndTimer(),this.session=null}clearClassificationTimer(){null!==this.classificationTimer&&(globalThis.clearTimeout(this.classificationTimer),this.classificationTimer=null)}clearEndTimer(){null!==this.endTimer&&(globalThis.clearTimeout(this.endTimer),this.endTimer=null)}updateControlKeyEventListeners(){let e=this.hasSubscribers,t="u">typeof window?window:globalThis.document?.defaultView;t&&e!==this.listeningForControlKeys&&(this.listeningForControlKeys=e,e?(t.addEventListener("keydown",this.handleKeyDown,!0),t.addEventListener("keyup",this.handleKeyUp,!0),t.addEventListener("blur",this.handleWindowBlur)):(t.removeEventListener("keydown",this.handleKeyDown,!0),t.removeEventListener("keyup",this.handleKeyUp,!0),t.removeEventListener("blur",this.handleWindowBlur),this.pressedControlKeys.clear()))}}function iv(e,t){return e.some(({event:e,isControlKeyDown:t})=>e.ctrlKey&&!t)?"trackpad":e.some(({event:e})=>0!==e.deltaMode)||e.some(i_)||e.every(({event:e})=>{let t=e.wheelDelta;return void 0!==t&&Math.abs(t)%40==0})?"mouse":e.some(({deltaX:e})=>0!==e)||e.length>1&&function(e){for(let t=0;t<e.length;t++){let i=e[t];if(Math.abs(i.deltaX)>40||Math.abs(i.deltaY)>40||t>0&&i.timeStamp-e[t-1].timeStamp>40)return!1}return!0}(e)?"trackpad":t?"mouse":"unknown"}function i_({event:e,deltaX:t,deltaY:i}){if(0!==t||0===i)return!1;if(Number.isInteger(Math.abs(i/4.000244140625)))return!0;let n=e.wheelDelta;return"number"==typeof n&&0!==n&&n%120==0}let iy=["mousedown","mousemove","mouseup","mouseover","mouseout","mouseenter","mouseleave"];class ix extends id{constructor(e,t,i){super(e,t,{enable:!0,...i}),this.handleEvent=e=>{this.handleOverEvent(e),this.handleOutEvent(e),this.handleEnterEvent(e),this.handleLeaveEvent(e),this.handleMoveEvent(e)},this.pressed=!1;let{enable:n=!1}=this.options;this.enableMoveEvent=n,this.enableLeaveEvent=n,this.enableEnterEvent=n,this.enableOutEvent=n,this.enableOverEvent=n,n&&iy.forEach(e=>this.listen(e,!0))}destroy(){iy.forEach(e=>this.listen(e,!1))}enableEventType(e,t){switch(e){case"pointermove":this.enableMoveEvent!==t&&(this.enableMoveEvent=t,this.listen("mousedown",t),this.listen("mousemove",t),this.listen("mouseup",t));break;case"pointerover":this.enableOverEvent!==t&&(this.enableOverEvent=t,this.listen("mouseover",t));break;case"pointerout":this.enableOutEvent!==t&&(this.enableOutEvent=t,this.listen("mouseout",t));break;case"pointerenter":this.enableEnterEvent!==t&&(this.enableEnterEvent=t,this.listen("mouseenter",t));break;case"pointerleave":this.enableLeaveEvent!==t&&(this.enableLeaveEvent=t,this.listen("mouseleave",t))}}handleOverEvent(e){this.enableOverEvent&&"mouseover"===e.type&&this._emit("pointerover",e)}handleOutEvent(e){this.enableOutEvent&&"mouseout"===e.type&&this._emit("pointerout",e)}handleEnterEvent(e){this.enableEnterEvent&&"mouseenter"===e.type&&this._emit("pointerenter",e)}handleLeaveEvent(e){this.enableLeaveEvent&&"mouseleave"===e.type&&this._emit("pointerleave",e)}handleMoveEvent(e){if(this.enableMoveEvent)switch(e.type){case"mousedown":e.button>=0&&(this.pressed=!0);break;case"mousemove":0===e.buttons&&(this.pressed=!1),this.pressed||this._emit("pointermove",e);break;case"mouseup":this.pressed=!1}}_emit(e,t){this.callback({type:e,center:{x:t.clientX,y:t.clientY},srcEvent:t,pointerType:"mouse",target:t.target})}}let ib=["keydown","keyup"];class iw extends id{constructor(e,t,i){super(e,t,{enable:!0,tabIndex:0,...i}),this.handleEvent=e=>{let t=e.target||e.srcElement;("INPUT"!==t.tagName||"text"!==t.type)&&"TEXTAREA"!==t.tagName&&(this.enableDownEvent&&"keydown"===e.type&&this.callback({type:"keydown",srcEvent:e,key:e.key,target:e.target}),this.enableUpEvent&&"keyup"===e.type&&this.callback({type:"keyup",srcEvent:e,key:e.key,target:e.target}))};let{enable:n=!1}=this.options;this.enableDownEvent=n,this.enableUpEvent=n,e.tabIndex=this.options.tabIndex,e.style.outline="none",n&&ib.forEach(e=>this.listen(e,!0))}destroy(){ib.forEach(e=>this.listen(e,!1))}enableEventType(e,t){"keydown"===e&&this.enableDownEvent!==t&&(this.enableDownEvent=t,this.listen(e,t)),"keyup"===e&&this.enableUpEvent!==t&&(this.enableUpEvent=t,this.listen(e,t))}}class iP extends id{constructor(e,t,i){i.enable=i.enable??!1,super(e,t,i),this.handleEvent=e=>{this.options.enable&&this.callback({type:"contextmenu",center:{x:e.clientX,y:e.clientY},srcEvent:e,pointerType:"mouse",target:e.target})},i.enable&&this.listen("contextmenu",!0)}destroy(){this.listen("contextmenu",!1)}enableEventType(e,t){"contextmenu"===e&&this.options.enable!==t&&(this.options.enable=t,this.listen("contextmenu",t))}}let iC={pointerdown:1,pointermove:2,pointerup:4,mousedown:1,mousemove:2,mouseup:4},iS={srcElement:"root",priority:0};class iE{constructor(e,t){this.handleEvent=e=>{if(this.isEmpty())return;let t=this._normalizeEvent(e),i=e.srcEvent.target;for(;i&&i!==t.rootElement;){if(this._emit(t,i),t.handled)return;i=i.parentNode}this._emit(t,"root")},this.eventManager=e,this.recognizerName=t,this.handlers=[],this.handlersByElement=new Map,this._active=!1}isEmpty(){return!this._active}add(e,t,i,n=!1,r=!1){let{handlers:s,handlersByElement:o}=this,a={...iS,...i},l=o.get(a.srcElement);l||(l=[],o.set(a.srcElement,l));let c={type:e,handler:t,srcElement:a.srcElement,priority:a.priority};n&&(c.once=!0),r&&(c.passive=!0),s.push(c),this._active=this._active||!c.passive;let d=l.length-1;for(;d>=0&&!(l[d].priority>=c.priority);)d--;l.splice(d+1,0,c)}remove(e,t){let{handlers:i,handlersByElement:n}=this;for(let r=i.length-1;r>=0;r--){let s=i[r];if(s.type===e&&s.handler===t){i.splice(r,1);let e=n.get(s.srcElement);e.splice(e.indexOf(s),1),0===e.length&&n.delete(s.srcElement)}}this._active=i.some(e=>!e.passive)}_emit(e,t){let i=this.handlersByElement.get(t);if(i){let t=!1,n=()=>{e.handled=!0},r=()=>{e.handled=!0,t=!0},s=[];for(let o=0;o<i.length;o++){let{type:a,handler:l,once:c}=i[o];if(l({...e,type:a,stopPropagation:n,stopImmediatePropagation:r}),c&&s.push(i[o]),t)break}for(let e=0;e<s.length;e++){let{type:t,handler:i}=s[e];this.remove(t,i)}}}_normalizeEvent(e){let t=this.eventManager.getElement();return{...e,...function(e){let t=iC[e.srcEvent.type];if(!t)return null;let{buttons:i,button:n}=e.srcEvent,r=!1,s=!1,o=!1;return 2===t?(r=!!(1&i),s=!!(4&i),o=!!(2&i)):(r=0===n,s=1===n,o=2===n),{leftButton:r,middleButton:s,rightButton:o}}(e),...function(e,t){let i=e.center;if(!i)return null;let n=t.getBoundingClientRect(),r=n.width/t.offsetWidth||1,s=n.height/t.offsetHeight||1,o={x:(i.x-n.left-t.clientLeft)/r,y:(i.y-n.top-t.clientTop)/s};return{center:i,offsetCenter:o}}(e,t),preventDefault:()=>{e.srcEvent.preventDefault()},stopImmediatePropagation:null,stopPropagation:null,handled:!1,rootElement:t}}}class iM{constructor(e=null,t={}){if(this._onBasicInput=e=>{this.manager.emit(e.srcEvent.type,e)},this._onOtherEvent=e=>{this.manager.emit(e.type,e)},this.options={recognizers:[],events:{},touchAction:"compute",tabIndex:0,cssProps:{},...t},this.events=new Map,this.element=e,this.wheelSession=new im(e),!e)return;for(let t of(this.manager=new t7(e,this.options),this.options.recognizers)){let{recognizer:e,recognizeWith:i,requireFailure:n}=function(e){let t;if("recognizer"in e)return e;let i=Array.isArray(e)?[...e]:[e];return{recognizer:t="function"==typeof i[0]?new(i.shift())(i.shift()||{}):i.shift(),recognizeWith:"string"==typeof i[0]?[i[0]]:i[0],requireFailure:"string"==typeof i[1]?[i[1]]:i[1]}}(t);this.manager.add(e),i&&e.recognizeWith(i),n&&e.requireFailure(n)}this.manager.on("hammer.input",this._onBasicInput),this.wheelInput=new ip(e,this._onOtherEvent,{enable:!1,wheelSession:this.wheelSession}),this.moveInput=new ix(e,this._onOtherEvent,{enable:!1}),this.keyInput=new iw(e,this._onOtherEvent,{enable:!1,tabIndex:t.tabIndex}),this.contextmenuInput=new iP(e,this._onOtherEvent,{enable:!1}),this.on(this.options.events)}getElement(){return this.element}destroy(){this.element?(this.wheelInput.destroy(),this.wheelSession.destroy(),this.moveInput.destroy(),this.keyInput.destroy(),this.contextmenuInput.destroy(),this.manager.destroy()):this.wheelSession.destroy()}on(e,t,i){this._addEventHandler(e,t,i,!1)}once(e,t,i){this._addEventHandler(e,t,i,!0)}watch(e,t,i){this._addEventHandler(e,t,i,!1,!0)}off(e,t){this._removeEventHandler(e,t)}emit(e){this.manager?.emit(e.type,e)}_toggleRecognizer(e,t){let{manager:i}=this;if(!i)return;let n=i.get(e);n&&(n.set({enable:t,wheelSession:this.wheelSession}),i.touchAction.update()),this.wheelInput?.enableEventType(e,t),this.moveInput?.enableEventType(e,t),this.keyInput?.enableEventType(e,t),this.contextmenuInput?.enableEventType(e,t)}_addEventHandler(e,t,i,n,r){if("string"!=typeof e){for(let[s,o]of(i=t,Object.entries(e)))this._addEventHandler(s,o,i,n,r);return}let{manager:s,events:o}=this;if(!s)return;let a=o.get(e);!a&&(a=new iE(this,this._getRecognizerName(e)||e),o.set(e,a),s&&s.on(e,a.handleEvent)),a.add(e,t,i,n,r),a.isEmpty()||this._toggleRecognizer(a.recognizerName,!0)}_removeEventHandler(e,t){if("string"!=typeof e){for(let[t,i]of Object.entries(e))this._removeEventHandler(t,i);return}let{events:i}=this,n=i.get(e);if(n&&(n.remove(e,t),n.isEmpty())){let{recognizerName:e}=n,t=!1;for(let n of i.values())if(n.recognizerName===e&&!n.isEmpty()){t=!0;break}t||this._toggleRecognizer(e,!1)}}_getRecognizerName(e){return this.manager.recognizers.find(t=>t.getEventNames().includes(e))?.options.event}}let iL={DEFAULT:"default",LNGLAT:"lnglat",METER_OFFSETS:"meter-offsets",LNGLAT_OFFSETS:"lnglat-offsets",CARTESIAN:"cartesian"};Object.defineProperty(iL,"IDENTITY",{get:()=>(tD.deprecated("COORDINATE_SYSTEM.IDENTITY","COORDINATE_SYSTEM.CARTESIAN")(),iL.CARTESIAN)});let ik={WEB_MERCATOR:1,GLOBE:2,WEB_MERCATOR_AUTO_OFFSET:4,IDENTITY:0},iA={common:0,meters:1,pixels:2},ij={click:"onClick",dblclick:"onClick",panstart:"onDragStart",panmove:"onDrag",panend:"onDragEnd"},iT={multipan:[il,{threshold:10,pointers:2,trackpad:!0}],pinch:[class extends io{constructor(e={}){super({enable:!0,event:"pinch",threshold:0,pointers:2,trackpad:!1,coherent:[],...e}),this.trackpadGesture=!1}getTouchAction(){return[tF]}getEventNames(){return ic.map(e=>this.options.event+e)}attrTest(e){let t=!!this.options.coherent?.length,i=!!(this.state&y.Began),n=!(t&&e.eventType&(v.End|v.Cancel));return super.attrTest(e)&&(i||n&&(t?this.coherentTest(e):Math.abs(e.scale-1)>this.options.threshold))}emit(e){if(1!==e.scale){let t=e.scale<1?"in":"out";e.additionalEvent=this.options.event+t}super.emit(e)}handleTrackpadEvent(e){e.isFirst&&(this.trackpadGesture=e.srcEvent.ctrlKey,!this.trackpadGesture&&this.state&(y.Recognized|y.Cancelled|y.Failed)&&(this.state=y.Possible)),this.trackpadGesture&&(this.recognize(this.getTrackpadInput(e,{deltaX:0,deltaY:0,velocity:0,velocityX:0,velocityY:0,overallVelocity:0,overallVelocityX:0,overallVelocityY:0,scale:Math.exp(-e.deltaY/100)})),e.isFinal&&(this.trackpadGesture=!1))}},{trackpad:!0},null,["multipan"]],pan:[il,{threshold:1},["pinch"],["multipan"]],dblclick:[is,{event:"dblclick",taps:2,enable:!1}],dblclickdrag:[class extends it{constructor(e={}){super({enable:!0,event:"doubleclickdrag",pointers:1,interval:500,time:350,threshold:28,dragThreshold:1,pixelsPerScale:120,...e}),this._tapStart=null,this._lastTap=null,this._drag=null,this._emittedStart=!1}getTouchAction(){return[tB]}getEventNames(){return ir.map(e=>this.options.event+e)}process(e){let{options:t}=this;return e.pointers.length!==t.pointers?(this.reset(),y.Failed):e.eventType&v.Start?this._handleStart(e):e.eventType&v.Move?this._handleMove(e):e.eventType&v.Cancel?this._handleEnd(e,!0):e.eventType&v.End?this._handleEnd(e,!1):y.Failed}reset(){this._tapStart=null,this._lastTap=null,this._drag=null,this._emittedStart=!1}emit(e){if(e){if(this.state===y.Began){if(!this._drag?.active||this._emittedStart)return;this._emittedStart=!0,this.manager.emit(`${this.options.event}start`,e),this.manager.emit(this.options.event,e);return}if(this.state===y.Changed){if(!this._emittedStart)return;this.manager.emit(`${this.options.event}move`,e),this.manager.emit(this.options.event,e);return}if(this.state===y.Ended){if(!this._emittedStart)return;this.manager.emit(this.options.event,e),this.manager.emit(`${this.options.event}end`,e),this._emittedStart=!1;return}if(this.state===y.Cancelled){if(!this._emittedStart)return;this.manager.emit(this.options.event,e),this.manager.emit(`${this.options.event}cancel`,e),this._emittedStart=!1}}}_handleStart(e){let t=this._getPointerId(e);return this._lastTap&&this._isTapMatch(e,this._lastTap)?(this._tapStart=null,this._lastTap=null,this._drag={startCenter:e.center,pointerId:t,active:!1},this._emittedStart=!1,y.Began):(this._tapStart={center:e.center,timeStamp:e.timeStamp,pointerId:t},this._lastTap=null,this._drag=null,this._emittedStart=!1,y.Failed)}_handleMove(e){if(!this._drag||!this._isSamePointer(e,this._drag.pointerId))return y.Failed;let t=this._drag.startCenter.y-e.center.y;return!this._drag.active&&Math.abs(t)<this.options.dragThreshold?y.Began:(this._drag.active=!0,e.scale=Math.pow(2,t/this.options.pixelsPerScale),this._emittedStart?y.Changed:y.Began)}_handleEnd(e,t){if(this._drag&&this._isSamePointer(e,this._drag.pointerId)){let{active:i,startCenter:n}=this._drag;if(this._drag=null,this._tapStart=null,this._lastTap=null,!i)return this._emittedStart=!1,y.Failed;let r=n.y-e.center.y;return e.scale=Math.pow(2,r/this.options.pixelsPerScale),t?y.Cancelled:y.Ended}return this._tapStart&&this._isSamePointer(e,this._tapStart.pointerId)?(this._isValidTap(e)?this._lastTap={center:e.center,timeStamp:e.timeStamp,pointerId:this._tapStart.pointerId}:this._lastTap=null,this._tapStart=null):t&&this.reset(),y.Failed}_isTapMatch(e,t){return e.timeStamp-t.timeStamp<=this.options.interval&&tX(e.center,t.center)<=this.options.threshold}_isValidTap(e){return e.deltaTime<=this.options.time&&e.distance<=this.options.threshold}_getPointerId(e){return"pointerId"in e.srcEvent?e.srcEvent.pointerId:null}_isSamePointer(e,t){return null===t||this._getPointerId(e)===t}},{event:"dblclickdrag",enable:!1},["dblclick"],null],click:[is,{event:"click"},["dblclickdrag"],["dblclick","dblclickdrag"]]};function iO(e){let t,i={};return n=>{for(let r in n)if(!function(e,t){if(e===t)return!0;if(Array.isArray(e)){let i=e.length;if(!t||t.length!==i)return!1;for(let n=0;n<i;n++)if(e[n]!==t[n])return!1;return!0}return!1}(n[r],i[r])){t=e(n),i=n;break}return t}}let iI=[0,0,0,0],iR=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0],iz=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],iN=[0,0,0],iD=[0,0,0],iB={default:-1,cartesian:0,lnglat:1,"meter-offsets":2,"lnglat-offsets":3};function iF(e){let t=iB[e];if(void 0===t)throw Error(`Invalid coordinateSystem: ${e}`);return t}let iU=iO(function({viewport:e,devicePixelRatio:t,coordinateSystem:i,coordinateOrigin:n}){let{projectionCenter:r,viewProjectionMatrix:s,originCommon:o,cameraPosCommon:a,shaderCoordinateOrigin:l,geospatialOrigin:c}=function(e,t,i){let{viewMatrixUncentered:n,projectionMatrix:r}=e,{viewMatrix:s,viewProjectionMatrix:o}=e,a=iI,l=iI,c=e.cameraPosition,{geospatialOrigin:d,shaderCoordinateOrigin:h,offsetMode:u}=iV(e,t,i);return u&&(l=e.projectPosition(d||h),c=[c[0]-l[0],c[1]-l[1],c[2]-l[2]],l[3]=1,a=tz.transformMat4([],l,o),s=n||s,o=tE.multiply([],r,s),o=tE.multiply([],o,iR)),{viewMatrix:s,viewProjectionMatrix:o,projectionCenter:a,originCommon:l,cameraPosCommon:c,shaderCoordinateOrigin:h,geospatialOrigin:d}}(e,i,n),d=e.getDistanceScales(),h=[e.width*t,e.height*t],u=tz.transformMat4([],[0,0,-e.focalDistance,1],e.projectionMatrix)[3]||1,p={coordinateSystem:iF(i),projectionMode:e.projectionMode,coordinateOrigin:l,commonOrigin:o.slice(0,3),center:r,pseudoMeters:!!e._pseudoMeters,viewportSize:h,devicePixelRatio:t,focalDistance:u,commonUnitsPerMeter:d.unitsPerMeter,commonUnitsPerWorldUnit:d.unitsPerMeter,commonUnitsPerWorldUnit2:iN,scale:e.scale,wrapLongitude:!1,viewProjectionMatrix:s,modelMatrix:iz,cameraPosition:a};if(c){let t=e.getDistanceScales(c);switch(i){case"meter-offsets":p.commonUnitsPerWorldUnit=t.unitsPerMeter,p.commonUnitsPerWorldUnit2=t.unitsPerMeter2;break;case"lnglat":case"lnglat-offsets":e._pseudoMeters||(p.commonUnitsPerMeter=t.unitsPerMeter),p.commonUnitsPerWorldUnit=t.unitsPerDegree,p.commonUnitsPerWorldUnit2=t.unitsPerDegree2;break;case"cartesian":p.commonUnitsPerWorldUnit=[1,1,t.unitsPerMeter[2]],p.commonUnitsPerWorldUnit2=[0,0,t.unitsPerMeter2[2]]}}if(e.projectionMode===ik.GLOBE&&"meter-offsets"===i){let e=n[0]*Math.PI/180,t=n[1]*Math.PI/180,i=Math.cos(t),r=((n[2]||0)/6370972+1)*256;p.commonOrigin=[Math.sin(e)*i*r,-Math.cos(e)*i*r,Math.sin(t)*r]}return p});function iV(e,t,i=iD){let n;i.length<3&&(i=[i[0],i[1],0]);let r=i,s=!0;switch(n="lnglat-offsets"===t||"meter-offsets"===t?i:e.isGeospatial?[Math.fround(e.longitude),Math.fround(e.latitude),0]:null,e.projectionMode){case ik.WEB_MERCATOR:"lnglat"===t?(n=[0,0,0],s=!1):"cartesian"===t&&(s=!1,n=e.unprojectPosition([Math.fround(e.center[0]),Math.fround(e.center[1]),0]));break;case ik.WEB_MERCATOR_AUTO_OFFSET:"lnglat"===t?r=n:"cartesian"===t&&(r=[Math.fround(e.center[0]),Math.fround(e.center[1]),0],n=e.unprojectPosition(r),r[0]-=i[0],r[1]-=i[1],r[2]-=i[2]);break;case ik.IDENTITY:(r=e.position.map(Math.fround))[2]=r[2]||0;break;case ik.GLOBE:s=!1,n=null;break;default:s=!1}return{geospatialOrigin:n,shaderCoordinateOrigin:r,offsetMode:s}}let iW=["default","lnglat","meter-offsets","lnglat-offsets","cartesian"].map(e=>`const COORDINATE_SYSTEM_${e.toUpperCase().replaceAll("-","_")}: i32 = ${iF(e)};`).join(""),iG=Object.keys(ik).map(e=>`const PROJECTION_MODE_${e}: i32 = ${ik[e]};`).join(""),i$=Object.keys(iA).map(e=>`const UNIT_${e.toUpperCase()}: i32 = ${iA[e]};`).join(""),iH=`\
${iW}
${iG}
${i$}

const TILE_SIZE: f32 = 512.0;
const PI: f32 = 3.1415926536;
const WORLD_SCALE: f32 = TILE_SIZE / (PI * 2.0);
const ZERO_64_LOW: vec3<f32> = vec3<f32>(0.0, 0.0, 0.0);
const EARTH_RADIUS: f32 = 6370972.0; // meters
const GLOBE_RADIUS: f32 = 256.0;

// -----------------------------------------------------------------------------
// Uniform block (converted from GLSL uniform block)
// -----------------------------------------------------------------------------
struct ProjectUniforms {
  wrapLongitude: i32,
  coordinateSystem: i32,
  commonUnitsPerMeter: vec3<f32>,
  projectionMode: i32,
  scale: f32,
  commonUnitsPerWorldUnit: vec3<f32>,
  commonUnitsPerWorldUnit2: vec3<f32>,
  center: vec4<f32>,
  modelMatrix: mat4x4<f32>,
  viewProjectionMatrix: mat4x4<f32>,
  viewportSize: vec2<f32>,
  devicePixelRatio: f32,
  focalDistance: f32,
  cameraPosition: vec3<f32>,
  coordinateOrigin: vec3<f32>,
  commonOrigin: vec3<f32>,
  pseudoMeters: i32,
};

@group(0) @binding(auto)
var<uniform> project: ProjectUniforms;

// -----------------------------------------------------------------------------
// Geometry data shared across the project helpers.
// The active layer shader is responsible for populating this private module
// state before calling the project functions below.
// -----------------------------------------------------------------------------

// Structure to carry additional geometry data used by deck.gl filters.
struct Geometry {
  worldPosition: vec3<f32>,
  worldPositionAlt: vec3<f32>,
  position: vec4<f32>,
  normal: vec3<f32>,
  uv: vec2<f32>,
  pickingColor: vec3<f32>,
};

var<private> geometry: Geometry;
`,iq=`\
${iH}

// -----------------------------------------------------------------------------
// Functions
// -----------------------------------------------------------------------------

// Returns an adjustment factor for commonUnitsPerMeter
fn _project_size_at_latitude(lat: f32) -> f32 {
  let y = clamp(lat, -89.9, 89.9);
  return 1.0 / cos(radians(y));
}

// Overloaded version: scales a value in meters at a given latitude.
fn _project_size_at_latitude_m(meters: f32, lat: f32) -> f32 {
  return meters * project.commonUnitsPerMeter.z * _project_size_at_latitude(lat);
}

// Computes a non-linear scale factor based on geometry.
// (Note: This function relies on "geometry" being provided.)
fn project_size() -> f32 {
  if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR &&
      project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT &&
      project.pseudoMeters == 0) {
    if (geometry.position.w == 0.0) {
      return _project_size_at_latitude(geometry.worldPosition.y);
    }
    let y: f32 = geometry.position.y / TILE_SIZE * 2.0 - 1.0;
    let y2 = y * y;
    let y4 = y2 * y2;
    let y6 = y4 * y2;
    return 1.0 + 4.9348 * y2 + 4.0587 * y4 + 1.5642 * y6;
  }
  return 1.0;
}

// Overloads to scale offsets (meters to world units)
fn project_size_float(meters: f32) -> f32 {
  return meters * project.commonUnitsPerMeter.z * project_size();
}

fn project_size_vec2(meters: vec2<f32>) -> vec2<f32> {
  return meters * project.commonUnitsPerMeter.xy * project_size();
}

fn project_size_vec3(meters: vec3<f32>) -> vec3<f32> {
  return meters * project.commonUnitsPerMeter * project_size();
}

fn project_size_vec4(meters: vec4<f32>) -> vec4<f32> {
  return vec4<f32>(meters.xyz * project.commonUnitsPerMeter, meters.w);
}

// Returns a rotation matrix aligning the z‑axis with the given up vector.
fn project_get_orientation_matrix(up: vec3<f32>) -> mat3x3<f32> {
  let uz = normalize(up);
  let ux = select(
    vec3<f32>(1.0, 0.0, 0.0),
    normalize(vec3<f32>(uz.y, -uz.x, 0.0)),
    abs(uz.z) == 1.0
  );
  let uy = cross(uz, ux);
  return mat3x3<f32>(ux, uy, uz);
}

// Since WGSL does not support "out" parameters, we return a struct.
struct RotationResult {
  needsRotation: bool,
  transform: mat3x3<f32>,
};

fn project_needs_rotation(commonPosition: vec3<f32>) -> RotationResult {
  if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    return RotationResult(true, project_get_orientation_matrix(commonPosition));
  } else {
    return RotationResult(false, mat3x3<f32>());  // identity alternative if needed
  };
}

// Projects a normal vector from the current coordinate system to world space.
fn project_normal(vector: vec3<f32>) -> vec3<f32> {
  let normal_modelspace = project.modelMatrix * vec4<f32>(vector, 0.0);
  var n = normalize(normal_modelspace.xyz * project.commonUnitsPerMeter);
  let rotResult = project_needs_rotation(geometry.position.xyz);
  if (rotResult.needsRotation) {
    n = rotResult.transform * n;
  }
  return n;
}

// Applies a scale offset based on y-offset (dy)
fn project_offset_(offset: vec4<f32>) -> vec4<f32> {
  let dy: f32 = offset.y;
  let commonUnitsPerWorldUnit = project.commonUnitsPerWorldUnit + project.commonUnitsPerWorldUnit2 * dy;
  return vec4<f32>(offset.xyz * commonUnitsPerWorldUnit, offset.w);
}

// Projects lng/lat coordinates to a unit tile [0,1]
fn project_mercator_(lnglat: vec2<f32>) -> vec2<f32> {
  var x = lnglat.x;
  if (project.wrapLongitude != 0) {
    x = ((x + 180.0) % 360.0) - 180.0;
  }
  let y = clamp(lnglat.y, -89.9, 89.9);
  return vec2<f32>(
    radians(x) + PI,
    PI + log(tan_fp32(PI * 0.25 + radians(y) * 0.5))
  ) * WORLD_SCALE;
}

// Projects lng/lat/z coordinates for a globe projection.
fn project_globe_(lnglatz: vec3<f32>) -> vec3<f32> {
  let lambda = radians(lnglatz.x);
  let phi = radians(lnglatz.y);
  let cosPhi = cos(phi);
  let D = (lnglatz.z / EARTH_RADIUS + 1.0) * GLOBE_RADIUS;
  return vec3<f32>(
    sin(lambda) * cosPhi,
    -cos(lambda) * cosPhi,
    sin(phi)
  ) * D;
}

// Mercator y of project_mercator_'s latitude clamp: log(tan(PI / 4 + radians(89.9) / 2))
const MAX_MERCATOR_Y: f32 = 7.0439589847;

// Inverse of project_globe_ followed by project_mercator_, without forming lat/lng:
// Mercator y = atanh(sin(lat)) = log((D + |z|) / |xy|), which stays accurate near the poles
fn project_globe_to_mercator_(spherePos: vec3<f32>) -> vec2<f32> {
  let D = length(spherePos);
  let h = max(length(spherePos.xy), 1e-20);
  let y = sign(spherePos.z) * min(log((D + abs(spherePos.z)) / h), MAX_MERCATOR_Y);
  let x = atan2(spherePos.x, -spherePos.y);
  return (vec2<f32>(x, y) + PI) * WORLD_SCALE;
}

// Flat common space (Mercator or cartesian) of a common position; identity except under GLOBE.
// WGSL has no function overloading: pass position.xyz for a vec4. See project.glsl.ts.
fn project_common_position_to_flat(commonPosition: vec3<f32>) -> vec2<f32> {
  if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    return project_globe_to_mercator_(commonPosition);
  }
  return commonPosition.xy;
}

// World copy of a flat x nearest to referenceX
fn project_wrap_flat_x_(x: f32, referenceX: f32) -> f32 {
  return x - TILE_SIZE * floor((x - referenceX) / TILE_SIZE + 0.5);
}

// Flat position in the world copy nearest to referenceX (e.g. a bounds centre); geospatial only
fn project_common_position_to_flat_wrapped(commonPosition: vec3<f32>, referenceX: f32) -> vec2<f32> {
  var flatPosition = project_common_position_to_flat(commonPosition);
  if (project.projectionMode != PROJECTION_MODE_IDENTITY) {
    flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
  }
  return flatPosition;
}

// Flat position continuous across the antimeridian under GLOBE (seam moved opposite referenceX,
// e.g. the camera); identity for flat modes. For periodic patterns.
fn project_common_position_to_flat_continuous(commonPosition: vec3<f32>, referenceX: f32) -> vec2<f32> {
  var flatPosition = project_common_position_to_flat(commonPosition);
  if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
  }
  return flatPosition;
}

// Projects positions (with an optional 64-bit low part) from the input
// coordinate system to the common space.
fn project_position_vec4_f64(position: vec4<f32>, position64Low: vec3<f32>) -> vec4<f32> {
  var position_world = project.modelMatrix * position;

  // Work around for a Mac+NVIDIA bug:
  if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR) {
    if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
      return vec4<f32>(
        project_mercator_(position_world.xy),
        _project_size_at_latitude_m(position_world.z, position_world.y),
        position_world.w
      );
    }
    if (project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN) {
      position_world = vec4f(position_world.xyz + project.coordinateOrigin, position_world.w);
    }
  }
  if (project.projectionMode == PROJECTION_MODE_GLOBE) {
    if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
      return vec4<f32>(
        project_globe_(position_world.xyz),
        position_world.w
      );
    }
    if (project.coordinateSystem == COORDINATE_SYSTEM_METER_OFFSETS) {
      let enuMatrix = project_get_orientation_matrix(project.commonOrigin);
      let metersToCommon = GLOBE_RADIUS / EARTH_RADIUS;
      let offsetCommon = (enuMatrix * vec3<f32>(-position_world.x, -position_world.y, position_world.z)) * metersToCommon;
      return vec4<f32>(project.commonOrigin + offsetCommon, position_world.w);
    }
  }
  if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET) {
    if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
      if (abs(position_world.y - project.coordinateOrigin.y) > 0.25) {
        return vec4<f32>(
          project_mercator_(position_world.xy) - project.commonOrigin.xy,
          project_size_float(position_world.z),
          position_world.w
        );
      }
    }
  }
  if (project.projectionMode == PROJECTION_MODE_IDENTITY ||
      (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET &&
       (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
        project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN))) {
    position_world = vec4f(position_world.xyz - project.coordinateOrigin, position_world.w);
  }

  return project_offset_(position_world) +
         project_offset_(project.modelMatrix * vec4<f32>(position64Low, 0.0));
}

// Overloaded versions for different input types.
fn project_position_vec4_f32(position: vec4<f32>) -> vec4<f32> {
  return project_position_vec4_f64(position, ZERO_64_LOW);
}

fn project_position_vec3_f64(position: vec3<f32>, position64Low: vec3<f32>) -> vec3<f32> {
  let projected_position = project_position_vec4_f64(vec4<f32>(position, 1.0), position64Low);
  return projected_position.xyz;
}

fn project_position_vec3_f32(position: vec3<f32>) -> vec3<f32> {
  let projected_position = project_position_vec4_f64(vec4<f32>(position, 1.0), ZERO_64_LOW);
  return projected_position.xyz;
}

fn project_position_vec2_f32(position: vec2<f32>) -> vec2<f32> {
  let projected_position = project_position_vec4_f64(vec4<f32>(position, 0.0, 1.0), ZERO_64_LOW);
  return projected_position.xy;
}

// Transforms a common space position to clip space.
fn project_common_position_to_clipspace_with_projection(position: vec4<f32>, viewProjectionMatrix: mat4x4<f32>, center: vec4<f32>) -> vec4<f32> {
  var clipPosition = viewProjectionMatrix * position + center;
  // deck.gl projection matrices use WebGL's [-w, w] depth range; WebGPU clips z to [0, w].
  clipPosition.z = (clipPosition.z + clipPosition.w) * 0.5;
  return clipPosition;
}

// Uses the project viewProjectionMatrix and center.
fn project_common_position_to_clipspace(position: vec4<f32>) -> vec4<f32> {
  return project_common_position_to_clipspace_with_projection(position, project.viewProjectionMatrix, project.center);
}

// Returns a clip space offset corresponding to a given number of screen pixels.
fn project_pixel_size_to_clipspace(pixels: vec2<f32>) -> vec2<f32> {
  let offset = pixels / project.viewportSize * project.devicePixelRatio * 2.0;
  return offset * project.focalDistance;
}

fn project_meter_size_to_pixel(meters: f32) -> f32 {
  return project_size_float(meters) * project.scale;
}

fn project_unit_size_to_pixel(size: f32, unit: i32) -> f32 {
  if (unit == UNIT_METERS) {
    return project_meter_size_to_pixel(size);
  } else if (unit == UNIT_COMMON) {
    return size * project.scale;
  }
  // UNIT_PIXELS: no scaling applied.
  return size;
}

fn project_pixel_size_float(pixels: f32) -> f32 {
  return pixels / project.scale;
}

fn project_pixel_size_vec2(pixels: vec2<f32>) -> vec2<f32> {
  return pixels / project.scale;
}

// True when the globe hides commonPosition from the camera: the segment from the camera to the
// position passes through the sphere. Exact at any altitude. Always false for flat projections.
fn project_globe_is_occluded(commonPosition: vec3<f32>) -> bool {
  if (project.projectionMode != PROJECTION_MODE_GLOBE) {
    return false;
  }
  let eye = project.cameraPosition;
  let ray = commonPosition - eye;
  let rayLength2 = dot(ray, ray);
  if (rayLength2 == 0.0) {
    return false;
  }
  let t = clamp(-dot(eye, ray) / rayLength2, 0.0, 1.0);
  let closest = eye + ray * t;
  return t < 1.0 && dot(closest, closest) < GLOBE_RADIUS * GLOBE_RADIUS;
}

// Distance from eye along the unit direction to the first globe surface point, or fallback
fn project_globe_ray_distance_(eye: vec3<f32>, direction: vec3<f32>, fallback: f32) -> f32 {
  let b = dot(eye, direction);
  let discriminant = b * b - dot(eye, eye) + GLOBE_RADIUS * GLOBE_RADIUS;
  if (discriminant < 0.0) {
    return fallback;
  }
  let distance = -b - sqrt(discriminant);
  return select(fallback, distance, distance > 0.0);
}

// Screen-space radius, in pixels, that a billboard is assumed to cover around its anchor
const GLOBE_BILLBOARD_FOOTPRINT_PIXELS: f32 = 64.0;

// Clip-space position for a billboard anchored at commonPosition. Under GLOBE the billboard is
// moved toward the camera by the amount the globe surface rises within its footprint, so the
// curve of the globe does not clip a sprite whose anchor is visible. The shift is zero where the
// surface faces the camera and grows with the grazing angle, about 1.8 km at zoom 12 with pitch
// 60, so other 3D geometry that is in front of the anchor by less than the shift no longer hides
// the sprite. Pair with project_globe_is_occluded. Identity for flat projections.
fn project_globe_billboard_clipspace(clipPosition: vec4<f32>, commonPosition: vec3<f32>) -> vec4<f32> {
  if (project.projectionMode != PROJECTION_MODE_GLOBE) {
    return clipPosition;
  }
  let eye = project.cameraPosition;
  let ray = commonPosition - eye;
  let anchorDistance = length(ray);
  if (anchorDistance == 0.0) {
    return clipPosition;
  }
  let direction = ray / anchorDistance;
  // On screen, the surface is nearest toward the point of the globe below the camera
  let inward = -eye - dot(-eye, direction) * direction;
  let inwardLength = length(inward);
  if (inwardLength == 0.0) {
    return clipPosition;
  }
  // Ray through the inward edge of the footprint
  let footprint = project_pixel_size_float(GLOBE_BILLBOARD_FOOTPRINT_PIXELS);
  let edgeDirection = normalize(ray + inward / inwardLength * footprint);
  let surfaceDistance = project_globe_ray_distance_(eye, direction, anchorDistance);
  let edgeDistance = project_globe_ray_distance_(eye, edgeDirection, surfaceDistance);
  let shift = surfaceDistance - edgeDistance;
  if (shift <= 0.0) {
    return clipPosition;
  }
  let shiftedClip = project_common_position_to_clipspace(vec4<f32>(commonPosition - direction * shift, 1.0));
  return vec4<f32>(clipPosition.xy, shiftedClip.z / shiftedClip.w * clipPosition.w, clipPosition.w);
}
`,iY=["default","lnglat","meter-offsets","lnglat-offsets","cartesian"].map(e=>`const int COORDINATE_SYSTEM_${e.toUpperCase().replaceAll("-","_")} = ${iF(e)};`).join(""),iZ=Object.keys(ik).map(e=>`const int PROJECTION_MODE_${e} = ${ik[e]};`).join(""),iX=Object.keys(iA).map(e=>`const int UNIT_${e.toUpperCase()} = ${iA[e]};`).join(""),iK=`\
${iY}
${iZ}
${iX}
layout(std140) uniform projectUniforms {
bool wrapLongitude;
int coordinateSystem;
vec3 commonUnitsPerMeter;
int projectionMode;
float scale;
vec3 commonUnitsPerWorldUnit;
vec3 commonUnitsPerWorldUnit2;
vec4 center;
mat4 modelMatrix;
mat4 viewProjectionMatrix;
vec2 viewportSize;
float devicePixelRatio;
float focalDistance;
vec3 cameraPosition;
vec3 coordinateOrigin;
vec3 commonOrigin;
bool pseudoMeters;
} project;
const float TILE_SIZE = 512.0;
const float PI = 3.1415926536;
const float WORLD_SCALE = TILE_SIZE / (PI * 2.0);
const vec3 ZERO_64_LOW = vec3(0.0);
const float EARTH_RADIUS = 6370972.0;
const float GLOBE_RADIUS = 256.0;
float project_size_at_latitude(float lat) {
float y = clamp(lat, -89.9, 89.9);
return 1.0 / cos(radians(y));
}
float project_size() {
if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR &&
project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT &&
project.pseudoMeters == false) {
if (geometry.position.w == 0.0) {
return project_size_at_latitude(geometry.worldPosition.y);
}
float y = geometry.position.y / TILE_SIZE * 2.0 - 1.0;
float y2 = y * y;
float y4 = y2 * y2;
float y6 = y4 * y2;
return 1.0 + 4.9348 * y2 + 4.0587 * y4 + 1.5642 * y6;
}
return 1.0;
}
float project_size_at_latitude(float meters, float lat) {
return meters * project.commonUnitsPerMeter.z * project_size_at_latitude(lat);
}
float project_size(float meters) {
return meters * project.commonUnitsPerMeter.z * project_size();
}
vec2 project_size(vec2 meters) {
return meters * project.commonUnitsPerMeter.xy * project_size();
}
vec3 project_size(vec3 meters) {
return meters * project.commonUnitsPerMeter * project_size();
}
vec4 project_size(vec4 meters) {
return vec4(meters.xyz * project.commonUnitsPerMeter, meters.w);
}
mat3 project_get_orientation_matrix(vec3 up) {
vec3 uz = normalize(up);
vec3 ux = abs(uz.z) == 1.0 ? vec3(1.0, 0.0, 0.0) : normalize(vec3(uz.y, -uz.x, 0));
vec3 uy = cross(uz, ux);
return mat3(ux, uy, uz);
}
bool project_needs_rotation(vec3 commonPosition, out mat3 transform) {
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
transform = project_get_orientation_matrix(commonPosition);
return true;
}
return false;
}
vec3 project_normal(vec3 vector) {
vec4 normal_modelspace = project.modelMatrix * vec4(vector, 0.0);
vec3 n = normalize(normal_modelspace.xyz * project.commonUnitsPerMeter);
mat3 rotation;
if (project_needs_rotation(geometry.position.xyz, rotation)) {
n = rotation * n;
}
return n;
}
vec4 project_offset_(vec4 offset) {
float dy = offset.y;
vec3 commonUnitsPerWorldUnit = project.commonUnitsPerWorldUnit + project.commonUnitsPerWorldUnit2 * dy;
return vec4(offset.xyz * commonUnitsPerWorldUnit, offset.w);
}
vec2 project_mercator_(vec2 lnglat) {
float x = lnglat.x;
if (project.wrapLongitude) {
x = mod(x + 180., 360.0) - 180.;
}
float y = clamp(lnglat.y, -89.9, 89.9);
return vec2(
radians(x) + PI,
PI + log(tan_fp32(PI * 0.25 + radians(y) * 0.5))
) * WORLD_SCALE;
}
vec3 project_globe_(vec3 lnglatz) {
float lambda = radians(lnglatz.x);
float phi = radians(lnglatz.y);
float cosPhi = cos(phi);
float D = (lnglatz.z / EARTH_RADIUS + 1.0) * GLOBE_RADIUS;
return vec3(
sin(lambda) * cosPhi,
-cos(lambda) * cosPhi,
sin(phi)
) * D;
}
const float MAX_MERCATOR_Y = 7.0439589847;
vec2 project_globe_to_mercator_(vec3 spherePos) {
float D = length(spherePos);
float h = max(length(spherePos.xy), 1e-20);
float y = sign(spherePos.z) * min(log((D + abs(spherePos.z)) / h), MAX_MERCATOR_Y);
float x = atan(spherePos.x, -spherePos.y);
return (vec2(x, y) + PI) * WORLD_SCALE;
}
vec2 project_common_position_to_flat(vec3 commonPosition) {
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
return project_globe_to_mercator_(commonPosition);
}
return commonPosition.xy;
}
vec2 project_common_position_to_flat(vec4 commonPosition) {
return project_common_position_to_flat(commonPosition.xyz);
}
float project_wrap_flat_x_(float x, float referenceX) {
return x - TILE_SIZE * floor((x - referenceX) / TILE_SIZE + 0.5);
}
vec2 project_common_position_to_flat_wrapped(vec3 commonPosition, float referenceX) {
vec2 flatPosition = project_common_position_to_flat(commonPosition);
if (project.projectionMode != PROJECTION_MODE_IDENTITY) {
flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
}
return flatPosition;
}
vec2 project_common_position_to_flat_wrapped(vec4 commonPosition, float referenceX) {
return project_common_position_to_flat_wrapped(commonPosition.xyz, referenceX);
}
vec2 project_common_position_to_flat_continuous(vec3 commonPosition, float referenceX) {
vec2 flatPosition = project_common_position_to_flat(commonPosition);
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
flatPosition.x = project_wrap_flat_x_(flatPosition.x, referenceX);
}
return flatPosition;
}
vec2 project_common_position_to_flat_continuous(vec4 commonPosition, float referenceX) {
return project_common_position_to_flat_continuous(commonPosition.xyz, referenceX);
}
vec4 project_position(vec4 position, vec3 position64Low) {
vec4 position_world = project.modelMatrix * position;
if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR) {
if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
return vec4(
project_mercator_(position_world.xy),
project_size_at_latitude(position_world.z, position_world.y),
position_world.w
);
}
if (project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN) {
position_world.xyz += project.coordinateOrigin;
}
}
if (project.projectionMode == PROJECTION_MODE_GLOBE) {
if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
return vec4(
project_globe_(position_world.xyz),
position_world.w
);
}
if (project.coordinateSystem == COORDINATE_SYSTEM_METER_OFFSETS) {
mat3 enuMatrix = project_get_orientation_matrix(project.commonOrigin);
float metersToCommon = GLOBE_RADIUS / EARTH_RADIUS;
vec3 offsetCommon = (enuMatrix * vec3(-position_world.xy, position_world.z)) * metersToCommon;
return vec4(project.commonOrigin + offsetCommon, position_world.w);
}
}
if (project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET) {
if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT) {
if (abs(position_world.y - project.coordinateOrigin.y) > 0.25) {
return vec4(
project_mercator_(position_world.xy) - project.commonOrigin.xy,
project_size(position_world.z),
position_world.w
);
}
}
}
if (project.projectionMode == PROJECTION_MODE_IDENTITY ||
(project.projectionMode == PROJECTION_MODE_WEB_MERCATOR_AUTO_OFFSET &&
(project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
project.coordinateSystem == COORDINATE_SYSTEM_CARTESIAN))) {
position_world.xyz -= project.coordinateOrigin;
}
return project_offset_(position_world) + project_offset_(project.modelMatrix * vec4(position64Low, 0.0));
}
vec4 project_position(vec4 position) {
return project_position(position, ZERO_64_LOW);
}
vec3 project_position(vec3 position, vec3 position64Low) {
vec4 projected_position = project_position(vec4(position, 1.0), position64Low);
return projected_position.xyz;
}
vec3 project_position(vec3 position) {
vec4 projected_position = project_position(vec4(position, 1.0), ZERO_64_LOW);
return projected_position.xyz;
}
vec2 project_position(vec2 position) {
vec4 projected_position = project_position(vec4(position, 0.0, 1.0), ZERO_64_LOW);
return projected_position.xy;
}
vec4 project_common_position_to_clipspace(vec4 position, mat4 viewProjectionMatrix, vec4 center) {
return viewProjectionMatrix * position + center;
}
vec4 project_common_position_to_clipspace(vec4 position) {
return project_common_position_to_clipspace(position, project.viewProjectionMatrix, project.center);
}
vec2 project_pixel_size_to_clipspace(vec2 pixels) {
vec2 offset = pixels / project.viewportSize * project.devicePixelRatio * 2.0;
return offset * project.focalDistance;
}
float project_size_to_pixel(float meters) {
return project_size(meters) * project.scale;
}
vec2 project_size_to_pixel(vec2 meters) {
return project_size(meters) * project.scale;
}
float project_size_to_pixel(float size, int unit) {
if (unit == UNIT_METERS) return project_size_to_pixel(size);
if (unit == UNIT_COMMON) return size * project.scale;
return size;
}
float project_pixel_size(float pixels) {
return pixels / project.scale;
}
vec2 project_pixel_size(vec2 pixels) {
return pixels / project.scale;
}
bool project_globe_is_occluded(vec3 commonPosition) {
if (project.projectionMode != PROJECTION_MODE_GLOBE) {
return false;
}
vec3 eye = project.cameraPosition;
vec3 ray = commonPosition - eye;
float rayLength2 = dot(ray, ray);
if (rayLength2 == 0.0) {
return false;
}
float t = clamp(-dot(eye, ray) / rayLength2, 0.0, 1.0);
vec3 closest = eye + ray * t;
return t < 1.0 && dot(closest, closest) < GLOBE_RADIUS * GLOBE_RADIUS;
}
float project_globe_ray_distance_(vec3 eye, vec3 direction, float fallback) {
float b = dot(eye, direction);
float discriminant = b * b - dot(eye, eye) + GLOBE_RADIUS * GLOBE_RADIUS;
if (discriminant < 0.0) {
return fallback;
}
float distance = -b - sqrt(discriminant);
return distance > 0.0 ? distance : fallback;
}
#define GLOBE_BILLBOARD_FOOTPRINT_PIXELS 64.0
vec4 project_globe_billboard_clipspace(vec4 clipPosition, vec3 commonPosition) {
if (project.projectionMode != PROJECTION_MODE_GLOBE) {
return clipPosition;
}
vec3 eye = project.cameraPosition;
vec3 ray = commonPosition - eye;
float anchorDistance = length(ray);
if (anchorDistance == 0.0) {
return clipPosition;
}
vec3 direction = ray / anchorDistance;
vec3 inward = -eye - dot(-eye, direction) * direction;
float inwardLength = length(inward);
if (inwardLength == 0.0) {
return clipPosition;
}
float footprint = project_pixel_size(GLOBE_BILLBOARD_FOOTPRINT_PIXELS);
vec3 edgeDirection = normalize(ray + inward / inwardLength * footprint);
float surfaceDistance = project_globe_ray_distance_(eye, direction, anchorDistance);
float edgeDistance = project_globe_ray_distance_(eye, edgeDirection, surfaceDistance);
float shift = surfaceDistance - edgeDistance;
if (shift <= 0.0) {
return clipPosition;
}
vec4 shiftedClip = project_common_position_to_clipspace(vec4(commonPosition - direction * shift, 1.0));
clipPosition.z = shiftedClip.z / shiftedClip.w * clipPosition.w;
return clipPosition;
}
`,iJ={},iQ={name:"project",dependencies:[tc.f,tl],source:iq,vs:iK,getUniforms:function(e=iJ){return"viewport"in e?function({viewport:e,devicePixelRatio:t=1,modelMatrix:i=null,coordinateSystem:n="default",coordinateOrigin:r=iD,autoWrapLongitude:s=!1}){"default"===n&&(n=e.isGeospatial?"lnglat":"cartesian");let o=iU({viewport:e,devicePixelRatio:t,coordinateSystem:n,coordinateOrigin:r});return o.wrapLongitude=s,o.modelMatrix=i||iz,o}(e):{}},uniformTypes:{wrapLongitude:"f32",coordinateSystem:"i32",commonUnitsPerMeter:"vec3<f32>",projectionMode:"i32",scale:"f32",commonUnitsPerWorldUnit:"vec3<f32>",commonUnitsPerWorldUnit2:"vec3<f32>",center:"vec4<f32>",modelMatrix:"mat4x4<f32>",viewProjectionMatrix:"mat4x4<f32>",viewportSize:"vec2<f32>",devicePixelRatio:"f32",focalDistance:"f32",cameraPosition:"vec3<f32>",coordinateOrigin:"vec3<f32>",commonOrigin:"vec3<f32>",pseudoMeters:"f32"}},i0={name:"project32",dependencies:[iQ],source:`\
// Define a structure to hold both the clip-space position and the common position.
struct ProjectResult {
  clipPosition: vec4<f32>,
  commonPosition: vec4<f32>,
};

// This function mimics the GLSL version with the 'out' parameter by returning both values.
fn project_position_to_clipspace_and_commonspace(
    position: vec3<f32>,
    position64Low: vec3<f32>,
    offset: vec3<f32>
) -> ProjectResult {
  // Compute the projected position.
  let projectedPosition: vec3<f32> = project_position_vec3_f64(position, position64Low);

  // Start with the provided offset.
  var finalOffset: vec3<f32> = offset;

  // Get whether a rotation is needed and the rotation matrix.
  let rotationResult = project_needs_rotation(projectedPosition);

  // If rotation is needed, update the offset.
  if (rotationResult.needsRotation) {
    finalOffset = rotationResult.transform * offset;
  }

  // Compute the common position.
  let commonPosition: vec4<f32> = vec4<f32>(projectedPosition + finalOffset, 1.0);

  // Convert to clip-space.
  let clipPosition: vec4<f32> = project_common_position_to_clipspace(commonPosition);

  return ProjectResult(clipPosition, commonPosition);
}

// A convenience overload that returns only the clip-space position.
fn project_position_to_clipspace(
    position: vec3<f32>,
    position64Low: vec3<f32>,
    offset: vec3<f32>
) -> vec4<f32> {
  return project_position_to_clipspace_and_commonspace(position, position64Low, offset).clipPosition;
}
`,vs:`\
vec4 project_position_to_clipspace(
  vec3 position, vec3 position64Low, vec3 offset, out vec4 commonPosition
) {
  vec3 projectedPosition = project_position(position, position64Low);
  mat3 rotation;
  if (project_needs_rotation(projectedPosition, rotation)) {
    // offset is specified as ENU
    // when in globe projection, rotate offset so that the ground alighs with the surface of the globe
    offset = rotation * offset;
  }
  commonPosition = vec4(projectedPosition + offset, 1.0);
  return project_common_position_to_clipspace(commonPosition);
}

vec4 project_position_to_clipspace(
  vec3 position, vec3 position64Low, vec3 offset
) {
  vec4 commonPosition;
  return project_position_to_clipspace(position, position64Low, offset, commonPosition);
}
`};globalThis.mathgl=globalThis.mathgl||{config:{EPSILON:1e-12,debug:!1,precision:4,printTypes:!1,printDegrees:!1,printRowMajor:!0,_cartographicRadians:!1}};let i1=globalThis.mathgl.config;function i2(e){return Array.isArray(e)||ArrayBuffer.isView(e)&&!(e instanceof DataView)}function i3(e,t,i){return function(e,t,i){if(i2(e)){i=i||(e.clone?e.clone():Array(e.length));for(let n=0;n<i.length&&n<e.length;++n){let r="number"==typeof e?e:e[n];i[n]=t(r,n,i)}return i}return t(e)}(e,e=>Math.max(t,Math.min(i,e)))}function i4(e,t,i){return i2(e)?e.map((e,n)=>i4(e,t[n],i)):i*t+(1-i)*e}function i6(e,t,i){let n=i1.EPSILON;i&&(i1.EPSILON=i);try{if(e===t)return!0;if(i2(e)&&i2(t)){if(e.length!==t.length)return!1;for(let i=0;i<e.length;++i)if(!i6(e[i],t[i]))return!1;return!0}if(e&&e.equals)return e.equals(t);if(t&&t.equals)return t.equals(e);if("number"==typeof e&&"number"==typeof t)return Math.abs(e-t)<=i1.EPSILON*Math.max(1,Math.abs(e),Math.abs(t));return!1}finally{i1.EPSILON=n}}class i5 extends Array{clone(){return new this.constructor().copy(this)}fromArray(e,t=0){for(let i=0;i<this.ELEMENTS;++i)this[i]=e[i+t];return this.check()}toArray(e=[],t=0){for(let i=0;i<this.ELEMENTS;++i)e[t+i]=this[i];return e}toObject(e){return e}from(e){return Array.isArray(e)?this.copy(e):this.fromObject(e)}to(e){return e===this?this:i2(e)?this.toArray(e):this.toObject(e)}toTarget(e){return e?this.to(e):this}toFloat32Array(){return new Float32Array(this)}toString(){return this.formatString(i1)}formatString(e){let t="";for(let i=0;i<this.ELEMENTS;++i)t+=(i>0?", ":"")+function(e,{precision:t=i1.precision}={}){return e=Math.round(e/i1.EPSILON)*i1.EPSILON,`${parseFloat(e.toPrecision(t))}`}(this[i],e);return`${e.printTypes?this.constructor.name:""}[${t}]`}equals(e){if(!e||this.length!==e.length)return!1;for(let t=0;t<this.ELEMENTS;++t)if(!i6(this[t],e[t]))return!1;return!0}exactEquals(e){if(!e||this.length!==e.length)return!1;for(let t=0;t<this.ELEMENTS;++t)if(this[t]!==e[t])return!1;return!0}negate(){for(let e=0;e<this.ELEMENTS;++e)this[e]=-this[e];return this.check()}lerp(e,t,i){if(void 0===i)return this.lerp(this,e,t);for(let n=0;n<this.ELEMENTS;++n){let r=e[n],s="number"==typeof t?t:t[n];this[n]=r+i*(s-r)}return this.check()}min(e){for(let t=0;t<this.ELEMENTS;++t)this[t]=Math.min(e[t],this[t]);return this.check()}max(e){for(let t=0;t<this.ELEMENTS;++t)this[t]=Math.max(e[t],this[t]);return this.check()}clamp(e,t){for(let i=0;i<this.ELEMENTS;++i)this[i]=Math.min(Math.max(this[i],e[i]),t[i]);return this.check()}add(...e){for(let t of e)for(let e=0;e<this.ELEMENTS;++e)this[e]+=t[e];return this.check()}subtract(...e){for(let t of e)for(let e=0;e<this.ELEMENTS;++e)this[e]-=t[e];return this.check()}scale(e){if("number"==typeof e)for(let t=0;t<this.ELEMENTS;++t)this[t]*=e;else for(let t=0;t<this.ELEMENTS&&t<e.length;++t)this[t]*=e[t];return this.check()}multiplyByScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]*=e;return this.check()}check(){if(i1.debug&&!this.validate())throw Error(`math.gl: ${this.constructor.name} some fields set to invalid numbers'`);return this}validate(){let e=this.length===this.ELEMENTS;for(let t=0;t<this.ELEMENTS;++t)e=e&&Number.isFinite(this[t]);return e}sub(e){return this.subtract(e)}setScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]=e;return this.check()}addScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]+=e;return this.check()}subScalar(e){return this.addScalar(-e)}multiplyScalar(e){for(let t=0;t<this.ELEMENTS;++t)this[t]*=e;return this.check()}divideScalar(e){return this.multiplyByScalar(1/e)}clampScalar(e,t){for(let i=0;i<this.ELEMENTS;++i)this[i]=Math.min(Math.max(this[i],e),t);return this.check()}get elements(){return this}}function i8(e){if(!Number.isFinite(e))throw Error(`Invalid number ${JSON.stringify(e)}`);return e}function i7(e,t,i=""){if(i1.debug&&!function(e,t){if(e.length!==t)return!1;for(let t=0;t<e.length;++t)if(!Number.isFinite(e[t]))return!1;return!0}(e,t))throw Error(`math.gl: ${i} some fields set to invalid numbers'`);return e}function i9(e,t){if(!e)throw Error(`math.gl assertion ${t}`)}class ne extends i5{get x(){return this[0]}set x(e){this[0]=i8(e)}get y(){return this[1]}set y(e){this[1]=i8(e)}len(){return Math.sqrt(this.lengthSquared())}magnitude(){return this.len()}lengthSquared(){let e=0;for(let t=0;t<this.ELEMENTS;++t)e+=this[t]*this[t];return e}magnitudeSquared(){return this.lengthSquared()}distance(e){return Math.sqrt(this.distanceSquared(e))}distanceSquared(e){let t=0;for(let i=0;i<this.ELEMENTS;++i){let n=this[i]-e[i];t+=n*n}return i8(t)}dot(e){let t=0;for(let i=0;i<this.ELEMENTS;++i)t+=this[i]*e[i];return i8(t)}normalize(){let e=this.magnitude();if(0!==e)for(let t=0;t<this.ELEMENTS;++t)this[t]/=e;return this.check()}multiply(...e){for(let t of e)for(let e=0;e<this.ELEMENTS;++e)this[e]*=t[e];return this.check()}divide(...e){for(let t of e)for(let e=0;e<this.ELEMENTS;++e)this[e]/=t[e];return this.check()}lengthSq(){return this.lengthSquared()}distanceTo(e){return this.distance(e)}distanceToSquared(e){return this.distanceSquared(e)}getComponent(e){return i9(e>=0&&e<this.ELEMENTS,"index is out of range"),i8(this[e])}setComponent(e,t){return i9(e>=0&&e<this.ELEMENTS,"index is out of range"),this[e]=t,this.check()}addVectors(e,t){return this.copy(e).add(t)}subVectors(e,t){return this.copy(e).subtract(t)}multiplyVectors(e,t){return this.copy(e).multiply(t)}addScaledVector(e,t){return this.add(new this.constructor(e).multiplyScalar(t))}}function nt(){let e=new td(3);return td!=Float32Array&&(e[0]=0,e[1]=0,e[2]=0),e}function ni(e,t,i){let n=new td(3);return n[0]=e,n[1]=t,n[2]=i,n}function nn(e,t){let i=t[0],n=t[1],r=t[2],s=i*i+n*n+r*r;return s>0&&(s=1/Math.sqrt(s)),e[0]=t[0]*s,e[1]=t[1]*s,e[2]=t[2]*s,e}function nr(e,t){return e[0]*t[0]+e[1]*t[1]+e[2]*t[2]}function ns(e,t,i){let n=t[0],r=t[1],s=t[2],o=i[0],a=i[1],l=i[2];return e[0]=r*l-s*a,e[1]=s*o-n*l,e[2]=n*a-r*o,e}function no(e,t,i){let n=t[0],r=t[1],s=t[2],o=i[3]*n+i[7]*r+i[11]*s+i[15];return o=o||1,e[0]=(i[0]*n+i[4]*r+i[8]*s+i[12])/o,e[1]=(i[1]*n+i[5]*r+i[9]*s+i[13])/o,e[2]=(i[2]*n+i[6]*r+i[10]*s+i[14])/o,e}function na(e,t,i){let n=t[0],r=t[1],s=t[2];return e[0]=n*i[0]+r*i[3]+s*i[6],e[1]=n*i[1]+r*i[4]+s*i[7],e[2]=n*i[2]+r*i[5]+s*i[8],e}function nl(e,t,i){let n=i[0],r=i[1],s=i[2],o=i[3],a=t[0],l=t[1],c=t[2],d=r*c-s*l,h=s*a-n*c,u=n*l-r*a,p=r*u-s*h,f=s*d-n*u,g=n*h-r*d,m=2*o;return d*=m,h*=m,u*=m,p*=2,f*=2,g*=2,e[0]=a+d+p,e[1]=l+h+f,e[2]=c+u+g,e}function nc(e,t,i,n){let r=[],s=[];return r[0]=t[0]-i[0],r[1]=t[1]-i[1],r[2]=t[2]-i[2],s[0]=r[0],s[1]=r[1]*Math.cos(n)-r[2]*Math.sin(n),s[2]=r[1]*Math.sin(n)+r[2]*Math.cos(n),e[0]=s[0]+i[0],e[1]=s[1]+i[1],e[2]=s[2]+i[2],e}function nd(e,t,i,n){let r=[],s=[];return r[0]=t[0]-i[0],r[1]=t[1]-i[1],r[2]=t[2]-i[2],s[0]=r[2]*Math.sin(n)+r[0]*Math.cos(n),s[1]=r[1],s[2]=r[2]*Math.cos(n)-r[0]*Math.sin(n),e[0]=s[0]+i[0],e[1]=s[1]+i[1],e[2]=s[2]+i[2],e}function nh(e,t,i,n){let r=[],s=[];return r[0]=t[0]-i[0],r[1]=t[1]-i[1],r[2]=t[2]-i[2],s[0]=r[0]*Math.cos(n)-r[1]*Math.sin(n),s[1]=r[0]*Math.sin(n)+r[1]*Math.cos(n),s[2]=r[2],e[0]=s[0]+i[0],e[1]=s[1]+i[1],e[2]=s[2]+i[2],e}function nu(e,t){let i=e[0],n=e[1],r=e[2],s=t[0],o=t[1],a=t[2],l=Math.sqrt((i*i+n*n+r*r)*(s*s+o*o+a*a));return Math.acos(Math.min(Math.max(l&&nr(e,t)/l,-1),1))}let np=function(e){let t=e[0],i=e[1],n=e[2];return Math.sqrt(t*t+i*i+n*n)};function nf(e,t,i){let n=t[0],r=t[1],s=t[2],o=i[3]*n+i[7]*r+i[11]*s||1;return e[0]=(i[0]*n+i[4]*r+i[8]*s)/o,e[1]=(i[1]*n+i[5]*r+i[9]*s)/o,e[2]=(i[2]*n+i[6]*r+i[10]*s)/o,e}nt(),e.s(["angle",0,nu,"create",0,nt,"cross",0,ns,"dist",0,function(e,t){let i=t[0]-e[0],n=t[1]-e[1],r=t[2]-e[2];return Math.sqrt(i*i+n*n+r*r)},"dot",0,nr,"fromValues",0,ni,"len",0,np,"lerp",0,function(e,t,i,n){let r=t[0],s=t[1],o=t[2];return e[0]=r+n*(i[0]-r),e[1]=s+n*(i[1]-s),e[2]=o+n*(i[2]-o),e},"multiply",0,function(e,t,i){return e[0]=t[0]*i[0],e[1]=t[1]*i[1],e[2]=t[2]*i[2],e},"negate",0,function(e,t){return e[0]=-t[0],e[1]=-t[1],e[2]=-t[2],e},"normalize",0,nn,"rotateX",0,nc,"rotateY",0,nd,"rotateZ",0,nh,"scaleAndAdd",0,function(e,t,i,n){return e[0]=t[0]+i[0]*n,e[1]=t[1]+i[1]*n,e[2]=t[2]+i[2]*n,e},"sqrLen",0,function(e){let t=e[0],i=e[1],n=e[2];return t*t+i*i+n*n},"sub",0,function(e,t,i){return e[0]=t[0]-i[0],e[1]=t[1]-i[1],e[2]=t[2]-i[2],e},"transformMat3",0,na,"transformMat4",0,no,"transformQuat",0,nl],17012);let ng=[0,0,0];class nm extends ne{static get ZERO(){return t||Object.freeze(t=new nm(0,0,0)),t}constructor(e=0,t=0,i=0){super(-0,-0,-0),1==arguments.length&&i2(e)?this.copy(e):(i1.debug&&(i8(e),i8(t),i8(i)),this[0]=e,this[1]=t,this[2]=i)}set(e,t,i){return this[0]=e,this[1]=t,this[2]=i,this.check()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this.check()}fromObject(e){return i1.debug&&(i8(e.x),i8(e.y),i8(e.z)),this[0]=e.x,this[1]=e.y,this[2]=e.z,this.check()}toObject(e){return e.x=this[0],e.y=this[1],e.z=this[2],e}get ELEMENTS(){return 3}get z(){return this[2]}set z(e){this[2]=i8(e)}angle(e){return nu(this,e)}cross(e){return ns(this,this,e),this.check()}rotateX({radians:e,origin:t=ng}){return nc(this,this,t,e),this.check()}rotateY({radians:e,origin:t=ng}){return nd(this,this,t,e),this.check()}rotateZ({radians:e,origin:t=ng}){return nh(this,this,t,e),this.check()}transform(e){return this.transformAsPoint(e)}transformAsPoint(e){return no(this,this,e),this.check()}transformAsVector(e){return nf(this,this,e),this.check()}transformByMatrix3(e){return na(this,this,e),this.check()}transformByMatrix2(e){let t,i;return t=this[0],i=this[1],this[0]=e[0]*t+e[2]*i,this[1]=e[1]*t+e[3]*i,this[2]=this[2],this.check()}transformByQuaternion(e){return nl(this,this,e),this.check()}}class nv extends i5{toString(){let e="[";if(i1.printRowMajor){e+="row-major:";for(let t=0;t<this.RANK;++t)for(let i=0;i<this.RANK;++i)e+=` ${this[i*this.RANK+t]}`}else{e+="column-major:";for(let t=0;t<this.ELEMENTS;++t)e+=` ${this[t]}`}return e+"]"}getElementIndex(e,t){return t*this.RANK+e}getElement(e,t){return this[t*this.RANK+e]}setElement(e,t,i){return this[t*this.RANK+e]=i8(i),this}getColumn(e,t=Array(this.RANK).fill(-0)){let i=e*this.RANK;for(let e=0;e<this.RANK;++e)t[e]=this[i+e];return t}setColumn(e,t){let i=e*this.RANK;for(let e=0;e<this.RANK;++e)this[i+e]=t[e];return this}}function n_(e,t,i){let n=t[0],r=t[1];return e[0]=i[0]*n+i[4]*r+i[12],e[1]=i[1]*n+i[5]*r+i[13],e}a=new td(2),td!=Float32Array&&(a[0]=0,a[1]=0),e.s(["add",0,function(e,t,i){return e[0]=t[0]+i[0],e[1]=t[1]+i[1],e},"lerp",0,function(e,t,i,n){let r=t[0],s=t[1];return e[0]=r+n*(i[0]-r),e[1]=s+n*(i[1]-s),e},"negate",0,function(e,t){return e[0]=-t[0],e[1]=-t[1],e},"sub",0,function(e,t,i){return e[0]=t[0]-i[0],e[1]=t[1]-i[1],e},"transformMat4",0,n_],94901),(m=x||(x={}))[m.COL0ROW0=0]="COL0ROW0",m[m.COL0ROW1=1]="COL0ROW1",m[m.COL0ROW2=2]="COL0ROW2",m[m.COL0ROW3=3]="COL0ROW3",m[m.COL1ROW0=4]="COL1ROW0",m[m.COL1ROW1=5]="COL1ROW1",m[m.COL1ROW2=6]="COL1ROW2",m[m.COL1ROW3=7]="COL1ROW3",m[m.COL2ROW0=8]="COL2ROW0",m[m.COL2ROW1=9]="COL2ROW1",m[m.COL2ROW2=10]="COL2ROW2",m[m.COL2ROW3=11]="COL2ROW3",m[m.COL3ROW0=12]="COL3ROW0",m[m.COL3ROW1=13]="COL3ROW1",m[m.COL3ROW2=14]="COL3ROW2",m[m.COL3ROW3=15]="COL3ROW3";let ny=45*Math.PI/180,nx=Object.freeze([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]);class nb extends nv{static get IDENTITY(){return n||Object.freeze(n=new nb),n}static get ZERO(){return i||Object.freeze(i=new nb([0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0])),i}get ELEMENTS(){return 16}get RANK(){return 4}get INDICES(){return x}constructor(e){super(-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0),1==arguments.length&&Array.isArray(e)?this.copy(e):this.identity()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this[4]=e[4],this[5]=e[5],this[6]=e[6],this[7]=e[7],this[8]=e[8],this[9]=e[9],this[10]=e[10],this[11]=e[11],this[12]=e[12],this[13]=e[13],this[14]=e[14],this[15]=e[15],this.check()}set(e,t,i,n,r,s,o,a,l,c,d,h,u,p,f,g){return this[0]=e,this[1]=t,this[2]=i,this[3]=n,this[4]=r,this[5]=s,this[6]=o,this[7]=a,this[8]=l,this[9]=c,this[10]=d,this[11]=h,this[12]=u,this[13]=p,this[14]=f,this[15]=g,this.check()}setRowMajor(e,t,i,n,r,s,o,a,l,c,d,h,u,p,f,g){return this[0]=e,this[1]=r,this[2]=l,this[3]=u,this[4]=t,this[5]=s,this[6]=c,this[7]=p,this[8]=i,this[9]=o,this[10]=d,this[11]=f,this[12]=n,this[13]=a,this[14]=h,this[15]=g,this.check()}toRowMajor(e){return e[0]=this[0],e[1]=this[4],e[2]=this[8],e[3]=this[12],e[4]=this[1],e[5]=this[5],e[6]=this[9],e[7]=this[13],e[8]=this[2],e[9]=this[6],e[10]=this[10],e[11]=this[14],e[12]=this[3],e[13]=this[7],e[14]=this[11],e[15]=this[15],e}identity(){return this.copy(nx)}fromObject(e){return this.check()}fromQuaternion(e){return tb(this,e),this.check()}frustum(e){var t,i,n,r,s,o;let{left:a,right:l,bottom:c,top:d,near:h=.1,far:u=500}=e;return 1/0===u?(t=this,i=a,n=l,r=c,s=d,o=h,t[0]=2*o/(n-i),t[1]=0,t[2]=0,t[3]=0,t[4]=0,t[5]=2*o/(s-r),t[6]=0,t[7]=0,t[8]=(n+i)/(n-i),t[9]=(s+r)/(s-r),t[10]=-1,t[11]=-1,t[12]=0,t[13]=0,t[14]=-2*o,t[15]=0):tw(this,a,l,c,d,h,u),this.check()}lookAt(e){let{eye:t,center:i=[0,0,0],up:n=[0,1,0]}=e;return tS(this,t,i,n),this.check()}ortho(e){let{left:t,right:i,bottom:n,top:r,near:s=.1,far:o=500}=e;return tC(this,t,i,n,r,s,o),this.check()}orthographic(e){let{fovy:t=ny,aspect:i=1,focalDistance:n=1,near:r=.1,far:s=500}=e;nw(t);let o=n*Math.tan(t/2),a=o*i;return this.ortho({left:-a,right:a,bottom:-o,top:o,near:r,far:s})}perspective(e){let{fovy:t=45*Math.PI/180,aspect:i=1,near:n=.1,far:r=500}=e;return nw(t),tP(this,t,i,n,r),this.check()}determinant(){return tp(this)}getScale(e=[-0,-0,-0]){return e[0]=Math.sqrt(this[0]*this[0]+this[1]*this[1]+this[2]*this[2]),e[1]=Math.sqrt(this[4]*this[4]+this[5]*this[5]+this[6]*this[6]),e[2]=Math.sqrt(this[8]*this[8]+this[9]*this[9]+this[10]*this[10]),e}getTranslation(e=[-0,-0,-0]){return e[0]=this[12],e[1]=this[13],e[2]=this[14],e}getRotation(e,t){e=e||[-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0,-0],t=t||[-0,-0,-0];let i=this.getScale(t),n=1/i[0],r=1/i[1],s=1/i[2];return e[0]=this[0]*n,e[1]=this[1]*r,e[2]=this[2]*s,e[3]=0,e[4]=this[4]*n,e[5]=this[5]*r,e[6]=this[6]*s,e[7]=0,e[8]=this[8]*n,e[9]=this[9]*r,e[10]=this[10]*s,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,e}getRotationMatrix3(e,t){e=e||[-0,-0,-0,-0,-0,-0,-0,-0,-0],t=t||[-0,-0,-0];let i=this.getScale(t),n=1/i[0],r=1/i[1],s=1/i[2];return e[0]=this[0]*n,e[1]=this[1]*r,e[2]=this[2]*s,e[3]=this[4]*n,e[4]=this[5]*r,e[5]=this[6]*s,e[6]=this[8]*n,e[7]=this[9]*r,e[8]=this[10]*s,e}transpose(){return th(this,this),this.check()}invert(){return tu(this,this),this.check()}multiplyLeft(e){return tf(this,e,this),this.check()}multiplyRight(e){return tf(this,this,e),this.check()}rotateX(e){return t_(this,this,e),this.check()}rotateY(e){return ty(this,this,e),this.check()}rotateZ(e){return tx(this,this,e),this.check()}rotateXYZ(e){return this.rotateX(e[0]).rotateY(e[1]).rotateZ(e[2])}rotateAxis(e,t){return tv(this,this,e,t),this.check()}scale(e){return tm(this,this,Array.isArray(e)?e:[e,e,e]),this.check()}translate(e){return tg(this,this,e),this.check()}transform(e,t){return 4===e.length?(i7(t=tI(t||[-0,-0,-0,-0],e,this),4),t):this.transformAsPoint(e,t)}transformAsPoint(e,t){let i,{length:n}=e;switch(n){case 2:i=n_(t||[-0,-0],e,this);break;case 3:i=no(t||[-0,-0,-0],e,this);break;default:throw Error("Illegal vector")}return i7(i,e.length),i}transformAsVector(e,t){let i;switch(e.length){case 2:var n;let r,s,o;n=t||[-0,-0],r=e[0],s=e[1],o=this[3]*r+this[7]*s||1,n[0]=(this[0]*r+this[4]*s)/o,n[1]=(this[1]*r+this[5]*s)/o,i=n;break;case 3:i=nf(t||[-0,-0,-0],e,this);break;default:throw Error("Illegal vector")}return i7(i,e.length),i}transformPoint(e,t){return this.transformAsPoint(e,t)}transformVector(e,t){return this.transformAsPoint(e,t)}transformDirection(e,t){return this.transformAsVector(e,t)}makeRotationX(e){return this.identity().rotateX(e)}makeTranslation(e,t,i){return this.identity().translate([e,t,i])}}function nw(e){if(e>2*Math.PI)throw Error("expected radians")}var tz=tz,nP=tz;function nC(e,t){let i=tz.transformMat4([],t,e);return nP.scale(i,i,1/i[3]),i}function nS(e,t,i){return e<t?t:e>i?i:e}let nE=Math.log2||function(e){return Math.log(e)*Math.LOG2E};var nM=tE,nL=tE,nk=tE,nA=tE,nj=e.i(94901),nj=nj,nT=e.i(17012),nT=nT;function nO(e,t){if(!e)throw Error(t||"@math.gl/web-mercator: assertion failed.")}let nI=Math.PI,nR=nI/4,nz=nI/180,nN=180/nI;function nD(e){let[t,i]=e;nO(Number.isFinite(t)),nO(Number.isFinite(i)&&i>=-90&&i<=90,"invalid latitude");let n=512*(nI+Math.log(Math.tan(nR+i*nz*.5)))/(2*nI);return[512*(t*nz+nI)/(2*nI),n]}function nB(e){let[t,i]=e,n=2*(Math.atan(Math.exp(i/512*(2*nI)-nI))-nR);return[(t/512*(2*nI)-nI)*nN,n*nN]}function nF(e){return 512/4003e4/Math.cos(e*nz)}function nU(e){let{latitude:t,longitude:i,highPrecision:n=!1}=e;nO(Number.isFinite(t)&&Number.isFinite(i));let r=Math.cos(t*nz),s=512/360/r,o=512/4003e4/r,a={unitsPerMeter:[o,o,o],metersPerUnit:[1/o,1/o,1/o],unitsPerDegree:[512/360,s,o],degreesPerUnit:[1/(512/360),1/s,1/o]};if(n){let e=nz*Math.tan(t*nz)/r,i=512/4003e4*e,n=i/s*o;a.unitsPerDegree2=[0,512/360*e/2,i],a.unitsPerMeter2=[n,0,n]}return a}function nV(e,t){let[i,n,r]=e,[s,o,a]=t,{unitsPerMeter:l,unitsPerMeter2:c}=nU({longitude:i,latitude:n,highPrecision:!0}),d=nD(e);d[0]+=s*(l[0]+c[0]*o),d[1]+=o*(l[1]+c[1]*o);let h=nB(d);return Number.isFinite(r)||Number.isFinite(a)?[h[0],h[1],(r||0)+(a||0)]:h}function nW(e){return 2*Math.atan(.5/e)*nN}function nG(e){return .5/Math.tan(.5*e*nz)}function n$(e,t){let[i,n,r=0]=e;return nO(Number.isFinite(i)&&Number.isFinite(n)&&Number.isFinite(r)),nC(t,[i,n,r,1])}function nH(e,t,i=0){let[n,r,s]=e;if(nO(Number.isFinite(n)&&Number.isFinite(r),"invalid pixel coordinate"),Number.isFinite(s))return nC(t,[n,r,s,1]);let o=nC(t,[n,r,0,1]),a=nC(t,[n,r,1,1]),l=o[2],c=a[2];return nj.lerp([],o,a,l===c?0:((i||0)-l)/(c-l))}let nq=`
layout(std140) uniform shadowUniforms {
  bool drawShadowMap;
  bool useShadowMap;
  vec4 color;
  highp int lightId;
  float lightCount;
  mat4 viewProjectionMatrix0;
  mat4 viewProjectionMatrix1;
  vec4 projectCenter0;
  vec4 projectCenter1;
} shadow;
`,nY=`
const int max_lights = 2;

out vec3 shadow_vPosition[max_lights];

vec4 shadow_setVertexPosition(vec4 position_commonspace) {
  mat4 viewProjectionMatrices[max_lights];
  viewProjectionMatrices[0] = shadow.viewProjectionMatrix0;
  viewProjectionMatrices[1] = shadow.viewProjectionMatrix1;
  vec4 projectCenters[max_lights];
  projectCenters[0] = shadow.projectCenter0;
  projectCenters[1] = shadow.projectCenter1;

  if (shadow.drawShadowMap) {
    return project_common_position_to_clipspace(position_commonspace, viewProjectionMatrices[shadow.lightId], projectCenters[shadow.lightId]);
  }
  if (shadow.useShadowMap) {
    for (int i = 0; i < max_lights; i++) {
      if(i < int(shadow.lightCount)) {
        vec4 shadowMap_position = project_common_position_to_clipspace(position_commonspace, viewProjectionMatrices[i], projectCenters[i]);
        shadow_vPosition[i] = (shadowMap_position.xyz / shadowMap_position.w + 1.0) / 2.0;
      }
    }
  }
  return gl_Position;
}
`,nZ=`
${nq}
${nY}
`,nX=`
const int max_lights = 2;
uniform sampler2D shadow_uShadowMap0;
uniform sampler2D shadow_uShadowMap1;

in vec3 shadow_vPosition[max_lights];

const vec4 bitPackShift = vec4(1.0, 255.0, 65025.0, 16581375.0);
const vec4 bitUnpackShift = 1.0 / bitPackShift;
const vec4 bitMask = vec4(1.0 / 255.0, 1.0 / 255.0, 1.0 / 255.0,  0.0);

float shadow_getShadowWeight(vec3 position, sampler2D shadowMap) {
  vec4 rgbaDepth = texture(shadowMap, position.xy);

  float z = dot(rgbaDepth, bitUnpackShift);
  return smoothstep(0.001, 0.01, position.z - z);
}

vec4 shadow_filterShadowColor(vec4 color) {
  if (shadow.drawShadowMap) {
    vec4 rgbaDepth = fract(gl_FragCoord.z * bitPackShift);
    rgbaDepth -= rgbaDepth.gbaa * bitMask;
    return rgbaDepth;
  }
  if (shadow.useShadowMap) {
    float shadowAlpha = 0.0;
    shadowAlpha += shadow_getShadowWeight(shadow_vPosition[0], shadow_uShadowMap0);
    if(shadow.lightCount > 1.0) {
      shadowAlpha += shadow_getShadowWeight(shadow_vPosition[1], shadow_uShadowMap1);
    }
    shadowAlpha *= shadow.color.a / shadow.lightCount;
    float blendedAlpha = shadowAlpha + color.a * (1.0 - shadowAlpha);

    return vec4(
      mix(color.rgb, shadow.color.rgb, shadowAlpha / blendedAlpha),
      blendedAlpha
    );
  }
  return color;
}
`,nK=`
${nq}
${nX}
`,nJ=iO(function({viewport:e,center:t}){return new nb(e.viewProjectionMatrix).invert().transform(t)}),nQ=iO(function({viewport:e,shadowMatrices:t}){let i=[],n=function(e){let{width:t,height:i,pixelUnprojectionMatrix:n}=e,r=[[0,0],[t,0],[t,i],[0,i]],s=r.map(([e,t])=>nH([e,t,-1],n)),o=r.map(([e,t])=>nH([e,t,1],n));if(!e.isGeospatial)return s.concat(o);let a=s.concat(o).filter(e=>e[2]>=0);for(let e=0;e<4;e++){let t=(e+1)%4;for(let[i,n]of[[s[e],o[e]],[s[e],s[t]],[o[e],o[t]]])if(i[2]<0!=n[2]<0){let e=i[2]/(i[2]-n[2]);a.push([i[0]+(n[0]-i[0])*e,i[1]+(n[1]-i[1])*e,0])}}return a.length>0?a:s.concat(o)}(e);for(let r of t){let t=r.clone().translate(new nm(e.center).negate()),s=n.map(e=>t.transform(e)),o=new nb().ortho({left:Math.min(...s.map(e=>e[0])),right:Math.max(...s.map(e=>e[0])),bottom:Math.min(...s.map(e=>e[1])),top:Math.max(...s.map(e=>e[1])),near:Math.min(...s.map(e=>-e[2])),far:Math.max(...s.map(e=>-e[2]))});i.push(o.multiplyRight(r))}return i}),n0=[0,0,0,1],n1=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0],n2={name:"shadow",dependencies:[iQ],vs:nZ,fs:nK,inject:{"vs:DECKGL_FILTER_GL_POSITION":`
    position = shadow_setVertexPosition(geometry.position);
    `,"fs:DECKGL_FILTER_COLOR":`
    color = shadow_filterShadowColor(color);
    `},getUniforms:function(e){let{shadowEnabled:t=!0,project:i}=e;if(!t||!i||!e.shadowMatrices||!e.shadowMatrices.length)return{drawShadowMap:!1,useShadowMap:!1,shadow_uShadowMap0:e.dummyShadowMap,shadow_uShadowMap1:e.dummyShadowMap};let n=iQ.getUniforms(i),r=nJ({viewport:i.viewport,center:n.center}),s=[],o=nQ({shadowMatrices:e.shadowMatrices,viewport:i.viewport}).slice();for(let t=0;t<e.shadowMatrices.length;t++){let e=o[t],a=e.clone().translate(new nm(i.viewport.center).negate());n.coordinateSystem===iF("lnglat")&&n.projectionMode===ik.WEB_MERCATOR?(o[t]=a,s[t]=r):(o[t]=e.clone().multiplyRight(n1),s[t]=a.transform(r))}let a={drawShadowMap:!!e.drawToShadowMap,useShadowMap:!!e.shadowMaps&&e.shadowMaps.length>0,color:e.shadowColor||n0,lightId:e.shadowLightId||0,lightCount:e.shadowMatrices.length,shadow_uShadowMap0:e.dummyShadowMap,shadow_uShadowMap1:e.dummyShadowMap};for(let e=0;e<o.length;e++)a[`viewProjectionMatrix${e}`]=o[e],a[`projectCenter${e}`]=s[e];for(let t=0;t<2;t++)a[`shadow_uShadowMap${t}`]=e.shadowMaps&&e.shadowMaps[t]||e.dummyShadowMap;return a},uniformTypes:{drawShadowMap:"f32",useShadowMap:"f32",color:"vec4<f32>",lightId:"i32",lightCount:"f32",viewProjectionMatrix0:"mat4x4<f32>",viewProjectionMatrix1:"mat4x4<f32>",projectCenter0:"vec4<f32>",projectCenter1:"vec4<f32>"}},n3={props:{},uniforms:{},name:"picking",uniformTypes:{isActive:"f32",isAttribute:"f32",isHighlightActive:"f32",useByteColors:"f32",highlightedObjectColor:"vec3<f32>",highlightColor:"vec4<f32>"},defaultUniforms:{isActive:!1,isAttribute:!1,isHighlightActive:!1,useByteColors:!0,highlightedObjectColor:[0,0,0],highlightColor:[0,1,1,1]},vs:`\
layout(std140) uniform pickingUniforms {
  float isActive;
  float isAttribute;
  float isHighlightActive;
  float useByteColors;
  vec3 highlightedObjectColor;
  vec4 highlightColor;
} picking;

out vec4 picking_vRGBcolor_Avalid;

// Normalize unsigned byte color to 0-1 range
vec3 picking_normalizeColor(vec3 color) {
  return picking.useByteColors > 0.5 ? color / 255.0 : color;
}

// Normalize unsigned byte color to 0-1 range
vec4 picking_normalizeColor(vec4 color) {
  return picking.useByteColors > 0.5 ? color / 255.0 : color;
}

bool picking_isColorZero(vec3 color) {
  return dot(color, vec3(1.0)) < 0.00001;
}

bool picking_isColorValid(vec3 color) {
  return dot(color, vec3(1.0)) > 0.00001;
}

// Check if this vertex is highlighted 
bool isVertexHighlighted(vec3 vertexColor) {
  vec3 highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
  return
    bool(picking.isHighlightActive) && picking_isColorZero(abs(vertexColor - highlightedObjectColor));
}

// Set the current picking color
void picking_setPickingColor(vec3 pickingColor) {
  pickingColor = picking_normalizeColor(pickingColor);

  if (bool(picking.isActive)) {
    // Use alpha as the validity flag. If pickingColor is [0, 0, 0] fragment is non-pickable
    picking_vRGBcolor_Avalid.a = float(picking_isColorValid(pickingColor));

    if (!bool(picking.isAttribute)) {
      // Stores the picking color so that the fragment shader can render it during picking
      picking_vRGBcolor_Avalid.rgb = pickingColor;
    }
  } else {
    // Do the comparison with selected item color in vertex shader as it should mean fewer compares
    picking_vRGBcolor_Avalid.a = float(isVertexHighlighted(pickingColor));
  }
}

void picking_setPickingAttribute(float value) {
  if (bool(picking.isAttribute)) {
    picking_vRGBcolor_Avalid.r = value;
  }
}

void picking_setPickingAttribute(vec2 value) {
  if (bool(picking.isAttribute)) {
    picking_vRGBcolor_Avalid.rg = value;
  }
}

void picking_setPickingAttribute(vec3 value) {
  if (bool(picking.isAttribute)) {
    picking_vRGBcolor_Avalid.rgb = value;
  }
}
`,fs:`\
layout(std140) uniform pickingUniforms {
  float isActive;
  float isAttribute;
  float isHighlightActive;
  float useByteColors;
  vec3 highlightedObjectColor;
  vec4 highlightColor;
} picking;

in vec4 picking_vRGBcolor_Avalid;

/*
 * Returns highlight color if this item is selected.
 */
vec4 picking_filterHighlightColor(vec4 color) {
  // If we are still picking, we don't highlight
  if (picking.isActive > 0.5) {
    return color;
  }

  bool selected = bool(picking_vRGBcolor_Avalid.a);

  if (selected) {
    // Blend in highlight color based on its alpha value
    float highLightAlpha = picking.highlightColor.a;
    float blendedAlpha = highLightAlpha + color.a * (1.0 - highLightAlpha);
    float highLightRatio = highLightAlpha / blendedAlpha;

    vec3 blendedRGB = mix(color.rgb, picking.highlightColor.rgb, highLightRatio);
    return vec4(blendedRGB, blendedAlpha);
  } else {
    return color;
  }
}

/*
 * Returns picking color if picking enabled else unmodified argument.
 */
vec4 picking_filterPickingColor(vec4 color) {
  if (bool(picking.isActive)) {
    if (picking_vRGBcolor_Avalid.a == 0.0) {
      discard;
    }
    return picking_vRGBcolor_Avalid;
  }
  return color;
}

/*
 * Returns picking color if picking is enabled if not
 * highlight color if this item is selected, otherwise unmodified argument.
 */
vec4 picking_filterColor(vec4 color) {
  vec4 highlightColor = picking_filterHighlightColor(color);
  return picking_filterPickingColor(highlightColor);
}
`,getUniforms:function(e={},t){let i={},n=e3(e.useByteColors,!0);return void 0===e.highlightedObjectColor||(null===e.highlightedObjectColor?i.isHighlightActive=!1:(i.isHighlightActive=!0,i.highlightedObjectColor=e.highlightedObjectColor.slice(0,3))),e.highlightColor&&(i.highlightColor=function(e,t=!0){let i=e4(e.slice(0,3),t),n=Number.isFinite(e[3]),r=n?e[3]:1;return[i[0],i[1],i[2],t&&n?r/255:r]}(e.highlightColor,n)),void 0!==e.isActive&&(i.isActive=!!e.isActive,i.isAttribute=!!e.isAttribute),void 0!==e.useByteColors&&(i.useByteColors=!!e.useByteColors),i}},n4=`\
  float disabledPickingIndexCount;
  vec4 disabledPickingIndices0;
  vec4 disabledPickingIndices1;
  vec4 disabledPickingIndices2;
`;function n6(e){return e.replace("  vec4 highlightColor;\n} picking;",`  vec4 highlightColor;
${n4}} picking;`)}function n5(e,t){return[e[t]||0,e[t+1]||0,e[t+2]||0,e[t+3]||0]}let n8=`\
vec3 picking_getPickingColorFromIndex(float objectIndex) {
  if (objectIndex < 0.0 || objectIndex >= 16777215.0) {
    return vec3(0.0);
  }

  for (int i = 0; i < 10; i++) {
    if (float(i) >= picking.disabledPickingIndexCount) {
      break;
    }
    vec4 disabledIndices = i < 4
      ? picking.disabledPickingIndices0
      : (i < 8 ? picking.disabledPickingIndices1 : picking.disabledPickingIndices2);
    float disabledIndex = disabledIndices[i - (i / 4) * 4];
    if (disabledIndex == objectIndex) {
      return vec3(0.0);
    }
  }

  float encodedIndex = objectIndex + 1.0;
  return vec3(
    mod(encodedIndex, 256.0),
    mod(floor(encodedIndex / 256.0), 256.0),
    mod(floor(encodedIndex / 65536.0), 256.0)
  );
}

vec3 picking_getPickingColorFromIndex(uint objectIndex) {
  return picking_getPickingColorFromIndex(float(objectIndex));
}

vec3 picking_getPickingColorFromInstanceID() {
  return picking_getPickingColorFromIndex(float(gl_InstanceID));
}

void picking_setPickingColorFromInstanceID() {
  picking_setPickingColor(picking_getPickingColorFromInstanceID());
}
`,n7=`\
struct pickingUniforms {
  isActive: f32,
  isAttribute: f32,
  isHighlightActive: f32,
  useByteColors: f32,
  highlightedObjectColor: vec3<f32>,
  highlightColor: vec4<f32>,
  disabledPickingIndexCount: f32,
  disabledPickingIndices0: vec4<f32>,
  disabledPickingIndices1: vec4<f32>,
  disabledPickingIndices2: vec4<f32>,
};

@group(0) @binding(auto) var<uniform> picking: pickingUniforms;

fn picking_normalizeColor(color: vec3<f32>) -> vec3<f32> {
  return select(color, color / 255.0, picking.useByteColors > 0.5);
}

fn picking_normalizeColor4(color: vec4<f32>) -> vec4<f32> {
  return select(color, color / 255.0, picking.useByteColors > 0.5);
}

fn picking_isColorZero(color: vec3<f32>) -> bool {
  return dot(color, vec3<f32>(1.0)) < 0.00001;
}

fn picking_isColorValid(color: vec3<f32>) -> bool {
  return dot(color, vec3<f32>(1.0)) > 0.00001;
}

fn picking_getPickingColorFromIndex(objectIndex: u32) -> vec3<f32> {
  if (objectIndex >= 16777215u) {
    return vec3<f32>(0.0);
  }

  for (var i = 0; i < 10; i = i + 1) {
    if (f32(i) >= picking.disabledPickingIndexCount) {
      break;
    }
    let disabledIndices = select(
      picking.disabledPickingIndices2,
      select(picking.disabledPickingIndices1, picking.disabledPickingIndices0, i < 4),
      i < 8
    );
    let disabledIndex = disabledIndices[i % 4];
    if (disabledIndex == f32(objectIndex)) {
      return vec3<f32>(0.0);
    }
  }

  let encodedIndex = objectIndex + 1u;
  return vec3<f32>(
    f32(encodedIndex % 256u),
    f32((encodedIndex / 256u) % 256u),
    f32((encodedIndex / 65536u) % 256u)
  ) / 255.0;
}
`,n9={...n3,vs:`${n6(n3.vs)}
${n8}`,fs:n6(n3.fs),source:n7,uniformTypes:{...n3.uniformTypes,disabledPickingIndexCount:"f32",disabledPickingIndices0:"vec4<f32>",disabledPickingIndices1:"vec4<f32>",disabledPickingIndices2:"vec4<f32>"},defaultUniforms:{...n3.defaultUniforms,useByteColors:!0,disabledPickingIndexCount:0,disabledPickingIndices0:[0,0,0,0],disabledPickingIndices1:[0,0,0,0],disabledPickingIndices2:[0,0,0,0]},getUniforms(e,t){let i=n3.getUniforms(e,t),n=e.disabledPickingIndices||[];return i.disabledPickingIndexCount=n.length,i.disabledPickingIndices0=n5(n,0),i.disabledPickingIndices1=n5(n,4),i.disabledPickingIndices2=n5(n,8),i},inject:{"vs:DECKGL_FILTER_GL_POSITION":`
    // for picking depth values
    picking_setPickingAttribute(position.z / position.w);
  `,"vs:DECKGL_FILTER_COLOR":`
  picking_setPickingColor(geometry.pickingColor);
  `,"fs:DECKGL_FILTER_COLOR":{order:99,injection:`
  // use highlight color if this fragment belongs to the selected object.
  color = picking_filterHighlightColor(color);

  // use picking color if rendering to picking FBO.
  color = picking_filterPickingColor(color);
    `}}},re=[tl],rt=["vs:DECKGL_FILTER_SIZE(inout vec3 size, VertexGeometry geometry)","vs:DECKGL_FILTER_GL_POSITION(inout vec4 position, VertexGeometry geometry)","vs:DECKGL_FILTER_COLOR(inout vec4 color, VertexGeometry geometry)","fs:DECKGL_FILTER_COLOR(inout vec4 color, FragmentGeometry geometry)"],ri=[],rn=Symbol.for("component"),rr=Symbol.for("propTypes"),rs=Symbol.for("deprecatedProps"),ro=Symbol.for("asyncPropDefaults"),ra=Symbol.for("asyncPropOriginal"),rl=Symbol.for("asyncPropResolved");var rc=e.i(894);let rd={};function rh(e){rd=e}function ru(e,t,i,n){tD.level>0&&rd[e]&&rd[e].call(null,t,i,n)}function rp(e,t=()=>!0){return Array.isArray(e)?function e(t,i,n){let r=-1;for(;++r<t.length;){let s=t[r];Array.isArray(s)?e(s,i,n):i(s)&&n.push(s)}return n}(e,t,[]):t(e)?[e]:[]}var rf=e.i(58588);let rg=e=>null!==e&&"object"==typeof e,rm=e=>rg(e)&&e.constructor===({}).constructor,rv=e=>"u">typeof SharedArrayBuffer&&e instanceof SharedArrayBuffer,r_=e=>rg(e)&&"number"==typeof e.byteLength&&"function"==typeof e.slice,ry=e=>"u">typeof Response&&e instanceof Response||rg(e)&&"function"==typeof e.arrayBuffer&&"function"==typeof e.text&&"function"==typeof e.json,rx=e=>"u">typeof Blob&&e instanceof Blob,rb=e=>{let t,i;return t=e,"u">typeof ReadableStream&&t instanceof ReadableStream||rg(t)&&"function"==typeof t.tee&&"function"==typeof t.cancel&&"function"==typeof t.getReader||rg(i=e)&&"function"==typeof i.read&&"function"==typeof i.pipe&&"boolean"==typeof i.readable};function rw(e,t){if(!e)throw Error(t||"loader assertion failed.")}function rP(e){return!!e&&(Array.isArray(e)&&(e=e[0]),Array.isArray(e?.extensions))}function rC(e){let t;return rw(e,"null loader"),rw(rP(e),"invalid loader"),Array.isArray(e)&&(t=e[1],e={...e=e[0],options:{...e.options,...t}}),(e?.parseTextSync||e?.parseText)&&(e.text=!0),e.text||(e.binary=!0),e}let rS={};class rE extends Error{constructor(e,t){super(e),this.reason=t.reason,this.url=t.url,this.response=t.response}reason;url;response}let rM=/^data:([-\w.]+\/[-\w.+]+)(;|,)/,rL=/^([-\w.]+\/[-\w.+]+)/;function rk(e,t){return e.toLowerCase()===t.toLowerCase()}function rA(e){let t=rM.exec(e);return t?t[1]:""}let rj=/\?.*/;function rT(e){return e.replace(rj,"")}function rO(e){return ry(e)?e.url:rx(e)?("name"in e?e.name:"")||"":"string"==typeof e?e:""}function rI(e){if(ry(e)){let t,i=e.headers.get("content-type")||"",n=rT(e.url);return((t=rL.exec(i))?t[1]:i)||rA(n)}return rx(e)?e.type||"":"string"==typeof e?rA(e):""}async function rR(e){var t;if(ry(e))return e;let i={},n=ry(t=e)?t.headers["content-length"]||-1:rx(t)?t.size:"string"==typeof t?t.length:t instanceof ArrayBuffer||ArrayBuffer.isView(t)?t.byteLength:-1;n>=0&&(i["content-length"]=String(n));let r=rO(e),s=rI(e);s&&(i["content-type"]=s);let o=await rD(e);o&&(i["x-first-bytes"]=o),"string"==typeof e&&(e=new TextEncoder().encode(e));let a=new Response(e,{headers:i});return Object.defineProperty(a,"url",{value:r}),a}async function rz(e){if(!e.ok)throw await rN(e)}async function rN(e){let t=function(e){if(e.length<50)return e;let t=e.slice(e.length-15),i=e.substr(0,32);return`${i}...${t}`}(e.url),i=`Failed to fetch resource (${e.status}) ${e.statusText}: ${t}`;i=i.length>100?`${i.slice(0,100)}...`:i;let n={reason:e.statusText,url:e.url,response:e};try{let t=e.headers.get("Content-Type");n.reason=!e.bodyUsed&&t?.includes("application/json")?await e.json():await e.text()}catch(e){}return new rE(i,n)}async function rD(e){if("string"==typeof e)return`data:,${e.slice(0,5)}`;if(e instanceof Blob){let t=e.slice(0,5);return await new Promise(e=>{let i=new FileReader;i.onload=t=>e(t?.target?.result),i.readAsDataURL(t)})}if(e instanceof ArrayBuffer){let t=function(e){let t="",i=new Uint8Array(e);for(let e=0;e<i.byteLength;e++)t+=String.fromCharCode(i[e]);return btoa(t)}(e.slice(0,5));return`data:base64,${t}`}return null}async function rB(e,t){if("string"==typeof e){var i;let n=function(e){for(let t in rS)if(e.startsWith(t)){let i=rS[t];e=e.replace(t,i)}return e.startsWith("http://")||e.startsWith("https://")||(e=`${e}`),e}(e);return!((i=n).startsWith("http:")||i.startsWith("https:"))&&!n.startsWith("data:")&&globalThis.loaders?.fetchNode?globalThis.loaders?.fetchNode(n,t):await fetch(n,t)}return await rR(e)}e.s(["dirname",0,function(e){let t=e?e.lastIndexOf("/"):-1;return t>=0?e.substr(0,t):""},"filename",0,function(e){let t=e?e.lastIndexOf("/"):-1;return t>=0?e.substr(t+1):e}],14401);var rF=e.i(14401),rF=rF;let rU=new tN.f({id:"loaders.gl"});class rV{log(){return()=>{}}info(){return()=>{}}warn(){return()=>{}}error(){return()=>{}}}let rW={self:"u">typeof self&&self,window:"u">typeof window&&window,global:e.g,document:"u">typeof document&&document};rW.self||rW.window||rW.global,rW.window||rW.self||rW.global,rW.global||rW.self||rW.window,rW.document;let rG=("object"!=typeof rc.default||"[object process]"!==String(rc.default),!0),r$=void 0!==rc.default&&rc.default.version&&/v([0-9]*)/.exec(rc.default.version);r$&&parseFloat(r$[1]);let rH={core:{baseUrl:void 0,fetch:null,mimeType:void 0,fallbackMimeType:void 0,ignoreRegisteredLoaders:void 0,nothrow:!1,log:new class{console;constructor(){this.console=console}log(...e){return this.console.log.bind(this.console,...e)}info(...e){return this.console.info.bind(this.console,...e)}warn(...e){return this.console.warn.bind(this.console,...e)}error(...e){return this.console.error.bind(this.console,...e)}},useLocalLibraries:!1,CDN:"https://unpkg.com/@loaders.gl",worker:!0,maxConcurrency:3,maxMobileConcurrency:1,reuseWorkers:rG,_nodeWorkers:!1,_workerType:"",limit:0,_limitMB:0,batchSize:"auto",batchDebounceMs:0,metadata:!1,transforms:[]}},rq={baseUri:"core.baseUrl",fetch:"core.fetch",mimeType:"core.mimeType",fallbackMimeType:"core.fallbackMimeType",ignoreRegisteredLoaders:"core.ignoreRegisteredLoaders",nothrow:"core.nothrow",log:"core.log",useLocalLibraries:"core.useLocalLibraries",CDN:"core.CDN",worker:"core.worker",maxConcurrency:"core.maxConcurrency",maxMobileConcurrency:"core.maxMobileConcurrency",reuseWorkers:"core.reuseWorkers",_nodeWorkers:"core.nodeWorkers",_workerType:"core._workerType",_worker:"core._workerType",limit:"core.limit",_limitMB:"core._limitMB",batchSize:"core.batchSize",batchDebounceMs:"core.batchDebounceMs",metadata:"core.metadata",transforms:"core.transforms",throws:"nothrow",dataType:"(no longer used)",uri:"core.baseUrl",method:"core.fetch.method",headers:"core.fetch.headers",body:"core.fetch.body",mode:"core.fetch.mode",credentials:"core.fetch.credentials",cache:"core.fetch.cache",redirect:"core.fetch.redirect",referrer:"core.fetch.referrer",referrerPolicy:"core.fetch.referrerPolicy",integrity:"core.fetch.integrity",keepalive:"core.fetch.keepalive",signal:"core.fetch.signal"},rY=["baseUrl","fetch","mimeType","fallbackMimeType","ignoreRegisteredLoaders","nothrow","log","useLocalLibraries","CDN","worker","maxConcurrency","maxMobileConcurrency","reuseWorkers","_nodeWorkers","_workerType","limit","_limitMB","batchSize","batchDebounceMs","metadata","transforms"];function rZ(){globalThis.loaders=globalThis.loaders||{};let{loaders:e}=globalThis;return e._state||(e._state={}),e._state}function rX(){let e=rZ();return e.globalOptions=e.globalOptions||{...rH,core:{...rH.core}},rK(e.globalOptions)}function rK(e){var t;let i,n=(i={...t=e},t.core&&(i.core={...t.core}),i);for(let e of(r0(n),rY))n.core&&void 0!==n.core[e]&&delete n[e];return n.core&&void 0!==n.core._workerType&&delete n._worker,n}function rJ(e,t,i,n,r){let s=t||"Top level",o=t?`${t}.`:"";for(let a in e){let l=!t&&rg(e[a]),c="baseUri"===a&&!t,d="workerUrl"===a&&t;if(!(a in i)&&!c&&!d){if(a in n)rU.level>0&&rU.warn(`${s} loader option '${o}${a}' no longer supported, use '${n[a]}'`)();else if(!l&&rU.level>0){let e=function(e,t){let i=e.toLowerCase(),n="";for(let r of t)for(let t in r.options){if(e===t)return`Did you mean '${r.id}.${t}'?`;let s=t.toLowerCase();(i.startsWith(s)||s.startsWith(i))&&(n=n||`Did you mean '${r.id}.${t}'?`)}return n}(a,r);rU.warn(`${s} loader option '${o}${a}' not recognized. ${e}`)()}}}}function rQ(e,t){for(let i in t)i in t&&(rm(t[i])&&rm(e[i])?e[i]={...e[i],...t[i]}:e[i]=t[i])}function r0(e){for(let t of(void 0!==e.baseUri&&(e.core||={},void 0===e.core.baseUrl&&(e.core.baseUrl=e.baseUri)),rY))if(void 0!==e[t]){let i=e.core=e.core||{};void 0===i[t]&&(i[t]=e[t])}let t=e._worker;void 0!==t&&(e.core||={},void 0===e.core._workerType&&(e.core._workerType=t))}function r1(e,t){let i=rX(),n=e||i,r=n.fetch??n.core?.fetch;return"function"==typeof r?r:rg(r)?e=>rB(e,r):t?.fetch?t?.fetch:rB}let r2={self:"u">typeof self&&self,window:"u">typeof window&&window,global:e.g,document:"u">typeof document&&document};r2.self||r2.window||r2.global,r2.window||r2.self||r2.global,r2.global||r2.self||r2.window,r2.document;let r3="object"!=typeof rc.default||"[object process]"!==String(rc.default)||!0,r4="u">typeof window&&void 0!==window.orientation,r6=void 0!==rc.default&&rc.default.version&&/v([0-9]*)/.exec(rc.default.version);r6&&parseFloat(r6[1]);class r5{terminate(){}}function r8(e,t){if(!e)throw Error(t||"loaders.gl assertion failed.")}let r7=new Map;function r9(e){let t=new Blob([e],{type:"application/javascript"});return URL.createObjectURL(t)}function se(e){return!!e&&!!(e instanceof ArrayBuffer||"u">typeof MessagePort&&e instanceof MessagePort||"u">typeof ImageBitmap&&e instanceof ImageBitmap||"u">typeof OffscreenCanvas&&e instanceof OffscreenCanvas)}let st=()=>{};class si{name;source;url;terminated=!1;worker;onMessage;onError;_loadableURL="";static isSupported(){return"u">typeof Worker&&r3||!r3}constructor(e){let{name:t,source:i,url:n}=e;r8(i||n),this.name=t,this.source=i,this.url=n,this.onMessage=st,this.onError=e=>console.log(e),this.worker=r3?this._createBrowserWorker():this._createNodeWorker()}destroy(){this.onMessage=st,this.onError=st,this.worker.terminate(),this.terminated=!0}get isRunning(){return!!this.onMessage}postMessage(e,t){t=t||function e(t,i=!0,n){let r=n||new Set;if(t){if(se(t))r.add(t);else if(se(t.buffer))r.add(t.buffer);else if(ArrayBuffer.isView(t));else if(i&&"object"==typeof t)for(let n in t)e(t[n],i,r)}return void 0===n?Array.from(r):[]}(e),this.worker.postMessage(e,t)}_getErrorFromErrorEvent(e){let t="Failed to load ";return t+=`worker ${this.name} from ${this.url}. `,e.message&&(t+=`${e.message} in `),e.lineno&&(t+=`:${e.lineno}:${e.colno}`),Error(t)}_createBrowserWorker(){var e,t,i;let n;this._loadableURL=(r8((e={source:this.source,url:this.url}).source&&!e.url||!e.source&&e.url),(n=r7.get(e.source||e.url))||(e.url&&(n=(t=e.url).startsWith("http")?r9((i=t,`\
try {
  importScripts('${i}');
} catch (error) {
  console.error(error);
  throw error;
}`)):t,r7.set(e.url,n)),e.source&&(n=r9(e.source),r7.set(e.source,n))),r8(n),n);let r=new Worker(this._loadableURL,{name:this.name});return r.onmessage=e=>{e.data?this.onMessage(e.data):this.onError(Error("No data received"))},r.onerror=e=>{this.onError(this._getErrorFromErrorEvent(e)),this.terminated=!0},r.onmessageerror=e=>console.error(e),r}_createNodeWorker(){let e;if(this.url)this.url.includes(":/")||this.url.startsWith("/")?this.url:this.url,this.url.endsWith(".ts")||this.url.endsWith(".mjs"),e=new r5;else if(this.source)e=new r5(this.source);else throw Error("no worker");return e.on("message",e=>{this.onMessage(e)}),e.on("error",e=>{this.onError(e)}),e.on("exit",e=>{}),e}}class sn{name;workerThread;isRunning=!0;result;_resolve=()=>{};_reject=()=>{};constructor(e,t){this.name=e,this.workerThread=t,this.result=new Promise((e,t)=>{this._resolve=e,this._reject=t})}postMessage(e,t){this.workerThread.postMessage({source:"loaders.gl",type:e,payload:t})}done(e){r8(this.isRunning),this.isRunning=!1,this._resolve(e)}error(e){r8(this.isRunning),this.isRunning=!1,this._reject(e)}}class sr{name="unnamed";source;url;maxConcurrency=1;maxMobileConcurrency=1;onDebug=()=>{};reuseWorkers=!0;props={};jobQueue=[];idleQueue=[];count=0;isDestroyed=!1;static isSupported(){return si.isSupported()}constructor(e){this.source=e.source,this.url=e.url,this.setProps(e)}destroy(){this.idleQueue.forEach(e=>e.destroy()),this.isDestroyed=!0}setProps(e){this.props={...this.props,...e},void 0!==e.name&&(this.name=e.name),void 0!==e.maxConcurrency&&(this.maxConcurrency=e.maxConcurrency),void 0!==e.maxMobileConcurrency&&(this.maxMobileConcurrency=e.maxMobileConcurrency),void 0!==e.reuseWorkers&&(this.reuseWorkers=e.reuseWorkers),void 0!==e.onDebug&&(this.onDebug=e.onDebug)}async startJob(e,t=(e,t,i)=>e.done(i),i=(e,t)=>e.error(t)){let n=new Promise(n=>(this.jobQueue.push({name:e,onMessage:t,onError:i,onStart:n}),this));return this._startQueuedJob(),await n}async _startQueuedJob(){if(!this.jobQueue.length)return;let e=this._getAvailableWorker();if(!e)return;let t=this.jobQueue.shift();if(t){this.onDebug({message:"Starting job",name:t.name,workerThread:e,backlog:this.jobQueue.length});let i=new sn(t.name,e);e.onMessage=e=>t.onMessage(i,e.type,e.payload),e.onError=e=>t.onError(i,e),t.onStart(i);try{await i.result}catch(e){console.error(`Worker exception: ${e}`)}finally{this.returnWorkerToQueue(e)}}}returnWorkerToQueue(e){!r3||this.isDestroyed||!this.reuseWorkers||this.count>this._getMaxConcurrency()?(e.destroy(),this.count--):this.idleQueue.push(e),this.isDestroyed||this._startQueuedJob()}_getAvailableWorker(){return this.idleQueue.length>0?this.idleQueue.shift()||null:this.count<this._getMaxConcurrency()?(this.count++,new si({name:`${this.name.toLowerCase()} (#${this.count} of ${this.maxConcurrency})`,source:this.source,url:this.url})):null}_getMaxConcurrency(){return r4?this.maxMobileConcurrency:this.maxConcurrency}}let ss={maxConcurrency:3,maxMobileConcurrency:1,reuseWorkers:!0,onDebug:()=>{}};class so{props;workerPools=new Map;static _workerFarm;static isSupported(){return si.isSupported()}static getWorkerFarm(e={}){return so._workerFarm=so._workerFarm||new so({}),so._workerFarm.setProps(e),so._workerFarm}constructor(e){this.props={...ss},this.setProps(e),this.workerPools=new Map}destroy(){for(let e of this.workerPools.values())e.destroy();this.workerPools=new Map}setProps(e){for(let t of(this.props={...this.props,...e},this.workerPools.values()))t.setProps(this._getWorkerPoolProps())}getWorkerPool(e){let{name:t,source:i,url:n}=e,r=this.workerPools.get(t);return r||((r=new sr({name:t,source:i,url:n})).setProps(this._getWorkerPoolProps()),this.workerPools.set(t,r)),r}_getWorkerPoolProps(){return{maxConcurrency:this.props.maxConcurrency,maxMobileConcurrency:this.props.maxMobileConcurrency,reuseWorkers:this.props.reuseWorkers,onDebug:this.props.onDebug}}}async function sa(e,t,i,n,r){let s=e.id,o=function(e,t={}){let i=t[e.id]||{},n=r3?e.workerFile||`${e.id}-worker.js`:`${e.id}-worker-node.js`,r=i.workerUrl;if(r||"compression"!==e.id||(r=t.workerUrl),"test"===(t._workerType||t?.core?._workerType)&&(r=r3?`modules/${e.module}/dist/${n}`:`modules/${e.module}/src/workers/${e.id}-worker-node.ts`),!r){let t=e.version;"latest"===t&&(t="latest");let i=t?`@${t}`:"";r=`https://unpkg.com/@loaders.gl/${e.module}${i}/dist/${n}`}return r8(r),r}(e,i),a=so.getWorkerFarm(i?.core).getWorkerPool({name:s,url:o});(i=JSON.parse(JSON.stringify(i||{})))._workerLoaderId=e.id,n=JSON.parse(JSON.stringify(n||{}));let l=await a.startJob("process-on-worker",sl.bind(null,r));l.postMessage("process",{input:t,options:i,context:n});let c=await l.result;return await c.result}async function sl(e,t,i,n){switch(i){case"done":t.done(n);break;case"error":t.error(Error(n.error));break;case"process":let{id:r,input:s,options:o}=n;try{let i=await e(s,o);t.postMessage("done",{id:r,result:i})}catch(i){let e=i instanceof Error?i.message:"unknown error";t.postMessage("error",{id:r,error:e})}break;default:console.warn(`parse-with-worker unknown message ${i}`)}}let sc=(globalThis._loadersgl_?.version||(globalThis._loadersgl_=globalThis._loadersgl_||{},globalThis._loadersgl_.version="4.5.5"),globalThis._loadersgl_.version);async function sd(e){let t=[];for await(let i of e)t.push(function(e){if(e instanceof ArrayBuffer)return e;if(ArrayBuffer.isView(e)){let{buffer:t,byteOffset:i,byteLength:n}=e;return sh(t,i,n)}return sh(e)}(i));return function(...e){var t=e;let i=t.map(e=>e instanceof ArrayBuffer?new Uint8Array(e):e),n=new Uint8Array(i.reduce((e,t)=>e+t.byteLength,0)),r=0;for(let e of i)n.set(e,r),r+=e.byteLength;return n.buffer}(...t)}function sh(e,t=0,i=e.byteLength-t){let n=new Uint8Array(e,t,i),r=new Uint8Array(n.length);return r.set(n),r.buffer}function su(e){return e&&"object"==typeof e&&e.isBuffer}function sp(e){if(su(e)||e instanceof ArrayBuffer)return e;if(rv(e))return sg(e);if(ArrayBuffer.isView(e)){let t=e.buffer;return 0===e.byteOffset&&e.byteLength===e.buffer.byteLength?t:t.slice(e.byteOffset,e.byteOffset+e.byteLength)}if("string"==typeof e)return new TextEncoder().encode(e).buffer;if(e&&"object"==typeof e&&e._toArrayBuffer)return e._toArrayBuffer();throw Error("toArrayBuffer")}function sf(e){if(e instanceof ArrayBuffer)return e;if(rv(e))return sg(e);let{buffer:t,byteOffset:i,byteLength:n}=e;return t instanceof ArrayBuffer&&0===i&&n===t.byteLength?t:sg(t,i,n)}function sg(e,t=0,i=e.byteLength-t){let n=new Uint8Array(e,t,i),r=new Uint8Array(n.length);return r.set(n),r.buffer}async function*sm(e,t){let i=t?.chunkSize||1048576,n=0;for(;n<e.size;){let t=n+i,r=await e.slice(n,t).arrayBuffer();n=t,yield r}}function sv(e,t){return rG?s_(e,t):sy(e,t)}async function*s_(e,t){let i,n=e.getReader();try{for(;;){let e=i||n.read();t?._streamReadAhead&&(i=n.read());let{done:r,value:s}=await e;if(r)return;yield sp(s)}}catch(e){n.releaseLock()}}async function*sy(e,t){for await(let t of e)yield sp(t)}let sx="Cannot convert supplied data type";async function sb(e,t,i){let n,r;if("string"==typeof e||r_(e)){var s,o=e;if(t.text&&"string"==typeof o)return o;if(su(o)&&(o=o.buffer),r_(o)){let e=ArrayBuffer.isView(s=o)?s:new Uint8Array(s);return t.text&&!t.binary?new TextDecoder("utf8").decode(e):sp(e)}throw Error(sx)}if(rx(e)&&(e=await rR(e)),ry(e))return await rz(e),t.binary?await e.arrayBuffer():await e.text();if(rb(e)&&(e=function(e,t){if("string"==typeof e)return function*(e,t){let i=t?.chunkSize||262144,n=0,r=new TextEncoder;for(;n<e.length;){let t=Math.min(e.length-n,i),s=e.slice(n,n+t);n+=t,yield sf(r.encode(s))}}(e,t);if(e instanceof ArrayBuffer)return function*(e,t={}){let{chunkSize:i=262144}=t,n=0;for(;n<e.byteLength;){let t=Math.min(e.byteLength-n,i),r=new ArrayBuffer(t),s=new Uint8Array(e,n,t);new Uint8Array(r).set(s),n+=t,yield r}}(e,t);if(rx(e))return sm(e,t);if(rb(e))return sv(e,t);if(ry(e)){let i=e.body;if(!i)throw Error("Readable stream not available on Response");return sv(i,t)}throw Error("makeIterator")}(e,i)),(n=e)&&"function"==typeof n[Symbol.iterator]||(r=e)&&"function"==typeof r[Symbol.asyncIterator])return sd(e);throw Error(sx)}var sw=rF,rF=rF,sw=rF;let sP="4.5.5",sC=sP[0]>="0"&&sP[0]<="9"?`v${sP}`:"",sS=(l=new tN.f({id:"loaders.gl"}),globalThis.loaders||={},globalThis.loaders.log=l,globalThis.loaders.version=sC,globalThis.probe||={},globalThis.probe.loaders=l,l),sE=()=>{let e=rZ();return e.loaderRegistry=e.loaderRegistry||[],e.loaderRegistry},sM=/\.([^.]+)$/;async function sL(e,t=[],i,n){if(!sj(e))return null;let r=rK(i||{});if(r.core||={},e instanceof Response&&sk(e)){let i=sA(await e.clone().text(),t,{...r,core:{...r.core,nothrow:!0}},n);if(i)return i}let s=sA(e,t,{...r,core:{...r.core,nothrow:!0}},n);if(s)return s;if(rx(e)&&(s=sA(e=await e.slice(0,10).arrayBuffer(),t,r,n)),!s&&e instanceof Response&&sk(e)&&(s=sA(await e.clone().text(),t,r,n)),!s&&!r.core.nothrow)throw Error(sT(e));return s}function sk(e){let t=rI(e);return!!(t&&(t.startsWith("text/")||"application/json"===t||t.endsWith("+json")))}function sA(e,t=[],i,n){var r,s,o,a,l,c;let d,h,u,p,f,g,m;if(!sj(e))return null;let v=rK(i||{});if(v.core||={},t&&!Array.isArray(t))return rC(t);let _=[];t&&(_=_.concat(t)),v.core.ignoreRegisteredLoaders||_.push(...sE()),function(e){for(let t of e)rC(t)}(_);let y=(r=e,s=_,o=v,a=n,d=rO(r),h=rI(r),u=rT(d)||a?.url,p=null,f="",o?.core?.mimeType&&(p=sO(s,o?.core?.mimeType),f=`match forced by supplied MIME type ${o?.core?.mimeType}`),p=p||(l=s,(m=(g=(c=u)&&sM.exec(c))&&g[1])?function(e,t){for(let i of(t=t.toLowerCase(),e))for(let e of i.extensions)if(e.toLowerCase()===t)return i;return null}(l,m):null),f=f||(p?`matched url ${u}`:""),p=p||sO(s,h),f=f||(p?`matched MIME type ${h}`:""),p=p||function(e,t){if(!t)return null;for(let i of e)if("string"==typeof t){if(function(e,t){return t.testText?t.testText(e):(Array.isArray(t.tests)?t.tests:[t.tests]).some(t=>e.startsWith(t))}(t,i))return i}else if(ArrayBuffer.isView(t)){if(sI(t.buffer,t.byteOffset,i))return i}else if(t instanceof ArrayBuffer&&sI(t,0,i))return i;return null}(s,r),f=f||(p?`matched initial data ${sR(r)}`:""),o?.core?.fallbackMimeType&&(p=p||sO(s,o?.core?.fallbackMimeType),f=f||(p?`matched fallback MIME type ${h}`:"")),f&&sS.log(1,`selectLoader selected ${p?.name}: ${f}.`),p);if(!y&&!v.core.nothrow)throw Error(sT(e));return y}function sj(e){return!(e instanceof Response)||204!==e.status}function sT(e){let t=rO(e),i=rI(e),n="No valid loader found (";n+=(t?`${sw.filename(t)}, `:"no url provided, ")+`MIME type: ${i?`"${i}"`:"not provided"}, `;let r=e?sR(e):"";return n+((r?` first bytes: "${r}"`:"first bytes: not available")+")")}function sO(e,t){for(let i of e)if(i.mimeTypes?.some(e=>rk(t,e))||rk(t,`application/x.${i.id}`))return i;return null}function sI(e,t,i){return(Array.isArray(i.tests)?i.tests:[i.tests]).some(i=>(function(e,t,i){if(r_(i))return function(e,t,i){if(i=i||e.byteLength,e.byteLength<i||t.byteLength<i)return!1;let n=new Uint8Array(e),r=new Uint8Array(t);for(let e=0;e<n.length;++e)if(n[e]!==r[e])return!1;return!0}(i,e,i.byteLength);switch(typeof i){case"function":return i(sf(e));case"string":let n=sz(e,t,i.length);return i===n;default:return!1}})(e,t,i))}function sR(e,t=5){return"string"==typeof e?e.slice(0,t):ArrayBuffer.isView(e)?sz(e.buffer,e.byteOffset,t):e instanceof ArrayBuffer?sz(e,0,t):""}function sz(e,t,i){if(e.byteLength<t+i)return"";let n=new DataView(e),r="";for(let e=0;e<i;e++)r+=String.fromCharCode(n.getUint8(t+e));return r}async function sN(e,t,i,n){var r,s,o,a,l,c,d;let h,u;!t||Array.isArray(t)||rP(t)||(n=void 0,i=t,t=void 0),e=await e,i=i||{};let p=rO(e),f=function(e,t){let i;if(e&&!Array.isArray(e))return e;if(e&&(i=Array.isArray(e)?e:[e]),t&&t.loaders){let e=Array.isArray(t.loaders)?t.loaders:[t.loaders];i=i?[...i,...e]:e}return i&&i.length?i:void 0}(t,n),g=await sL(e,f,i);if(!g)return null;let m=(function(e,t){for(let i of(rJ(e,null,rH,rq,t),t)){let n=e&&e[i.id]||{},r=i.options&&i.options[i.id]||{},s=i.deprecatedOptions&&i.deprecatedOptions[i.id]||{};rJ(n,i.id,r,s,t)}}(r=i,s=Array.isArray(s=(s=f)||[])?s:[s]),rK((o=g,a=r,l=p,u={...h=o.options||{}},h.core&&(u.core={...h.core}),r0(u),u.core?.log===null&&(u.core={...u.core,log:new rV}),rQ(u,rK(rX())),rQ(u,rK(a)),c=u,(d=l)&&c.core?.baseUrl===void 0&&(c.core||={},c.core.baseUrl=rF.dirname(rT(d))),function(e){let t=e.core;if(t)for(let i of rY)void 0!==t[i]&&(e[i]=t[i])}(u),u)));return n=function(e,t,i){if(i)return i;let n={fetch:r1(t,e),...e};if(n.url){let e,t=rT(n.url);n.baseUrl=t,e=n.url.match(rj),n.queryString=e&&e[0],n.filename=sw.filename(t),n.baseUrl=rF.dirname(t)}return Array.isArray(n.loaders)||(n.loaders=null),n}({url:p,_parse:sN,loaders:f},m,n||null),await sD(g,e,m,n)}async function sD(e,t,i,n){if(!function(e,t=sc){r8(e,"no worker provided");e.version}(e),i=function e(t,i,n=0){if(n>3)return i;let r={...t};for(let[t,s]of Object.entries(i))s&&"object"==typeof s&&!Array.isArray(s)?r[t]=e(r[t]||{},i[t],n+1):r[t]=i[t];return r}(e.options||{},i),ry(t)){let{ok:e,redirected:i,status:r,statusText:s,type:o,url:a}=t;n.response={headers:Object.fromEntries(t.headers.entries()),ok:e,redirected:i,status:r,statusText:s,type:o,url:a}}if(t=await sb(t,e,i),e.parseTextSync&&"string"==typeof t)return e.parseTextSync(t,i,n);if(function(e,t){if(!so.isSupported())return!1;let i=t?._nodeWorkers??t?.core?._nodeWorkers;if(!r3&&!i)return!1;let n=t?.worker??t?.core?.worker;return!!(e.worker&&n)}(e,i))return await sa(e,t,i,n,sN);if(e.parseText&&"string"==typeof t)return await e.parseText(t,i,n);if(e.parse)return await e.parse(t,i,n);throw r8(!e.parseSync),Error(`${e.id} loader - no parser found and worker is disabled`)}async function sB(e,t,i,n){let r,s;Array.isArray(t)||rP(t)?(r=t,s=i):(r=[],s=t);let o=r1(s),a=e;if("string"==typeof e&&(a=await o(e)),rx(e)&&(a=await o(e)),"string"==typeof e){let t=rK(s||{});t.core?.baseUrl||(s={...s,core:{...s?.core,baseUrl:e}})}return Array.isArray(r),await sN(a,r,s)}class sF{constructor(e,t,i){this._loadCount=0,this._subscribers=new Set,this.id=e,this.context=i,this.setData(t)}subscribe(e){this._subscribers.add(e)}unsubscribe(e){this._subscribers.delete(e)}inUse(){return this._subscribers.size>0}delete(){}getData(){return this.isLoaded?this._error?Promise.reject(this._error):this._content:this._loader.then(()=>this.getData())}setData(e,t){if(e===this._data&&!t)return;this._data=e;let i=++this._loadCount,n=e;for(let t of("string"==typeof e&&(n=sB(e)),n instanceof Promise?(this.isLoaded=!1,this._loader=n.then(e=>{this._loadCount===i&&(this.isLoaded=!0,this._error=void 0,this._content=e)}).catch(e=>{this._loadCount===i&&(this.isLoaded=!0,this._error=e||!0)})):(this.isLoaded=!0,this._error=void 0,this._content=e),this._subscribers))t.onChange(this.getData())}}class sU{constructor(e){this.protocol=e.protocol||"resource://",this._context={device:e.device,gl:e.device?.gl,resourceManager:this},this._resources={},this._consumers={},this._pruneRequest=null}contains(e){return!!e.startsWith(this.protocol)||e in this._resources}add({resourceId:e,data:t,forceUpdate:i=!1,persistent:n=!0}){let r=this._resources[e];r?r.setData(t,i):(r=new sF(e,t,this._context),this._resources[e]=r),r.persistent=n}remove(e){let t=this._resources[e];t&&(t.delete(),delete this._resources[e])}unsubscribe({consumerId:e}){let t=this._consumers[e];if(t){for(let e in t){let i=t[e],n=this._resources[i.resourceId];n&&n.unsubscribe(i)}delete this._consumers[e],this.prune()}}subscribe({resourceId:e,onChange:t,consumerId:i,requestId:n="default"}){let{_resources:r,protocol:s}=this;e.startsWith(s)&&(r[e=e.replace(s,"")]||this.add({resourceId:e,data:null,persistent:!1}));let o=r[e];if(this._track(i,n,o,t),o)return o.getData()}prune(){this._pruneRequest||(this._pruneRequest=setTimeout(()=>this._prune(),0))}finalize(){for(let e in this._resources)this._resources[e].delete()}_track(e,t,i,n){let r=this._consumers,s=r[e]=r[e]||{},o=s[t],a=o&&o.resourceId&&this._resources[o.resourceId];a&&(a.unsubscribe(o),this.prune()),i&&(o?(o.onChange=n,o.resourceId=i.id):o={onChange:n,resourceId:i.id},s[t]=o,i.subscribe(o))}_prune(){for(let e of(this._pruneRequest=null,Object.keys(this._resources))){let t=this._resources[e];t.persistent||t.inUse()||(t.delete(),delete this._resources[e])}}}let sV=new class{constructor(e={}){this._pool=[],this.opts={overAlloc:2,poolSize:100},this.setOptions(e)}setOptions(e){Object.assign(this.opts,e)}allocate(e,t,{size:i=1,type:n,padding:r=0,copy:s=!1,initialize:o=!1,maxCount:a}){let l=n||e&&e.constructor||Float32Array,c=t*i+r;if(ArrayBuffer.isView(e)){if(c<=e.length)return e;if(c*e.BYTES_PER_ELEMENT<=e.buffer.byteLength)return new l(e.buffer,0,c)}let d=1/0;a&&(d=a*i+r);let h=this._allocate(l,c,o,d);return e&&s?h.set(e):o||h.fill(0,0,4),this._release(e),h}release(e){this._release(e)}_allocate(e,t,i,n){let r=Math.max(Math.ceil(t*this.opts.overAlloc),1);r>n&&(r=n);let s=this._pool,o=e.BYTES_PER_ELEMENT*r,a=s.findIndex(e=>e.byteLength>=o);if(a>=0){let t=new e(s.splice(a,1)[0],0,r);return i&&t.fill(0),t}return new e(r)}_release(e){if(!ArrayBuffer.isView(e))return;let t=this._pool,{buffer:i}=e,{byteLength:n}=i,r=t.findIndex(e=>e.byteLength>=n);r<0?t.push(i):(r>0||t.length<this.opts.poolSize)&&t.splice(r,0,i),t.length>this.opts.poolSize&&t.shift()}};function sW(){return[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}function sG(e,t){let i=e%t;return i<0?t+i:i}let s$=new nm;function sH(e,t,i,n){s$.set(e,t,i);let r=s$.len();return{distance:n/r,normal:new nm(-e/r,-t/r,-i/r)}}function sq(e,t){let{size:i=1,startIndex:n=0}=t,s=void 0!==t.endIndex?t.endIndex:e.length,o=(s-n)/i;r=sV.allocate(r,o,{type:Float32Array,size:2*i});let a=n,l=0;for(;a<s;){for(let t=0;t<i;t++){let n=e[a++];r[l+t]=n,r[l+t+i]=n-Math.fround(n)}l+=2*i}return r.subarray(0,o*i*2)}function sY(e){let t=null,i=!1;for(let n of e)n&&(t?(i||(t=[[t[0][0],t[0][1]],[t[1][0],t[1][1]]],i=!0),t[0][0]=Math.min(t[0][0],n[0][0]),t[0][1]=Math.min(t[0][1],n[0][1]),t[1][0]=Math.max(t[1][0],n[1][0]),t[1][1]=Math.max(t[1][1],n[1][1])):t=n);return t}var tE=tE,sZ=tE,nA=tE,nM=tE;let sX=Math.PI/180,sK=sW(),sJ=[0,0,0],sQ={unitsPerMeter:[1,1,1],metersPerUnit:[1,1,1]};class s0{constructor(e={}){this._frustumPlanes={},this.id=e.id||this.constructor.displayName||"viewport",this.x=e.x||0,this.y=e.y||0,this.width=e.width||1,this.height=e.height||1,this.zoom=e.zoom||0,this.padding=e.padding,this.distanceScales=e.distanceScales||sQ,this.focalDistance=e.focalDistance||1,this.position=e.position||sJ,this.modelMatrix=e.modelMatrix||null;let{longitude:t,latitude:i}=e;this.isGeospatial=Number.isFinite(i)&&Number.isFinite(t),this._initProps(e),this._initMatrices(e),this.equals=this.equals.bind(this),this.project=this.project.bind(this),this.unproject=this.unproject.bind(this),this.projectPosition=this.projectPosition.bind(this),this.unprojectPosition=this.unprojectPosition.bind(this),this.projectFlat=this.projectFlat.bind(this),this.unprojectFlat=this.unprojectFlat.bind(this)}get subViewports(){return null}get metersPerPixel(){return this.distanceScales.metersPerUnit[2]/this.scale}get projectionMode(){return this.isGeospatial?this.zoom<12?ik.WEB_MERCATOR:ik.WEB_MERCATOR_AUTO_OFFSET:ik.IDENTITY}equals(e){return e instanceof s0&&(this===e||e.width===this.width&&e.height===this.height&&e.scale===this.scale&&e.projectionMode===this.projectionMode&&e.resolution===this.resolution&&i6(e.distanceScales.unitsPerMeter,this.distanceScales.unitsPerMeter)&&i6(e.projectionMatrix,this.projectionMatrix)&&i6(e.viewMatrix,this.viewMatrix))}project(e,{topLeft:t=!0}={}){let i=n$(this.projectPosition(e),this.pixelProjectionMatrix),[n,r]=i,s=t?r:this.height-r;return 2===e.length?[n,s]:[n,s,i[2]]}unproject(e,{topLeft:t=!0,targetZ:i}={}){let[n,r,s]=e,o=t?r:this.height-r,a=i&&i*this.distanceScales.unitsPerMeter[2],l=nH([n,o,s],this.pixelUnprojectionMatrix,a),[c,d,h]=this.unprojectPosition(l);return Number.isFinite(s)?[c,d,h]:Number.isFinite(i)?[c,d,i]:[c,d]}projectPosition(e){let[t,i]=this.projectFlat(e);return[t,i,(e[2]||0)*this.distanceScales.unitsPerMeter[2]]}unprojectPosition(e){let[t,i]=this.unprojectFlat(e);return[t,i,(e[2]||0)*this.distanceScales.metersPerUnit[2]]}projectFlat(e){if(this.isGeospatial){let t=nD(e);return t[1]=i3(t[1],-318,830),t}return e}unprojectFlat(e){return this.isGeospatial?nB(e):e}getBounds(e={}){let t={targetZ:e.z||0},i=this.unproject([0,0],t),n=this.unproject([this.width,0],t),r=this.unproject([0,this.height],t),s=this.unproject([this.width,this.height],t);return[Math.min(i[0],n[0],r[0],s[0]),Math.min(i[1],n[1],r[1],s[1]),Math.max(i[0],n[0],r[0],s[0]),Math.max(i[1],n[1],r[1],s[1])]}getDistanceScales(e){return e&&this.isGeospatial?nU({longitude:e[0],latitude:e[1],highPrecision:!0}):this.distanceScales}containsPixel({x:e,y:t,width:i=1,height:n=1}){return e<this.x+this.width&&this.x<e+i&&t<this.y+this.height&&this.y<t+n}getFrustumPlanes(){var e;return this._frustumPlanes.near?this._frustumPlanes:(Object.assign(this._frustumPlanes,{left:sH((e=this.viewProjectionMatrix)[3]+e[0],e[7]+e[4],e[11]+e[8],e[15]+e[12]),right:sH(e[3]-e[0],e[7]-e[4],e[11]-e[8],e[15]-e[12]),bottom:sH(e[3]+e[1],e[7]+e[5],e[11]+e[9],e[15]+e[13]),top:sH(e[3]-e[1],e[7]-e[5],e[11]-e[9],e[15]-e[13]),near:sH(e[3]+e[2],e[7]+e[6],e[11]+e[10],e[15]+e[14]),far:sH(e[3]-e[2],e[7]-e[6],e[11]-e[10],e[15]-e[14])}),this._frustumPlanes)}panByPosition(e,t,i){return null}_initProps(e){let t=e.longitude,i=e.latitude;this.isGeospatial&&(Number.isFinite(e.zoom)||(this.zoom=function(e){let{latitude:t}=e;return nO(Number.isFinite(t)),nE(4003e4*Math.cos(t*nz))-9}({latitude:i})+Math.log2(this.focalDistance)),this.distanceScales=e.distanceScales||nU({latitude:i,longitude:t}));let n=Math.pow(2,this.zoom);this.scale=n;let{position:r,modelMatrix:s}=e,o=sJ;if(r&&(o=s?new nb(s).transformAsVector(r,[]):r),this.isGeospatial){let e=this.projectPosition([t,i,0]);this.center=new nm(o).scale(this.distanceScales.unitsPerMeter).add(e)}else this.center=this.projectPosition(o)}_initMatrices(e){var t;let{viewMatrix:i=sK,projectionMatrix:n=null,orthographic:r=!1,fovyRadians:s,fovy:o=75,near:a=.1,far:l=1e3,padding:c=null,focalDistance:d=1}=e;this.viewMatrixUncentered=i,this.viewMatrix=new nb().multiplyRight(i).translate(new nm(this.center).negate()),this.projectionMatrix=n||function({width:e,height:t,orthographic:i,fovyRadians:n,focalDistance:r,padding:s,near:o,far:a}){let l=e/t,c=i?new nb().orthographic({fovy:n,aspect:l,focalDistance:r,near:o,far:a}):new nb().perspective({fovy:n,aspect:l,near:o,far:a});if(s){let{left:i=0,right:n=0,top:r=0,bottom:o=0}=s,a=i3((i+e-n)/2,0,e)-e/2,l=i3((r+t-o)/2,0,t)-t/2;c[8]-=2*a/e,c[9]+=2*l/t}return c}({width:this.width,height:this.height,orthographic:r,fovyRadians:s||o*sX,focalDistance:d,padding:c,near:a,far:l});let h=sW();tE.multiply(h,h,this.projectionMatrix),tE.multiply(h,h,this.viewMatrix),this.viewProjectionMatrix=h,this.viewMatrixInverse=sZ.invert([],this.viewMatrix)||this.viewMatrix,this.cameraPosition=[(t=this.viewMatrixInverse)[12],t[13],t[14]];let u=sW(),p=sW();nA.scale(u,u,[this.width/2,-this.height/2,1]),nM.translate(u,u,[1,-1,0]),tE.multiply(p,u,this.viewProjectionMatrix),this.pixelProjectionMatrix=p,this.pixelUnprojectionMatrix=sZ.invert(sW(),this.pixelProjectionMatrix),this.pixelUnprojectionMatrix||tD.warn("Pixel project matrix not invertible")()}}s0.displayName="Viewport";let s1=s0;class s2{constructor(e,t){this._lastRenderedLayers=[],this._needsRedraw=!1,this._needsUpdate=!1,this._nextLayers=null,this._debug=!1,this._defaultShaderModulesChanged=!1,this.activateViewport=e=>{ru("layerManager.activateViewport",this,e),e&&(this.context.viewport=e)};let{deck:i,stats:n,viewport:r,timeline:s}=t||{};this.layers=[],this.resourceManager=new sU({device:e,protocol:"deck://"}),this.context={mousePosition:null,userData:{},layerManager:this,device:e,gl:e?.gl,deck:i,shaderAssembler:function(e){let t=eY.j.getDefaultShaderAssembler(e);for(let e of re)t.addDefaultModule(e);for(let i of(t._hookFunctions.length=0,"glsl"===e?rt:ri))t.addShaderHook(i);return t}(e?.info?.shadingLanguage||"glsl"),defaultShaderModules:[ts],renderPass:void 0,stats:n||new rf.f({id:"deck.gl"}),viewport:r||new s1({id:"DEFAULT-INITIAL-VIEWPORT"}),timeline:s||new eq,resourceManager:this.resourceManager,onError:void 0},Object.seal(this)}finalize(){for(let e of(this.resourceManager.finalize(),this.layers))this._finalizeLayer(e)}needsRedraw(e={clearRedrawFlags:!1}){let t=this._needsRedraw;for(let i of(e.clearRedrawFlags&&(this._needsRedraw=!1),this.layers)){let n=i.getNeedsRedraw(e);t=t||n}return t}needsUpdate(){return this._nextLayers&&this._nextLayers!==this._lastRenderedLayers?"layers changed":this._defaultShaderModulesChanged?"shader modules changed":this._needsUpdate}setNeedsRedraw(e){this._needsRedraw=this._needsRedraw||e}setNeedsUpdate(e){this._needsUpdate=this._needsUpdate||e}getLayers({layerIds:e}={}){return e?this.layers.filter(t=>e.find(e=>0===t.id.indexOf(e))):this.layers}setProps(e){"debug"in e&&(this._debug=e.debug),"userData"in e&&(this.context.userData=e.userData),"layers"in e&&(this._nextLayers=e.layers),"onError"in e&&(this.context.onError=e.onError)}setLayers(e,t){ru("layerManager.setLayers",this,t,e),this._lastRenderedLayers=e;let i=rp(e,Boolean);for(let e of i)e.context=this.context;this._updateLayers(this.layers,i)}updateLayers(){let e=this.needsUpdate();e&&(this.setNeedsRedraw(`updating layers: ${e}`),this.setLayers(this._nextLayers||this._lastRenderedLayers,e)),this._nextLayers=null}addDefaultShaderModule(e){let{defaultShaderModules:t}=this.context;t.find(t=>t.name===e.name)||(t.push(e),this._defaultShaderModulesChanged=!0)}removeDefaultShaderModule(e){let{defaultShaderModules:t}=this.context,i=t.findIndex(t=>t.name===e.name);i>=0&&(t.splice(i,1),this._defaultShaderModulesChanged=!0)}_handleError(e,t,i){i.raiseError(t,`${e} of ${i}`)}_updateLayers(e,t){let i={};for(let t of e)i[t.id]?tD.warn(`Multiple old layers with same id ${t.id}`)():i[t.id]=t;if(this._defaultShaderModulesChanged){for(let t of e)t.setNeedsUpdate(),t.setChangeFlags({extensionsChanged:!0});this._defaultShaderModulesChanged=!1}let n=[];this._updateSublayersRecursively(t,i,n),this._finalizeOldLayers(i);let r=!1;for(let e of n)if(e.hasUniformTransition()){r=`Uniform transition in ${e}`;break}this._needsUpdate=r,this.layers=n}_updateSublayersRecursively(e,t,i){for(let n of e){n.context=this.context;let e=t[n.id];null===e&&tD.warn(`Multiple new layers with same id ${n.id}`)(),t[n.id]=null;let r=null;try{this._debug&&e!==n&&n.validateProps(),e?(this._transferLayerState(e,n),this._updateLayer(n)):this._initializeLayer(n),i.push(n),r=n.isComposite?n.getSubLayers():null}catch(e){this._handleError("matching",e,n)}r&&this._updateSublayersRecursively(r,t,i)}}_finalizeOldLayers(e){for(let t in e){let i=e[t];i&&this._finalizeLayer(i)}}_initializeLayer(e){try{e._initialize(),e.lifecycle="Initialized"}catch(t){this._handleError("initialization",t,e)}}_transferLayerState(e,t){t._transferState(e),t.lifecycle="Matched. State transferred from previous layer",t!==e&&(e.lifecycle="Discarded. Awaiting garbage collection")}_updateLayer(e){try{e._update()}catch(t){this._handleError("update",t,e)}}_finalizeLayer(e){this._needsRedraw=this._needsRedraw||`finalized ${e}`,e.lifecycle="No longer matched. Awaiting garbage collection";try{e._finalize(),e.lifecycle="Finalized! Awaiting garbage collection"}catch(t){this._handleError("finalization",t,e)}}}function s3(e,t,i){if(e===t)return!0;if(!i||!e||!t)return!1;if(Array.isArray(e)){if(!Array.isArray(t)||e.length!==t.length)return!1;for(let n=0;n<e.length;n++)if(!s3(e[n],t[n],i-1))return!1;return!0}if(Array.isArray(t))return!1;if("object"==typeof e&&"object"==typeof t){let n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(let r of n)if(!t.hasOwnProperty(r)||!s3(e[r],t[r],i-1))return!1;return!0}return!1}let s4="default-canvas";class s6{constructor(e){this.views=[],this.width=100,this.height=100,this.viewState={},this.controllers={},this.timeline=e.timeline,this._viewports=[],this._viewportMap={},this._isUpdating=!1,this._needsRedraw="First render",this._needsUpdate="Initialize",this._eventManager=e.eventManager,this._eventManagers=e.eventManagers||{},this._viewEventManagers={},this._eventCallbacks={onViewStateChange:e.onViewStateChange,onInteractionStateChange:e.onInteractionStateChange},this._pickPosition=e.pickPosition,this._getCanvasContext=e.getCanvasContext,Object.seal(this),this.setProps(e)}finalize(){for(let e in this.controllers){let t=this.controllers[e];t&&t.finalize()}this.controllers={}}needsRedraw(e={clearRedrawFlags:!1}){let t=this._needsRedraw;return e.clearRedrawFlags&&(this._needsRedraw=!1),t}setNeedsUpdate(e){this._needsUpdate=this._needsUpdate||e,this._needsRedraw=this._needsRedraw||e}updateViewStates(){for(let e in this.controllers){let t=this.controllers[e];t&&t.updateTransition()}}getViewports(e){return e?this._viewports.filter(t=>{let i=!e.canvasId||this.getCanvasId(t.id)===e.canvasId,n=!("x"in e)||t.containsPixel(e);return i&&n}):this._viewports}getViews(){let e={};return this.views.forEach(t=>{e[t.id]=t}),e}getView(e){return this.views.find(t=>t.id===e)}getViewState(e){let t="string"==typeof e?this.getView(e):e,i=t&&this.viewState[t.getViewStateId()]||this.viewState;return t?t.filterViewState(i):i}getViewport(e){return this._viewportMap[e]}getCanvasId(e){let t="string"==typeof e?this.getView(e):e;return t?this._viewEventManagers[t.id]?.canvasId||this._getCanvasIdFromView(t):void 0}unproject(e,t){let i=this.getViewports(),n={x:e[0],y:e[1]};for(let r=i.length-1;r>=0;--r){let s=i[r];if(s.containsPixel(n)){let i=e.slice();return i[0]-=s.x,i[1]-=s.y,s.unproject(i,t)}}return null}setProps(e){e.views&&this._setViews(e.views),e.viewState&&this._setViewState(e.viewState),("width"in e||"height"in e)&&this._setSize(e.width,e.height),"pickPosition"in e&&(this._pickPosition=e.pickPosition),"eventManagers"in e&&this._setEventManagers(e.eventManagers||{}),this._isUpdating||this._update()}_update(){this._isUpdating=!0;try{this._needsUpdate&&(this._needsUpdate=!1,this._rebuildViewports()),this._needsUpdate&&(this._needsUpdate=!1,this._rebuildViewports())}finally{this._isUpdating=!1}}_hasViewState(e){let t=e.props.viewState;if(t&&"object"==typeof t&&!t.id||this.viewState[e.getViewStateId()])return!0;let i=Object.values(this.viewState);return 0===i.length||i.some(e=>!e||"object"!=typeof e||Array.isArray(e))}_setSize(e,t){(e!==this.width||t!==this.height)&&(this.width=e,this.height=t,this.setNeedsUpdate("Size changed"))}_setViews(e){if(e=rp(e,Boolean),this._diffViews(e,this.views)){let t=new Set;for(let i of e)t.has(i.id)&&tD.warn(`Multiple views with same id ${i.id}`)(),t.add(i.id);this.setNeedsUpdate("views changed")}this.views=e}_setViewState(e){e?(s3(e,this.viewState,3)||this.setNeedsUpdate("viewState changed"),this.viewState=e):tD.warn("missing `viewState` or `initialViewState`")()}_setEventManagers(e){this._eventManagers!==e&&(this._eventManagers=e,this.setNeedsUpdate("eventManagers changed"))}_getCanvasIdFromView(e){return e.props.canvasId||this._getCanvasContext?.(e.id)?.id||s4}_getCanvasDimensions(e){let t=this._getCanvasContext?.(e.id),[i,n]=t?.getCSSSize()||[this.width,this.height];return{width:i,height:n}}_getViewEventManager(e){let t=this.getCanvasId(e)||s4;return{canvasId:t,eventManager:this._eventManagers[t]||this._eventManager}}_startViewportRebuild(){let e=this.controllers,t=this._viewEventManagers;return this._viewports=[],this.controllers={},this._viewEventManagers={},{oldControllers:e,oldViewEventManagers:t}}_getReusableController(e,t,i){return e&&(t?.canvasId!==i.canvasId||t?.eventManager!==i.eventManager)?(e.finalize(),null):e}_createController(e,t){return new t.type({timeline:this.timeline,eventManager:this._getViewEventManager(e).eventManager,onViewStateChange:this._eventCallbacks.onViewStateChange,onStateChange:this._eventCallbacks.onInteractionStateChange,makeViewport:t=>this.getView(e.id)?.makeViewport({viewState:t,...this._getCanvasDimensions(e)}),pickPosition:(t,i)=>this._pickPosition?.(t,i,e.id)})}_updateController(e,t,i,n){let r=e.controller;if(r&&i){let s={...t,...r,id:e.id,x:i.x,y:i.y,width:i.width,height:i.height};return n&&n.constructor===r.type||(n=this._createController(e,s)),n&&n.setProps(s),n}return null}_rebuildViewports(){let{views:e}=this,{oldControllers:t,oldViewEventManagers:i}=this._startViewportRebuild(),n=new Map;e.forEach((e,t)=>{n.has(e.id)||n.set(e.id,t)});let r=!1;for(let s=e.length;s--;){let o=e[s],{width:a,height:l}=this._getCanvasDimensions(o),c=this.getViewState(o),d=o.makeViewport({viewState:c,width:a,height:l});if(n.get(o.id)!==s){d&&this._viewports.unshift(d);continue}let h=this._getViewEventManager(o);this._viewEventManagers[o.id]=h;let u=this._getReusableController(t[o.id],i[o.id],h),p=!!o.controller;p&&!this._hasViewState(o)&&(p=!1),p&&!u&&(r=!0),(r||!p)&&u&&(u.finalize(),u=null),this.controllers[o.id]=p?this._updateController(o,c,d,u):null,d&&this._viewports.unshift(d)}for(let e in t){let i=t[e];i&&!this.controllers[e]&&i.finalize()}this._buildViewportMap()}_buildViewportMap(){this._viewportMap={},this._viewports.forEach(e=>{e.id&&(this._viewportMap[e.id]=this._viewportMap[e.id]||e)})}_diffViews(e,t){return e.length!==t.length||e.some((i,n)=>!e[n].equals(t[n]))}}let s5=/^(?:\d+\.?\d*|\.\d+)$/;function s8(e){switch(typeof e){case"number":if(!Number.isFinite(e))throw Error(`Could not parse position string ${e}`);return{type:"literal",value:e};case"string":try{let t=function(e){let t=[],i=0;for(;i<e.length;){let n=e[i];if(/\s/.test(n)){i++;continue}if("+"===n||"-"===n||"("===n||")"===n||"%"===n){t.push({type:"symbol",value:n}),i++;continue}if(oe(n)||"."===n){let r=i,s="."===n;for(i++;i<e.length;){let t=e[i];if(oe(t)){i++;continue}if("."===t&&!s){s=!0,i++;continue}break}let o=e.slice(r,i);if(!s5.test(o))throw Error("Invalid number token");t.push({type:"number",value:parseFloat(o)});continue}if(ot(n)){let n=i;for(;i<e.length&&ot(e[i]);)i++;let r=e.slice(n,i).toLowerCase();t.push({type:"word",value:r});continue}throw Error("Invalid token in position string")}return t}(e);return new s9(t).parseExpression()}catch(i){let t=i instanceof Error?i.message:String(i);throw Error(`Could not parse position string ${e}: ${t}`)}default:throw Error(`Could not parse position string ${e}`)}}function s7(e,t){return function e(t,i){switch(t.type){case"literal":return t.value;case"percentage":return Math.round(t.value*i);case"binary":let n=e(t.left,i),r=e(t.right,i);return"+"===t.operator?n+r:n-r;default:throw Error("Unknown layout expression type")}}(e,t)}class s9{constructor(e){this.index=0,this.tokens=e}parseExpression(){let e=this.parseBinaryExpression();if(this.index<this.tokens.length)throw Error("Unexpected token at end of expression");return e}parseBinaryExpression(){var e;let t=this.parseFactor(),i=this.peek();for(;(e=i)&&"symbol"===e.type&&("+"===e.value||"-"===e.value);){this.index++;let e=this.parseFactor();t={type:"binary",operator:i.value,left:t,right:e},i=this.peek()}return t}parseFactor(){let e=this.peek();if(!e)throw Error("Unexpected end of expression");if("symbol"===e.type&&"+"===e.value)return this.index++,this.parseFactor();if("symbol"===e.type&&"-"===e.value)return this.index++,{type:"binary",operator:"-",left:{type:"literal",value:0},right:this.parseFactor()};if("symbol"===e.type&&"("===e.value){this.index++;let e=this.parseBinaryExpression();if(!this.consumeSymbol(")"))throw Error("Missing closing parenthesis");return e}if("word"===e.type&&"calc"===e.value){if(this.index++,!this.consumeSymbol("("))throw Error("Missing opening parenthesis after calc");let e=this.parseBinaryExpression();if(!this.consumeSymbol(")"))throw Error("Missing closing parenthesis");return e}if("number"===e.type){this.index++;let t=e.value,i=this.peek();return i&&"symbol"===i.type&&"%"===i.value?(this.index++,{type:"percentage",value:t/100}):(i&&"word"===i.type&&"px"===i.value&&this.index++,{type:"literal",value:t})}throw Error("Unexpected token in expression")}consumeSymbol(e){let t=this.peek();return!!t&&"symbol"===t.type&&t.value===e&&(this.index++,!0)}peek(){return this.tokens[this.index]||null}}function oe(e){return e>="0"&&e<="9"}function ot(e){return e>="a"&&e<="z"||e>="A"&&e<="Z"}function oi(e,...t){let i=Object.assign(Object.create({id:e}),...t);return void 0===i.id&&delete i.id,i}class on{constructor(e){let{id:t,x:i=0,y:n=0,width:r="100%",height:s="100%",padding:o=null}=e;this.id=t||this.constructor.displayName||"view";let a=Object.prototype.hasOwnProperty.call(e,"id")?e.id:void 0;this.props=oi(this.id,e,{id:a||void 0}),this._x=s8(i),this._y=s8(n),this._width=s8(r),this._height=s8(s),this._padding=o&&{left:s8(o.left||0),right:s8(o.right||0),top:s8(o.top||0),bottom:s8(o.bottom||0)},this.equals=this.equals.bind(this),Object.seal(this)}equals(e){return this===e||this.constructor===e.constructor&&s3({...this.props,id:this.id},{...e.props,id:e.id},2)}clone(e){return new this.constructor({...this.props,...e})}makeViewport({width:e,height:t,viewState:i}){i=this.filterViewState(i);let n=this.getDimensions({width:e,height:t});return n.height&&n.width?new(this.getViewportType(i))({...i,...this.props,id:this.id,...n}):null}getViewStateId(){let{viewState:e}=this.props;return"string"==typeof e?e:e?.id||this.id}filterViewState(e){if(this.props.viewState&&"object"==typeof this.props.viewState){if(!this.props.viewState.id)return this.props.viewState;var t=this.props.viewState;let i={...e};for(let e in t)"id"!==e&&(Array.isArray(i[e])&&Array.isArray(t[e])?i[e]=function(e,t){e=e.slice();for(let i=0;i<t.length;i++){let n=t[i];Number.isFinite(n)&&(e[i]=n)}return e}(i[e],t[e]):i[e]=t[e]);return i}return e}getDimensions({width:e,height:t}){let i={x:s7(this._x,e),y:s7(this._y,t),width:s7(this._width,e),height:s7(this._height,t)};return this._padding&&(i.padding={left:s7(this._padding.left,e),top:s7(this._padding.top,t),right:s7(this._padding.right,e),bottom:s7(this._padding.bottom,t)}),i}get controller(){let e=this.props.controller;return e?!0===e?{type:this.ControllerType}:"function"==typeof e?{type:e}:{type:this.ControllerType,...e}:null}}var nj=nj;let or=Math.PI/180;function os(e,t,i){let{pixelUnprojectionMatrix:n}=e,r=nC(n,[t,0,1,1]),s=nC(n,[t,e.height,1,1]),o=(i*e.distanceScales.unitsPerMeter[2]-r[2])/(s[2]-r[2]),a=nB(nj.lerp([],r,s,o));return a.push(i),a}var oo=nj,oa=nj,ol=nj;class oc extends s1{constructor(e={}){let t,{latitude:i=0,longitude:n=0,zoom:r=0,pitch:s=0,bearing:o=0,nearZMultiplier:a=.1,farZMultiplier:l=1.01,nearZ:c,farZ:d,orthographic:h=!1,projectionMatrix:u,repeat:p=!1,worldOffset:f=0,position:g,padding:m,legacyMeterSizes:v=!1}=e,{width:_,height:y,altitude:x=1.5}=e,b=Math.pow(2,r);_=_||1,y=y||1;let w=null;if(u)t=nW(x=u[5]/2);else{let n;if(e.fovy?x=nG(t=e.fovy):t=nW(x),m){let{top:e=0,bottom:t=0}=m;n=[0,i3((e+y-t)/2,0,y)-y/2]}w=function(e){let{width:t,height:i,altitude:n,pitch:r=0,offset:s,center:o,scale:a,nearZMultiplier:l=1,farZMultiplier:c=1}=e,{fovy:d=nW(1.5)}=e;void 0!==n&&(d=nW(n));let h=d*nz,u=r*nz,p=nG(d),f=p;o&&(f+=o[2]*a/Math.cos(u)/i);let g=h*(.5+(s?s[1]:0)/i),m=Math.sin(g)*f/Math.sin(nS(Math.PI/2-u-g,.01,Math.PI-.01));return{fov:h,aspect:t/i,focalDistance:p,near:l,far:Math.min((Math.sin(u)*m+f)*c,10*f)}}({width:_,height:y,scale:b,center:g&&[0,0,g[2]*nF(i)],offset:n,pitch:s,fovy:t,nearZMultiplier:a,farZMultiplier:l}),Number.isFinite(c)&&(w.near=c),Number.isFinite(d)&&(w.far=d)}let P=function(e){let{height:t,pitch:i,bearing:n,altitude:r,scale:s,center:o}=e,a=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];nM.translate(a,a,[0,0,-r]),nL.rotateX(a,a,-i*nz),nk.rotateZ(a,a,n*nz);let l=s/t;return nA.scale(a,a,[l,l,l]),o&&nM.translate(a,a,nT.negate([],o)),a}({height:y,pitch:s,bearing:o,scale:b,altitude:x});f&&(P=new nb().translate([512*f,0,0]).multiplyLeft(P)),super({...e,width:_,height:y,viewMatrix:P,longitude:n,latitude:i,zoom:r,...w,fovy:t,focalDistance:x}),this.latitude=i,this.longitude=n,this.zoom=r,this.pitch=s,this.bearing=o,this.altitude=x,this.fovy=t,this.orthographic=h,this._subViewports=p?[]:null,this._pseudoMeters=v,Object.freeze(this)}get subViewports(){if(this._subViewports&&!this._subViewports.length){let e=this.getBounds(),t=Math.floor((e[0]+180)/360),i=Math.ceil((e[2]-180)/360);for(let e=t;e<=i;e++){let t=e?new oc({...this,worldOffset:e}):this;this._subViewports.push(t)}}return this._subViewports}equals(e){return e instanceof oc&&e._pseudoMeters===this._pseudoMeters&&super.equals(e)}projectPosition(e){if(this._pseudoMeters)return super.projectPosition(e);let[t,i]=this.projectFlat(e);return[t,i,(e[2]||0)*nF(e[1])]}unprojectPosition(e){if(this._pseudoMeters)return super.unprojectPosition(e);let[t,i]=this.unprojectFlat(e),n=(e[2]||0)/nF(i);return[t,i,n]}addMetersToLngLat(e,t){return nV(e,t)}panByPosition(e,t,i){let n=nH(t,this.pixelUnprojectionMatrix),r=this.projectFlat(e),s=oo.add([],r,oa.negate([],n)),o=oo.add([],this.center,s),[a,l]=this.unprojectFlat(o);return{longitude:a,latitude:l}}panByPosition3D(e,t){let i=e[2]||0,n=ol.sub([],e,this.unproject(t,{targetZ:i}));return{longitude:this.longitude+n[0],latitude:this.latitude+n[1]}}getBounds(e={}){let t=function(e,t=0){let i,n,{width:r,height:s,unproject:o}=e,a={targetZ:t},l=o([0,s],a),c=o([r,s],a);return(e.fovy?.5*e.fovy*or:Math.atan(.5/e.altitude))>(90-e.pitch)*or-.01?(i=os(e,0,t),n=os(e,r,t)):(i=o([0,0],a),n=o([r,0],a)),[l,c,n,i]}(this,e.z||0);return[Math.min(t[0][0],t[1][0],t[2][0],t[3][0]),Math.min(t[0][1],t[1][1],t[2][1],t[3][1]),Math.max(t[0][0],t[1][0],t[2][0],t[3][0]),Math.max(t[0][1],t[1][1],t[2][1],t[3][1])]}fitBounds(e,t={}){let{width:i,height:n}=this,{longitude:r,latitude:s,zoom:o}=function(e){let{width:t,height:i,bounds:n,minExtent:r=0,maxZoom:s=24,offset:o=[0,0]}=e,[[a,l],[c,d]]=n,h=function(e=0){return"number"==typeof e?{top:e,bottom:e,left:e,right:e}:(nO(Number.isFinite(e.top)&&Number.isFinite(e.bottom)&&Number.isFinite(e.left)&&Number.isFinite(e.right)),e)}(e.padding),u=nD([a,nS(d,-85.051129,85.051129)]),p=nD([c,nS(l,-85.051129,85.051129)]),f=[Math.max(Math.abs(p[0]-u[0]),r),Math.max(Math.abs(p[1]-u[1]),r)],g=[t-h.left-h.right-2*Math.abs(o[0]),i-h.top-h.bottom-2*Math.abs(o[1])];nO(g[0]>0&&g[1]>0);let m=g[0]/f[0],v=g[1]/f[1],_=(h.right-h.left)/2/m,y=(h.top-h.bottom)/2/v,x=nB([(p[0]+u[0])/2+_,(p[1]+u[1])/2+y]),b=Math.min(s,nE(Math.abs(Math.min(m,v))));return nO(Number.isFinite(b)),{longitude:x[0],latitude:x[1],zoom:b}}({width:i,height:n,bounds:e,...t});return new oc({width:i,height:n,longitude:r,latitude:s,zoom:o})}}oc.displayName="WebMercatorViewport";class od{constructor(e){this._inProgress=!1,this._handle=null,this.time=0,this.settings={duration:0},this._timeline=e}get inProgress(){return this._inProgress}start(e){this.cancel(),this.settings=e,this._inProgress=!0,this.settings.onStart?.(this)}end(){this._inProgress&&(this._timeline.removeChannel(this._handle),this._handle=null,this._inProgress=!1,this.settings.onEnd?.(this))}cancel(){this._inProgress&&(this.settings.onInterrupt?.(this),this._timeline.removeChannel(this._handle),this._handle=null,this._inProgress=!1)}update(){if(!this._inProgress)return!1;if(null===this._handle){let{_timeline:e,settings:t}=this;this._handle=e.addChannel({delay:e.getTime(),duration:t.duration})}return this.time=this._timeline.getTime(this._handle),this._onUpdate(),this.settings.onUpdate?.(this),this._timeline.isFinished(this._handle)&&this.end(),!0}_onUpdate(){}}let oh=()=>{},ou={mode:"preserve"},op={mode:"hard"},of=e=>e;class og{constructor(e){this._onTransitionUpdate=e=>{let{time:t,settings:{interpolator:i,startProps:n,endProps:r,duration:s,easing:o}}=e,a=o(t/s),l=i.interpolateProps(n,r,a);this.propsInTransition=this.getControllerState({...this.props,...l},ou).getViewportProps(),this.onViewStateChange({viewState:this.propsInTransition,oldViewState:this.props})},this.getControllerState=e.getControllerState,this.propsInTransition=null,this.transition=new od(e.timeline),this.onViewStateChange=e.onViewStateChange||oh,this.onStateChange=e.onStateChange||oh}finalize(){this.transition.cancel()}getViewportInTransition(){return this.propsInTransition}processViewStateChange(e){let t=!1,i=this.props;if(this.props=e,!i||this._shouldIgnoreViewportChange(i,e))return!1;if(this._isTransitionEnabled(e)){let n=i;if(this.transition.inProgress){let{interruption:e,endProps:t}=this.transition.settings;n={...i,...2===e?t:this.propsInTransition||i}}this._triggerTransition(n,e),t=!0}else this.transition.cancel();return t}updateTransition(){this.transition.update()}_isTransitionEnabled(e){let{transitionDuration:t,transitionInterpolator:i}=e;return(t>0||"auto"===t)&&!!i}_isUpdateDueToCurrentTransition(e){return!!this.transition.inProgress&&!!this.propsInTransition&&this.transition.settings.interpolator.arePropsEqual(e,this.propsInTransition)}_shouldIgnoreViewportChange(e,t){return this.transition.inProgress?3===this.transition.settings.interruption||this._isUpdateDueToCurrentTransition(t):!this._isTransitionEnabled(t)||t.transitionInterpolator.arePropsEqual(e,t)}_triggerTransition(e,t){let i=this.getControllerState(e,ou),n=this.getControllerState(t,op).shortestPathFrom(i),r=t.transitionInterpolator,s=r.getDuration?r.getDuration(e,t):t.transitionDuration;if(0===s)return;let o=r.initializeProps(e,n);this.propsInTransition={};let a={duration:s,easing:t.transitionEasing||of,interpolator:r,interruption:t.transitionInterruption||1,startProps:o.start,endProps:o.end,onStart:t.onTransitionStart,onUpdate:this._onTransitionUpdate,onInterrupt:this._onTransitionEnd(t.onTransitionInterrupt),onEnd:this._onTransitionEnd(t.onTransitionEnd)};this.transition.start(a),this.onStateChange({inTransition:!0}),this.updateTransition()}_onTransitionEnd(e){return t=>{this.propsInTransition=null,this.onStateChange({inTransition:!1,isZooming:!1,isPanning:!1,isRotating:!1}),e?.(t)}}}function om(e,t){if(!e)throw Error(t||"deck.gl: assertion failed.")}class ov{constructor(e){let{compare:t,extract:i,required:n}=e;this._propsToCompare=t,this._propsToExtract=i||t,this._requiredProps=n}arePropsEqual(e,t){for(let i of this._propsToCompare)if(!(i in e)||!(i in t)||!i6(e[i],t[i]))return!1;return!0}initializeProps(e,t){let i={},n={};for(let r of this._propsToExtract)(r in e||r in t)&&(i[r]=e[r],n[r]=t[r]);return this._checkRequiredProps(i),this._checkRequiredProps(n),{start:i,end:n}}getDuration(e,t){return t.transitionDuration}_checkRequiredProps(e){this._requiredProps&&this._requiredProps.forEach(t=>{let i=e[t];om(Number.isFinite(i)||Array.isArray(i),`${t} is required for transition`)})}}let o_=["longitude","latitude","zoom","bearing","pitch"],oy=["longitude","latitude","zoom"];class ox extends ov{constructor(e={}){let t=Array.isArray(e)?e:e.transitionProps,i=Array.isArray(e)?{}:e;i.transitionProps=Array.isArray(t)?{compare:t,required:t}:t||{compare:o_,required:oy},super(i.transitionProps),this.opts=i}initializeProps(e,t){let i=super.initializeProps(e,t),{makeViewport:n,around:r}=this.opts;if(n&&r){let s=n(e),o=n(t),a=s.unproject(r);i.start.around=r,Object.assign(i.end,{around:o.project(a),aroundPosition:a,width:t.width,height:t.height})}return i}interpolateProps(e,t,i){let n={};for(let r of this._propsToExtract)n[r]=i4(e[r]||0,t[r]||0,i);if(t.aroundPosition&&this.opts.makeViewport){let r=this.opts.makeViewport({...t,...n});Object.assign(n,r.panByPosition(t.aroundPosition,i4(e.around,t.around,i)))}return n}}let ob={transitionDuration:0},ow=e=>1-(1-e)*(1-e),oP=e=>1===e?1:1-Math.pow(2,-10*e),oC=["wheel"],oS=["panstart","panmove","panend"],oE=["pinchstart","pinchmove","pinchend"],oM=["multipanstart","multipanmove","multipanend"],oL=["dblclick"],ok=["dblclickdragstart","dblclickdragmove","dblclickdragend","dblclickdragcancel"],oA=["keydown"],oj={};class oT{constructor(e){this.state={},this._events={},this._interactionState={isDragging:!1},this._customEvents=[],this._eventStartBlocked=null,this._panMove=!1,this._multiPanMode=null,this._multiPanStartCenter=null,this._doubleClickDragAnchor=null,this._suppressDoubleClickUntil=0,this.invertPan=!1,this.dragMode="rotate",this.inertia=0,this.scrollZoom=!0,this.dragPan=!0,this.dragRotate=!0,this.doubleClickZoom=!0,this.doubleClickDragZoom=!0,this.touchZoom=!0,this.touchRotate=!1,this.multiTouchDrag=null,this.trackpadGesture=!1,this.zoomAround="pointer",this.keyboard=!0,this.transitionManager=new og({...e,getControllerState:(t,i)=>new this.ControllerState({...t,constraintContext:i,makeViewport:e.makeViewport}),onViewStateChange:this._onTransition.bind(this),onStateChange:this._setInteractionState.bind(this)}),this.handleEvent=this.handleEvent.bind(this),this.eventManager=e.eventManager,this.onViewStateChange=e.onViewStateChange||(()=>{}),this.onStateChange=e.onStateChange||(()=>{}),this.makeViewport=e.makeViewport,this.pickPosition=e.pickPosition}set events(e){this.toggleEvents(this._customEvents,!1),this.toggleEvents(e,!0),this._customEvents=e,this.props&&this.setProps(this.props)}finalize(){for(let e in this._events)this._events[e]&&this.eventManager?.off(e,this.handleEvent);this.transitionManager.finalize()}handleEvent(e){this._controllerState=void 0;let t=this._eventStartBlocked;switch(e.type){case"panstart":return!t&&this._onPanStart(e);case"panmove":return this._onPan(e);case"panend":return this._onPanEnd(e);case"pinchstart":return!t&&!!this._isTrackpadGestureAllowed(e)&&this._onPinchStart(e);case"pinchmove":return!!this._isTrackpadGestureAllowed(e)&&this._onPinch(e);case"pinchend":return!!this._isTrackpadGestureAllowed(e)&&this._onPinchEnd(e);case"multipanstart":return!t&&this._onMultiPanStart(e);case"multipanmove":return this._onMultiPan(e);case"multipanend":return this._onMultiPanEnd(e);case"dblclick":return this._onDoubleClick(e);case"dblclickdragstart":return!t&&this._onDoubleClickDragStart(e);case"dblclickdragmove":return this._onDoubleClickDrag(e);case"dblclickdragend":case"dblclickdragcancel":return this._onDoubleClickDragEnd(e);case"wheel":return this._onWheel(e);case"keydown":return this._onKeyDown(e);default:return!1}}get controllerState(){return this._controllerState=this._controllerState||new this.ControllerState({makeViewport:this.makeViewport,...this.props,...this.state}),this._controllerState}getCenter(e){let{x:t,y:i}=this.props,{offsetCenter:n}=e;return[n.x-t,n.y-i]}getZoomPosition(e){if("pointer"===this.zoomAround)return e;let t=this.makeViewport(this.controllerState.getViewportProps()),[i,n]=n$(t.center,t.pixelProjectionMatrix);return[i,n]}isPointInBounds(e,t){let{width:i,height:n}=this.props;if(t&&t.handled)return!1;let r=e[0]>=0&&e[0]<=i&&e[1]>=0&&e[1]<=n;return r&&t&&t.stopPropagation(),r}isFunctionKeyPressed(e){let{srcEvent:t}=e;return!!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)}isDragging(){return this._interactionState.isDragging||!1}blockEvents(e){let t=setTimeout(()=>{this._eventStartBlocked===t&&(this._eventStartBlocked=null)},e);this._eventStartBlocked=t}setProps(e){void 0===e.maxBoundsPadding&&(e.maxBoundsPadding=null),e.dragMode&&(this.dragMode=e.dragMode);let t=this.props;this.props=e,"transitionInterpolator"in e||(e.transitionInterpolator=this._getTransitionProps().transitionInterpolator),this.transitionManager.processViewStateChange(e);let{inertia:i}=e;this.inertia=Number.isFinite(i)?i:300*(!0===i);let{scrollZoom:n=!0,dragPan:r=!0,dragRotate:s=!0,doubleClickZoom:o=!0,doubleClickDragZoom:a=!1,touchZoom:l=!0,touchRotate:c=!1,multiTouchDrag:d=c?"rotate":null,trackpadGesture:h=!1,zoomAround:u="pointer",keyboard:p=!0}=e,f=!!this.onViewStateChange;if(this.toggleEvents(oC,f&&n),this.toggleEvents(oS,f),this.toggleEvents(oE,f&&(l||"rotate"===d)),this.toggleEvents(oM,f&&!!d),this.toggleEvents(oL,f&&o),this.toggleEvents(ok,f&&a),this.toggleEvents(oA,f&&p),this.scrollZoom=n,this.dragPan=r,this.dragRotate=s,this.doubleClickZoom=o,this.doubleClickDragZoom=a,this.touchZoom=l,this.touchRotate="rotate"===d,this.multiTouchDrag=d,this.trackpadGesture=h,this.zoomAround=u,this.keyboard=p,(!t||t.height!==e.height||t.width!==e.width||t.maxBounds!==e.maxBounds||t.maxBoundsPadding!==e.maxBoundsPadding)&&e.maxBounds){let t=new this.ControllerState({...e,makeViewport:this.makeViewport}),i=t.getViewportProps();Object.keys(i).some(t=>!s3(i[t],e[t],1))&&this.updateViewport(t)}}updateTransition(){this.transitionManager.updateTransition()}toggleEvents(e,t){this.eventManager&&e.forEach(e=>{this._events[e]!==t&&(this._events[e]=t,t?this.eventManager.on(e,this.handleEvent):this.eventManager.off(e,this.handleEvent))})}updateViewport(e,t=null,i={}){let n={...e.getViewportProps(),...t},r=this.controllerState!==e;if(this.state=e.getState(),this._setInteractionState(i),r){let e=this.controllerState&&this.controllerState.getViewportProps();this.onViewStateChange&&this.onViewStateChange({viewState:n,interactionState:this._interactionState,oldViewState:e,viewId:this.props.id})}}_onTransition(e){this.onViewStateChange({...e,interactionState:this._interactionState,viewId:this.props.id})}_setInteractionState(e){Object.assign(this._interactionState,e),this.onStateChange(this._interactionState)}_getConstraintContext(e,t){return this.props.rubberBand?{mode:"update"===t?"elastic":"end"===t?"rebound":"hard"}:{mode:"hard"}}_getReboundTransition(e,t){if("rebound"!==e.mode)return null;let i=t.getViewportProps();return Object.keys(i).some(e=>!s3(this.props[e],i[e],1))?{...this._getTransitionProps(),transitionDuration:300,transitionEasing:oP}:null}_onPanStart(e){let t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;let i=this.isFunctionKeyPressed(e)||e.rightButton||!1;(this.invertPan||"pan"===this.dragMode)&&(i=!i);let n=i?"pan":"rotate",r=this._getConstraintContext(n,"start"),s=i?this.controllerState.panStart({pos:t},r):this.controllerState.rotateStart({pos:t},r);return this._panMove=i,this.updateViewport(s,ob,{isDragging:!0}),!0}_onPan(e){return!!this.isDragging()&&(this._panMove?this._onPanMove(e):this._onPanRotate(e))}_onPanEnd(e){return!!this.isDragging()&&(this._panMove?this._onPanMoveEnd(e):this._onPanRotateEnd(e))}_onPanMove(e){if(!this.dragPan)return!1;let t=this.getCenter(e),i=this.controllerState.pan({pos:t},this._getConstraintContext("pan","update"));return this.updateViewport(i,ob,{isDragging:!0,isPanning:!0}),!0}_onPanMoveEnd(e){let{inertia:t}=this;if(this.dragPan&&t&&e.velocity){let i=this.getCenter(e),n=[i[0]+e.velocityX*t/2,i[1]+e.velocityY*t/2],r=this.controllerState.pan({pos:n}).panEnd();this.updateViewport(r,{...this._getTransitionProps(),transitionDuration:t,transitionEasing:ow},{isDragging:!1,isPanning:!0})}else{let e=this.controllerState,t=this._getConstraintContext("pan","end"),i=e.panEnd(t),n=this._getReboundTransition(t,i);this.updateViewport(i,n,{isDragging:!1,isPanning:!!n})}return!0}_onPanRotate(e){if(!this.dragRotate)return!1;let t=this.getCenter(e),i=this.controllerState.rotate({pos:t},this._getConstraintContext("rotate","update"));return this.updateViewport(i,ob,{isDragging:!0,isRotating:!0}),!0}_onPanRotateEnd(e){let{inertia:t}=this;if(this.dragRotate&&t&&e.velocity){let i=this.getCenter(e),n=[i[0]+e.velocityX*t/2,i[1]+e.velocityY*t/2],r=this.controllerState.rotate({pos:n}).rotateEnd();this.updateViewport(r,{...this._getTransitionProps(),transitionDuration:t,transitionEasing:ow},{isDragging:!1,isRotating:!0})}else{let e=this.controllerState,t=this._getConstraintContext("rotate","end"),i=e.rotateEnd(t),n=this._getReboundTransition(t,i);this.updateViewport(i,n,{isDragging:!1,isRotating:!!n})}return!0}_onWheel(e){if(!this.scrollZoom||this.trackpadGesture&&"mouse"!==e.device)return!1;let t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;e.srcEvent.preventDefault();let{speed:i=.01,smooth:n=!1}=!0===this.scrollZoom?{}:this.scrollZoom,{delta:r}=e,s=2/(1+Math.exp(-Math.abs(r*i)));r<0&&0!==s&&(s=1/s);let o=this.getZoomPosition(t),a=n?{...this._getTransitionProps({around:o}),transitionDuration:250}:ob,l=this.controllerState.zoom({pos:o,scale:s});return this.updateViewport(l,a,{isZooming:!0,isPanning:!0}),n||this._setInteractionState({isZooming:!1,isPanning:!1}),!0}_onMultiPanStart(e){let{multiTouchDrag:t}=this;if(!t||!this._isMultiPanEventAllowed(e,t))return!1;let i=e.offsetCenter;if(!this.isPointInBounds(this.getCenter(e),e))return!1;let n="trackpad"===e.pointerType,r={x:i.x-(n?0:e.deltaX),y:i.y-(n?0:e.deltaY)},s={...e,offsetCenter:r},o=this.getCenter(s),a="pan"===t?this.controllerState.panStart({pos:o},this._getConstraintContext("pan","start")):this.controllerState.rotateStart({pos:o},this._getConstraintContext("rotate","start"));return this._multiPanMode=t,this._multiPanStartCenter=r,this.updateViewport(a,ob,{isDragging:!0}),!0}_onMultiPan(e){let{mode:t,event:i}=this._getMultiPanEvent(e);return!!t&&!!i&&!!this.isDragging()&&("pan"===t?this._onPanMove(i):this._onPanRotate(i))}_onMultiPanEnd(e){let{mode:t,event:i}=this._getMultiPanEvent(e);if(!t||!i||!this.isDragging())return this._resetMultiPan(),!1;let n="pan"===t?this._onPanMoveEnd(i):this._onPanRotateEnd(i);return this._resetMultiPan(),n}_isTrackpadGestureAllowed(e){return"trackpad"!==e.pointerType||this.trackpadGesture}_isMultiPanEventAllowed(e,t){return"trackpad"===e.pointerType?this.trackpadGesture&&("pan"===t?this.dragPan:this.dragRotate):"touch"===e.pointerType&&("pan"===t?this.dragPan:this.dragRotate)}_getMultiPanEvent(e){let t=this._multiPanMode,i=this._multiPanStartCenter;return t&&i?{mode:t,event:{...e,offsetCenter:{x:i.x+e.deltaX,y:i.y+e.deltaY}}}:{mode:null,event:null}}_resetMultiPan(){this._multiPanMode=null,this._multiPanStartCenter=null}_onPinchStart(e){this._doubleClickDragAnchor=null;let t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;let i=this.controllerState.zoomStart({pos:this.getZoomPosition(t)},this._getConstraintContext("zoom","start")).rotateStart({pos:t},this._getConstraintContext("rotate","start"));return oj._startPinchRotation=e.rotation,oj._lastPinchEvent=e,this.updateViewport(i,ob,{isDragging:!0}),!0}_onPinch(e){if(!this.touchZoom&&!this.touchRotate||!this.isDragging())return!1;let t=this.controllerState;if(this.touchZoom){let{scale:i}=e,n=this.getCenter(e);t=t.zoom({pos:this.getZoomPosition(n),scale:i},this._getConstraintContext("zoom","update"))}if(this.touchRotate){let{rotation:i}=e;t=t.rotate({deltaAngleX:oj._startPinchRotation-i},this._getConstraintContext("rotate","update"))}return this.updateViewport(t,ob,{isDragging:!0,isPanning:this.touchZoom,isZooming:this.touchZoom,isRotating:this.touchRotate}),oj._lastPinchEvent=e,!0}_onPinchEnd(e){if(!this.isDragging())return!1;let{inertia:t}=this,{_lastPinchEvent:i}=oj;if(this.touchZoom&&t&&i&&e.scale!==i.scale){let n=this.getCenter(e),r=this.getZoomPosition(n),s=this.controllerState.rotateEnd(),o=Math.log2(e.scale),a=(o-Math.log2(i.scale))/(e.deltaTime-i.deltaTime),l=Math.pow(2,o+a*t/2);s=s.zoom({pos:r,scale:l}).zoomEnd(),this.updateViewport(s,{...this._getTransitionProps({around:r}),transitionDuration:t,transitionEasing:ow},{isDragging:!1,isPanning:this.touchZoom,isZooming:this.touchZoom,isRotating:!1}),this.blockEvents(t)}else{let e=this.controllerState,t=this._getConstraintContext("zoom","end"),i=this._getConstraintContext("rotate","end"),n=e.zoomEnd(t).rotateEnd(i),r=this._getReboundTransition(this.touchZoom?t:i,n);this.updateViewport(n,r,{isDragging:!1,isPanning:!!r&&this.touchZoom,isZooming:!!r&&this.touchZoom,isRotating:!!r&&this.touchRotate})}return oj._startPinchRotation=null,oj._lastPinchEvent=null,!0}_onDoubleClick(e){if(!this.doubleClickZoom||Date.now()<this._suppressDoubleClickUntil)return!1;let t=this.getCenter(e);if(!this.isPointInBounds(t,e))return!1;let i=this.isFunctionKeyPressed(e),n=this.getZoomPosition(t),r=this.controllerState.zoom({pos:n,scale:i?.5:2});return this.updateViewport(r,this._getTransitionProps({around:n}),{isZooming:!0,isPanning:!0}),this.blockEvents(100),!0}_onDoubleClickDragStart(e){if(!this.doubleClickDragZoom)return this._doubleClickDragAnchor=null,!1;let t=this.getCenter(e);if(!this.isPointInBounds(t,e))return this._doubleClickDragAnchor=null,!1;this._doubleClickDragAnchor=this.getZoomPosition(t);let i=this.controllerState.zoomStart({pos:this._doubleClickDragAnchor},this._getConstraintContext("zoom","start"));return 1!==e.scale&&(i=i.zoom({pos:this._doubleClickDragAnchor,scale:e.scale},this._getConstraintContext("zoom","update"))),this.updateViewport(i,ob,{isDragging:!0,isPanning:!0,isZooming:!0}),!0}_onDoubleClickDrag(e){let t=this._doubleClickDragAnchor;if(!t)return!1;let i=this.controllerState.zoom({pos:t,scale:e.scale},this._getConstraintContext("zoom","update"));return this.updateViewport(i,ob,{isDragging:!0,isPanning:!0,isZooming:!0}),!0}_onDoubleClickDragEnd(e){if(!this._doubleClickDragAnchor)return!1;this._doubleClickDragAnchor=null;let t=this.controllerState,i=this._getConstraintContext("zoom","end"),n=t.zoomEnd(i),r=this._getReboundTransition(i,n);return this.updateViewport(n,r,{isDragging:!1,isPanning:!!r,isZooming:!!r}),this._suppressDoubleClickUntil=Date.now()+100,this.blockEvents(100),!0}_onKeyDown(e){let t;if(!this.keyboard)return!1;let i=this.isFunctionKeyPressed(e),{zoomSpeed:n,moveSpeed:r,rotateSpeedX:s,rotateSpeedY:o}=!0===this.keyboard?{}:this.keyboard,{controllerState:a}=this,l={};switch(e.srcEvent.code){case"Minus":t=i?a.zoomOut(n).zoomOut(n):a.zoomOut(n),l.isZooming=!0;break;case"Equal":t=i?a.zoomIn(n).zoomIn(n):a.zoomIn(n),l.isZooming=!0;break;case"ArrowLeft":i?(t=a.rotateLeft(s),l.isRotating=!0):(t=a.moveLeft(r),l.isPanning=!0);break;case"ArrowRight":i?(t=a.rotateRight(s),l.isRotating=!0):(t=a.moveRight(r),l.isPanning=!0);break;case"ArrowUp":i?(t=a.rotateUp(o),l.isRotating=!0):(t=a.moveUp(r),l.isPanning=!0);break;case"ArrowDown":i?(t=a.rotateDown(o),l.isRotating=!0):(t=a.moveDown(r),l.isPanning=!0);break;default:return!1}return this.updateViewport(t,this._getTransitionProps(),l),!0}_getTransitionProps(e){let{transition:t}=this;return t&&t.transitionInterpolator?e?{...t,transitionInterpolator:new ox({...e,...t.transitionInterpolator.opts,makeViewport:this.controllerState.makeViewport})}:t:ob}}let oO=Symbol("constraintAround");class oI{constructor(e,t,i,n){this.makeViewport=i,this._viewportProps=this.applyConstraints(e,n),this._state=t}getViewportProps(){return this._viewportProps}getState(){return this._state}}function oR(e,t,i){let n=e-t;return n&&Number.isFinite(n)?t+n*i/(i+Math.abs(n)):t}function oz(e,t,i){let n=s7(s8(i?.left??0),e),r=s7(s8(i?.right??0),e),s=s7(s8(i?.top??0),t),o=s7(s8(i?.bottom??0),t);return{x:n,y:s,width:e-n-r,height:t-s-o}}function oN(e,t,i){let[n,r]=e.project(t);return n=Number.isFinite(n)?n:e.width/2,r=Number.isFinite(r)?r:e.height/2,{left:n-i.x,right:i.x+i.width-n,top:r-i.y,bottom:i.y+i.height-r}}let oD=[[-1/0,-90],[1/0,90]];function oB([e,t]){if(Math.abs(t)>90&&(t=90*Math.sign(t)),Number.isFinite(e)){let[i,n]=nD([e,t]);return[i,i3(n,0,512)]}let[,i]=nD([0,t]);return[e,i3(i,0,512)]}class oF extends oI{constructor(e){let{width:t,height:i,latitude:n,longitude:r,zoom:s,bearing:o=0,pitch:a=0,altitude:l=1.5,position:c=[0,0,0],maxZoom:d=20,minZoom:h=0,maxPitch:u=60,minPitch:p=0,startPanLngLat:f,startZoomLngLat:g,startRotatePos:m,startRotateLngLat:v,startBearing:_,startPitch:y,startZoom:x,normalize:b=!0,rubberBand:w=!1}=e,{[oO]:P}=e;om(Number.isFinite(r)),om(Number.isFinite(n)),om(Number.isFinite(s));let C=e.maxBounds||(b?oD:null);super({width:t,height:i,latitude:n,longitude:r,zoom:s,bearing:o,pitch:a,altitude:l,maxZoom:d,minZoom:h,maxPitch:u,minPitch:p,normalize:b,position:c,maxBounds:C,maxBoundsPadding:e.maxBoundsPadding||null,rubberBand:w,...{[oO]:P}},{startPanLngLat:f,startZoomLngLat:g,startRotatePos:m,startRotateLngLat:v,startBearing:_,startPitch:y,startZoom:x},e.makeViewport,e.constraintContext),this.getAltitude=e.getAltitude}panStart({pos:e},t){return this._getUpdatedState({startPanLngLat:this._unproject(e)},t)}pan({pos:e,startPos:t},i){let n=this.getState().startPanLngLat||this._unproject(t);if(!n)return this;let r=this.makeViewport(this.getViewportProps()).panByPosition(n,e);return this._getUpdatedState(r,i)}panEnd(e){return this._getUpdatedState({startPanLngLat:null},e)}rotateStart({pos:e}){let t=this.getAltitude?.(e);return this._getUpdatedState({startRotatePos:e,startRotateLngLat:void 0!==t?this._unproject3D(e,t):void 0,startBearing:this.getViewportProps().bearing,startPitch:this.getViewportProps().pitch})}rotate({pos:e,deltaAngleX:t=0,deltaAngleY:i=0}){let n,{startRotatePos:r,startRotateLngLat:s,startBearing:o,startPitch:a}=this.getState();if(!r||void 0===o||void 0===a)return this;if(n=e?this._getNewRotation(e,r,a,o):{bearing:o+t,pitch:a+i},s){let e=this.makeViewport({...this.getViewportProps(),...n}),t="panByPosition3D"in e?"panByPosition3D":"panByPosition";return this._getUpdatedState({...n,...e[t](s,r)})}return this._getUpdatedState(n)}rotateEnd(){return this._getUpdatedState({startRotatePos:null,startRotateLngLat:null,startBearing:null,startPitch:null})}zoomStart({pos:e},t){return this._getUpdatedState({startZoomLngLat:this._unproject(e),startZoom:this.getViewportProps().zoom},t)}zoom({pos:e,startPos:t,scale:i},n){let{startZoom:r,startZoomLngLat:s}=this.getState();return(s||(r=this.getViewportProps().zoom,s=this._unproject(t)||this._unproject(e)),s)?this._getUpdatedState({zoom:r+Math.log2(i),[oO]:{position:s,screenPosition:e}},n):this}zoomEnd(e){return this._getUpdatedState({startZoomLngLat:null,startZoom:null},e)}zoomIn(e=2,t){return this._zoomFromCenter(e,t)}zoomOut(e=2,t){return this._zoomFromCenter(1/e,t)}moveLeft(e=100,t){return this._panFromCenter([e,0],t)}moveRight(e=100,t){return this._panFromCenter([-e,0],t)}moveUp(e=100,t){return this._panFromCenter([0,e],t)}moveDown(e=100,t){return this._panFromCenter([0,-e],t)}rotateLeft(e=15){return this._getUpdatedState({bearing:this.getViewportProps().bearing-e})}rotateRight(e=15){return this._getUpdatedState({bearing:this.getViewportProps().bearing+e})}rotateUp(e=10){return this._getUpdatedState({pitch:this.getViewportProps().pitch+e})}rotateDown(e=10){return this._getUpdatedState({pitch:this.getViewportProps().pitch-e})}shortestPathFrom(e){let t=e.getViewportProps(),i={...this.getViewportProps()},{bearing:n,longitude:r}=i;return Math.abs(n-t.bearing)>180&&(i.bearing=n<0?n+360:n-360),Math.abs(r-t.longitude)>180&&(i.longitude=r<0?r+360:r-360),i}applyConstraints(e,t){let i=e[oO];delete e[oO];let{maxPitch:n,minPitch:r,pitch:s,bearing:o,normalize:a,maxBounds:l,rubberBand:c}=e;a&&(o<-180||o>180)&&(e.bearing=sG(o+180,360)-180),e.pitch=i3(s,r,n);let d=this._constrainZoom(e.zoom,e),h=c&&t?.mode==="elastic";if(e.zoom=t?.mode==="preserve"?e.zoom:h?oR(e.zoom,d,1):d,i){let t=this.makeViewport(e);Object.assign(e,t.panByPosition(i.position,i.screenPosition))}if(a&&(e.longitude<-180||e.longitude>180)&&(e.longitude=sG(e.longitude+180,360)-180),l){let i=oz(e.width,e.height,e.maxBoundsPadding),n=oN(this.makeViewport({...e,bearing:0,pitch:0}),[e.longitude,e.latitude],i),r=oB(l[0]),s=oB(l[1]),o=2**e.zoom,a=[r[0]+n.left/o,r[1]+n.bottom/o],c=[s[0]-n.right/o,s[1]-n.top/o],d=oB([e.longitude,e.latitude]),u=[i3(d[0],a[0],c[0]),i3(d[1],a[1],c[1])],p=d.slice();if(i.width>=0&&(p[0]=t?.mode==="preserve"?d[0]:h?oR(d[0],u[0],i.width/2/o):u[0]),i.height>=0&&(p[1]=t?.mode==="preserve"?d[1]:h?oR(d[1],u[1],i.height/2/o):u[1]),p[0]!==d[0]||p[1]!==d[1]){let[t,i]=nB(p);p[0]!==d[0]&&(e.longitude=t),p[1]!==d[1]&&(e.latitude=i)}}return e}_constrainZoom(e,t){t||(t=this.getViewportProps());let{maxZoom:i,maxBounds:n}=t,r=null!==n&&t.width>0&&t.height>0,{minZoom:s}=t;if(r){let e=oz(t.width,t.height,t.maxBoundsPadding),r=oB(n[0]),o=oB(n[1]),a=o[0]-r[0],l=o[1]-r[1];e.width>0&&Number.isFinite(a)&&a>0&&(s=Math.max(s,Math.log2(e.width/a))),e.height>0&&Number.isFinite(l)&&l>0&&(s=Math.max(s,Math.log2(e.height/l))),s>i&&(s=i)}return i3(e,s,i)}_zoomFromCenter(e,t){let{width:i,height:n}=this.getViewportProps();return this.zoom({pos:[i/2,n/2],scale:e},t)}_panFromCenter(e,t){let{width:i,height:n}=this.getViewportProps();return this.pan({startPos:[i/2,n/2],pos:[i/2+e[0],n/2+e[1]]},t)}_getUpdatedState(e,t){return new this.constructor({makeViewport:this.makeViewport,...this.getViewportProps(),...this.getState(),...e,constraintContext:t})}_unproject(e){let t=this.makeViewport(this.getViewportProps());return e&&t.unproject(e)}_unproject3D(e,t){return this.makeViewport(this.getViewportProps()).unproject(e,{targetZ:t})}_getNewRotation(e,t,i,n){let r=e[0]-t[0],s=e[1]-t[1],o=e[1],a=t[1],{width:l,height:c}=this.getViewportProps(),d=0;s>0?Math.abs(c-a)>5&&(d=s/(a-c)*1.2):s<0&&a>5&&(d=1-o/a),d=i3(d,-1,1);let{minPitch:h,maxPitch:u}=this.getViewportProps(),p=i;return d>0?p=i+d*(u-i):d<0&&(p=i-d*(h-i)),{pitch:p,bearing:n+r/l*180}}}class oU extends oT{constructor(){super(...arguments),this.ControllerState=oF,this.transition={transitionDuration:300,transitionInterpolator:new ox({transitionProps:{compare:["longitude","latitude","zoom","bearing","pitch","position"],required:["longitude","latitude","zoom"]}})},this.dragMode="pan",this.rotationPivot="center",this._getAltitude=e=>{if("2d"===this.rotationPivot)return 0;if("3d"===this.rotationPivot&&this.pickPosition){let{x:t,y:i}=this.props,n=this.pickPosition(t+e[0],i+e[1]);if(n&&n.coordinate&&n.coordinate.length>=3)return n.coordinate[2]}}}setProps(e){"rotationPivot"in e&&(this.rotationPivot=e.rotationPivot||"center"),e.getAltitude=this._getAltitude,e.position=e.position||[0,0,0],e.maxBounds=e.maxBounds||(!1===e.normalize?null:oD),super.setProps(e)}updateViewport(e,t=null,i={}){let n=e.getState();i.isDragging&&n.startRotateLngLat?i={...i,rotationPivotPosition:n.startRotateLngLat}:!1===i.isDragging&&(i={...i,rotationPivotPosition:void 0}),super.updateViewport(e,t,i)}}class oV extends on{constructor(e={}){super(e)}getViewportType(){return oc}get ControllerType(){return oU}}oV.displayName="MapView";let oW=[255,255,255],oG=0;class o${constructor(e={}){this.type="ambient";let{color:t=oW}=e,{intensity:i=1}=e;this.id=e.id||`ambient-${oG++}`,this.color=t,this.intensity=i}}let oH=[255,255,255],oq=[0,0,-1],oY=0;class oZ{constructor(e={}){this.type="directional";let{color:t=oH}=e,{intensity:i=1}=e,{direction:n=oq}=e,{_shadow:r=!1}=e;this.id=e.id||`directional-${oY++}`,this.color=t,this.intensity=i,this.type="directional",this.direction=new nm(n).normalize().toArray(),this.shadow=r}getProjectedLight(e){return this}}class oX{constructor(e,t={id:"pass"}){let{id:i}=t;this.id=i,this.device=e,this.props={...t}}setProps(e){Object.assign(this.props,e)}render(e){}cleanup(){}}let oK={depthWriteEnabled:!0,depthCompare:"less-equal",blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"one-minus-src-alpha",blendAlphaOperation:"add",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one-minus-src-alpha"};class oJ extends oX{constructor(){super(...arguments),this._lastRenderIndex=-1}render(e){this._render(e)}_render(e){let{canvasContext:t=this.device.canvasContext}=e,i=e.target??t.getCurrentFramebuffer(),[n,r]=t.getDrawingBufferSize(),s=e.clearCanvas??!0,o=e.clearColor??(!!s&&[0,0,0,0]),a=!!s&&1,l=!!s&&0,c=e.colorMask??15,d={viewport:[0,0,n,r]};e.colorMask&&(d.colorMask=c),e.scissorRect&&(d.scissorRect=e.scissorRect);let{shaderModuleProps:h,viewports:u,views:p,onViewportActive:f,clearStack:g=!0}=e,m=e.pass||"unknown",v="webgpu"===this.device.type;g&&(this._lastRenderIndex=-1);let _=[];if(!u.length)return this.device.beginRenderPass({framebuffer:i,parameters:d,clearColor:o,clearDepth:a,clearStencil:l}).end(),this.device.submit(),_;try{for(let n of u){f?.(n);let r=this._getDrawLayerParams(n,e),s=p&&p[n.id],c=n.subViewports||[n];for(let n of v?c.map(e=>[e]):[c]){let c=this.device.beginRenderPass({framebuffer:i,parameters:d,clearColor:o,clearDepth:a,clearStencil:l});try{for(let o of n){let n=this._drawLayersInViewport(c,{target:i,canvasContext:t,shaderModuleProps:h,viewport:o,view:s,pass:m,layers:e.layers,isPicking:e.isPicking},r);_.push(n)}}finally{c.end(),v&&this.device.submit()}o=!1,a=!1,l=!1}}return _}finally{v||this.device.submit()}}_getDrawLayerParams(e,{layers:t,pass:i,isPicking:n=!1,layerFilter:r,cullRect:s,views:o,effects:a,canvasContext:l=this.device.canvasContext,shaderModuleProps:c},d=!1){let h=[],u=function e(t=0,i={}){let n={},r=(s,o)=>{let a,l=s.props._offset,c=s.id,d=s.parent&&s.parent.id;if(!d||d in i||r(s.parent,!1),d in n){let t=n[d]=n[d]||e(i[d],i);a=t(s,o),n[c]=t}else Number.isFinite(l)?(a=l+(i[d]||0),n[c]=null):a=t;return o&&a>=t&&(t=a+1),i[c]=a,a};return r}(this._lastRenderIndex+1),p={layer:t[0],viewport:e,isPicking:n,renderPass:i,cullRect:s},f={};for(let n=0;n<t.length;n++){let s=t[n],g=this._shouldDrawLayer(s,p,r,f),m={shouldDrawLayer:g};g&&!d&&(m.shouldDrawLayer=!0,m.layerRenderIndex=u(s,g),m.shaderModuleProps=this._getShaderModuleProps(s,a,i,l,c),m.layerParameters={..."webgpu"===s.context.device.type?oK:null,...s.context.deck?.props.parameters,...o?.[e.id]?.props.parameters,...this.getLayerParameters(s,n,e)}),h[n]=m}return h}_drawLayersInViewport(e,{layers:t,shaderModuleProps:i,pass:n,target:r,canvasContext:s,viewport:o,view:a,isPicking:l},c){let d=function(e,{canvasContext:t=e.canvasContext,shaderModuleProps:i,target:n,viewport:r}){let s=i?.project?.devicePixelRatio??t.cssToDeviceRatio(),[,o]=t.getDrawingBufferSize(),a=n?n.height:o;return[r.x*s,a-(r.y+r.height)*s,r.width*s,r.height*s]}(this.device,{canvasContext:s,shaderModuleProps:i,target:r,viewport:o});if(a){let{clear:e,clearColor:t,clearDepth:i,clearStencil:n}=a.props;if(e){let e=[0,0,0,0],s=1,o=0;Array.isArray(t)&&!l?e=[...t.slice(0,3),t[3]||255].map(e=>e/255):!1===t&&(e=!1),void 0!==i&&(s=i),void 0!==n&&(o=n),this.device.beginRenderPass({framebuffer:r,parameters:{viewport:d,scissorRect:d},clearColor:e,clearDepth:s,clearStencil:o}).end()}}let h={totalCount:t.length,visibleCount:0,compositeCount:0,pickableCount:0};e.setParameters({viewport:d});for(let i=0;i<t.length;i++){let r=t[i],s=c[i],{shouldDrawLayer:a}=s;if(a&&r.props.pickable&&h.pickableCount++,r.isComposite&&h.compositeCount++,r.isDrawable&&s.shouldDrawLayer){let{layerRenderIndex:t,shaderModuleProps:i,layerParameters:a}=s;h.visibleCount++,this._lastRenderIndex=Math.max(this._lastRenderIndex,t),i.project&&(i.project.viewport=o),r.context.renderPass=e;try{r._drawLayer({renderPass:e,shaderModuleProps:i,uniforms:{layerIndex:t},parameters:a})}catch(e){r.raiseError(e,`drawing ${r} to ${n}`)}}}return h}shouldDrawLayer(e){return!0}getShaderModuleProps(e,t,i){return null}getLayerParameters(e,t,i){return e.props.parameters}_shouldDrawLayer(e,t,i,n){if(!(e.props.visible&&this.shouldDrawLayer(e)))return!1;t.layer=e;let r=e.parent;for(;r;){if(!r.props.visible||!r.filterSubLayer(t))return!1;t.layer=r,r=r.parent}if(i){let e=t.layer.id;if(e in n||(n[e]=i(t)),!n[e])return!1}return e.activateViewport(t.viewport),!0}_getShaderModuleProps(e,t,i,n,r){let s=n.cssToDeviceRatio(),o=e.internalState?.propsInTransition||e.props,a={layer:o,picking:{isActive:!1},project:{viewport:e.context.viewport,devicePixelRatio:s,modelMatrix:o.modelMatrix,coordinateSystem:o.coordinateSystem,coordinateOrigin:o.coordinateOrigin,autoWrapLongitude:e.wrapLongitude}};if(t)for(let i of t)oQ(a,i.getShaderModuleProps?.(e,a));for(let t of e.context.defaultShaderModules)t.name in a||(a[t.name]={});return oQ(a,this.getShaderModuleProps(e,t,a),r)}}function oQ(e,...t){for(let i of t)if(i)for(let t in i)e[t]?Object.assign(e[t],i[t]):e[t]=i[t];return e}class o0 extends oJ{constructor(e,t){super(e,t);let i=e.createTexture({format:"rgba8unorm",width:1,height:1,sampler:{minFilter:"linear",magFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"}}),n=e.createTexture({format:"depth16unorm",width:1,height:1});this.fbo=e.createFramebuffer({id:"shadowmap",width:1,height:1,colorAttachments:[i],depthStencilAttachment:n})}delete(){this.fbo&&(this.fbo.destroy(),this.fbo=null)}getShadowMap(){return this.fbo.colorAttachments[0].texture}render(e){let t=this.fbo,i=this.device.canvasContext.cssToDeviceRatio(),n=e.viewports[0],r=n.width*i,s=n.height*i;(r!==t.width||s!==t.height)&&t.resize({width:r,height:s}),super.render({...e,clearColor:[1,1,1,1],target:t,pass:"shadow"})}getLayerParameters(e,t,i){return{...e.props.parameters,blend:!1,depthWriteEnabled:!0,depthCompare:"less-equal",depthBias:0}}shouldDrawLayer(e){return!1!==e.props.shadowEnabled}getShaderModuleProps(e,t,i){return{shadow:{project:i.project,drawToShadowMap:!0},lighting:{enabled:!1}}}}let o1={color:[255,255,255],intensity:1},o2=[{color:[255,255,255],intensity:1,direction:[-1,3,-1]},{color:[255,255,255],intensity:.9,direction:[1,-8,-2.5]}],o3=[0,0,0,200/255];class o4{constructor(e={}){this.id="lighting-effect",this.shadowColor=o3,this.shadow=!1,this.directionalLights=[],this.pointLights=[],this.shadowPasses=[],this.dummyShadowMap=null,this.setProps(e)}setup(e){this.context=e;let{device:t,deck:i}=e;this.shadow&&!this.dummyShadowMap&&(this._createShadowPasses(t),i._addDefaultShaderModule(n2),this.dummyShadowMap=t.createTexture({width:1,height:1}))}setProps(e){for(let t in this.ambientLight=void 0,this.directionalLights=[],this.pointLights=[],e){let i=e[t];switch(i.type){case"ambient":this.ambientLight=i;break;case"directional":this.directionalLights.push(i);break;case"point":this.pointLights.push(i)}}this._applyDefaultLights(),this.shadow=this.directionalLights.some(e=>e.shadow),this.context&&(this.shadow||this.cleanup(this.context),this.setup(this.context)),this.props=e}preRender({layers:e,layerFilter:t,viewports:i,onViewportActive:n,views:r}){if(this.shadow){this.shadowMatrices=this._calculateMatrices();for(let s=0;s<this.shadowPasses.length;s++)this.shadowPasses[s].render({layers:e,layerFilter:t,viewports:i,onViewportActive:n,views:r,shaderModuleProps:{shadow:{shadowLightId:s,dummyShadowMap:this.dummyShadowMap,shadowMatrices:this.shadowMatrices}}})}}getShaderModuleProps(e,t){let i=this.shadow?{project:t.project,shadowMaps:this.shadowPasses.map(e=>e.getShadowMap()),dummyShadowMap:this.dummyShadowMap,shadowColor:this.shadowColor,shadowMatrices:this.shadowMatrices}:{},n={enabled:!0,lights:this._getLights(e)},r=e.props.material;return{shadow:i,lighting:n,phongMaterial:r,gouraudMaterial:r}}cleanup(e){for(let e of this.shadowPasses)e.delete();this.shadowPasses.length=0,this.dummyShadowMap&&(this.dummyShadowMap.destroy(),this.dummyShadowMap=null,e.deck._removeDefaultShaderModule(n2))}_calculateMatrices(){let e=[];for(let t of this.directionalLights){let i=new nb().lookAt({eye:new nm(t.direction).negate()});e.push(i)}return e}_createShadowPasses(e){for(let t=0;t<this.directionalLights.length;t++){let i=new o0(e);this.shadowPasses[t]=i}}_applyDefaultLights(){let{ambientLight:e,pointLights:t,directionalLights:i}=this;e||0!==t.length||0!==i.length||(this.ambientLight=new o$(o1),this.directionalLights.push(new oZ(o2[0]),new oZ(o2[1])))}_getLights(e){let t=[];for(let i of(this.ambientLight&&t.push(this.ambientLight),this.pointLights))t.push(i.getProjectedLight({layer:e}));for(let i of this.directionalLights)t.push(i.getProjectedLight({layer:e}));return t}}let o6=new o4;class o5{constructor(e){this._resolvedEffects=[],this._defaultEffects=[],this.effects=[],this._context=e,this._needsRedraw="Initial render",this._setEffects([])}addDefaultEffect(e){let t=this._defaultEffects;if(!t.find(t=>t.id===e.id)){let i=t.findIndex(t=>(t.order??1/0)-(e.order??1/0)>0);i<0?t.push(e):t.splice(i,0,e),e.setup(this._context),this._setEffects(this.effects)}}setProps(e){"effects"in e&&!s3(e.effects,this.effects,1)&&this._setEffects(e.effects)}needsRedraw(e={clearRedrawFlags:!1}){let t=this._needsRedraw;return e.clearRedrawFlags&&(this._needsRedraw=!1),t}getEffects(){return this._resolvedEffects}_setEffects(e){let t={};for(let e of this.effects)t[e.id]=e;let i=[];for(let n of e){let e=t[n.id],r=n;e&&e!==n?e.setProps?(e.setProps(n.props),r=e):e.cleanup(this._context):e||n.setup(this._context),i.push(r),delete t[n.id]}for(let e in t)t[e].cleanup(this._context);this.effects=i,this._resolvedEffects=i.concat(this._defaultEffects),e.some(e=>e instanceof o4)||this._resolvedEffects.push(o6),this._needsRedraw="effects changed"}finalize(){for(let e of this._resolvedEffects)e.cleanup(this._context);this.effects.length=0,this._resolvedEffects.length=0,this._defaultEffects.length=0}}class o8 extends oJ{shouldDrawLayer(e){let{operation:t}=e.props;return t.includes("draw")||t.includes("terrain")}render(e){return this._render(e)}}let o7={blendColorOperation:"add",blendColorSrcFactor:"one",blendColorDstFactor:"zero",blendAlphaOperation:"add",blendAlphaSrcFactor:"constant",blendAlphaDstFactor:"zero"};class o9 extends oJ{constructor(){super(...arguments),this._colorEncoderState=null}render(e){return"pickingFBO"in e?this._drawPickingBuffer(e):{decodePickingColor:null,stats:super._render(e)}}_drawPickingBuffer({layers:e,layerFilter:t,views:i,viewports:n,onViewportActive:r,pickingFBO:s,deviceRect:{x:o,y:a,width:l,height:c},cullRect:d,effects:h,pass:u="picking",pickZ:p,canvasContext:f,shaderModuleProps:g,clearColor:m}){this.pickZ=p;let v=this._resetColorEncoder(p),_=super._render({target:s,layers:e,layerFilter:t,views:i,viewports:n,onViewportActive:r,cullRect:d,effects:h?.filter(e=>e.useInPicking),pass:u,canvasContext:f,isPicking:!0,shaderModuleProps:g,clearColor:m??[0,0,0,0],colorMask:15,scissorRect:[o,a,l,c]});return this._colorEncoderState=null,{decodePickingColor:v&&at.bind(null,v),stats:_}}shouldDrawLayer(e){let{pickable:t,operation:i}=e.props;return t&&i.includes("draw")||i.includes("terrain")||i.includes("mask")}getShaderModuleProps(e,t,i){return{picking:{isActive:1,isAttribute:this.pickZ,disabledPickingIndices:e.internalState?.disabledPickingIndices},lighting:{enabled:!1}}}getLayerParameters(e,t,i){let n={...e.props.parameters},{pickable:r,operation:s}=e.props;return this._colorEncoderState?r&&s.includes("draw")?(Object.assign(n,o7),n.blend=!0,"webgpu"===this.device.type?n.blendConstant=ae(this._colorEncoderState,e,i):n.blendColor=ae(this._colorEncoderState,e,i),s.includes("terrain")&&e.state?._hasPickingCover&&(n.blendAlphaSrcFactor="one")):s.includes("terrain")&&(n.blend=!1):n.blend=!1,n}_resetColorEncoder(e){return this._colorEncoderState=e?null:{byLayer:new Map,byAlpha:[]},this._colorEncoderState}}function ae(e,t,i){let n,{byLayer:r,byAlpha:s}=e,o=r.get(t);return o?(o.viewports.push(i),n=o.a):(n=r.size+1)<=255?(o={a:n,layer:t,viewports:[i]},r.set(t,o),s[n]=o):(tD.warn("Too many pickable layers, only picking the first 255")(),n=0),[0,0,0,n/255]}function at(e,t){let i=e.byAlpha[t[3]];return i&&{pickedLayer:i.layer,pickedViewports:i.viewports,pickedObjectIndex:i.layer.decodePickingColor(t)}}class ai{constructor(e,t={}){this.device=e,this.stats=t.stats,this.layerFilter=null,this.drawPickingColors=!1,this.drawLayersPass=new o8(e),this.pickLayersPass=new o9(e),this.renderCount=0,this._needsRedraw="Initial render",this.renderBuffers=[],this.lastPostProcessEffect=null}setProps(e){this.layerFilter!==e.layerFilter&&(this.layerFilter=e.layerFilter,this._needsRedraw="layerFilter changed"),this.drawPickingColors!==e.drawPickingColors&&(this.drawPickingColors=e.drawPickingColors,this._needsRedraw="drawPickingColors changed")}renderLayers(e){let t=this.drawPickingColors?this.pickLayersPass:this.drawLayersPass,i={layerFilter:this.layerFilter,isPicking:this.drawPickingColors,...e};if(!e.viewports.length){let e=t.render(i),n="stats"in e?e.stats:e;this._updateStats(n);return}i.effects&&this._preRender(i.effects,i);let n=this.lastPostProcessEffect?this.renderBuffers[0]:i.target;this.lastPostProcessEffect&&(i.clearColor=[0,0,0,0],i.clearCanvas=!0);let r=t.render({...i,target:n}),s="stats"in r?r.stats:r;i.effects&&(this.lastPostProcessEffect&&(i.clearCanvas=void 0===e.clearCanvas||e.clearCanvas),this._postRender(i.effects,i)),this.renderCount++,ru("deckRenderer.renderLayers",this,s,e),this._updateStats(s)}needsRedraw(e={clearRedrawFlags:!1}){let t=this._needsRedraw;return e.clearRedrawFlags&&(this._needsRedraw=!1),t}finalize(){let{renderBuffers:e}=this;for(let t of e)t.delete();e.length=0}_updateStats(e){if(!this.stats)return;let t=0;for(let{visibleCount:i}of e)t+=i;this.stats.get("Layers rendered").addCount(t)}_preRender(e,t){for(let i of(this.lastPostProcessEffect=null,t.preRenderStats=t.preRenderStats||{},e))t.preRenderStats[i.id]=i.preRender(t),i.postRender&&(this.lastPostProcessEffect=i.id);this.lastPostProcessEffect&&this._resizeRenderBuffers(t.canvasContext)}_resizeRenderBuffers(e=this.device.canvasContext){let{renderBuffers:t}=this,i=e.getDrawingBufferSize(),[n,r]=i;for(let e of(0===t.length&&[0,1].map(e=>{let i=this.device.createTexture({sampler:{minFilter:"linear",magFilter:"linear"},width:n,height:r});t.push(this.device.createFramebuffer({id:`deck-renderbuffer-${e}`,colorAttachments:[i]}))}),t))e.resize(i)}_postRender(e,t){let{renderBuffers:i}=this,n=t.target??t.canvasContext?.getCurrentFramebuffer()??t.target,r={...t,inputBuffer:i[0],swapBuffer:i[1]};for(let t of e)if(t.postRender){r.target=t.id===this.lastPostProcessEffect?n:void 0;let e=t.postRender(r);r.inputBuffer=e,r.swapBuffer=e===i[0]?i[1]:i[0]}}}var an=e.i(70039),ar=e.i(43850);let as={pickedColor:null,pickedObjectIndex:-1};function ao({pickedColors:e,decodePickingColor:t,deviceX:i,deviceY:n,deviceRadius:r,deviceRect:s}){let{x:o,y:a,width:l,height:c}=s,d=r*r,h=-1,u=0;for(let t=0;t<c;t++){let r=t+a-n,s=r*r;if(s>d)u+=4*l;else for(let t=0;t<l;t++){if(e[u+3]-1>=0){let e=t+o-i,n=e*e+s;n<=d&&(d=n,h=u)}u+=4}}if(h>=0){let i=e.slice(h,h+4),n=t(i);if(n){let e=Math.floor(h/4/l),t=h/4-e*l;return{...n,pickedColor:i,pickedX:o+t,pickedY:a+e}}tD.error("Picked non-existent layer. Is picking buffer corrupt?")()}return as}function aa({pickedColors:e,decodePickingColor:t}){let i=new Map;if(e){for(let n=0;n<e.length;n+=4)if(e[n+3]-1>=0){let r=e.slice(n,n+4),s=r.join(",");if(!i.has(s)){let e=t(r);e?i.set(s,{...e,color:r}):tD.error("Picked non-existent layer. Is picking buffer corrupt?")()}}}return Array.from(i.values())}function al({pickInfo:e,viewports:t,pixelRatio:i,x:n,y:r,z:s}){let o,a=t[0];if(t.length>1&&(a=function(e,t){for(let i=e.length-1;i>=0;i--){let n=e[i];if(n.containsPixel(t))return n}return e[0]}(e?.pickedViewports||t,{x:n,y:r})),a){let e=[n-a.x,r-a.y];void 0!==s&&(e[2]=s),o=a.unproject(e)}return{color:null,layer:null,viewport:a,index:-1,picked:!1,x:n,y:r,pixel:[n,r],coordinate:o,devicePixel:e&&"pickedX"in e?[e.pickedX,e.pickedY]:void 0,pixelRatio:i}}function ac(e){let{pickInfo:t,lastPickedInfo:i,mode:n,layers:r}=e,{pickedColor:s,pickedLayer:o,pickedObjectIndex:a}=t,l=o?[o]:[];if("hover"===n){let e=i.index,t=i.layerId,n=o?o.props.id:null;if(n!==t||a!==e){if(n!==t){let e=r.find(e=>e.props.id===t);e&&l.unshift(e)}i.layerId=n,i.index=a,i.info=null}}let c=al(e),d=new Map;return d.set(null,c),l.forEach(e=>{let t={...c};e===o&&(t.color=s,t.index=a,t.picked=!0);let r=(t=ad({layer:e,info:t,mode:n})).layer;e===o&&"hover"===n&&(i.info=t),d.set(r.id,t),"hover"===n&&r.updateAutoHighlight(t)}),d}function ad({layer:e,info:t,mode:i}){for(;e&&t;){let n=t.layer||null;t.sourceLayer=n,t.layer=e,t=e.getPickingInfo({info:t,mode:i,sourceLayer:n}),e=e.parent}return t}class ah{constructor(e,t={}){this._pickable=!0,this.device=e,this.stats=t.stats,this.pickLayersPass=new o9(e),this.lastPickedInfo={index:-1,layerId:null,info:null}}setProps(e){"layerFilter"in e&&(this.layerFilter=e.layerFilter),"_pickable"in e&&(this._pickable=e._pickable)}finalize(){this.pickingFBO&&this.pickingFBO.destroy(),this.depthFBO&&this.depthFBO.destroy()}pickObjectAsync(e){return this._pickClosestObjectAsync(e)}pickObjectsAsync(e){return this._pickVisibleObjectsAsync(e)}pickObject(e){return this._pickClosestObject(e)}pickObjects(e){return this._pickVisibleObjects(e)}getLastPickedObject({x:e,y:t,layers:i,viewports:n},r=this.lastPickedInfo.info){let s=r&&r.layer&&r.layer.id,o=r&&r.viewport&&r.viewport.id,a=s?i.find(e=>e.id===s):null,l=o&&n.find(e=>e.id===o)||n[0],c=l&&l.unproject([e-l.x,t-l.y]);return{...r,x:e,y:t,viewport:l,coordinate:c,layer:a}}_resizeBuffer(e=this.device.getDefaultCanvasContext()){if(!this.pickingFBO){let e=this.device.createTexture({format:"rgba8unorm",width:1,height:1,usage:ar.f.RENDER_ATTACHMENT|ar.f.COPY_SRC});if(this.pickingFBO=this.device.createFramebuffer({colorAttachments:[e],depthStencilAttachment:"depth16unorm"}),this.device.isTextureFormatRenderable("rgba32float")){let e=this.device.createTexture({format:"rgba32float",width:1,height:1,usage:ar.f.RENDER_ATTACHMENT|ar.f.COPY_SRC}),t=this.device.createFramebuffer({colorAttachments:[e],depthStencilAttachment:"depth16unorm"});this.depthFBO=t}}let[t,i]=e.getDrawingBufferSize();this.pickingFBO?.resize({width:t,height:i}),this.depthFBO?.resize({width:t,height:i})}_getPickable(e){if(!1===this._pickable)return null;let t=e.filter(e=>this.pickLayersPass.shouldDrawLayer(e)&&!e.isComposite);return t.length?t:null}async _pickClosestObjectAsync({layers:e,views:t,viewports:i,x:n,y:r,radius:s=0,depth:o=1,mode:a="query",unproject3D:l,canvasContext:c=this.device.getDefaultCanvasContext(),onViewportActive:d,effects:h}){let u,p=c.cssToDeviceRatio(),f=this._getPickable(e);if(!f||0===i.length)return{result:[],emptyInfo:al({viewports:i,x:n,y:r,pixelRatio:p})};this._resizeBuffer(c);let g=c.cssToDevicePixels([n,r],!0),m=[g.x+Math.floor(g.width/2),g.y+Math.floor(g.height/2)],v=Math.round(s*p),{width:_,height:y}=this.pickingFBO,x=this._getPickingRect({deviceX:m[0],deviceY:m[1],deviceRadius:v,deviceWidth:_,deviceHeight:y}),b={x:n-s,y:r-s,width:2*s+1,height:2*s+1},w=[],P=new Set;for(let e=0;e<o;e++){let s,g;s=x?ao({...await this._drawAndSampleAsync({layers:f,views:t,viewports:i,onViewportActive:d,deviceRect:x,cullRect:b,effects:h,pass:`picking:${a}`,canvasContext:c}),deviceX:m[0],deviceY:m[1],deviceRadius:v,deviceRect:x}):{pickedColor:null,pickedObjectIndex:-1};let _=this._getDepthLayers(s,f,l);if(_.length>0){let{pickedColors:e}=await this._drawAndSampleAsync({layers:_,views:t,viewports:i,onViewportActive:d,deviceRect:{x:s.pickedX??m[0],y:s.pickedY??m[1],width:1,height:1},cullRect:b,effects:h,pass:`picking:${a}:z`,canvasContext:c},!0);e[3]&&(g=e[0])}for(let t of(s.pickedLayer&&e+1<o&&(P.add(s.pickedLayer),s.pickedLayer.disablePickingIndex(s.pickedObjectIndex)),(u=ac({pickInfo:s,lastPickedInfo:this.lastPickedInfo,mode:a,layers:f,viewports:i,x:n,y:r,z:g,pixelRatio:p})).values()))t.layer&&w.push(t);if(!s.pickedColor)break}for(let e of P)e.restorePickingColors();return{result:w,emptyInfo:u.get(null)}}_pickClosestObject({layers:e,views:t,viewports:i,x:n,y:r,radius:s=0,depth:o=1,mode:a="query",unproject3D:l,canvasContext:c=this.device.getDefaultCanvasContext(),onViewportActive:d,effects:h}){let u,p=c.cssToDeviceRatio(),f=this._getPickable(e);if(!f||0===i.length)return{result:[],emptyInfo:al({viewports:i,x:n,y:r,pixelRatio:p})};this._resizeBuffer(c);let g=c.cssToDevicePixels([n,r],!0),m=[g.x+Math.floor(g.width/2),g.y+Math.floor(g.height/2)],v=Math.round(s*p),{width:_,height:y}=this.pickingFBO,x=this._getPickingRect({deviceX:m[0],deviceY:m[1],deviceRadius:v,deviceWidth:_,deviceHeight:y}),b={x:n-s,y:r-s,width:2*s+1,height:2*s+1},w=[],P=new Set;for(let e=0;e<o;e++){let s,g;s=x?ao({...this._drawAndSample({layers:f,views:t,viewports:i,onViewportActive:d,deviceRect:x,cullRect:b,effects:h,pass:`picking:${a}`,canvasContext:c}),deviceX:m[0],deviceY:m[1],deviceRadius:v,deviceRect:x}):{pickedColor:null,pickedObjectIndex:-1};let _=this._getDepthLayers(s,f,l);if(_.length>0){let{pickedColors:e}=this._drawAndSample({layers:_,views:t,viewports:i,onViewportActive:d,deviceRect:{x:s.pickedX??m[0],y:s.pickedY??m[1],width:1,height:1},cullRect:b,effects:h,pass:`picking:${a}:z`,canvasContext:c},!0);e[3]&&(g=e[0])}for(let t of(s.pickedLayer&&e+1<o&&(P.add(s.pickedLayer),s.pickedLayer.disablePickingIndex(s.pickedObjectIndex)),(u=ac({pickInfo:s,lastPickedInfo:this.lastPickedInfo,mode:a,layers:f,viewports:i,x:n,y:r,z:g,pixelRatio:p})).values()))t.layer&&w.push(t);if(!s.pickedColor)break}for(let e of P)e.restorePickingColors();return{result:w,emptyInfo:u.get(null)}}async _pickVisibleObjectsAsync({layers:e,views:t,viewports:i,x:n,y:r,width:s=1,height:o=1,mode:a="query",maxObjects:l=null,canvasContext:c=this.device.getDefaultCanvasContext(),onViewportActive:d,effects:h}){let u=this._getPickable(e);if(!u||0===i.length)return[];this._resizeBuffer(c);let p=c.cssToDeviceRatio(),f=c.cssToDevicePixels([n,r],!0),g=f.x,m=f.y+f.height,v=c.cssToDevicePixels([n+s,r+o],!0),_=v.x+v.width,y=v.y,x=aa(await this._drawAndSampleAsync({layers:u,views:t,viewports:i,onViewportActive:d,deviceRect:{x:g,y:y,width:_-g,height:m-y},cullRect:{x:n,y:r,width:s,height:o},effects:h,pass:`picking:${a}`,canvasContext:c})),b=new Map,w=[],P=Number.isFinite(l);for(let e=0;e<x.length&&(!P||!(w.length>=l));e++){let t=x[e],i={color:t.pickedColor,layer:null,index:t.pickedObjectIndex,picked:!0,x:n,y:r,pixelRatio:p},s=(i=ad({layer:t.pickedLayer,info:i,mode:a})).layer.id;b.has(s)||b.set(s,new Set);let o=b.get(s),l=i.object??i.index;o.has(l)||(o.add(l),w.push(i))}return w}_pickVisibleObjects({layers:e,views:t,viewports:i,x:n,y:r,width:s=1,height:o=1,mode:a="query",maxObjects:l=null,canvasContext:c=this.device.getDefaultCanvasContext(),onViewportActive:d,effects:h}){let u=this._getPickable(e);if(!u||0===i.length)return[];this._resizeBuffer(c);let p=c.cssToDeviceRatio(),f=c.cssToDevicePixels([n,r],!0),g=f.x,m=f.y+f.height,v=c.cssToDevicePixels([n+s,r+o],!0),_=v.x+v.width,y=v.y,x=aa(this._drawAndSample({layers:u,views:t,viewports:i,onViewportActive:d,deviceRect:{x:g,y:y,width:_-g,height:m-y},cullRect:{x:n,y:r,width:s,height:o},effects:h,pass:`picking:${a}`,canvasContext:c})),b=new Map,w=[],P=Number.isFinite(l);for(let e=0;e<x.length&&(!P||!(w.length>=l));e++){let t=x[e],i={color:t.pickedColor,layer:null,index:t.pickedObjectIndex,picked:!0,x:n,y:r,pixelRatio:p},s=(i=ad({layer:t.pickedLayer,info:i,mode:a})).layer.id;b.has(s)||b.set(s,new Set);let o=b.get(s),l=i.object??i.index;o.has(l)||(o.add(l),w.push(i))}return w}async _drawAndSampleAsync({layers:e,views:t,viewports:i,onViewportActive:n,deviceRect:r,cullRect:s,effects:o,pass:a,canvasContext:l},c=!1){let d=c?this.depthFBO:this.pickingFBO,h={layers:e,layerFilter:this.layerFilter,views:t,viewports:i,onViewportActive:n,pickingFBO:d,deviceRect:r,cullRect:s,effects:o,pass:a,canvasContext:l,pickZ:c,preRenderStats:{},isPicking:!0};for(let e of o)e.useInPicking&&(h.preRenderStats[e.id]=e.preRender(h));let{decodePickingColor:u,stats:p}=this.pickLayersPass.render(h);this._updateStats(p);let{x:f,y:g,width:m,height:v}=r,_=d.colorAttachments[0]?.texture;if(!_)throw Error("Picking framebuffer color attachment is missing");let y=await this._readTextureDataAsync(_,{x:f,y:g,width:m,height:v},c?Float32Array:Uint8Array);if(!c){let e=!1;for(let t=3;t<y.length;t+=4)if(0!==y[t]){e=!0;break}!e&&y.length>0&&tD.warn("Async pick readback returned only zero alpha values",{deviceRect:r,bytes:Array.from(y.subarray(0,Math.min(y.length,16)))})()}return{pickedColors:y,decodePickingColor:u}}async _readTextureDataAsync(e,t,i){let{width:n,height:r}=t,s=e.computeMemoryLayout(t),o=this.device.createBuffer({byteLength:s.byteLength,usage:an.f.COPY_DST|an.f.MAP_READ});try{e.readBuffer(t,o);let a=await o.readAsync(0,s.byteLength),l=i.BYTES_PER_ELEMENT;if(s.bytesPerRow%l!=0)throw Error(`Texture readback row stride ${s.bytesPerRow} is not aligned to ${l}-byte elements.`);let c=new i(a.buffer,a.byteOffset,s.byteLength/l),d=4*n,h=s.bytesPerRow/l;if(h<d)throw Error(`Texture readback row stride ${h} is smaller than packed row length ${d}.`);let u=new i(n*r*4);for(let e=0;e<r;e++){let t=e*h;u.set(c.subarray(t,t+d),e*d)}return u}finally{o.destroy()}}_drawAndSample({layers:e,views:t,viewports:i,onViewportActive:n,deviceRect:r,cullRect:s,effects:o,pass:a,canvasContext:l},c=!1){let d=c?this.depthFBO:this.pickingFBO,h={layers:e,layerFilter:this.layerFilter,views:t,viewports:i,onViewportActive:n,pickingFBO:d,deviceRect:r,cullRect:s,effects:o,pass:a,canvasContext:l,pickZ:c,preRenderStats:{},isPicking:!0};for(let e of o)e.useInPicking&&(h.preRenderStats[e.id]=e.preRender(h));let{decodePickingColor:u,stats:p}=this.pickLayersPass.render(h);this._updateStats(p);let{x:f,y:g,width:m,height:v}=r,_=new(c?Float32Array:Uint8Array)(m*v*4);return this.device.readPixelsToArrayWebGL(d,{sourceX:f,sourceY:g,sourceWidth:m,sourceHeight:v,target:_}),{pickedColors:_,decodePickingColor:u}}_updateStats(e){if(!this.stats)return;let t=0;for(let{visibleCount:i}of e)t+=i;this.stats.get("Layers picked").addCount(t)}_getDepthLayers(e,t,i){if(!i||!this.depthFBO)return[];let{pickedLayer:n}=e,r=n?.state?.terrainDrawMode==="drape";return n&&!r?[n]:t.filter(e=>e.props.operation.includes("terrain"))}_getPickingRect({deviceX:e,deviceY:t,deviceRadius:i,deviceWidth:n,deviceHeight:r}){let s=Math.max(0,e-i),o=Math.max(0,t-i),a=Math.min(n,e+i+1)-s,l=Math.min(r,t+i+1)-o;return a<=0||l<=0?null:{x:s,y:o,width:a,height:l}}}let au={"top-left":{top:0,left:0},"top-right":{top:0,right:0},"bottom-left":{bottom:0,left:0},"bottom-right":{bottom:0,right:0},fill:{top:0,left:0,bottom:0,right:0}},ap="root";class af{constructor({deck:e,parentElement:t}){this.defaultWidgets=[],this.widgets=[],this.resolvedWidgets=[],this.containers={},this.lastViewports={},this.deck=e,t?.classList.add("deck-widget-container"),this.parentElement=t}getWidgets(){return this.resolvedWidgets}setProps(e){if(e.widgets&&!s3(e.widgets,this.widgets,1)){let t=e.widgets.filter(Boolean);this._setWidgets(t)}}finalize(){for(let e of this.getWidgets())this._removeWidget(e);for(let e in this.defaultWidgets.length=0,this.resolvedWidgets.length=0,this.containers)this.containers[e].remove()}addDefault(e){this.defaultWidgets.find(t=>t.id===e.id)||(this._addWidget(e),this.defaultWidgets.push(e),this._setWidgets(this.widgets))}onRedraw({viewports:e,layers:t}){let i=e.reduce((e,t)=>(e[t.id]=t,e),{});for(let n of this.getWidgets()){let{viewId:r}=n;if(r){let e=i[r];e&&(n.onViewportChange&&n.onViewportChange(e),n.onRedraw?.({viewports:[e],layers:t}))}else{if(n.onViewportChange)for(let t of e)n.onViewportChange(t);n.onRedraw?.({viewports:e,layers:t})}}this.lastViewports=i,this._updateContainers()}onHover(e,t){for(let i of this.getWidgets()){let{viewId:n}=i;n&&n!==e.viewport?.id||i.onHover?.(e,t)}}getCanvasBounds(e){let t=this.deck?.getCanvas?.(),i=t?.getBoundingClientRect(),n=this.parentElement?.getBoundingClientRect(),r=this.deck?.getCanvasContext?.(e?.id);if(r&&n){r.updatePosition();let[e,t]=r.getPosition(),[i,s]=r.getCSSSize();return{x:e-n.left,y:t-n.top,width:i,height:s}}return{x:i&&n?i.left-n.left:0,y:i&&n?i.top-n.top:0,width:i?.width||this.deck?.width||0,height:i?.height||this.deck?.height||0}}onEvent(e,t){let i=ij[t.type];if(i)for(let n of this.getWidgets()){let{viewId:r}=n;r&&r!==e.viewport?.id||n[i]?.(e,t)}}_setWidgets(e){let t={};for(let e of this.resolvedWidgets)t[e.id]=e;for(let e of(this.resolvedWidgets.length=0,this.defaultWidgets))t[e.id]=null,this.resolvedWidgets.push(e);for(let i of e){let e=t[i.id];if(null===e){tD.warn(`Multiple widgets with same id ${i.id}`)();continue}e?ag(e)!==ag(i)||e.viewId!==i.viewId||e.placement!==i.placement?(this._removeWidget(e),this._addWidget(i)):i!==e&&(e.setProps(i.props),i=e):this._addWidget(i),t[i.id]=null,this.resolvedWidgets.push(i)}for(let e in t){let i=t[e];i&&this._removeWidget(i)}this.widgets=e}_addWidget(e){let{viewId:t=null,placement:i="top-left"}=e,n=e.props._container??t;e.widgetManager=this,e.deck=this.deck,e.rootElement=e._onAdd({deck:this.deck,viewId:t}),e.rootElement&&this._getContainer(n,i).append(e.rootElement),e.updateHTML()}_removeWidget(e){e.onRemove?.(),e.rootElement&&e.rootElement.remove(),e.rootElement=void 0,e.deck=void 0,e.widgetManager=void 0}_getContainer(e,t){if(e&&"string"!=typeof e)return e;let i=e||ap,n=this.containers[i];n||((n=document.createElement("div")).style.pointerEvents="none",n.style.position="absolute",n.style.overflow="hidden",this.parentElement?.append(n),this.containers[i]=n);let r=n.querySelector(`.${t}`);return r||((r=globalThis.document.createElement("div")).className=t,r.style.position="absolute",r.style.zIndex="2",Object.assign(r.style,au[t]),n.append(r)),r}_updateContainers(){for(let e in this.containers){let t=this.lastViewports[e]||null,i=e===ap||t,n=this.containers[e];if(i){let e=this._getContainerBounds(t);n.style.display="block",n.style.left=`${e.x}px`,n.style.top=`${e.y}px`,n.style.width=`${e.width}px`,n.style.height=`${e.height}px`}else n.style.display="none"}}_getContainerBounds(e){if(!e)return{x:0,y:0,width:this.parentElement?.clientWidth||this.deck.width,height:this.parentElement?.clientHeight||this.deck.height};let t=this.getCanvasBounds(e);return{x:t.x+e.x,y:t.y+e.y,width:e.width,height:e.height}}}function ag(e){return e.constructor.defaultProps?.id}function am(e,t){t&&Object.entries(t).map(([t,i])=>{t.startsWith("--")?e.style.setProperty(t,i):e.style[t]=i})}class av{constructor(e){this.viewId=null;let{id:t,...i}=this.constructor.defaultProps;this.props=oi(t,i,e),this.id=this.props.id}setProps(e){let t=this.props,i=this.rootElement;if(i&&t.className!==e.className&&(t.className&&i.classList.remove(t.className),e.className&&i.classList.add(e.className)),i&&!s3(t.style,e.style,1)){var n;(n=t.style)&&Object.keys(n).map(e=>{e.startsWith("--")?i.style.removeProperty(e):i.style[e]=""}),am(i,e.style)}Object.assign(this.props,e),void 0===this.props.id&&delete this.props.id,this.updateHTML()}updateHTML(){this.rootElement&&this.onRenderHTML(this.rootElement)}get viewIds(){return this.viewId?[this.viewId]:this.deck?.getViews().map(e=>e.id)??[]}getViewState(e){return this.deck?.viewManager?.getViewState(e)||{}}setViewState(e,t){this.deck?._onViewStateChange({viewId:e,viewState:t,interactionState:{}})}onCreateRootElement(){let e=["deck-widget",this.className,this.props.className],t=document.createElement("div");return e.filter(e=>"string"==typeof e&&e.length>0).forEach(e=>t.classList.add(e)),am(t,this.props.style),t}_onAdd(e){return this.onAdd(e)??this.onCreateRootElement()}onAdd(e){}onRemove(){}onViewportChange(e){}onRedraw(e){}onHover(e,t){}onClick(e,t){}onDrag(e,t){}onDragStart(e,t){}onDragEnd(e,t){}}av.defaultProps={id:"widget",style:{},_container:null,className:""};let a_={zIndex:"1",position:"absolute",pointerEvents:"none",color:"#a0a7b4",backgroundColor:"#29323c",padding:"10px",top:"0",left:"0",display:"none"};class ay extends av{constructor(e={}){super(e),this.placement="fill",this.className="deck-tooltip",this.isVisible=!1,this.setProps(e)}onCreateRootElement(){let e=document.createElement("div");return e.className=this.className,Object.assign(e.style,a_),e}onRenderHTML(e){}onViewportChange(e){this.isVisible&&e.id===this.lastViewport?.id&&!e.equals(this.lastViewport)&&this.setTooltip(null),this.lastViewport=e}onHover(e){let{deck:t}=this,i=t&&t.props.getTooltip;if(!i)return;let n=i(e),r=this.widgetManager?.getCanvasBounds(e.viewport),s=e.x+(r?.x||0),o=e.y+(r?.y||0);this.setTooltip(n,s,o)}setTooltip(e,t,i){let n=this.rootElement;if(n){if("string"==typeof e)n.innerText=e;else if(e)e.text&&(n.innerText=e.text),e.html&&(n.innerHTML=e.html),e.className&&(n.className=e.className);else{this.isVisible=!1,n.style.display="none";return}this.isVisible=!0,n.style.display="block",n.style.transform=`translate(${t}px, ${i}px)`,e&&"object"==typeof e&&"style"in e&&Object.assign(n.style,e.style)}}}ay.defaultProps={...av.defaultProps,id:"default-tooltip"};class ax{constructor(e){this.targets={},this.order=[],this.eventManagers={},this._eventRootToCanvasId=new WeakMap,this._createEventManager=e.createEventManager,this._getEventRoot=e.getEventRoot}finalize(){for(let e of Object.values(this.targets))e.eventManager.destroy(),e.presentationContext.destroy();this.targets={},this.order=[],this.eventManagers={},this._eventRootToCanvasId=new WeakMap}syncCanvasEntries(e){let t=this._normalizeCanvasList(e.canvases),i={},n=[],r=new Map;for(let{canvas:e}of t){let t=this._getEventRoot(e);r.set(t,(r.get(t)||0)+1)}for(let{id:s,canvas:o}of t){let t=this._getEventRoot(o),a=1===r.get(t)?t:o,l=this.targets[s];if(!l||l.device!==e.device||l.canvas!==o||l.eventRoot!==a){l?.eventManager.destroy(),l?.presentationContext.destroy();let t=e.device.createPresentationContext({id:s,canvas:o,useDevicePixels:e.useDevicePixels,autoResize:!0});l={id:s,device:e.device,canvas:o,eventRoot:a,presentationContext:t,eventManager:this._createEventManager(a)}}this._eventRootToCanvasId.set(a,s),this._eventRootToCanvasId.set(o,s),i[s]=l,n.push(s)}for(let[e,t]of Object.entries(this.targets))i[e]||(t.eventManager.destroy(),t.presentationContext.destroy());this.targets=i,this.order=n;let s=Object.fromEntries(Object.entries(i).map(([e,t])=>[e,t.eventManager]));this._haveSameEventManagers(s)||(this.eventManagers=s)}getCanvasIdFromEvent(e){return e?this._eventRootToCanvasId.get(e):void 0}getTarget(e){return this.targets[e||this.order[0]||s4]||null}_normalizeCanvasList(e=[]){let t=new Set;return e.map((e,i)=>{let n,r;return"string"==typeof e?(om(n=document.getElementById(e),`Canvas with id ${e} not found`),r=e):r=(n=e).id||`deckgl-canvas-${i}`,om(!t.has(r),`Duplicate canvas id ${r}`),t.add(r),{id:r,canvas:n}})}_haveSameEventManagers(e){let t=Object.keys(e),i=Object.keys(this.eventManagers);return t.length===i.length&&t.every(t=>e[t]===this.eventManagers[t])}}let ab=globalThis.loaders?.parseImageNode,aw="u">typeof Image,aP="u">typeof ImageBitmap,aC=!!rG||!!ab,aS=/^data:image\/svg\+xml/,aE=/\.svg((\?|#).*)?$/;function aM(e){return e&&(aS.test(e)||aE.test(e))}function aL(e,t){if(aM(t))throw Error("SVG cannot be parsed directly to imagebitmap");return new Blob([new Uint8Array(e)])}async function ak(e,t,i){let n=function(e,t){if(aM(t)){let t=new TextDecoder().decode(e);try{"function"==typeof unescape&&"function"==typeof encodeURIComponent&&(t=unescape(encodeURIComponent(t)))}catch(e){throw Error(e.message)}return`data:image/svg+xml;base64,${btoa(t)}`}return aL(e,t)}(e,i),r=self.URL||self.webkitURL,s="string"!=typeof n&&r.createObjectURL(n);try{return await aA(s||n,t)}finally{s&&r.revokeObjectURL(s)}}async function aA(e,t){let i=new Image;return(i.src=e,t.image&&t.image.decode&&i.decode)?(await i.decode(),i):await new Promise((e,t)=>{try{i.onload=()=>e(i),i.onerror=e=>{t(Error(e instanceof Error?e.message:"error"))}}catch(e){t(e)}})}let aj=!0;async function aT(e,t,i){let n;n=aM(i)?await ak(e,t,i):aL(e,i);let r=t&&t.imagebitmap;return await aO(n,r)}async function aO(e,t=null){if((function(e){if(!e)return!0;for(let t in e)if(Object.prototype.hasOwnProperty.call(e,t))return!1;return!0}(t)||!aj)&&(t=null),t)try{return await createImageBitmap(e,t)}catch(e){console.warn(e),aj=!1}return await createImageBitmap(e)}function aI(e){var t,i;let n,r,s,o,a=aR(e);return((n=aR(a)).byteLength>=24&&0x89504e47===n.getUint32(0,!1)?{mimeType:"image/png",width:n.getUint32(16,!1),height:n.getUint32(20,!1)}:null)||function(e){let t=aR(e);if(!(t.byteLength>=3&&65496===t.getUint16(0,!1)&&255===t.getUint8(2)))return null;let{tableMarkers:i,sofMarkers:n}=function(){let e=new Set([65499,65476,65484,65501,65534]);for(let t=65504;t<65520;++t)e.add(t);return{tableMarkers:e,sofMarkers:new Set([65472,65473,65474,65475,65477,65478,65479,65481,65482,65483,65485,65486,65487,65502])}}(),r=2;for(;r+9<t.byteLength;){let e=t.getUint16(r,!1);if(n.has(e))return{mimeType:"image/jpeg",height:t.getUint16(r+5,!1),width:t.getUint16(r+7,!1)};if(!i.has(e))break;r+=2,r+=t.getUint16(r,!1)}return null}(a)||((r=aR(a)).byteLength>=10&&0x47494638===r.getUint32(0,!1)?{mimeType:"image/gif",width:r.getUint16(6,!0),height:r.getUint16(8,!0)}:null)||((s=aR(a)).byteLength>=14&&16973===s.getUint16(0,!1)&&s.getUint32(2,!0)===s.byteLength?{mimeType:"image/bmp",width:s.getUint32(18,!0),height:s.getUint32(22,!0)}:null)||((o=!function(e,t,i=0){let n=[...t].map(e=>e.charCodeAt(0));for(let t=0;t<n.length;++t)if(n[t]!==e[t+i])return!1;return!0}(i=new Uint8Array((t=a)instanceof DataView?t.buffer:t),"ftyp",4)||(96&i[8])==0?null:function(e){switch(String.fromCharCode(...e.slice(8,12)).replace("\0"," ").trim()){case"avif":case"avis":return{extension:"avif",mimeType:"image/avif"};default:return null}}(i))?{mimeType:o.mimeType,width:0,height:0}:null)}function aR(e){if(e instanceof DataView)return e;if(ArrayBuffer.isView(e))return new DataView(e.buffer);if(e instanceof ArrayBuffer)return new DataView(e);throw Error("toDataView")}async function az(e,t){let{mimeType:i}=aI(e)||{},n=globalThis.loaders?.parseImageNode;return rw(n),await n(e,i)}let aN={dataType:null,batchType:null,id:"image",module:"images",name:"Images",version:"4.5.5",mimeTypes:["image/png","image/jpeg","image/gif","image/webp","image/avif","image/bmp","image/vnd.microsoft.icon","image/svg+xml"],extensions:["png","jpg","jpeg","gif","webp","bmp","ico","svg","avif"],parse:async function e(e,t,i){let n,r=((t=t||{}).image||{}).type||"auto",{url:s}=i||{};switch(function(e){switch(e){case"auto":case"data":if(aP)return"imagebitmap";if(aw)return"image";if(aC)return"data";throw Error("Install '@loaders.gl/polyfills' to parse images under Node.js");default:return!function(e){switch(e){case"auto":return aP;case"imagebitmap":case"image":case"data":return;default:throw Error(`@loaders.gl/images: image ${e} not supported in this environment`)}}(e),e}}(r)){case"imagebitmap":n=await aT(e,t,s);break;case"image":n=await ak(e,t,s);break;case"data":n=await az(e,t);break;default:rw(!1)}return"data"===r&&(n=function(e){switch(function(e){var t;let i=(t=e,"u">typeof ImageBitmap&&t instanceof ImageBitmap?"imagebitmap":"u">typeof Image&&t instanceof Image?"image":t&&"object"==typeof t&&t.data&&t.width&&t.height?"data":null);if(!i)throw Error("Not an image");return i}(e)){case"data":return e;case"image":case"imagebitmap":let t=document.createElement("canvas"),i=t.getContext("2d");if(!i)throw Error("getImageData");return t.width=e.width,t.height=e.height,i.drawImage(e,0,0),i.getImageData(0,0,e.width,e.height);default:throw Error("getImageData")}}(n)),n},tests:[e=>!!aI(new DataView(e))],options:{image:{type:"auto",decode:!0}}},aD={dataType:null,batchType:null,id:"JSON",name:"JSON",module:"",version:"",options:{},extensions:["json","geojson"],mimeTypes:["application/json","application/geo+json"],testText:function(e){let t=e[0],i=e[e.length-1];return"{"===t&&"}"===i||"["===t&&"]"===i},parseTextSync:JSON.parse},aB=function(){let e="9.4.2",t=globalThis.deck&&globalThis.deck.VERSION;if(t&&t!==e)throw Error(`deck.gl - multiple versions detected: ${t} vs ${e}`);if(!t){tD.log(1,`deck.gl ${e}`)(),globalThis.deck={...globalThis.deck,VERSION:e,version:e,log:tD,_registerLoggers:rh};var i=[aD,[aN,{imagebitmap:{premultiplyAlpha:"none"}}]];let t=sE();for(let e of i=Array.isArray(i)?i:[i]){let i=rC(e);t.find(e=>i===e)||t.unshift(i)}}return e}();var aF=e.i(28174),aU=e.i(30716);let aV="No matching device found. Ensure `@luma.gl/webgl` and/or `@luma.gl/webgpu` modules are imported.";class aW{static defaultProps={...aF.f,type:"best-available",adapters:void 0,waitForPageLoad:!0};stats=aU.f;log=e0.f;VERSION="9.4.2";spector;preregisteredAdapters=new Map;constructor(){if(globalThis.luma){if(globalThis.luma.VERSION!==this.VERSION)throw e0.f.error(`Found luma.gl ${globalThis.luma.VERSION} while initialzing ${this.VERSION}`)(),e0.f.error("'yarn why @luma.gl/core' can help identify the source of the conflict")(),Error("luma.gl - multiple versions detected: see console log");e0.f.error("This version of luma.gl has already been initialized")()}e0.f.log(1,`${this.VERSION} - set luma.log.level=1 (or higher) to trace rendering`)(),globalThis.luma=this}async createDevice(e={}){let t={...aW.defaultProps,...e},i=this.selectAdapter(t.type,t.adapters);if(!i)throw Error(aV);return t.waitForPageLoad&&await i.pageLoaded,await i.create(t)}async attachDevice(e,t){let i=this._getTypeFromHandle(e,t.adapters),n=i&&this.selectAdapter(i,t.adapters);if(!n)throw Error(aV);return await n?.attach?.(e,t)}registerAdapters(e){for(let t of e)this.preregisteredAdapters.set(t.type,t)}getSupportedAdapters(e=[]){return Array.from(this._getAdapterMap(e)).map(([,e])=>e).filter(e=>e.isSupported?.()).map(e=>e.type)}getBestAvailableAdapterType(e=[]){let t=this._getAdapterMap(e);for(let e of["webgpu","webgl","null"])if(t.get(e)?.isSupported?.())return e;return null}selectAdapter(e,t=[]){let i=e;"best-available"===e&&(i=this.getBestAvailableAdapterType(t));let n=this._getAdapterMap(t);return i&&n.get(i)||null}enforceWebGL2(e=!0,t=[]){let i=this._getAdapterMap(t).get("webgl");i||e0.f.warn("enforceWebGL2: webgl adapter not found")(),i?.enforceWebGL2?.(e)}setDefaultDeviceProps(e){Object.assign(aW.defaultProps,e)}_getAdapterMap(e=[]){let t=new Map(this.preregisteredAdapters);for(let i of e)t.set(i.type,i);return t}_getTypeFromHandle(e,t=[]){return e instanceof WebGL2RenderingContext?"webgl":"u">typeof GPUDevice&&e instanceof GPUDevice||e?.queue?"webgpu":null===e?"null":(e instanceof WebGLRenderingContext?e0.f.warn("WebGL1 is not supported",e)():e0.f.warn("Unknown handle type",e)(),null)}}let aG=new aW;var a$=e.i(60569);class aH{get pageLoaded(){return aY||(aY=aq&&"complete"===document.readyState||"u"<typeof window?Promise.resolve():new Promise(e=>window.addEventListener("load",()=>e()))),aY}}let aq=(0,a$.f)()&&"u">typeof document,aY=null;var aZ=e.i(67274);let aX={WEBGL_depth_texture:{UNSIGNED_INT_24_8_WEBGL:34042},OES_element_index_uint:{},OES_texture_float:{},OES_texture_half_float:{HALF_FLOAT_OES:5131},EXT_color_buffer_float:{},OES_standard_derivatives:{FRAGMENT_SHADER_DERIVATIVE_HINT_OES:35723},EXT_frag_depth:{},EXT_blend_minmax:{MIN_EXT:32775,MAX_EXT:32776},EXT_shader_texture_lod:{}};var aK=e.i(91188);let aJ=new class extends aH{type="webgl";enforceWebGL2(e){!function(e=!0){let t=HTMLCanvasElement.prototype;if(!e&&t.originalGetContext){t.getContext=t.originalGetContext,t.originalGetContext=void 0;return}t.originalGetContext=t.getContext,t.getContext=function(e,t){if("webgl"===e||"experimental-webgl"===e){let e=this.originalGetContext("webgl2",t);return e instanceof HTMLElement&&function(e){e.getExtension("EXT_color_buffer_float");let t={...aX,WEBGL_disjoint_timer_query:e.getExtension("EXT_disjoint_timer_query_webgl2"),WEBGL_draw_buffers:{drawBuffersWEBGL:t=>e.drawBuffers(t),COLOR_ATTACHMENT0_WEBGL:36064,COLOR_ATTACHMENT1_WEBGL:36065,COLOR_ATTACHMENT2_WEBGL:36066,COLOR_ATTACHMENT3_WEBGL:36067},OES_vertex_array_object:{VERTEX_ARRAY_BINDING_OES:34229,createVertexArrayOES:()=>e.createVertexArray(),deleteVertexArrayOES:t=>e.deleteVertexArray(t),isVertexArrayOES:t=>e.isVertexArray(t),bindVertexArrayOES:t=>e.bindVertexArray(t)},ANGLE_instanced_arrays:{VERTEX_ATTRIB_ARRAY_DIVISOR_ANGLE:35070,drawArraysInstancedANGLE:(...t)=>e.drawArraysInstanced(...t),drawElementsInstancedANGLE:(...t)=>e.drawElementsInstanced(...t),vertexAttribDivisorANGLE:(...t)=>e.vertexAttribDivisor(...t)}},i=e.getExtension.bind(e);e.getExtension=function(e){let n=i(e);return n||(e in t?t[e]:null)};let n=e.getSupportedExtensions;e.getSupportedExtensions=function(){let i=n.apply(e)||[];return i?.concat(Object.keys(t))}}(e),e}return this.originalGetContext(e,t)}}(e)}isSupported(){return"u">typeof WebGL2RenderingContext}isDeviceHandle(e){return!!("u">typeof WebGL2RenderingContext&&e instanceof WebGL2RenderingContext)||("u">typeof WebGLRenderingContext&&e instanceof WebGLRenderingContext&&e0.f.warn("WebGL1 is not supported",e)(),!1)}async attach(t,i={}){var n;let{WebGLDevice:r}=await e.A(23500);if(t instanceof r)return t;let s=r.getDeviceFromContext(t);if(s)return s;if(n=t,!("u">typeof WebGL2RenderingContext&&n instanceof WebGL2RenderingContext)&&(!n||"function"!=typeof n.createVertexArray))throw Error("Invalid WebGL2RenderingContext");i=aQ(i),await a0(i);let o=!0===i.createCanvasContext?{}:i.createCanvasContext;return new r({...i,_handle:t,createCanvasContext:{canvas:t.canvas,autoResize:!1,...o}})}async create(t={}){let{WebGLDevice:i}=await e.A(23500);t=aQ(t),await a0(t);try{let e=new i(t);e0.f.groupCollapsed(1,`WebGLDevice ${e.id} created`)();let n=`\
${e._reused?"Reusing":"Created"} device with WebGL2 ${e.props.debug?"debug ":""}context: \
${e.info.vendor}, ${e.info.renderer} for canvas: ${e.canvasContext.id}`;return e0.f.probe(1,n)(),e0.f.table(1,e.info)(),e}finally{e0.f.groupEnd(1)(),e0.f.info(1,"%cWebGL call tracing: luma.log.set('debug-webgl') ","color: white; background: blue; padding: 2px 6px; border-radius: 3px;")()}}};function aQ(e){return{...e,debug:e.debug??aZ.a.defaultProps.debug,debugWebGL:e.debugWebGL??aZ.a.defaultProps.debugWebGL,debugSpectorJS:e.debugSpectorJS??!!e0.f.get("debug-spectorjs")}}async function a0(e){let t=[];for(let i of((e.debugWebGL||e.debug)&&t.push((0,aK.g)()),e.debugSpectorJS&&t.push((0,aK.S)(e)),await Promise.allSettled(t)))"rejected"===i.status&&e0.f.error(`Failed to initialize debug libraries ${i.reason}`)()}let a1=0,a2={requestAnimationFrame:e=>{let t;return(t="u">typeof window?window.requestAnimationFrame||window.webkitRequestAnimationFrame||window.mozRequestAnimationFrame:null)?t.call(window,e):setTimeout(()=>e("u">typeof performance?performance.now():Date.now()),1e3/60)},cancelAnimationFrame:e=>{let t;(t="u">typeof window?window.cancelAnimationFrame||window.webkitCancelAnimationFrame||window.mozCancelAnimationFrame:null)?t.call(window,e):clearTimeout(e)}};class a3{static defaultAnimationLoopProps={device:null,onAddHTML:()=>"",onInitialize:async()=>null,onRender:()=>{},onFinalize:()=>{},onError:e=>{console.error(e)},stats:void 0,autoResizeViewport:!1,animationFrameProvider:a2};device=null;canvas=null;props;animationProps=null;timeline=null;stats;sharedStats;cpuTime;gpuTime;frameRate;display;_needsRedraw="initialized";_initialized=!1;_running=!1;_animationFrameId=null;_nextFramePromise=null;_resolveNextFrame=null;_cpuStartTime=0;_error=null;_lastFrameTime=0;constructor(e){if(this.props={...a3.defaultAnimationLoopProps,...e},!(e=this.props).device)throw Error("No device provided");this.stats=e.stats||new rf.f({id:`animation-loop-${a1++}`}),this.sharedStats=aG.stats.get("Animation Loop"),this.frameRate=this.stats.get("Frame Rate"),this.frameRate.setSampleSize(1),this.cpuTime=this.stats.get("CPU Time"),this.gpuTime=this.stats.get("GPU Time"),this.setProps({autoResizeViewport:e.autoResizeViewport,animationFrameProvider:e.animationFrameProvider}),this.start=this.start.bind(this),this.stop=this.stop.bind(this),this._onMousemove=this._onMousemove.bind(this),this._onMouseleave=this._onMouseleave.bind(this)}destroy(){this.stop(),this._setDisplay(null),this.device?._disableDebugGPUTime()}delete(){this.destroy()}reportError(e){this._error=e,this.props.onError(e),this.props.onError===a3.defaultAnimationLoopProps.onError&&"u">typeof window&&"u">typeof ErrorEvent&&window.dispatchEvent(new ErrorEvent("error",{error:e,message:e.message}))}setNeedsRedraw(e){return this._needsRedraw=this._needsRedraw||e,this}needsRedraw(){let e=this._needsRedraw;return this._needsRedraw=!1,e}setProps(e){if("autoResizeViewport"in e&&(this.props.autoResizeViewport=e.autoResizeViewport||!1),"animationFrameProvider"in e){let t=e.animationFrameProvider||a2;if(t!==this.props.animationFrameProvider){let e=null!==this._animationFrameId;e&&this._cancelAnimationFrame(),this.props.animationFrameProvider=t,e&&this._requestAnimationFrame()}}return this}async start(){if(this._running)return this;this._running=!0;try{let e;if(!this._initialized){if(this._initialized=!0,await this._initDevice(),this._initialize(),!this._running)return null;await this.props.onInitialize(this._getAnimationProps())}if(!this._running)return null;return!1!==e&&(this._cancelAnimationFrame(),this._requestAnimationFrame()),this}catch(t){let e=t instanceof Error?t:Error("Unknown error");throw this.props.onError(e),e}}stop(){if(this._running){let e=this.animationProps;this._cancelAnimationFrame(),this._nextFramePromise=null,this._resolveNextFrame=null,this._running=!1,this._lastFrameTime=0,e&&this.props.onFinalize(e)}return this}redraw(e,t=null){return this.device?.isLost||this._error||(this._beginFrameTimers(e),this._setupFrame(),this.animationProps&&(this.animationProps.animationFrame=t),this._updateAnimationProps(),this._renderFrame(this._getAnimationProps()),this._clearNeedsRedraw(),this._resolveNextFrame&&(this._resolveNextFrame(this),this._nextFramePromise=null,this._resolveNextFrame=null),this._endFrameTimers()),this}attachTimeline(e){return this.timeline=e,this.timeline}detachTimeline(){this.timeline=null}waitForRender(){return this.setNeedsRedraw("waitForRender"),this._nextFramePromise||(this._nextFramePromise=new Promise(e=>{this._resolveNextFrame=e})),this._nextFramePromise}async toDataURL(){if(this.setNeedsRedraw("toDataURL"),await this.waitForRender(),this.canvas instanceof HTMLCanvasElement)return this.canvas.toDataURL();throw Error("OffscreenCanvas")}_initialize(){this._startEventHandling(),this._initializeAnimationProps(),this._updateAnimationProps(),this._resizeViewport(),this.device?._enableDebugGPUTime()}_setDisplay(e){this.display&&(this.display.destroy(),this.display.animationLoop=null),e&&(e.animationLoop=this),this.display=e}_requestAnimationFrame(){this._running&&(this._animationFrameId=this.props.animationFrameProvider.requestAnimationFrame(this._animationFrame.bind(this)))}_cancelAnimationFrame(){null!==this._animationFrameId&&(this.props.animationFrameProvider.cancelAnimationFrame(this._animationFrameId),this._animationFrameId=null)}_animationFrame(e,t){if(this._running)try{this.redraw(e,t??null),this._requestAnimationFrame()}catch(t){let e=t instanceof Error?t:Error(String(t));this.reportError(e),this.stop()}}_renderFrame(e){if(this.display)return void this.display._renderFrame(e);let t=this.props.onRender(this._getAnimationProps());this.device&&!1!==t&&this.device.submit()}_clearNeedsRedraw(){this._needsRedraw=!1}_setupFrame(){this._resizeViewport()}_initializeAnimationProps(){let e=this.device?.getDefaultCanvasContext();if(!this.device||!e)throw Error("loop");let t=e?.canvas,i=e.props.useDevicePixels;this.animationProps={animationLoop:this,device:this.device,canvasContext:e,canvas:t,useDevicePixels:i,timeline:this.timeline,needsRedraw:!1,width:1,height:1,aspect:1,time:0,startTime:Date.now(),engineTime:0,tick:0,tock:0,animationFrame:null,_mousePosition:null}}_getAnimationProps(){if(!this.animationProps)throw Error("animationProps");return this.animationProps}_updateAnimationProps(){if(!this.animationProps)return;let{width:e,height:t,aspect:i}=this._getSizeAndAspect();(e!==this.animationProps.width||t!==this.animationProps.height)&&this.setNeedsRedraw("drawing buffer resized"),i!==this.animationProps.aspect&&this.setNeedsRedraw("drawing buffer aspect changed"),this.animationProps.width=e,this.animationProps.height=t,this.animationProps.aspect=i,this.animationProps.needsRedraw=this._needsRedraw,this.animationProps.engineTime=Date.now()-this.animationProps.startTime,this.timeline&&this.timeline.update(this.animationProps.engineTime),this.animationProps.tick=Math.floor(this.animationProps.time/1e3*60),this.animationProps.tock++,this.animationProps.time=this.timeline?this.timeline.getTime():this.animationProps.engineTime}async _initDevice(){if(this.device=await this.props.device,!this.device)throw Error("No device provided");this.canvas=this.device.getDefaultCanvasContext().canvas||null}_createInfoDiv(){if(this.canvas&&this.props.onAddHTML){let e=document.createElement("div");document.body.appendChild(e),e.style.position="relative";let t=document.createElement("div");t.style.position="absolute",t.style.left="10px",t.style.bottom="10px",t.style.width="300px",t.style.background="white",this.canvas instanceof HTMLCanvasElement&&e.appendChild(this.canvas),e.appendChild(t);let i=this.props.onAddHTML(t);i&&(t.innerHTML=i)}}_getSizeAndAspect(){if(!this.device)return{width:1,height:1,aspect:1};let[e,t]=this.device.getDefaultCanvasContext().getDrawingBufferSize();return{width:e,height:t,aspect:e>0&&t>0?e/t:1}}_resizeViewport(){this.props.autoResizeViewport&&this.device.gl&&this.device.gl.viewport(0,0,this.device.gl.drawingBufferWidth,this.device.gl.drawingBufferHeight)}_beginFrameTimers(e){let t=e??("u">typeof performance?performance.now():Date.now());if(this._lastFrameTime){let e=t-this._lastFrameTime;e>0&&this.frameRate.addTime(e)}this._lastFrameTime=t,this.device?._isDebugGPUTimeEnabled()&&this._consumeEncodedGpuTime(),this.cpuTime.timeStart()}_endFrameTimers(){this.device?._isDebugGPUTimeEnabled()&&this._consumeEncodedGpuTime(),this.cpuTime.timeEnd(),this._updateSharedStats()}_consumeEncodedGpuTime(){if(!this.device)return;let e=this.device.commandEncoder._gpuTimeMs;void 0!==e&&(this.gpuTime.addTime(e),this.device.commandEncoder._gpuTimeMs=void 0)}_updateSharedStats(){if(this.stats!==this.sharedStats){for(let e of Object.keys(this.sharedStats.stats))this.stats.stats[e]||delete this.sharedStats.stats[e];this.stats.forEach(e=>{let t=this.sharedStats.get(e.name,e.type);t.sampleSize=e.sampleSize,t.time=e.time,t.count=e.count,t.samples=e.samples,t.lastTiming=e.lastTiming,t.lastSampleTime=e.lastSampleTime,t.lastSampleCount=e.lastSampleCount,t._count=e._count,t._time=e._time,t._samples=e._samples,t._startTime=e._startTime,t._timerPending=e._timerPending})}}_startEventHandling(){this.canvas&&(this.canvas.addEventListener("mousemove",this._onMousemove.bind(this)),this.canvas.addEventListener("mouseleave",this._onMouseleave.bind(this)))}_onMousemove(e){e instanceof MouseEvent&&(this._getAnimationProps()._mousePosition=[e.offsetX,e.offsetY])}_onMouseleave(e){this._getAnimationProps()._mousePosition=null}}function a4(){}function a6(e){return e.deviceProps?.debug??e.debug}let a5={id:"",width:"100%",height:"100%",style:null,viewState:null,initialViewState:null,pickingRadius:0,pickAsync:"auto",layerFilter:null,parameters:{},parent:null,device:null,deviceProps:{},gl:null,canvas:null,_canvases:null,layers:[],effects:[],views:null,controller:null,useDevicePixels:!0,touchAction:"none",eventRecognizerOptions:{},_framebuffer:null,_animate:!1,_pickable:!0,_typedArrayManagerProps:{},_customRender:null,widgets:[],onDeviceInitialized:a4,onWebGLInitialized:a4,onResize:a4,onViewStateChange:a4,onInteractionStateChange:a4,onBeforeRender:a4,onAfterRender:a4,onLoad:a4,onError:e=>tD.error(e.message,e.cause)(),onHover:null,onClick:null,onDragStart:null,onDrag:null,onDragEnd:null,_onMetrics:null,getCursor:({isDragging:e})=>e?"grabbing":"grab",getTooltip:null,debug:!1,drawPickingColors:!1};class a8{constructor(e){this.width=0,this.height=0,this.userData={},this.device=null,this.canvas=null,this.viewManager=null,this.layerManager=null,this.effectManager=null,this.deckRenderer=null,this.deckPicker=null,this.eventManager=null,this.eventManagers={},this.widgetManager=null,this.tooltip=null,this.animationLoop=null,this._canvasContext=null,this._deviceResizeHandler=null,this.cursorState={isHovering:!1,isDragging:!1},this.stats=new rf.f({id:"deck.gl"}),this.metrics={fps:0,setPropsTime:0,layersCount:0,drawLayersCount:0,updateLayersCount:0,updateAttributesCount:0,updateAttributesTime:0,framesRedrawn:0,pickTime:0,pickCount:0,pickLayersCount:0,gpuTime:0,gpuTimePerFrame:0,cpuTime:0,cpuTimePerFrame:0,bufferMemory:0,textureMemory:0,renderbufferMemory:0,gpuMemory:0},this._metricsCounter=0,this._hoverPickSequence=0,this._pointerDownPickSequence=0,this._needsRedraw="Initial render",this._canvasManager=new ax({createEventManager:e=>this._createEventManager(e),getEventRoot:e=>this._getEventRoot(e)}),this._ownedCanvas=null,this._pickRequest={mode:"hover",x:-1,y:-1,radius:0,canvasId:void 0,event:null,unproject3D:!1},this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=null,this._onPointerMove=e=>{let{_pickRequest:t}=this,i=this._getCanvasIdFromEvent(e);if("pointerleave"===e.type)t.x=-1,t.y=-1,t.radius=0,t.canvasId=i;else{if(e.leftButton||e.rightButton)return;let n=e.offsetCenter;if(!n)return;t.x=n.x,t.y=n.y,t.radius=this.props.pickingRadius,t.canvasId=i}this.layerManager&&(this.layerManager.context.mousePosition={x:t.x,y:t.y}),t.event=e},this._onEvent=e=>{let t=ij[e.type],i=e.offsetCenter,n=this._getCanvasIdFromEvent(e);if(!t||!i||!this.layerManager)return;let r=this.layerManager.getLayers(),s=this._getInternalPickingMode();if(s){if("sync"===s){let t="click"===e.type&&this._shouldUnproject3D(r)?this._getFirstPickedInfo(this._pickPointSync(this._getPointPickOptions(i.x,i.y,{unproject3D:!0,canvasId:n},r))):this._getLastPointerDownPickingInfo(i.x,i.y,n,r);this._dispatchPickingEvent(t,e);return}(this._lastPointerDownInfoPromise||Promise.resolve(this._getLastPointerDownPickingInfo(i.x,i.y,n,r))).then(t=>{this._dispatchPickingEvent(t,e)}).catch(e=>this.props.onError?.(e))}},this._onPointerDown=e=>{let t=e.offsetCenter,i=this._getCanvasIdFromEvent(e);if(!t)return;let n=this._getInternalPickingMode();if(!n)return;let r=this.layerManager?.getLayers()||[],s=++this._pointerDownPickSequence;if("sync"===n){let e=this._pickPointSync({x:t.x,y:t.y,canvasId:i,radius:this.props.pickingRadius}),n=this._getFirstPickedInfo(e);this._lastPointerDownInfo=n,this._lastPointerDownInfoPromise=Promise.resolve(n);return}let o=this._pickPointAsync(this._getPointPickOptions(t.x,t.y,{canvasId:i},r)).then(e=>this._getFirstPickedInfo(e)).then(e=>(s===this._pointerDownPickSequence&&(this._lastPointerDownInfo=e),e)).catch(e=>{this.props.onError?.(e);let n=this.deckPicker&&this.viewManager?this._getLastPointerDownPickingInfo(t.x,t.y,i,r):{};return s===this._pointerDownPickSequence&&(this._lastPointerDownInfo=n),n});this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=o};let t=e;this.props={...a5,...e},e=this.props,this._validateCanvasConfiguration(e),e.viewState&&e.initialViewState&&tD.warn("View state tracking is disabled. Use either `initialViewState` for auto update or `viewState` for manual update.")(),this.viewState=this.props.initialViewState,e.device&&(this.device=e.device,this._setDeviceCanvasContext(e.device));let i=this.device;!i&&e.gl&&(e.gl instanceof WebGLRenderingContext&&tD.error("WebGL1 context not supported.")(),i=aJ.attach(e.gl,{_cacheShaders:!0,_cachePipelines:!0,...e.deviceProps,debug:a6(e)})),i||(i=this._createDevice(e)),this.animationLoop=this._createAnimationLoop(i,e),this.setProps(t),e._typedArrayManagerProps&&sV.setOptions(e._typedArrayManagerProps),this.animationLoop.start()}finalize(){this._restoreDeviceResizeHandler(),this.animationLoop?.stop(),this.animationLoop?.destroy(),this.animationLoop=null,this._hoverPickSequence++,this._pointerDownPickSequence++,this._lastPointerDownInfo=null,this._lastPointerDownInfoPromise=null,this.layerManager?.finalize(),this.layerManager=null,this.viewManager?.finalize(),this.viewManager=null,this.effectManager?.finalize(),this.effectManager=null,this.deckRenderer?.finalize(),this.deckRenderer=null,this.deckPicker?.finalize(),this.deckPicker=null,Object.keys(this._canvasManager.targets).length||this.eventManager?.destroy(),this.eventManager=null,this.eventManagers={},this.widgetManager?.finalize(),this.widgetManager=null,this._canvasManager.finalize(),this._isMultiCanvasMode()?this.canvas=null:this.canvas&&this.canvas===this._ownedCanvas&&(this.canvas.parentElement?.removeChild(this.canvas),this.canvas=null,this._ownedCanvas=null),this._canvasContext=null}setProps(e){this.stats.get("setProps Time").timeStart(),"onLayerHover"in e&&tD.removed("onLayerHover","onHover")(),"onLayerClick"in e&&tD.removed("onLayerClick","onClick")(),e.initialViewState&&!s3(this.props.initialViewState,e.initialViewState,3)&&(this.viewState=e.initialViewState),om(!("_canvases"in e)||Array.isArray(e._canvases)===this._isMultiCanvasMode()),Object.assign(this.props,e),this._validateCanvasConfiguration(this.props),this._validateInternalPickingMode(),this.device&&this._isMultiCanvasMode()&&this._syncCanvasTargets(),this._setCanvasSize(this.props);let t=Object.create(this.props);if(Object.assign(t,{views:this._getViews(),width:this.width,height:this.height,viewState:this._getViewState(),eventManagers:this.eventManagers}),e.device&&e.device.id!==this.device?.id){let t=e.device.getDefaultCanvasContext();this.animationLoop?.stop(),this._isMultiCanvasMode()||this.canvas===t.canvas||(this.canvas?.remove(),this.eventManager?.destroy(),this.canvas=null),this._setDeviceCanvasContext(e.device),tD.log(`recreating animation loop for new device! id=${e.device.id}`)(),this.animationLoop=this._createAnimationLoop(e.device,e),this.animationLoop.start()}if(this.animationLoop?.setProps(t),void 0!==e.useDevicePixels&&this._canvasContext?.setProps)for(let t of(this._canvasContext.setProps({useDevicePixels:e.useDevicePixels}),Object.values(this._canvasManager.targets)))t.presentationContext.setProps({useDevicePixels:e.useDevicePixels});this.layerManager&&(this.viewManager.setProps(t),this.layerManager.activateViewport(this.getViewports()[0]),this.layerManager.setProps(t),this.effectManager.setProps(t),this.deckRenderer.setProps(t),this.deckPicker.setProps(t),this.widgetManager.setProps(t)),this.stats.get("setProps Time").timeEnd()}needsRedraw(e={clearRedrawFlags:!1}){if(!this.layerManager)return!1;if(this.props._animate)return"Deck._animate";let t=this._needsRedraw;e.clearRedrawFlags&&(this._needsRedraw=!1);let i=this.viewManager.needsRedraw(e),n=this.layerManager.needsRedraw(e),r=this.effectManager.needsRedraw(e),s=this.deckRenderer.needsRedraw(e);return t||i||n||r||s}redraw(e){if(!this.layerManager)return;let t=this.needsRedraw({clearRedrawFlags:!0});(t=e||t)&&(this.stats.get("Redraw Count").incrementCount(),this.props._customRender?this.props._customRender(t):this._drawLayers(t))}get isInitialized(){return null!==this.viewManager}getViews(){return om(this.viewManager),this.viewManager.views}getView(e){return om(this.viewManager),this.viewManager.getView(e)}getViewports(e){return om(this.viewManager),this.viewManager.getViewports(e)}getCanvas(){return this.canvas}getCanvasContext(e){let t=e?this.viewManager?.getView(e)?.props.canvasId:void 0;return this._getCanvasContext(t)}getEventManager(e){if(!e||!this.viewManager)return this.eventManager;let t=this.viewManager.getCanvasId(e)||s4;return this.eventManagers[t]||this.eventManager}async pickObjectAsync(e){let t=(await this._pickAsync("pickObjectAsync","pickObject Time",e)).result;return t.length?t[0]:null}async pickObjectsAsync(e){return await this._pickAsync("pickObjectsAsync","pickObjects Time",e)}pickObject(e){let t=this._pick("pickObject","pickObject Time",e).result;return t.length?t[0]:null}pickMultipleObjects(e){return e.depth=e.depth||10,this._pick("pickObject","pickMultipleObjects Time",e).result}pickObjects(e){return this._pick("pickObjects","pickObjects Time",e)}_pickPositionForController(e,t,i){return"sync"!==this._getInternalPickingMode()?null:this.pickObject({x:e,y:t,radius:0,unproject3D:!0,canvasId:i?this.viewManager?.getCanvasId(i):void 0})}_addResources(e,t=!1){for(let i in e)this.layerManager.resourceManager.add({resourceId:i,data:e[i],forceUpdate:t})}_removeResources(e){for(let t of e)this.layerManager.resourceManager.remove(t)}_addDefaultEffect(e){this.effectManager.addDefaultEffect(e)}_addDefaultShaderModule(e){this.layerManager.addDefaultShaderModule(e)}_removeDefaultShaderModule(e){this.layerManager?.removeDefaultShaderModule(e)}_resolveInternalPickingMode(){let{pickAsync:e}=this.props,t=this.device?.type||this.props.deviceProps?.type;if("auto"===e)return"webgpu"===t?"async":"sync";if("sync"===e&&"webgpu"===t)throw Error('`pickAsync: "sync"` is not supported when Deck is using a WebGPU device.');return e}_getInternalPickingMode(){try{return this._resolveInternalPickingMode()}catch(e){return this.props.onError?.(e),null}}_validateInternalPickingMode(){this._getInternalPickingMode()}_getFirstPickedInfo({result:e,emptyInfo:t}){return e[0]||t}_shouldUnproject3D(e=this.layerManager?.getLayers()||[]){return e.some(e=>"3d"===e.props.pickable)}_getPointPickOptions(e,t,i={},n=this.layerManager?.getLayers()||[]){return{x:e,y:t,canvasId:i.canvasId,radius:this.props.pickingRadius,unproject3D:this._shouldUnproject3D(n),...i}}_pickPointSync(e){return this._pick("pickObject","pickObject Time",e)}_pickPointAsync(e){return this._pickAsync("pickObjectAsync","pickObject Time",e)}_getLastPointerDownPickingInfo(e,t,i,n=this.layerManager?.getLayers()||[]){return this.deckPicker.getLastPickedObject({x:e,y:t,layers:n,viewports:this.getViewports({x:e,y:t,canvasId:i})},this._lastPointerDownInfo)}_applyHoverCallbacks({result:e,emptyInfo:t},i){if(!this.widgetManager)return;this.cursorState.isHovering=e.length>0;let n=t,r=!1;for(let t of e)n=t,r=t.layer?.onHover(t,i)||r;r||(this.props.onHover?.(n,i),this.widgetManager.onHover(n,i))}_dispatchPickingEvent(e,t){if(!this.layerManager||!this.widgetManager)return;let i=ij[t.type];if(!i)return;let{layer:n}=e,r=n&&(n[i]||n.props[i]),s=this.props[i],o=!1;r&&(o=r.call(n,e,t)),o||(s?.(e,t),this.widgetManager.onEvent(e,t))}_pickAsync(e,t,i){om(this.deckPicker);let{stats:n}=this,r=this._isMultiCanvasMode()?i.canvasId||this._getDefaultCanvasId():i.canvasId,s=this._getCanvasContext(r)||void 0;n.get("Pick Count").incrementCount(),n.get(t).timeStart(),this._resizeForCanvasTarget(r);let o=this.deckPicker[e]({layers:this.layerManager.getLayers(i),views:this.viewManager.getViews(),viewports:this.getViewports({...i,canvasId:r}),onViewportActive:this.layerManager.activateViewport,effects:this.effectManager.getEffects(),...i,canvasId:r,canvasContext:s});return n.get(t).timeEnd(),o}_pick(e,t,i){om(this.deckPicker);let{stats:n}=this,r=this._isMultiCanvasMode()?i.canvasId||this._getDefaultCanvasId():i.canvasId,s=this._getCanvasContext(r)||void 0;n.get("Pick Count").incrementCount(),n.get(t).timeStart(),this._resizeForCanvasTarget(r);let o=this.deckPicker[e]({layers:this.layerManager.getLayers(i),views:this.viewManager.getViews(),viewports:this.getViewports({...i,canvasId:r}),onViewportActive:this.layerManager.activateViewport,effects:this.effectManager.getEffects(),...i,canvasId:r,canvasContext:s});return n.get(t).timeEnd(),o}_createCanvas(e){let t=e.canvas;return"string"==typeof t&&om(t=document.getElementById(t)),t?this._ownedCanvas=null:((t=document.createElement("canvas")).id=e.id||"deckgl-overlay",e.width&&"number"==typeof e.width&&(t.width=e.width),e.height&&"number"==typeof e.height&&(t.height=e.height),(e.parent||document.body).appendChild(t),this._ownedCanvas=t),Object.assign(t.style,e.style),t}_isMultiCanvasMode(){return Array.isArray(this.props._canvases)}_getDefaultCanvasId(){return this._canvasManager.order[0]||s4}_validateCanvasConfiguration(e){Array.isArray(e._canvases)&&(om(!e.canvas),om(!e.gl),om(!e.device?.canvasContext||e.device.getDefaultCanvasContext().offscreenCanvas))}_createEventManager(e){let t=new iM(e,{touchAction:this.props.touchAction,recognizers:Object.keys(iT).map(e=>{let[t,i,n,r]=iT[e],s=this.props.eventRecognizerOptions?.[e];return{recognizer:new t({...i,...s,event:e}),recognizeWith:n,requireFailure:r}}),events:{pointerdown:this._onPointerDown,pointermove:this._onPointerMove,pointerleave:this._onPointerMove}});for(let e in ij)"dblclick"===e?t.watch(e,this._onEvent):t.on(e,this._onEvent);return t}_getEventRoot(e){return e.closest(".deck-events-root")||this.props.parent?.querySelector(".deck-events-root")||e}_syncCanvasTargets(){if(!this.device||!this._isMultiCanvasMode())return;this._canvasManager.syncCanvasEntries({device:this.device,canvases:this.props._canvases||[],useDevicePixels:this.props.useDevicePixels}),this.eventManagers=this._canvasManager.eventManagers;let e=this._getDefaultCanvasId();this.eventManager=this.eventManagers[e]||null,this.canvas=this._canvasManager.targets[e]?.canvas||null}_setCanvasContext(e){this._canvasContext=e,"style"in e.canvas&&(this.canvas=e.canvas)}_setDeviceCanvasContext(e,t={}){let i=e.getDefaultCanvasContext();this._setCanvasContext(i),this._setDeviceResizeHandler(e,t)}_setDeviceResizeHandler(e,t={}){let i=!!t.syncDrawingBuffer;if(this._deviceResizeHandler?.device===e){this._deviceResizeHandler.syncDrawingBuffer=i;return}this._restoreDeviceResizeHandler();let n=e=>{this._isMultiCanvasMode()?this._updateMultiCanvasDimensions():e===this._canvasContext&&this._canvasContext&&this._onCanvasContextResize(this._canvasContext,{syncDrawingBuffer:this._deviceResizeHandler?.syncDrawingBuffer})};e.props.onResize=n,this._deviceResizeHandler={device:e,onResize:n,syncDrawingBuffer:i}}_restoreDeviceResizeHandler(){let e=this._deviceResizeHandler;e&&e.device.props?.onResize===e.onResize&&(e.device.props.onResize=a4),this._deviceResizeHandler=null}_setCanvasSize(e){if(this._isMultiCanvasMode()||!this.canvas)return;let{width:t,height:i}=e;if(t||0===t){let e=Number.isFinite(t)?`${t}px`:t;this.canvas.style.width=e}if(i||0===i){let t=Number.isFinite(i)?`${i}px`:i;this.canvas.style.position=e.style?.position||"absolute",this.canvas.style.height=t}}_getCanvasIdFromEvent(e){return this._canvasManager.getCanvasIdFromEvent(e?.rootElement)}_getCanvasContext(e){return this._canvasManager.getTarget(e)?.presentationContext||this._canvasContext}_resizeForCanvasTarget(e){let t=this._canvasManager.getTarget(e);if(!t||!this.device?.canvasContext)return;let[i,n]=t.presentationContext.getDrawingBufferSize();this.device.canvasContext.setDrawingBufferSize(i,n)}_createDeviceCanvas(e){if(this._isMultiCanvasMode()){let t=globalThis.OffscreenCanvas;if(!t)throw Error("`_canvases` requires OffscreenCanvas support.");return new t("number"==typeof e.width&&Number.isFinite(e.width)?e.width:1,"number"==typeof e.height&&Number.isFinite(e.height)?e.height:1)}return this._createCanvas(e)}_updateCanvasSize(e=this._canvasContext){if(this._isMultiCanvasMode())return void this._updateMultiCanvasDimensions();let{canvas:t}=this,[i,n]=e?e.getCSSSize():[t?.clientWidth??t?.width??0,t?.clientHeight??t?.height??0];(i!==this.width||n!==this.height)&&(this.width=i,this.height=n,this.viewManager?.setProps({width:i,height:n}),this.layerManager?.activateViewport(this.getViewports()[0]),this.props.onResize({width:i,height:n},e||void 0))}_onCanvasContextResize(e,t={}){if(t.syncDrawingBuffer){let{width:t,height:i}=e.canvas;e.setDrawingBufferSize(t,i)}this._needsRedraw="Canvas resized",this._updateCanvasSize(e)}_updateMultiCanvasDimensions(){let[e,t]=this._getCanvasContext()?.getCSSSize()||[0,0];(e!==this.width||t!==this.height)&&(this.width=e,this.height=t,this.props.onResize({width:e,height:t})),this._needsRedraw="Canvas resized",this.viewManager?.setNeedsUpdate("Canvas resized"),this.viewManager?.setProps({width:this.width,height:this.height})}_createAnimationLoop(e,t){let{gl:i,onError:n}=t;return new a3({device:e,autoResizeDrawingBuffer:!i&&!Array.isArray(t._canvases),autoResizeViewport:!1,onInitialize:e=>this._setDevice(e.device),onRender:this._onRenderFrame.bind(this),onError:n})}_createDevice(e){let t=this.props.deviceProps?.createCanvasContext,i={adapters:[],_cacheShaders:!0,_cachePipelines:!0,...e.deviceProps,debug:a6(e)};i.adapters.includes(aJ)||i.adapters.push(aJ);let n={alphaMode:this.props.deviceProps?.type==="webgpu"?"premultiplied":void 0};return aG.createDevice({_reuseDevices:!0,type:"webgl",...i,createCanvasContext:{...n,..."object"==typeof t?t:void 0,canvas:this._createDeviceCanvas(e),useDevicePixels:this.props.useDevicePixels,autoResize:!0}})}_getViewState(){return this.props.viewState||this.viewState}_getViews(){let{views:e}=this.props,t=Array.isArray(e)?e:e?[e]:[new oV({id:"default-view"})];return t.length&&this.props.controller&&(t[0]=t[0].clone({controller:this.props.controller})),t}_onContextLost(){let{onError:e}=this.props;this.animationLoop&&e&&e(Error("WebGL context is lost"))}_pickAndCallback(){let{_pickRequest:e}=this;if(e.event){let t=e.event,i=this.layerManager?.getLayers()||[],n=this._getPointPickOptions(e.x,e.y,{canvasId:e.canvasId,radius:e.radius,mode:e.mode},i),r=this._getInternalPickingMode(),s=++this._hoverPickSequence;if(e.event=null,e.canvasId=void 0,!r)return;if("sync"===r)return void this._applyHoverCallbacks(this._pickPointSync(n),t);this._pickPointAsync(n).then(({result:e,emptyInfo:i})=>{s===this._hoverPickSequence&&this._applyHoverCallbacks({result:e,emptyInfo:i},t)}).catch(e=>this.props.onError?.(e))}}_updateCursor(){let e=this.props.getCursor(this.cursorState);if(this._isMultiCanvasMode()){for(let t of Object.values(this._canvasManager.targets))t.canvas.style.cursor=e;return}let t=this.props.parent||this.canvas;t&&(t.style.cursor=e)}_setDevice(e){if(this.device=e,this._validateInternalPickingMode(),!this.animationLoop)return;this._setDeviceCanvasContext(e,{syncDrawingBuffer:!!(this.props.gl&&this.props.device!==e)}),this._isMultiCanvasMode()?this._syncCanvasTargets():this.canvas&&!this.canvas.isConnected&&this.props.parent&&this.props.parent.insertBefore(this.canvas,this.props.parent.firstChild),"webgl"===this.device.type&&this.device.setParametersWebGL({blend:!0,blendFunc:[770,771,1,771],polygonOffsetFill:!0,depthTest:!0,depthFunc:515}),this.props.onDeviceInitialized(this.device),"webgl"===this.device.type&&this.props.onWebGLInitialized(this.device.gl);let t=new eq;if(t.play(),this.animationLoop.attachTimeline(t),!this._isMultiCanvasMode()){let e=this.canvas&&this._getEventRoot(this.canvas);om(e),this.eventManager=this._createEventManager(e),this.eventManagers={[s4]:this.eventManager}}this.viewManager=new s6({timeline:t,eventManager:this.eventManager,eventManagers:this.eventManagers,getCanvasContext:this._isMultiCanvasMode()?this.getCanvasContext.bind(this):void 0,onViewStateChange:this._onViewStateChange.bind(this),onInteractionStateChange:this._onInteractionStateChange.bind(this),pickPosition:this._pickPositionForController.bind(this),views:this._getViews(),viewState:this._getViewState(),width:this.width,height:this.height});let i=this.viewManager.getViewports()[0];this.layerManager=new s2(this.device,{deck:this,stats:this.stats,viewport:i,timeline:t}),this.effectManager=new o5({deck:this,device:this.device}),this.deckRenderer=new ai(this.device,{stats:this.stats}),this.deckPicker=new ah(this.device,{stats:this.stats});let n=this.props.parent?.querySelector(".deck-widgets-root")||(this._isMultiCanvasMode()?this.props.parent||this.canvas?.parentElement:null)||this.canvas?.parentElement;this.widgetManager=new af({deck:this,parentElement:n}),this.widgetManager.addDefault(new ay),this.setProps({}),this._updateCanvasSize(this._canvasContext),this.props.onLoad()}_drawLayers(e,t){let{device:i,gl:n}=this.layerManager.context;this.props.onBeforeRender({device:i,gl:n});let r={target:this.props._framebuffer,layers:this.layerManager.getLayers(),viewports:this.viewManager.getViewports(),onViewportActive:this.layerManager.activateViewport,views:this.viewManager.getViews(),pass:"screen",effects:this.effectManager.getEffects(),...t};if(this._isMultiCanvasMode()&&"screen"===r.pass&&!r.target&&this._canvasManager.order.length)for(let e of this._canvasManager.order){let t=r.viewports.filter(t=>this.viewManager.getCanvasId(t.id)===e);if(!t.length){let t=this._canvasManager.targets[e];this._resizeForCanvasTarget(e),this.deckRenderer?.renderLayers({...r,canvasContext:t.presentationContext,target:t.presentationContext.getCurrentFramebuffer(),viewports:[],clearCanvas:!0}),t.presentationContext.present();continue}let i=this._canvasManager.targets[e];this._resizeForCanvasTarget(e);let n=i.presentationContext.getCurrentFramebuffer();this.deckRenderer?.renderLayers({...r,canvasContext:i.presentationContext,target:n,viewports:t}),i.presentationContext.present()}else this.deckRenderer?.renderLayers(r);"screen"===r.pass&&this.widgetManager.onRedraw({viewports:r.viewports,layers:r.layers}),this.props.onAfterRender({device:i,gl:n})}_onRenderFrame(){this._getFrameStats(),this._metricsCounter++%60==0&&(this._getMetrics(),this.stats.reset(),tD.table(4,this.metrics)(),this.props._onMetrics&&this.props._onMetrics(this.metrics)),this._updateCursor(),this.layerManager.updateLayers(),this._pickAndCallback(),this.redraw(),this.viewManager&&this.viewManager.updateViewStates()}_onViewStateChange(e){let t=this.props.onViewStateChange(e)||e.viewState;this.viewState&&(this.viewState={...this.viewState,[e.viewId]:t},!this.props.viewState&&this.viewManager&&this.viewManager.setProps({viewState:this.viewState}))}_onInteractionStateChange(e){this.cursorState.isDragging=e.isDragging||!1,this.props.onInteractionStateChange(e)}_getFrameStats(){let{stats:e}=this;e.get("frameRate").timeEnd(),e.get("frameRate").timeStart();let t=this.animationLoop.stats;e.get("GPU Time").addTime(t.get("GPU Time").lastTiming),e.get("CPU Time").addTime(t.get("CPU Time").lastTiming)}_getMetrics(){let{metrics:e,stats:t}=this;e.fps=t.get("frameRate").getHz(),e.setPropsTime=t.get("setProps Time").time,e.updateAttributesTime=t.get("Update Attributes").time,e.framesRedrawn=t.get("Redraw Count").count,e.pickTime=t.get("pickObject Time").time+t.get("pickMultipleObjects Time").time+t.get("pickObjects Time").time,e.pickCount=t.get("Pick Count").count,e.layersCount=this.layerManager?.layers.length??0,e.drawLayersCount=t.get("Layers rendered").lastSampleCount,e.pickLayersCount=t.get("Layers picked").lastSampleCount,e.updateLayersCount=t.get("Layer updates").count,e.updateAttributesCount=t.get("Attributes updated").count,e.gpuTime=t.get("GPU Time").time,e.cpuTime=t.get("CPU Time").time,e.gpuTimePerFrame=t.get("GPU Time").getAverageTime(),e.cpuTimePerFrame=t.get("CPU Time").getAverageTime();let i=aG.stats.get("GPU Time and Memory");e.bufferMemory=i.get("Buffer Memory").count,e.textureMemory=i.get("Texture Memory").count,e.renderbufferMemory=i.get("Renderbuffer Memory").count,e.gpuMemory=i.get("GPU Memory").count}}a8.defaultProps=a5,a8.VERSION=aB;var a7=nT,a9=nT,le=nT,lt=nT,tz=tz,nP=tz;let li=Math.PI/180,ln=180/Math.PI;class lr extends s1{constructor(e={}){let t,{longitude:i=0,bearing:n=0,pitch:r=0,zoom:s=0,nearZMultiplier:o=.5,farZMultiplier:a=1,resolution:l=10}=e,{latitude:c=0,height:d,altitude:h=1.5,fovy:u}=e;c=Math.max(Math.min(c,90),-90),d=d||1,u?h=nG(u):u=nW(h);let p=Math.pow(2,s-ls(Math.max(Math.min(c,85.051129),-85.051129))),f=r*li,g=e.nearZ??o,m=e.farZ??(h+512*p/d/Math.max(Math.cos(f),.1))*a,v=new nb().lookAt({eye:[0,-h,0],up:[0,0,1]}).rotateX(-f).rotateY(-n*li).rotateX(c*li).rotateZ(-i*li).scale(p/d);super({...e,height:d,viewMatrix:v,longitude:i,latitude:c,zoom:s,distanceScales:{unitsPerMeter:[256/6370972,256/6370972,256/6370972],unitsPerMeter2:[0,0,0],metersPerUnit:[1/(256/6370972),1/(256/6370972),1/(256/6370972)],unitsPerDegree:[t=Math.PI/180*256,t,256/6370972],unitsPerDegree2:[0,0,0],degreesPerUnit:[1/t,1/t,1/(256/6370972)]},fovy:u,focalDistance:h,near:g,far:m}),this.scale=p,this.latitude=c,this.longitude=i,this.bearing=n,this.pitch=r,this.fovy=u,this.resolution=l}get projectionMode(){return ik.GLOBE}getDistanceScales(){return this.distanceScales}getBounds(e={}){let t={targetZ:e.z||0},i=this.unproject([0,this.height/2],t),n=this.unproject([this.width/2,0],t),r=this.unproject([this.width,this.height/2],t),s=this.unproject([this.width/2,this.height],t);return r[0]<this.longitude&&(r[0]+=360),i[0]>this.longitude&&(i[0]-=360),[Math.min(i[0],r[0],n[0],s[0]),Math.min(i[1],r[1],n[1],s[1]),Math.max(i[0],r[0],n[0],s[0]),Math.max(i[1],r[1],n[1],s[1])]}_getRayToGlobe(e,{topLeft:t=!0,targetZ:i}={}){let[n,r]=e,s=t?r:this.height-r,{pixelUnprojectionMatrix:o}=this,a=lo(o,[n,s,-1,1]),l=lo(o,[n,s,1,1]),c=a7.sqrLen(a9.sub([],a,l)),d=a7.sqrLen(a),h=a7.sqrLen(l),u=(4*d*h-(c-d-h)**2)/16*4/c;return{rayStartPosition:a,rayEndPosition:l,radius:((i||0)/6370972+1)*256,rayLengthSquared:c,rayStartDistanceSquared:d,distanceToCenterSquared:u}}_getRayDistanceToGlobeCenterRatio(e,t){let{distanceToCenterSquared:i,radius:n}=this._getRayToGlobe(e,t);return Math.sqrt(Math.max(0,i))/n}getZoomAnchorStrength(e){let t=this._getRayDistanceToGlobeCenterRatio(e);return t>1.15?0:1-.65*Math.max(0,Math.min(1,(t-.75)/.25))}unproject(e,{topLeft:t=!0,targetZ:i}={}){let n,[r,s,o]=e,a=t?s:this.height-s,{pixelUnprojectionMatrix:l}=this;if(Number.isFinite(o))n=lo(l,[r,a,o,1]);else{let{rayStartPosition:r,rayEndPosition:s,radius:o,rayLengthSquared:a,rayStartDistanceSquared:l,distanceToCenterSquared:c}=this._getRayToGlobe(e,{topLeft:t,targetZ:i}),d=(Math.sqrt(l-c)-Math.sqrt(Math.max(0,o*o-c)))/Math.sqrt(a);n=le.lerp([],r,s,d)}let[c,d,h]=this.unprojectPosition(n);return Number.isFinite(o)?[c,d,h]:Number.isFinite(i)?[c,d,i]:[c,d]}projectPosition(e){let[t,i,n=0]=e,r=t*li,s=i*li,o=Math.cos(s),a=(n/6370972+1)*256;return[Math.sin(r)*o*a,-Math.cos(r)*o*a,Math.sin(s)*a]}unprojectPosition(e){let[t,i,n]=e,r=lt.len(e);return[Math.atan2(t,-i)*ln,Math.asin(n/r)*ln,(r/256-1)*6370972]}projectFlat(e){return e}unprojectFlat(e){return e}panByPosition(e,t,i){if(!i){let i=this.getZoomAnchorStrength(t);if(0===i)return{longitude:this.longitude,latitude:this.latitude};let n=this.unproject(t),r=sG(e[0]-n[0]+180,360)-180;return{longitude:this.longitude+r*i,latitude:Math.max(Math.min(this.latitude+(e[1]-n[1])*i,90),-90)}}let[n,r,s]=e,o=.25/Math.pow(2,this.zoom-ls(this.latitude)),a=n+o*(i[0]-t[0]),l=r-o*(i[1]-t[1]),c={longitude:a,latitude:l=Math.max(Math.min(l,90),-90),zoom:s-ls(r)};return c.zoom+=ls(c.latitude),c}}function ls(e,t){return t&&(e=Math.max(Math.min(e,85.051129),-85.051129)),Math.log2(Math.PI*Math.cos(e*Math.PI/180))}function lo(e,t){let i=tz.transformMat4([],t,e);return nP.scale(i,i,1/i[3]),i}lr.displayName="GlobeViewport";var la=nT,ll=nT,lc=nT,ld=nT;class lh extends ne{static get ZERO(){return s||Object.freeze(s=new lh(0,0,0,0)),s}constructor(e=0,t=0,i=0,n=0){super(-0,-0,-0,-0),i2(e)&&1==arguments.length?this.copy(e):(i1.debug&&(i8(e),i8(t),i8(i),i8(n)),this[0]=e,this[1]=t,this[2]=i,this[3]=n)}set(e,t,i,n){return this[0]=e,this[1]=t,this[2]=i,this[3]=n,this.check()}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this.check()}fromObject(e){return i1.debug&&(i8(e.x),i8(e.y),i8(e.z),i8(e.w)),this[0]=e.x,this[1]=e.y,this[2]=e.z,this[3]=e.w,this}toObject(e){return e.x=this[0],e.y=this[1],e.z=this[2],e.w=this[3],e}get ELEMENTS(){return 4}get z(){return this[2]}set z(e){this[2]=i8(e)}get w(){return this[3]}set w(e){this[3]=i8(e)}transform(e){return no(this,this,e),this.check()}transformByMatrix3(e){let t,i,n;return t=this[0],i=this[1],n=this[2],this[0]=e[0]*t+e[3]*i+e[6]*n,this[1]=e[1]*t+e[4]*i+e[7]*n,this[2]=e[2]*t+e[5]*i+e[8]*n,this[3]=this[3],this.check()}transformByMatrix2(e){let t,i;return t=this[0],i=this[1],this[0]=e[0]*t+e[2]*i,this[1]=e[1]*t+e[3]*i,this[2]=this[2],this[3]=this[3],this.check()}transformByQuaternion(e){return nl(this,this,e),this.check()}applyMatrix4(e){return e.transform(this,this),this}}function lu(){let e=new td(4);return td!=Float32Array&&(e[0]=0,e[1]=0,e[2]=0),e[3]=1,e}function lp(e,t,i){let n=Math.sin(i*=.5);return e[0]=n*t[0],e[1]=n*t[1],e[2]=n*t[2],e[3]=Math.cos(i),e}function lf(e,t,i){let n=t[0],r=t[1],s=t[2],o=t[3],a=i[0],l=i[1],c=i[2],d=i[3];return e[0]=n*d+o*a+r*c-s*l,e[1]=r*d+o*l+s*a-n*c,e[2]=s*d+o*c+n*l-r*a,e[3]=o*d-n*a-r*l-s*c,e}let lg=(c=nt(),d=ni(1,0,0),h=ni(0,1,0),function(e,t,i){let n=nr(t,i);return n<-.999999?(ns(c,d,t),1e-6>np(c)&&ns(c,h,t),nn(c,c),lp(e,c,Math.PI),e):n>.999999?(e[0]=0,e[1]=0,e[2]=0,e[3]=1,e):(ns(c,t,i),e[0]=c[0],e[1]=c[1],e[2]=c[2],e[3]=1+n,tj(e,e))});lu(),lu(),u=new td(9),td!=Float32Array&&(u[1]=0,u[2]=0,u[3]=0,u[5]=0,u[6]=0,u[7]=0),u[0]=1,u[4]=1,u[8]=1;let lm=[0,0,0,1];class lv extends i5{constructor(e=0,t=0,i=0,n=1){super(-0,-0,-0,-0),Array.isArray(e)&&1==arguments.length?this.copy(e):this.set(e,t,i,n)}copy(e){return this[0]=e[0],this[1]=e[1],this[2]=e[2],this[3]=e[3],this.check()}set(e,t,i,n){return this[0]=e,this[1]=t,this[2]=i,this[3]=n,this.check()}fromObject(e){return this[0]=e.x,this[1]=e.y,this[2]=e.z,this[3]=e.w,this.check()}fromMatrix3(e){return!function(e,t){let i,n=t[0]+t[4]+t[8];if(n>0)i=Math.sqrt(n+1),e[3]=.5*i,i=.5/i,e[0]=(t[5]-t[7])*i,e[1]=(t[6]-t[2])*i,e[2]=(t[1]-t[3])*i;else{let n=0;t[4]>t[0]&&(n=1),t[8]>t[3*n+n]&&(n=2);let r=(n+1)%3,s=(n+2)%3;i=Math.sqrt(t[3*n+n]-t[3*r+r]-t[3*s+s]+1),e[n]=.5*i,i=.5/i,e[3]=(t[3*r+s]-t[3*s+r])*i,e[r]=(t[3*r+n]+t[3*n+r])*i,e[s]=(t[3*s+n]+t[3*n+s])*i}}(this,e),this.check()}fromAxisRotation(e,t){return lp(this,e,t),this.check()}identity(){return this[0]=0,this[1]=0,this[2]=0,this[3]=1,this.check()}setAxisAngle(e,t){return this.fromAxisRotation(e,t)}get ELEMENTS(){return 4}get x(){return this[0]}set x(e){this[0]=i8(e)}get y(){return this[1]}set y(e){this[1]=i8(e)}get z(){return this[2]}set z(e){this[2]=i8(e)}get w(){return this[3]}set w(e){this[3]=i8(e)}len(){return tk(this)}lengthSquared(){return tA(this)}dot(e){return tT(this,e)}rotationTo(e,t){return lg(this,e,t),this.check()}add(e){return tM(this,this,e),this.check()}calculateW(){let e,t,i;return e=this[0],t=this[1],i=this[2],this[0]=e,this[1]=t,this[2]=i,this[3]=Math.sqrt(Math.abs(1-e*e-t*t-i*i)),this.check()}conjugate(){return this[0]=-this[0],this[1]=-this[1],this[2]=-this[2],this[3]=this[3],this.check()}invert(){let e,t,i,n,r,s;return e=this[0],t=this[1],i=this[2],s=(r=e*e+t*t+i*i+(n=this[3])*n)?1/r:0,this[0]=-e*s,this[1]=-t*s,this[2]=-i*s,this[3]=n*s,this.check()}lerp(e,t,i){return void 0===i?this.lerp(this,e,t):(tO(this,e,t,i),this.check())}multiplyRight(e){return lf(this,this,e),this.check()}multiplyLeft(e){return lf(this,e,this),this.check()}normalize(){let e=this.len(),t=e>0?1/e:0;return this[0]=this[0]*t,this[1]=this[1]*t,this[2]=this[2]*t,this[3]=this[3]*t,0===e&&(this[3]=1),this.check()}rotateX(e){var t;let i,n,r,s,o,a;return t=.5*e,i=this[0],n=this[1],r=this[2],s=this[3],o=Math.sin(t),a=Math.cos(t),this[0]=i*a+s*o,this[1]=n*a+r*o,this[2]=r*a-n*o,this[3]=s*a-i*o,this.check()}rotateY(e){var t;let i,n,r,s,o,a;return t=.5*e,i=this[0],n=this[1],r=this[2],s=this[3],o=Math.sin(t),a=Math.cos(t),this[0]=i*a-r*o,this[1]=n*a+s*o,this[2]=r*a+i*o,this[3]=s*a-n*o,this.check()}rotateZ(e){var t;let i,n,r,s,o,a;return t=.5*e,i=this[0],n=this[1],r=this[2],s=this[3],o=Math.sin(t),a=Math.cos(t),this[0]=i*a+n*o,this[1]=n*a-i*o,this[2]=r*a+s*o,this[3]=s*a-r*o,this.check()}scale(e){return tL(this,this,e),this.check()}slerp(e,t,i){var n,r,s;let o,a,l,c,d,h,u,p,f,g,m,v,_,y,x,b;switch(arguments.length){case 1:({start:o=lm,target:a,ratio:l}=e);break;case 2:o=this,a=e,l=t;break;default:o=e,a=t,l=i}return n=o,r=a,s=l,f=n[0],g=n[1],m=n[2],v=n[3],_=r[0],y=r[1],(c=f*_+g*y+m*(x=r[2])+v*(b=r[3]))<0&&(c=-c,_=-_,y=-y,x=-x,b=-b),1-c>1e-6?(p=Math.sin(d=Math.acos(c)),h=Math.sin((1-s)*d)/p,u=Math.sin(s*d)/p):(h=1-s,u=s),this[0]=h*f+u*_,this[1]=h*g+u*y,this[2]=h*m+u*x,this[3]=h*v+u*b,this.check()}transformVector4(e,t=new lh){return tR(t,e,this),i7(t,4)}lengthSq(){return this.lengthSquared()}setFromAxisAngle(e,t){return this.setAxisAngle(e,t)}premultiply(e){return this.multiplyLeft(e)}multiply(e){return this.multiplyRight(e)}}let l_=Math.PI/180,ly=180/Math.PI;class lx{static toPosition(e,t){let i=t*l_,n=e*l_,r=Math.cos(i);return[r*Math.cos(n),r*Math.sin(n),Math.sin(i)]}static toLngLat(e){return[Math.atan2(e[1],e[0])*ly,Math.asin(i3(e[2],-1,1))*ly]}static tangentBasis(e,t){let i=t*l_,n=e*l_,r=Math.sin(i),s=Math.sin(n),o=Math.cos(n);return{N:[-r*o,-r*s,Math.cos(i)],E:[-s,o,0]}}static upVector(e,t,i){let{N:n,E:r}=lx.tangentBasis(e,t),s=i*l_,o=Math.cos(s),a=Math.sin(s);return[n[0]*o+r[0]*a,n[1]*o+r[1]*a,n[2]*o+r[2]*a]}static bearing(e,t,i){let{N:n,E:r}=lx.tangentBasis(t,i);return Math.atan2(la.dot(e,r),la.dot(e,n))*ly}static cameraFrame(e,t,i){let n=lx.toPosition(e,t),r=lx.upVector(e,t,i),{N:s,E:o}=lx.tangentBasis(e,t),a=i*l_,l=Math.cos(a),c=Math.sin(a),d=[o[0]*l-s[0]*c,o[1]*l-s[1]*c,o[2]*l-s[2]*c];return{position:n,up:r,axisHorizontal:ll.cross([],n,d),axisVertical:ll.cross([],n,r),longitude:e,latitude:t,bearing:i}}static angularDistance(e,t){let i=lx.toPosition(e.longitude,e.latitude),n=lx.toPosition(t.longitude,t.latitude);return Math.acos(i3(la.dot(i,n),-1,1))}static greatCircleAxis(e,t){let i=lx.toPosition(e.longitude,e.latitude),n=lx.toPosition(t.longitude,t.latitude);return lc.normalize([],ll.cross([],i,n))}static rotate(e,t,i){let n=new lv().fromAxisRotation(t,i);return ld.transformQuat([],e,n)}static rotateFrame(e,t,i,n){let r=lx.rotate(e.position,e.axisHorizontal,t);r=lx.rotate(r,e.axisVertical,i);let s=lx.rotate(e.up,e.axisHorizontal,t);s=lx.rotate(s,e.axisVertical,i);let[o,a]=lx.toLngLat(r),l=n?0:lx.bearing(s,o,a);return{...e,position:r,up:s,longitude:o,latitude:a,bearing:l}}}let lb=1/(1-Math.exp(-5)),lw=e=>(1-Math.exp(-5*e))*lb;class lP extends ov{constructor(e){let t="axis"in e;super({compare:["longitude","latitude"],extract:t?["longitude","latitude","zoom","bearing"]:["longitude","latitude","zoom"],required:["longitude","latitude"]}),t?(this._mode="rotation",this._axis=e.axis,this._totalAngle=e.totalAngle):(this._mode="linear",this._targetLongitude=e.targetLongitude)}initializeProps(e,t){let i=super.initializeProps(e,t);return this._startZoom=e.zoom,"rotation"===this._mode?this._startFrame={...lx.cameraFrame(e.longitude,e.latitude,e.bearing||0),axisHorizontal:this._axis}:i.end.longitude=this._targetLongitude,i}interpolateProps(e,t,i){if("rotation"===this._mode){let{longitude:e,latitude:t,bearing:n}=lx.rotateFrame(this._startFrame,this._totalAngle*i,0),r=this._startZoom+ls(t,!0)-ls(this._startFrame.latitude,!0);return{bearing:n,longitude:e,latitude:t,zoom:r}}let n=e.longitude+(t.longitude-e.longitude)*i,r=e.latitude+(t.latitude-e.latitude)*i,s=this._startZoom+ls(r,!0)-ls(e.latitude,!0);return{longitude:n,latitude:r,zoom:s}}}let lC=Math.PI/180,lS=180/Math.PI;function lE(e,t=0){return 512*Math.sin(Math.min(180,e)*lC/2)*Math.pow(2,t)}function lM(e,t=0){return 2*Math.asin(Math.min(1,e/Math.pow(2,t)/256/2))*lS}class lL extends oF{constructor(e){let{startPanPos:t,startPanCameraFrame:i,startPanAngularRate:n,startPanLockBearing:r,...s}=e;s.normalize=!1,super(s);let o=this._state;void 0!==t&&(o.startPanPos=t),void 0!==i&&(o.startPanCameraFrame=i),void 0!==n&&(o.startPanAngularRate=n),void 0!==r&&(o.startPanLockBearing=r)}panStart({pos:e}){let{latitude:t,longitude:i,zoom:n,bearing:r=0}=this.getViewportProps(),s=lx.cameraFrame(i,t,r),o=1>Math.abs(r);o&&(s.axisHorizontal=[0,0,1]);let a=Math.pow(2,n-ls(t,!0));return this._getUpdatedState({startPanPos:e,startPanCameraFrame:s,startPanAngularRate:.25/a*lC,startPanLockBearing:o,startZoom:n})}pan({pos:e,startPos:t}){let i=this.getState(),n=i.startPanPos||t;if(!n)return this;let r=i.startPanCameraFrame,s=i.startPanAngularRate,o=i.startZoom??this.getViewportProps().zoom;if(!r||!s)return this;let a=n[0]-e[0],l=n[1]-e[1],c=a*s,d=-l*s,h=i.startPanLockBearing;if(h){c=a*s/Math.max(Math.cos(r.latitude*lC),.25);let e=(85.051129-r.latitude)*lC;d=i3(d,-(85.051129+r.latitude)*lC,e)}let u=lx.rotateFrame(r,c,d,h),p=o+ls(u.latitude,!0)-ls(r.latitude,!0);return this._getUpdatedState({longitude:u.longitude,latitude:u.latitude,bearing:u.bearing,zoom:p})}panEnd(){return this._getUpdatedState({startPanPos:null,startPanCameraFrame:null,startPanAngularRate:null,startPanLockBearing:null,startZoom:null})}_panFromCenter(e){let{width:t,height:i}=this.getViewportProps(),n=[t/2,i/2];return this.panStart({pos:n}).pan({pos:[n[0]+e[0],n[1]+e[1]]}).panEnd()}applyConstraints(e){let t=e[oO];delete e[oO];let{latitude:i,maxBounds:n}=e;if(e.zoom=this._constrainZoom(e.zoom,e),t){let i=this.makeViewport(e);Object.assign(e,i.panByPosition(t.position,t.screenPosition))}(e.longitude<-180||e.longitude>180)&&(e.longitude=sG(e.longitude+180,360)-180),e.latitude=i3(e.latitude,-90,90),(e.bearing<-180||e.bearing>180)&&(e.bearing=sG(e.bearing+180,360)-180),e.pitch=i3(e.pitch,e.minPitch,e.maxPitch);let r=n?oz(e.width,e.height,e.maxBoundsPadding):null;if(n&&r&&(r.width>=0&&(e.longitude=i3(e.longitude,n[0][0],n[1][0])),r.height>=0&&(e.latitude=i3(e.latitude,n[0][1],n[1][1]))),n&&r){let t=oN(this.makeViewport({...e,bearing:0,pitch:0}),[e.longitude,e.latitude],r),s=e.zoom-ls(i),o=n[1][0]-n[0][0],a=n[1][1]-n[0][1];if(r.height>=0&&a>0&&a<180){let i=Math.min(lM(r.height,s),a),o=r.height?i*t.bottom/r.height:lM(t.bottom,s),l=r.height?i*t.top/r.height:lM(t.top,s);e.latitude=i3(e.latitude,n[0][1]+o,n[1][1]-l)}if(r.width>=0&&o>0&&o<360){let i=Math.min(lM(r.width/Math.cos(e.latitude*lC),s),o),a=r.width?i*t.left/r.width:lM(t.left/Math.cos(e.latitude*lC),s),l=r.width?i*t.right/r.width:lM(t.right/Math.cos(e.latitude*lC),s);e.longitude=i3(e.longitude,n[0][0]+a,n[1][0]-l)}}return e.latitude!==i&&(e.zoom+=ls(e.latitude,!0)-ls(i,!0)),e}_constrainZoom(e,t){t||(t=this.getViewportProps());let{maxZoom:i,maxBounds:n}=t,{minZoom:r}=t;if(null!==n&&t.width>0&&t.height>0){let e=oz(t.width,t.height,t.maxBoundsPadding),s=n[0][1],o=n[1][1],a=Math.sign(s)===Math.sign(o)?Math.min(Math.abs(s),Math.abs(o)):0,l=ls(0),c=lE(n[1][0]-n[0][0])*Math.cos(a*lC),d=lE(n[1][1]-n[0][1]);e.width>0&&c>0&&(r=Math.max(r,Math.log2(e.width/c)+l)),e.height>0&&d>0&&(r=Math.max(r,Math.log2(e.height/d)+l)),r>i&&(r=i)}let s=ls(t.latitude,!0)-ls(0,!0);return i3(e,r+s,i+s)}}class lk extends oT{constructor(){super(...arguments),this.ControllerState=lL,this.transition={transitionDuration:300,transitionInterpolator:new ox({transitionProps:{compare:["longitude","latitude","zoom","bearing","pitch"],required:["longitude","latitude","zoom"]}})},this.dragMode="pan",this._panHistory=[]}getZoomPosition(e){let t=super.getZoomPosition(e),i=this.makeViewport(this.controllerState.getViewportProps());return!(i instanceof lr)||i.getZoomAnchorStrength(t)>0?t:i.project([i.longitude,i.latitude])}_onPanStart(e){return this._panHistory=[],super._onPanStart(e)}_onMultiPanStart(e){return this._panHistory=[],super._onMultiPanStart(e)}_onPanMove(e){if(!this.dragPan)return!1;let t=this.getCenter(e),i=this.controllerState.pan({pos:t});this.updateViewport(i,{transitionDuration:0},{isDragging:!0,isPanning:!0});let{longitude:n,latitude:r}=i.getViewportProps();return this._panHistory.push({longitude:n,latitude:r,timestamp:Date.now()}),this._panHistory.length>5&&this._panHistory.shift(),!0}_onPanMoveEnd(e){let{inertia:t}=this;if(this.dragPan&&t&&this._panHistory.length>=2){let e=this._panHistory[0],i=this._panHistory[this._panHistory.length-1],n=i.timestamp-e.timestamp;if(n>0){let r=this.controllerState.getViewportProps(),s=this.controllerState.getState(),o=lx.angularDistance(e,i)/n;if(o>1e-6){let a,l,c,d=o*t/2;if(s.startPanLockBearing){let s=i.longitude-e.longitude;s>180?s-=360:s<-180&&(s+=360);let o=i.latitude-e.latitude,d=s/n;l=r.longitude+d*t/2,c=i3(r.latitude+o/n*t/2,-90,90),a=new lP({targetLongitude:l})}else{let t=lx.greatCircleAxis(e,i),n=lx.cameraFrame(r.longitude,r.latitude,r.bearing||0),s=lx.rotateFrame({...n,axisHorizontal:t},d,0);l=s.longitude,c=i3(s.latitude,-90,90),a=new lP({axis:t,totalAngle:d})}let h=this.controllerState.panEnd();return this.updateViewport(h,{transitionInterpolator:a,transitionDuration:t,transitionEasing:lw,longitude:l,latitude:c},{isDragging:!1,isPanning:!0}),this._panHistory=[],!0}}}this._panHistory=[];let i=this.controllerState.panEnd();return this.updateViewport(i,null,{isDragging:!1,isPanning:!1}),!0}}let lA={cullMode:"back"};class lj extends on{constructor(e={}){super({...e,parameters:{...lA,...e.parameters}})}getViewportType(e){return e.zoom>12?oc:lr}get ControllerType(){return lk}}lj.displayName="GlobeView";class lT{constructor(e){om(e.id,"id is required"),this.id=e.id,this.type="custom",this.renderingMode=e.renderingMode||"3d",this.slot=e.slot,this.beforeId=e.beforeId,this.map=null}onAdd(e,t){this.map=e}render(e,t){this.map&&function(e,t,i,n){if(!e.isInitialized)return;let{currentViewport:r}=e.userData,s=!1;r||(r=lV(e,t,n),e.userData.currentViewport=r,s=!0),r&&e._drawLayers("mapbox-repaint",{viewports:[r],layerFilter:t=>{if(e.props.layerFilter&&!e.props.layerFilter(t))return!1;let n=t.layer;return n.props.beforeId===i.beforeId&&n.props.slot===i.slot},clearStack:s,clearCanvas:!1})}(this.map.__deck,this.map,this,t)}}let lO="__UNDEFINED__";function lI(e){return e.props.beforeId?`deck-layer-group-before:${e.props.beforeId}`:e.props.slot?`deck-layer-group-slot:${e.props.slot}`:"deck-layer-group-last"}let lR="mapbox",lz=Math.PI/180;function lN(e,t){let i=()=>{e.isInitialized?lW(e,t):t.off("move",i)};t.on("move",i)}function lD(e,t){return t?{depthWriteEnabled:!0,depthCompare:"less-equal",depthBias:0,blend:!0,blendColorSrcFactor:"src-alpha",blendColorDstFactor:"one-minus-src-alpha",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one-minus-src-alpha",blendColorOperation:"add",blendAlphaOperation:"add"}:{}}function lB(e){let t;try{t=e.getProjection?.()}catch{return"mercator"}let i=t?.type||t?.name;if("globe"===i)return"globe";if(i&&"mercator"!==i)throw Error("Unsupported projection");return"mercator"}function lF(e){return"globe"===lB(e)?new lj({id:lR}):new oV({id:lR})}function lU(e){let{lng:t,lat:i}=e.getCenter(),n={longitude:(t+540)%360-180,latitude:i,zoom:e.getZoom(),bearing:e.getBearing(),pitch:e.getPitch(),padding:e.getPadding(),repeat:e.getRenderWorldCopies()};return e.getTerrain?.()&&function(e,t){if(e.getFreeCameraOptions){let{position:i}=e.getFreeCameraOptions();if(!i||void 0===i.z)return;let n=e.transform.height,{longitude:r,latitude:s,pitch:o}=t,a=512*i.x,l=(1-i.y)*512,c=512*i.z,d=nD([r,s]),h=a-d[0],u=l-d[1],p=Math.sqrt(h*h+u*u),f=o*lz,g=1.5*n,m=f<.001?g*Math.cos(f)/c:g*Math.sin(f)/p;t.zoom=Math.log2(m),t.position=[0,0,(c-g*Math.cos(f)/m)/nF(s)]}else"number"==typeof e.transform.elevation&&(t.position=[0,0,e.transform.elevation])}(e,n),n}function lV(e,t,i){let n=lU(t),r=e.getView(lR)||lF(t);i&&(r.props.nearZMultiplier=.2);let s=i?.nearZ??t.transform._nearZ,o=i?.farZ??t.transform._farZ;return Number.isFinite(s)&&(n.nearZ=s/t.transform.height,n.farZ=o/t.transform.height),r.makeViewport({width:e.width,height:e.height,viewState:n})}function lW(e,t){e.setProps({viewState:lU(t)}),e.needsRedraw({clearRedrawFlags:!0})}class lG{constructor(e){this._handleStyleChange=()=>{this._resolveLayers(this._map,this._deck,this._props.layers,this._props.layers),!this._map||lB(this._map)&&this._deck?.setProps({views:this._getViews(this._map)})},this._updateContainerSize=()=>{if(this._map&&this._container){let{clientWidth:e,clientHeight:t}=this._map.getContainer();Object.assign(this._container.style,{width:`${e}px`,height:`${t}px`})}},this._updateViewState=()=>{let e=this._deck,t=this._map;e&&t&&(e.setProps({views:this._getViews(t),viewState:lU(t)}),e.isInitialized&&e.redraw())},this._handleMouseEvent=e=>{let t=this._deck;if(!t||!t.isInitialized)return;let i={type:e.type,offsetCenter:e.point,srcEvent:e},n=this._lastMouseDownPoint;switch(!e.point&&n&&(i.deltaX=e.originalEvent.clientX-n.clientX,i.deltaY=e.originalEvent.clientY-n.clientY,i.offsetCenter={x:n.x+i.deltaX,y:n.y+i.deltaY}),i.type){case"mousedown":t._onPointerDown(i),this._lastMouseDownPoint={...e.point,clientX:e.originalEvent.clientX,clientY:e.originalEvent.clientY};break;case"dragstart":i.type="panstart",t._onEvent(i);break;case"drag":i.type="panmove",t._onEvent(i);break;case"dragend":i.type="panend",t._onEvent(i);break;case"click":i.tapCount=1,t._onEvent(i);break;case"dblclick":i.type="click",i.tapCount=2,t._onEvent(i);break;case"mousemove":i.type="pointermove",t._onPointerMove(i);break;case"mouseout":i.type="pointerleave",t._onPointerMove(i);break;default:return}};let{interleaved:t=!1}=e;this._interleaved=t,this._props=this.filterProps(e)}filterProps(e){let{interleaved:t,useDevicePixels:i,...n}=e;return this._interleaved||void 0===i||(n.useDevicePixels=i),n}setProps(e){this._interleaved&&e.layers&&this._resolveLayers(this._map,this._deck,this._props.layers,e.layers),Object.assign(this._props,this.filterProps(e)),this._deck&&this._map&&this._deck.setProps({...this._props,views:this._getViews(this._map),parameters:{...lD(this._map,this._interleaved),...this._props.parameters}})}onAdd(e){return this._map=e,this._interleaved?this._onAddInterleaved(e):this._onAddOverlaid(e)}_onAddOverlaid(e){let t=document.createElement("div");return Object.assign(t.style,{position:"absolute",left:0,top:0,textAlign:"initial",pointerEvents:"none"}),this._container=t,this._deck=new a8({...this._props,parent:t,deviceProps:{...this._props.deviceProps,createCanvasContext:{..."object"==typeof this._props.deviceProps?.createCanvasContext?this._props.deviceProps.createCanvasContext:void 0,pixelSizeSource:"css-dpr"}},parameters:{...lD(e,!1),...this._props.parameters},views:this._getViews(e),viewState:lU(e)}),e.on("resize",this._updateContainerSize),e.on("render",this._updateViewState),e.on("mousedown",this._handleMouseEvent),e.on("dragstart",this._handleMouseEvent),e.on("drag",this._handleMouseEvent),e.on("dragend",this._handleMouseEvent),e.on("mousemove",this._handleMouseEvent),e.on("mouseout",this._handleMouseEvent),e.on("click",this._handleMouseEvent),e.on("dblclick",this._handleMouseEvent),this._updateContainerSize(),t}_onAddInterleaved(e){let t=e.painter.context.gl;return t instanceof WebGLRenderingContext&&tD.warn("Incompatible basemap library. See: https://deck.gl/docs/api-reference/mapbox/overview#compatibility")(),this._deck=function({map:e,deck:t}){if(e.__deck)return e.__deck;let i=t.props._customRender,n=t.props.onLoad,r={...t.props,_customRender:()=>{e.triggerRepaint(),i?.("")}};return r.views||(r.views=lF(e)),Object.assign(r,{width:null,height:null,touchAction:"unset",viewState:lU(e)}),t.isInitialized?lN(t,e):r.onLoad=()=>{lN(t,e),lW(t,e),n?.()},t.setProps(r),e.__deck=t,e.on("render",()=>{t.isInitialized&&function(e,t){let i=rp(e.props.layers,Boolean).some(e=>e&&!t.getLayer(lI(e))),n=e.getViewports(),r=n.findIndex(e=>e.id===lR),s=n.length>1||r<0;if(i||s){if(r>=0){n=n.slice();let i=lV(e,t);i?n[r]=i:n.splice(r,1)}e._drawLayers("mapbox-repaint",{viewports:n,layerFilter:i=>(!e.props.layerFilter||e.props.layerFilter(i))&&(i.viewport.id!==lR||!t.getLayer(lI(i.layer))),clearCanvas:!1})}else{let t=e.device,i=t?.gl;e.props.onBeforeRender?.({device:t,gl:i}),e.props.onAfterRender?.({device:t,gl:i})}e.userData.currentViewport=null}(t,e)}),t}({map:e,deck:new a8({...this._props,views:this._getViews(e),gl:t,parameters:{...lD(e,!0),...this._props.parameters}})}),e.on("styledata",this._handleStyleChange),this._resolveLayers(e,this._deck,[],this._props.layers),document.createElement("div")}_resolveLayers(e,t,i,n){!function(e,t,i){if(!e||!e.style||!e.style._loaded)return;let n=rp(i,Boolean);if(t!==i){let i=new Set(rp(t,Boolean).map(e=>lI(e))),r=new Set(n.map(e=>lI(e)));for(let t of i)!r.has(t)&&e.getLayer(t)&&e.removeLayer(t)}let r={};for(let t of n){let i=lI(t),n=e.getLayer(i);if(n){let e=n.implementation||n;r[i]=e}else{let n=new lT({id:i,slot:t.props.slot,beforeId:t.props.beforeId});r[i]=n,e.addLayer(n,t.props.beforeId)}}let s=e.style._order;for(let[t,i]of Object.entries(r)){let n=i.beforeId||lO,r=n===lO?s.length:s.indexOf(n);if(-1!==r&&s.indexOf(t)!==r-1){let i=n===lO?void 0:n;e.moveLayer(t,i)}}}(e,i,n)}onRemove(){let e=this._map;e&&(this._interleaved?this._onRemoveInterleaved(e):this._onRemoveOverlaid(e)),this._deck=void 0,this._map=void 0,this._container=void 0}_onRemoveOverlaid(e){e.off("resize",this._updateContainerSize),e.off("render",this._updateViewState),e.off("mousedown",this._handleMouseEvent),e.off("dragstart",this._handleMouseEvent),e.off("drag",this._handleMouseEvent),e.off("dragend",this._handleMouseEvent),e.off("mousemove",this._handleMouseEvent),e.off("mouseout",this._handleMouseEvent),e.off("click",this._handleMouseEvent),e.off("dblclick",this._handleMouseEvent),this._deck?.finalize(),this._container?.remove()}_onRemoveInterleaved(e){e.off("styledata",this._handleStyleChange),this._resolveLayers(e,this._deck,this._props.layers,[]),e.__deck?.finalize(),e.__deck=null}getDefaultPosition(){return"top-left"}pickObject(e){return om(this._deck),this._deck.pickObject(e)}pickMultipleObjects(e){return om(this._deck),this._deck.pickMultipleObjects(e)}pickObjects(e){return om(this._deck),this._deck.pickObjects(e)}finalize(){this._map&&this._map.removeControl(this)}getCanvas(){return this._map?this._interleaved?this._map.getCanvas():this._deck.getCanvas():null}_getViews(e){if(!this._props.views)return lF(e);let t=Array.isArray(this._props.views)?this._props.views:[this._props.views];return t.some(e=>e.id===lR)?this._props.views:[lF(e),...t]}}var l$=e.i(83939),lH=e.i(81974),lq=e.i(76918);let lY="ns-anchor-model",lZ=["ns-trails-path","ns-trails-road"],lX=["ns-boundaries-fill"],lK=e=>({visibility:e?"visible":"none"});var lJ=e.i(70826),lQ=e.i(84541),l0=e.i(86678);let l1=lQ.f.getDataType.bind(lQ.f);function l2(e,t,i){if(t.size>4)return null;let n="webgpu"===i&&"uint8"===t.type?"unorm8":t.type,r=t.size,s=!!("webgpu"!==i&&3===r&&n&&["uint8","sint8","unorm8","snorm8","uint16","sint16","unorm16","snorm16"].includes(n));return{attribute:e,format:r>1?`${n}x${r}${s?"-webgl":""}`:t.type,byteOffset:t.offset||0}}function l3(e){return e.stride||e.size*e.bytesPerElement}function l4(e,t){t.offset&&tD.removed("shaderAttribute.offset","vertexOffset, elementOffset")();let i=l3(e),n=(void 0!==t.vertexOffset?t.vertexOffset:e.vertexOffset||0)*i+(t.elementOffset||0)*e.bytesPerElement+(e.offset||0);return{...t,offset:n,stride:i}}class l6{constructor(e,t,i){let n;this._buffer=null,this.device=e,this.id=t.id||"",this.size=t.size||1;let r=t.logicalType||t.type,s="float64"===r,{defaultValue:o}=t;o=Number.isFinite(o)?[o]:o||Array(this.size).fill(0),n=s?"float32":!r&&t.isIndexed?"uint32":r||"float32";let a=function(e){switch(e){case"float64":return Float64Array;case"uint8":case"unorm8":return Uint8ClampedArray;default:return(0,l0.G)(e)}}(r||n);this.doublePrecision=s,s&&!1===t.fp64&&(a=Float32Array),this.value=null,this.settings={...t,defaultType:a,defaultValue:o,logicalType:r,type:n,normalized:n.includes("norm"),size:this.size,bytesPerElement:a.BYTES_PER_ELEMENT},this.state={...i,externalBuffer:null,bufferAccessor:this.settings,allocatedValue:null,numInstances:0,bounds:null,constant:!1}}get isConstant(){return this.state.constant}get buffer(){return this._buffer}get byteOffset(){let e=this.getAccessor();return e.vertexOffset?e.vertexOffset*l3(e):0}get numInstances(){return this.state.numInstances}set numInstances(e){this.state.numInstances=e}get isDoublePrecisionBuffer(){return this._shouldSplitDoublePrecisionValue(this.value)}delete(){this._buffer&&(this._buffer.delete(),this._buffer=null),sV.release(this.state.allocatedValue),this.state.allocatedValue=null}getBuffer(){return this.state.constant&&"webgpu"!==this.device.type?null:this.state.externalBuffer||this._buffer}getValue(e=this.id,t=null){let i={};if(this.state.constant){let n=this.value;if("webgpu"===this.device.type&&this._buffer)i[e]=this._buffer;else if(t){let r=l4(this.getAccessor(),t),s=r.offset/n.BYTES_PER_ELEMENT,o=r.size||this.size;i[e]=n.subarray(s,s+o)}else i[e]=n}else i[e]=this.getBuffer();return this.doublePrecision&&(this.isDoublePrecisionBuffer?i[`${e}64Low`]=i[e]:i[`${e}64Low`]=new Float32Array(this.size)),i}_getBufferLayout(e=this.id,t=null){let i=this.getAccessor(),n=[],r={name:this.id,byteStride:"webgpu"===this.device.type&&this.state.constant?0:l3(i)};if(this.doublePrecision){let r,s={high:r=l4(i,t||{}),low:{...r,offset:r.offset+4*i.size}};n.push(l2(e,{...i,...s.high},this.device.type),l2(`${e}64Low`,{...i,...s.low},this.device.type))}else if(t){let r=l4(i,t);n.push(l2(e,{...i,...r},this.device.type))}else n.push(l2(e,i,this.device.type));return r.attributes=n.filter(Boolean),r}setAccessor(e){this.state.bufferAccessor=e}getAccessor(){return this.state.bufferAccessor}getBounds(){if(this.state.bounds)return this.state.bounds;let e=null;if(this.state.constant&&this.value){let t=Array.from(this.value);e=[t,t]}else{let{value:t,numInstances:i,size:n}=this,r=i*n;if(t&&r&&t.length>=r){let i=Array(n).fill(1/0),s=Array(n).fill(-1/0);for(let e=0;e<r;)for(let r=0;r<n;r++){let n=t[e++];n<i[r]&&(i[r]=n),n>s[r]&&(s[r]=n)}e=[i,s]}}return this.state.bounds=e,e}setData(e){let t,{state:i}=this;t=ArrayBuffer.isView(e)?{value:e}:e instanceof an.f?{buffer:e}:e;let n={...this.settings,...t};if(ArrayBuffer.isView(t.value)){if(!t.type)if(this.doublePrecision&&t.value instanceof Float64Array)n.type="float32";else{let e=l1(t.value);n.type=n.normalized?e.replace("int","norm"):e}n.bytesPerElement=t.value.BYTES_PER_ELEMENT,n.stride=l3(n)}if(i.bounds=null,t.constant){let e=t.value;if(e=this._normalizeValue(e,[],0),this.settings.normalized&&(e=this.normalizeConstant(e)),!(!i.constant||!this._areValuesEqual(e,this.value)))return!1;i.externalBuffer=null,i.constant=!0,this.value=ArrayBuffer.isView(e)?e:new Float32Array(e)}else if(t.buffer)i.externalBuffer=t.buffer,i.constant=!1,this.value=t.value||null;else if(t.value){this._checkExternalBuffer(t);let e=t.value,r=e;i.externalBuffer=null,i.constant=!1,this.value=e,this._shouldSplitDoublePrecisionValue(r)&&(r=sq(r,n),e instanceof Float32Array&&(n.stride=2*n.size*Float32Array.BYTES_PER_ELEMENT));let{buffer:s}=this,o=l3(n),a=(n.vertexOffset||0)*o;if(this.settings.isIndexed){let e=this.settings.defaultType;r.constructor!==e&&(r=new e(r))}let l=r.byteLength+a+2*o;(!s||s.byteLength<l)&&(s=this._createBuffer(l)),s.write(r,a)}return this.setAccessor(n),!0}updateSubBuffer(e={}){this.state.bounds=null;let t=this.value,{startOffset:i=0,endOffset:n}=e,r=this._shouldSplitDoublePrecisionValue(t);this.buffer.write(r?sq(t,{size:this.size,startIndex:i,endIndex:n}):t.subarray(i,n),i*(r?8:t.BYTES_PER_ELEMENT)+this.byteOffset)}allocate(e,t=!1){let{state:i}=this,n=i.allocatedValue,r=sV.allocate(n,e+1,{size:this.size,type:this.settings.defaultType,copy:t});this.value=r;let s=this._shouldSplitDoublePrecisionValue(r),o=s&&r instanceof Float32Array?{...this.settings,stride:2*this.size*Float32Array.BYTES_PER_ELEMENT}:this.settings;this.setAccessor(o);let{byteOffset:a}=this,{buffer:l}=this,c=r.byteLength*(s&&r instanceof Float32Array?2:1);return(!l||l.byteLength<c+a)&&(l=this._createBuffer(c+a),t&&n&&l.write(this._shouldSplitDoublePrecisionValue(n)?sq(n,this):n,a)),i.allocatedValue=r,i.constant=!1,i.externalBuffer=null,!0}_shouldSplitDoublePrecisionValue(e){return!!(this.doublePrecision&&(e instanceof Float64Array||"webgpu"===this.device.type&&e instanceof Float32Array))}_checkExternalBuffer(e){let{value:t}=e;if(!ArrayBuffer.isView(t))throw Error(`Attribute ${this.id} value is not TypedArray`);let i=this.settings.defaultType,n=!1;if(this.doublePrecision&&(n=t.BYTES_PER_ELEMENT<4),n)throw Error(`Attribute ${this.id} does not support ${t.constructor.name}`);t instanceof i||!this.settings.normalized||"normalized"in e||tD.warn(`Attribute ${this.id} is normalized`)()}normalizeConstant(e){switch(this.settings.type){case"snorm8":return new Float32Array(e).map(e=>(e+128)/255*2-1);case"snorm16":return new Float32Array(e).map(e=>(e+32768)/65535*2-1);case"unorm8":return new Float32Array(e).map(e=>e/255);case"unorm16":return new Float32Array(e).map(e=>e/65535);default:return e}}_normalizeValue(e,t,i){let{defaultValue:n,size:r}=this.settings;if(Number.isFinite(e))return t[i]=e,t;if(!e){let e=r;for(;--e>=0;)t[i+e]=n[e];return t}switch(r){case 4:t[i+3]=Number.isFinite(e[3])?e[3]:n[3];case 3:t[i+2]=Number.isFinite(e[2])?e[2]:n[2];case 2:t[i+1]=Number.isFinite(e[1])?e[1]:n[1];case 1:t[i+0]=Number.isFinite(e[0])?e[0]:n[0];break;default:let s=r;for(;--s>=0;)t[i+s]=Number.isFinite(e[s])?e[s]:n[s]}return t}_areValuesEqual(e,t){if(!e||!t)return!1;let{size:i}=this;for(let n=0;n<i;n++)if(e[n]!==t[n])return!1;return!0}_createBuffer(e){this._buffer&&this._buffer.destroy();let{isIndexed:t,type:i}=this.settings,n="webgpu"!==this.device.type||t?(t?an.f.INDEX:an.f.VERTEX)|an.f.COPY_DST:an.f.VERTEX|an.f.STORAGE|an.f.COPY_DST|an.f.COPY_SRC;return this._buffer=this.device.createBuffer({...this._buffer?.props,id:this.id,usage:n,indexType:t?i:void 0,byteLength:e}),this._buffer}}let l5=[],l8=[];function l7(e,t=0,i=1/0){let n=l5,r={index:-1,data:e,target:[]};return e?"function"==typeof e[Symbol.iterator]?n=e:e.length>0&&(l8.length=e.length,n=l8):n=l5,(t>0||Number.isFinite(i))&&(n=(Array.isArray(n)?n:Array.from(n)).slice(t,i),r.index=t-1),{iterable:n,objectInfo:r}}function l9(e){return e&&e[Symbol.asyncIterator]}function ce(e,t){let{size:i,stride:n,offset:r,startIndices:s,nested:o}=t,a=e.BYTES_PER_ELEMENT,l=n?n/a:i,c=r?r/a:0,d=Math.floor((e.length-c)/l);return(t,{index:n,target:r})=>{let a;if(!s){let t=n*l+c;for(let n=0;n<i;n++)r[n]=e[t+n];return r}let h=s[n],u=s[n+1]||d;if(o){a=Array(u-h);for(let t=h;t<u;t++){let n=t*l+c;r=Array(i);for(let t=0;t<i;t++)r[t]=e[n+t];a[t-h]=r}}else if(l===i)a=e.subarray(h*i+c,u*i+c);else{a=new e.constructor((u-h)*i);let t=0;for(let n=h;n<u;n++){let r=n*l+c;for(let n=0;n<i;n++)a[t++]=e[r+n]}}return a}}let ct=[],ci=[[0,1/0]],cn={interpolation:{duration:0,easing:e=>e},spring:{stiffness:.05,damping:.5}};function cr(e,t){if(!e)return null;Number.isFinite(e)&&(e={type:"interpolation",duration:e});let i=e.type||"interpolation";return{...cn[i],...t,...e,type:i}}class cs extends l6{constructor(e,t){super(e,t,{startIndices:null,constantValue:null,lastExternalBuffer:null,binaryValue:null,binaryAccessor:null,needsUpdate:!0,needsRedraw:!1,layoutChanged:!1,updateRanges:ci}),this.constant=!1,this.settings.update=t.update||(t.accessor?this._autoUpdater:void 0),Object.seal(this.settings),Object.seal(this.state),this._validateAttributeUpdaters()}get startIndices(){return this.state.startIndices}set startIndices(e){this.state.startIndices=e}needsUpdate(){return this.state.needsUpdate}needsRedraw({clearChangedFlags:e=!1}={}){let t=this.state.needsRedraw;return this.state.needsRedraw=t&&!e,t}layoutChanged(){return this.state.layoutChanged}setAccessor(e){var t,i;(t=this.state).layoutChanged||(i=this.getAccessor(),t.layoutChanged=e.type!==i.type||e.size!==i.size||l3(e)!==l3(i)||(e.offset||0)!==(i.offset||0)),super.setAccessor(e)}getUpdateTriggers(){let{accessor:e}=this.settings;return[this.id].concat("function"!=typeof e&&e||[])}supportsTransition(){return!!this.settings.transition}getTransitionSetting(e){if(!e||!this.supportsTransition())return null;let{accessor:t}=this.settings,i=this.settings.transition;return cr(Array.isArray(t)?e[t.find(t=>e[t])]:e[t],i)}setNeedsUpdate(e=this.id,t){if(this.state.needsUpdate=this.state.needsUpdate||e,this.setNeedsRedraw(e),t){let{startRow:e=0,endRow:i=1/0}=t;this.state.updateRanges=function(e,t){if(e===ci||(t[0]<0&&(t[0]=0),t[0]>=t[1]))return e;let i=[],n=e.length,r=0;for(let s=0;s<n;s++){let n=e[s];n[1]<t[0]?(i.push(n),r=s+1):n[0]>t[1]?i.push(n):t=[Math.min(n[0],t[0]),Math.max(n[1],t[1])]}return i.splice(r,0,t),i}(this.state.updateRanges,[e,i])}else this.state.updateRanges=ci}clearNeedsUpdate(){this.state.needsUpdate=!1,this.state.updateRanges=ct}setNeedsRedraw(e=this.id){this.state.needsRedraw=this.state.needsRedraw||e}allocate(e){let{state:t,settings:i}=this;if(i.noAlloc)return!1;if(i.update){let i=this.isConstant;return super.allocate(e,t.updateRanges!==ci),t.layoutChanged||(t.layoutChanged=i&&"webgpu"===this.device.type),!0}return!1}updateBuffer({numInstances:e,data:t,props:i,context:n}){if(!this.needsUpdate())return!1;let{state:{updateRanges:r},settings:{update:s,noAlloc:o}}=this,a=!0;if(s){for(let[o,a]of r)s.call(n,this,{data:t,startRow:o,endRow:a,props:i,numInstances:e});if(this.value)if(this.constant||!this.buffer||this.buffer.byteLength<this.value.byteLength+this.byteOffset){if(this.constant){let e=this.value;this.value=null,this.setConstantValue(n,e)}else this.setData({value:this.value,constant:this.constant});this.constant=!1}else for(let[t,i]of r){let n=Number.isFinite(t)?this.getVertexOffset(t):0,r=Number.isFinite(i)?this.getVertexOffset(i):o||!Number.isFinite(e)?this.value.length:e*this.size;super.updateSubBuffer({startOffset:n,endOffset:r})}this._checkAttributeArray()}else a=!1;return this.clearNeedsUpdate(),this.setNeedsRedraw(),a}setConstantValue(e,t){var i;if(void 0===t||"function"==typeof t)return!1;let n=this.isConstant,r=this.settings.transform&&e?this.settings.transform.call(e,t):t,s=this.settings.defaultType;this.state.constantValue=this._normalizeValue(r,new s(this.size),0);let o=this.setData({constant:!0,value:r});if("webgpu"===this.device.type){let e=this.state.constantValue;this.doublePrecision&&(e instanceof Float32Array||e instanceof Float64Array)&&(e=sq(e,{size:this.size}),this.setAccessor({...this.getAccessor(),stride:2*this.size*Float32Array.BYTES_PER_ELEMENT}));let t=this._buffer;(!t||t.byteLength<e.byteLength)&&(t=this._createBuffer(e.byteLength)),t.write(e),(i=this.state).layoutChanged||(i.layoutChanged=!n),this.constant=!1}return o&&this.setNeedsRedraw(),this.clearNeedsUpdate(),!0}getConstantValue(){return this.isConstant?this.state.constantValue:null}setExternalBuffer(e){let{state:t}=this;return e?(this.clearNeedsUpdate(),t.lastExternalBuffer===e||(t.lastExternalBuffer=e,this.setNeedsRedraw(),this.setData(e),!0)):(t.lastExternalBuffer=null,!1)}setBinaryValue(e,t=null){let{state:i,settings:n}=this;if(!e)return i.binaryValue=null,i.binaryAccessor=null,!1;if(n.noAlloc)return!1;if(i.binaryValue===e)return this.clearNeedsUpdate(),!0;if(i.binaryValue=e,this.setNeedsRedraw(),n.transform||t!==this.startIndices){ArrayBuffer.isView(e)&&(e={value:e});let r=e;om(ArrayBuffer.isView(r.value),`invalid ${n.accessor}`);let s=!!r.size&&r.size!==this.size;return i.binaryAccessor=ce(r.value,{size:r.size||this.size,stride:r.stride,offset:r.offset,startIndices:t,nested:s}),!1}return this.clearNeedsUpdate(),this.setData(e),!0}getVertexOffset(e){let{startIndices:t}=this;return(t?e<t.length?t[e]:this.numInstances:e)*this.size}getValue(){let e=this.settings.shaderAttributes,t=super.getValue();if(!e)return t;for(let i in e)Object.assign(t,super.getValue(i,e[i]));return t}getBufferLayout(e){this.state.layoutChanged=!1;let t=this.settings.shaderAttributes,i=super._getBufferLayout(),{stepMode:n}=this.settings;if("dynamic"===n?i.stepMode=e?e.isInstanced?"instance":"vertex":"instance":i.stepMode=n??"vertex",!t)return i;for(let e in t){let n=super._getBufferLayout(e,t[e]);i.attributes.push(...n.attributes)}return i}_autoUpdater(e,{data:t,startRow:i,endRow:n,props:r,numInstances:s}){let{settings:o,state:a,value:l,size:c,startIndices:d}=e,{accessor:h,transform:u}=o,p=a.binaryAccessor||("function"==typeof h?h:r[h]);om("function"==typeof p,`accessor "${h}" is not a function`);let f=e.getVertexOffset(i),{iterable:g,objectInfo:m}=l7(t,i,n);for(let t of g){m.index++;let i=p(t,m);if(u&&(i=u.call(this,i)),d){let t=(m.index<d.length-1?d[m.index+1]:s)-d[m.index];if(i&&Array.isArray(i[0])){let t=f;for(let n of i)e._normalizeValue(n,l,t),t+=c}else i&&i.length>c?l.set(i,f):(e._normalizeValue(i,m.target,0),function({target:e,source:t,start:i=0,count:n=1}){let r=t.length,s=n*r,o=0;for(let n=i;o<r;o++)e[n++]=t[o];for(;o<s;)o<s-o?(e.copyWithin(i+o,i,i+o),o*=2):(e.copyWithin(i+o,i,i+s-o),o=s)}({target:l,source:m.target,start:f,count:t}));f+=t*c}else e._normalizeValue(i,l,f),f+=c}}_validateAttributeUpdaters(){let{settings:e}=this;if(!(e.noAlloc||"function"==typeof e.update))throw Error(`Attribute ${this.id} missing update or accessor`)}_checkAttributeArray(){let{value:e}=this,t=Math.min(4,this.size);if(e&&e.length>=t){let i=!0;switch(t){case 4:i=i&&Number.isFinite(e[3]);case 3:i=i&&Number.isFinite(e[2]);case 2:i=i&&Number.isFinite(e[1]);case 1:i=i&&Number.isFinite(e[0]);break;default:i=!1}if(!i)throw Error(`Illegal attribute generated for ${this.id}`)}}}var co=e.i(69237);function ca({elementWise:e,func:t,inputs:i,output:n,outputBuffer:r}){let s=Array.isArray(i)?i:Object.values(i);for(let e of s)if(!e.value)throw Error(`${e} does not have CPU value`);let o=n.length,a=n.size,l=new n.ValueType(o*a);for(let i=0;i<o;i++){let n=s.map(e=>cl(e,i));if(e)for(let e=0;e<a;e++)l[i*a+e]=t.apply(null,n.map(t=>t[e]));else t.call(null,l.subarray(i*a,i*a+a),...n)}let c=n.ValueType.BYTES_PER_ELEMENT,d=n.offset/c,h=n.stride/c,u=l;if(0!==d||h!==a){u=new n.ValueType(d+n.byteLength/c);for(let e=0;e<o;e++){let t=e*a,i=d+e*h,n=l.subarray(t,t+a);u.set(n,i),r.write(n,i*c)}}else r.write(l);return{success:!0,value:u}}function cl(e,t){let i=e.value,n=e.size,r=e.offset/e.ValueType.BYTES_PER_ELEMENT,s=e.stride/e.ValueType.BYTES_PER_ELEMENT,o=r+(e.isConstant?0:t)*s,a=i.slice(o,o+n);if(!e.normalized)return a;let l=new Float32Array(n);for(let t=0;t<n;t++)l[t]=function(e,t){switch(t){case"uint8":return e/255;case"uint16":return e/65535;case"uint32":return e/0xffffffff;case"sint8":return Math.max(e/127,-1);case"sint16":return Math.max(e/32767,-1);case"sint32":return Math.max(e/0x7fffffff,-1);case"float32":return e;default:throw Error(`Unsupported normalized source type ${t}`)}}(a[t],e.type);return l}let cc=async({inputs:e,output:t,target:i})=>{let{ids:n,sourceValues:r}=e,s=n.value,o=r.value;if(!s)throw Error(`${n} does not have CPU value`);if(!o)throw Error(`${r} does not have CPU value`);let a=new t.ValueType(t.length*t.size),l=Array(t.size).fill(0);for(let e=0;e<t.length;e++){var c,d;let i=Number(cl(n,e)[0]),s=(c=i,d=r.length,Number.isInteger(c)&&c>=0&&c<d)?cl(r,i):l;a.set(s,e*t.size)}return i.write(a),{success:!0,value:a}},cd=async({inputs:e,output:t,target:i})=>{let{segments:n,vertexCount:r}=e,s=n.value;if(!s)throw Error(`${n} does not have CPU value`);var o=s,a=n,l=r;if(a.length<1)throw Error("segmentedMap segments must contain at least one segment start");let c=0;for(let e=0;e<a.length;e++){let t=o[ch(a,e)];if(0===e&&0!==t)throw Error(`segmentedMap segments must start at 0, got ${t}`);if(e>0&&t<c)throw Error(`segmentedMap segments must be non-decreasing, got ${t} after ${c}`);c=t}if(c>l)throw Error(`segmentedMap last segment start must be <= vertexCount, got ${c} > ${l}`);let d=new t.ValueType(t.length*t.size),h=0;for(let e=0;e<r;e++){for(;h+1<n.length&&s[ch(n,h+1)]<=e;)h++;let i=s[ch(n,h)],r=e*t.size;d[r]=h,d[r+1]=e-i}return i.write(d),{success:!0,value:d}};function ch(e,t){return e.offset/e.ValueType.BYTES_PER_ELEMENT+t*(e.stride/e.ValueType.BYTES_PER_ELEMENT)}let cu=async({inputs:e,output:t,target:i})=>{let{condition:n,whenTrue:r,whenFalse:s}=e,o=new t.ValueType(t.length*t.size);for(let e=0;e<t.length;e++){let i=cl(n,e),a=cl(r,e),l=cl(s,e);for(let c=0;c<t.size;c++){let d=cp(i,n.size,c);o[e*t.size+c]=0!==d?cp(a,r.size,c):cp(l,s.size,c)}}return i.write(o),{success:!0,value:o}};function cp(e,t,i){return i<t?e[i]:1===t?e[0]:0}e.s(["arithmetic",0,({inputs:e,output:t,target:i})=>{for(let t of Object.values(e.namedInputs))if(!t.value)throw Error(`${t} does not have CPU value`);let n=new t.ValueType(t.length*t.size);for(let i=0;i<t.length;i++){let r=Object.fromEntries(Object.entries(e.namedInputs).map(([e,t])=>[e,cl(t,i)]));for(let s=0;s<t.size;s++)n[i*t.size+s]=function e(t,i,n){switch(t.kind){case"input":{let e=i[t.name];if(n<e.length)return e[n];return 1===e.length?e[0]:0}case"literal":if(Array.isArray(t.value))return t.value[n]??0;return t.value;case"call":{!function(e,t){let i=co.f[e].arity;if(t!==i)throw Error(`Arithmetic op '${e}' expects ${i} args, got ${t}`)}(t.op,t.args.length);let r=t.args.map(t=>e(t,i,n));switch(t.op){case"add":return r[0]+r[1];case"subtract":return r[0]-r[1];case"multiply":return r[0]*r[1];case"divide":return r[0]/r[1];case"pow":return Math.pow(r[0],r[1]);case"sqrt":return Math.sqrt(r[0]);case"abs":return Math.abs(r[0]);case"sin":return Math.sin(r[0]);case"cos":return Math.cos(r[0]);case"tan":return Math.tan(r[0]);case"exp":return Math.exp(r[0]);case"log":return Math.log(r[0]);default:{let e=t.op;throw Error(`Unsupported arithmetic op ${e}`)}}}default:throw Error(`Unsupported expression node ${t.kind}`)}}(e.expression,r,s)}return i.write(n),{success:!0,value:n}},"dot",0,({inputs:e,output:t,target:i})=>{let{x:n,y:r}=e,s=new t.ValueType(t.length);for(let e=0;e<t.length;e++){let t=cl(n,e),i=cl(r,e),o=0;for(let e=0;e<n.size;e++)o+=t[e]*i[e];s[e]=o}return i.write(s),{success:!0,value:s}},"equalAll",0,({inputs:e,output:t,target:i})=>{let{x:n,y:r}=e,s=new t.ValueType(t.length);for(let e=0;e<t.length;e++){let t=cl(n,e),i=cl(r,e),o=1;for(let e=0;e<n.size;e++)if(t[e]!==i[e]){o=0;break}s[e]=o}return i.write(s),{success:!0,value:s}},"extent",0,({inputs:e,output:t,target:i})=>{let{sourceValues:n}=e;if(!n.value)throw Error(`${n} does not have CPU value`);let r=new t.ValueType(t.length*t.size);if(0===n.length)return{success:!1,error:Error(`${n} is empty`)};for(let e=0;e<n.size;e++){let i=cl(n,0)[e],s=e*t.size,o=s+1;r[s]=i,r[o]=i;for(let t=1;t<n.length;t++){let i=cl(n,t)[e];i<r[s]&&(r[s]=i),i>r[o]&&(r[o]=i)}}return i.write(r),{success:!0,value:r}},"fround",0,({inputs:e,output:t,target:i})=>ca({func:(e,t)=>{let i=e.length/2,n=new Float64Array(t.buffer);for(let t=0;t<i;t++){let r=n[t];e[t]=Math.fround(r),e[t+i]=r-e[t]}return e},inputs:e,output:t,outputBuffer:i}),"gather",0,cc,"interleave",0,({inputs:e,output:t,target:i})=>ca({func:(e,...t)=>{let i=0;for(let n of t)e.set(n,i),i+=n.length},inputs:e,output:t,outputBuffer:i}),"length",0,({inputs:e,output:t,target:i})=>{let{x:n}=e,r=new t.ValueType(t.length);for(let e=0;e<t.length;e++){let t=cl(n,e),i=0;for(let e=0;e<n.size;e++)i+=t[e]*t[e];r[e]=Math.sqrt(i)}return i.write(r),{success:!0,value:r}},"segmentedMap",0,cd,"select",0,cu,"sequence",0,({inputs:e,output:t,target:i})=>{let n=new t.ValueType(t.length);for(let i=0;i<t.length;i++)n[i]=e.start+i*e.step;return i.write(n),{success:!0,value:n}},"swizzle",0,({inputs:e,output:t,target:i})=>{let{columns:n}=e;return ca({func:(e,t)=>{for(let i=0;i<n.length;i++)e[i]=t[n[i]]},inputs:{x:e.x},output:t,outputBuffer:i})}],58010);var cf=e.i(58010);let cg=new class{_modules={cpu:cf};add(e,t){let i=this._modules[e];if("function"==typeof t.then){let n=Promise.all([Promise.resolve(i||{}),t]).then(([e,t])=>({...e,...t}));return this._modules[e]=n,n.then(t=>{this._modules[e]=t}).catch(t=>{e0.f.error(`Failed to register ${e} backend: ${t}`)()}),n}if(i&&"function"==typeof i.then){let n=Promise.resolve(i).then(e=>({...e,...t})).then(t=>(this._modules[e]=t,t)).catch(t=>{throw e0.f.error(`Failed to register ${e} backend: ${t}`)(),t});return this._modules[e]=n,n}let n={...i||{},...t};return this._modules[e]=n,Promise.resolve(n)}async get(t,i){let n=this._modules[t];if(!n)if("webgl"===t)n=this.add("webgl",e.A(95499));else if("webgpu"===t)n=this.add("webgpu",e.A(96381));else throw Error(`${t} backend not registered`);let r=(await n)[i];if("function"!=typeof r)throw Error(`${t} backend does not implement ${i}`);return r}getSync(e,t){let i=this._modules[e];if(!i)throw Error(`${e} backend not registered`);if("function"==typeof i.then)throw Error(`${e} backend is not loaded yet`);let n=i[t];if("function"!=typeof n)throw Error(`${e} backend does not implement ${t}`);return n}clear(){this._modules={}}};var cm=e.i(98137),cv=e.i(97881),c_=e.i(32310);class cy{gpuDataEvaluators;format;length;id;_gpuVector;_ownsGPUDataEvaluators;_destroyed=!1;static fromGPUVector(e){if(e.bufferLayout)throw Error(`GPUVectorEvaluator.fromGPUVector() does not accept interleaved vector "${e.name}"`);if(0===e.data.length)throw Error(`GPUVectorEvaluator.fromGPUVector() requires GPUData for "${e.name}"`);return new cy({id:e.name,gpuDataEvaluators:e.data.map(t=>cv.y.fromGPUData(t,{id:e.name})),gpuVector:e,format:e.format})}static fromGPUDataEvaluators(e,t={}){return new cy({id:t.id,gpuDataEvaluators:e,format:t.format})}constructor({id:e,gpuDataEvaluators:t,gpuVector:i,format:n}){if(0===t.length)throw Error("GPUVectorEvaluator requires at least one GPUData evaluator");(function(e){let t=e[0];for(let i of e.slice(1))if(i.type!==t.type||i.size!==t.size||i.normalized!==t.normalized||i.format!==t.format)throw Error("GPUVectorEvaluator requires matching GPUData evaluator layouts")})(t),this.id=e,this.gpuDataEvaluators=t,this.format=n??t[0].format,this.length=t.reduce((e,t)=>e+t.length,0),this._gpuVector=i,this._ownsGPUDataEvaluators=!i}get evaluated(){return!!this._gpuVector}get gpuVector(){if(!this._gpuVector)throw Error(`${this} not evaluated`);return this._gpuVector}mapGPUData(e){return cy.fromGPUDataEvaluators(this.gpuDataEvaluators.map((t,i)=>e(t,i)),{id:this.id})}async evaluate(e,t={}){if(this._destroyed)throw Error(`GPUVectorEvaluator ${this} already destroyed`);if(this._gpuVector)return this._gpuVector;let i=await Promise.all(this.gpuDataEvaluators.map(i=>i.evaluate(e,t))),n=i[0],r=i.map(cx),s=t.format??this.format??n.format;return this._gpuVector=new c_.f({type:"data",name:t.name??this.id??"vector",format:s,data:r,stride:n.stride,byteStride:n.byteStride,rowByteLength:n.rowByteLength,bufferLayout:n.bufferLayout}),this._gpuVector}evaluateSync(e,t={}){if(this._destroyed)throw Error(`GPUVectorEvaluator ${this} already destroyed`);if(this._gpuVector)return this._gpuVector;let i=this.gpuDataEvaluators.map(i=>i.evaluateSync(e,t)),n=i[0],r=i.map(cx),s=t.format??this.format??n.format;return this._gpuVector=new c_.f({type:"data",name:t.name??this.id??"vector",format:s,data:r,stride:n.stride,byteStride:n.byteStride,rowByteLength:n.rowByteLength,bufferLayout:n.bufferLayout}),this._gpuVector}destroy(){if(this._ownsGPUDataEvaluators)for(let e of this.gpuDataEvaluators)e.destroy();this._gpuVector=void 0,this._destroyed=!0}toString(){return this.id??this.constructor.name}}function cx(e){let[t,...i]=e.data;if(!t||i.length>0)throw Error(`GPUVectorEvaluator requires one GPUData chunk for "${e.name}"`);return t}function cb(e){return e instanceof cv.y?[e.buffer]:e.gpuVector.data.map(e=>e.buffer instanceof cm.q?e.buffer.buffer:e.buffer)}class cw{inputs;dependencies;constructor(e){this.inputs=e,this.dependencies=Array.from(e instanceof Array?e:Object.values(e)).filter(e=>e instanceof cv.y)}async execute(e,t){return await this._resolveDependencies(e),await this._executeWithHandler(await cg.get(this._getHandlerRegistry(e),this.name),t)}executeSync(e,t){var i;this._resolveDependenciesSync(e);let n=this._executeWithHandler(cg.getSync(this._getHandlerRegistry(e),this.name),t);if(i=n,"function"==typeof i?.then)throw Error(`${this.name} returned a Promise in executeSync()`);return n}shouldExecuteOnCPU(){return this.output.length<=1&&Array.from(this.dependencies).every(e=>!!e.value)}_getHandlerRegistry(e){return this.shouldExecuteOnCPU()?"cpu":e.type}async _resolveDependencies(e){for(let t of this.dependencies)await t.evaluate(e);if("cpu"===this._getHandlerRegistry(e)||"null"===e.type)for(let e of this.dependencies)await e.ensureCPUValue()}_resolveDependenciesSync(e){for(let t of this.dependencies)t.evaluateSync(e);if("cpu"===this._getHandlerRegistry(e)||"null"===e.type)for(let e of this.dependencies)e.ensureCPUValueSync()}_executeWithHandler(e,t){return e({device:t.device,inputs:this.inputs,output:this.output,target:t})}}class cP extends cw{name="interleave";output;constructor(e){super(e);let{isConstant:t,type:i,length:n}=function(...e){let t=function(e){let t=0,i=0;for(let n of e){if("f"===n[0])return"float32";let e=n.endsWith("8")?8:n.endsWith("6")?16:32;"u"===n[0]?t=Math.max(t,e):i=Math.max(i,e)}return t&&!i?`uint${t}`:i&&t<32?`sint${Math.max(i,2*t)}`:"float32"}(e.map(e=>e.type));return"f"!==t[0]&&e.some(e=>e.normalized)&&(t="float32"),{isConstant:e.every(e=>e.isConstant),type:t,size:e.reduce((e,t)=>Math.max(e,t.size),0),length:e.reduce((e,t)=>Math.max(e,t.length),0)}}(...e);this.output=new cv.y({isConstant:t,type:i,size:e.reduce((e,t)=>e+t.size,0),length:n,source:this})}toString(){return`_${this.inputs.join("_")}_`}}var cC=e.i(19517);class cS{constructor(e,{id:t,isTransitionAttribute:i}){this.packedBuffers={},this.device=e,this.id=t,this.isTransitionAttribute=i,"webgpu"===this.device.type&&cg.add("webgpu",{interleave:cC.f})}hasGroups(e){return"webgpu"===this.device.type&&Object.values(e).some(e=>!!e.settings.bufferGroup)}finalize(){for(let e of Object.values(this.packedBuffers))e.packed.destroy();this.packedBuffers={}}getBufferLayouts(e,t){let i=this._getPackedGroups(e,t,{requireValues:!1,excludeAttributes:{}});return this._getBufferLayouts(e,i,t)}getBindings(e,t,i,n){let r=this._getPackedGroups(e,i,{requireValues:!0,excludeAttributes:n}),s={},o=new Set;for(let e of r.values()){let i=!this.packedBuffers[e.id]||e.attributes.some(e=>!!t[e.id]);for(let t of(s[e.id]=this._getPackedBuffer(e,i),e.attributes))o.add(t.id)}return{bufferLayouts:this._getBufferLayouts(e,r,i).filter(t=>!n[t.name]&&!e[t.name]?.settings.isIndexed),buffers:s,groupedAttributeIds:o}}_getPackedGroups(e,t,{requireValues:i,excludeAttributes:n}){let r=new Map;for(let t of Object.values(e)){let e=t.settings.bufferGroup;if(!e)continue;let i=r.get(e)||[];i.push(t),r.set(e,i)}let s=new Map;for(let[e,o]of r){let r=this._getPackedGroup(e,o,t,i,n);r&&s.set(e,r)}return s}_getPackedGroup(e,t,i,n,r){if(t.length<2)return null;let s=t.map(e=>e.getBufferLayout(i)),o=s[0].stepMode,a=Math.max(1,t[0].numInstances),l=n&&t.every(e=>e.isConstant);for(let e=0;e<t.length;e++){let i=t[e],l=i.getAccessor(),c=l.size*l.bytesPerElement;if(r[i.id]||i.settings.isIndexed||i.settings.noAlloc||i.doublePrecision||this.isTransitionAttribute(i.id)||s[e].stepMode!==o||i.numInstances!==t[0].numInstances||0!==(l.offset||0)||0!==(l.vertexOffset||0)||l3(l)!==c||n&&(i.isConstant?!i.getConstantValue()||i.getConstantValue().byteLength<c:!ArrayBuffer.isView(i.value)||i.value.byteLength<a*c))return null}let c={},d=[],h=0;for(let e=0;e<t.length;e++){let i=t[e];for(let t of(h=cE(h),c[i.id]=h,s[e].attributes||[]))d.push({...t,byteOffset:h+(t.byteOffset||0)});h+=l3(i.getAccessor())}return{id:e,attributes:t,byteStride:h=cE(h),byteOffsets:c,rowCount:a,layout:{name:e,byteStride:l?0:h,stepMode:o,attributes:d}}}_getBufferLayouts(e,t,i){let n=[],r=new Set,s=new Set;for(let e of t.values())for(let t of e.attributes)s.add(t.id);for(let o of Object.values(e)){let e=o.settings.bufferGroup,a=e&&t.get(e);a&&s.has(o.id)?r.has(a.id)||(n.push(a.layout),r.add(a.id)):n.push(o.getBufferLayout(i))}return n}_getPackedBuffer(e,t){let i=JSON.stringify({byteStride:e.layout.byteStride,attributes:e.layout.attributes}),n=this.packedBuffers[e.id];if(n&&n.layoutKey===i||(t=!0),t){n&&(n.packed.destroy(),delete this.packedBuffers[e.id]);let t=this._interleavePackedGroup(e);return this.packedBuffers[e.id]={packed:t,layoutKey:i},t.buffer}if(!n)throw Error(`Attribute buffer group ${e.id} has no packed buffer`);return n.packed.buffer}_interleavePackedGroup(e){let t=function(...e){if(0===e.length)throw Error("interleave() requires at least one input");return 1===e.length?(0,cv.e)(e[0]):new cP(e.map(cv.e)).output}(...e.attributes.map(t=>this._getInterleaveInput(e,t)));return!function(e,t){let i,n=(function e(t,i,n){var r;if((r=t)instanceof cv.y||r instanceof cy)return void i.add(t);if(!(!t||"object"!=typeof t||n.has(t))){let r;if(n.add(t),Array.isArray(t)){for(let r of t)e(r,i,n);return}if((r=Object.getPrototypeOf(t))===Object.prototype||null===r)for(let r of Object.values(t))e(r,i,n)}}(t,i=new Set,new Set),Array.from(i));for(let t of n)t.evaluateSync(e);var r=n;let s=new Set(r.flatMap(cb)),o=new Set;for(let e of r)!function e(t,i){if(t instanceof cy){for(let n of t.gpuDataEvaluators)e(n,i);return}let n=t.source;if(n){if(n instanceof cv.y){i.has(n)||(i.add(n),e(n,i));return}for(let t of n.dependencies)i.has(t)||(i.add(t),e(t,i))}}(e,o);for(let e of o)e.evaluated&&!s.has(e.buffer)&&e.destroy()}(this.device,t),t}_getInterleaveInput(e,t){let i=l3(t.getAccessor()),n=e.byteOffsets[t.id];if(cM(`${e.id}.${t.id} rowByteLength`,i),cM(`${e.id}.${t.id} groupByteOffset`,n),t.isConstant){let n=t.getConstantValue();if(!n)throw Error(`Attribute group ${e.id} is missing constant value ${t.id}`);return cM(`${e.id}.${t.id} constant byteOffset`,n.byteOffset),new cv.y({id:t.id,type:"uint32",size:i/4,isConstant:!0,value:new Uint32Array(n.buffer,n.byteOffset,i/Uint32Array.BYTES_PER_ELEMENT)})}let r=t.getBuffer(),s=t.byteOffset,o=t.getAccessor().stride||i;if(cM(`${e.id}.${t.id} byteOffset`,s),cM(`${e.id}.${t.id} stride`,o),!r)throw Error(`Attribute group ${e.id} cannot interleave missing buffer ${t.id}`);return new cv.y({id:t.id,type:"uint32",size:i/4,offset:s,stride:o,length:e.rowCount,buffer:r})}}function cE(e){return 4*Math.ceil(e/4)}function cM(e,t){if(t%4!=0)throw Error(`Attribute buffer groups require 32-bit alignment: ${e}=${t}`)}var cL=e.i(800);function ck(e,t=[],i=0){let n=Math.fround(e),r=e-n;return t[i]=n,t[i+1]=r,t}let cA=`\

layout(std140) uniform fp64arithmeticUniforms {
  uniform float ONE;
  uniform float SPLIT;
} fp64;

/*
About LUMA_FP64_CODE_ELIMINATION_WORKAROUND

The purpose of this workaround is to prevent shader compilers from
optimizing away necessary arithmetic operations by swapping their sequences
or transform the equation to some 'equivalent' form.

These helpers implement Dekker/Veltkamp-style error tracking. If the compiler
folds constants or reassociates the arithmetic, the high/low split can stop
tracking the rounding error correctly. That failure mode tends to look fine in
simple coordinate setup, but then breaks down inside iterative arithmetic such
as fp64 Mandelbrot loops.

The method is to multiply an artifical variable, ONE, which will be known to
the compiler to be 1 only at runtime. The whole expression is then represented
as a polynomial with respective to ONE. In the coefficients of all terms, only one a
and one b should appear

err = (a + b) * ONE^6 - a * ONE^5 - (a + b) * ONE^4 + a * ONE^3 - b - (a + b) * ONE^2 + a * ONE
*/

float prevent_fp64_optimization(float value) {
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  return value + fp64.ONE * 0.0;
#else
  return value;
#endif
}

// Divide float number to high and low floats to extend fraction bits
vec2 split(float a) {
  // Keep SPLIT as a runtime uniform so the compiler cannot fold the Dekker
  // split into a constant expression and reassociate the recovery steps.
  float split = prevent_fp64_optimization(fp64.SPLIT);
  float t = prevent_fp64_optimization(a * split);
  float temp = t - a;
  float a_hi = t - temp;
  float a_lo = a - a_hi;
  return vec2(a_hi, a_lo);
}

// Divide float number again when high float uses too many fraction bits
vec2 split2(vec2 a) {
  vec2 b = split(a.x);
  b.y += a.y;
  return b;
}

// Special sum operation when a > b
vec2 quickTwoSum(float a, float b) {
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float sum = (a + b) * fp64.ONE;
  float err = b - (sum - a) * fp64.ONE;
#else
  float sum = a + b;
  float err = b - (sum - a);
#endif
  return vec2(sum, err);
}

// General sum operation
vec2 twoSum(float a, float b) {
  float s = (a + b);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float v = (s * fp64.ONE - a) * fp64.ONE;
  float err = (a - (s - v) * fp64.ONE) * fp64.ONE * fp64.ONE * fp64.ONE + (b - v);
#else
  float v = s - a;
  float err = (a - (s - v)) + (b - v);
#endif
  return vec2(s, err);
}

vec2 twoSub(float a, float b) {
  float s = (a - b);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float v = (s * fp64.ONE - a) * fp64.ONE;
  float err = (a - (s - v) * fp64.ONE) * fp64.ONE * fp64.ONE * fp64.ONE - (b + v);
#else
  float v = s - a;
  float err = (a - (s - v)) - (b + v);
#endif
  return vec2(s, err);
}

vec2 twoSqr(float a) {
  float prod = a * a;
  vec2 a_fp64 = split(a);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float err = ((a_fp64.x * a_fp64.x - prod) * fp64.ONE + 2.0 * a_fp64.x *
    a_fp64.y * fp64.ONE * fp64.ONE) + a_fp64.y * a_fp64.y * fp64.ONE * fp64.ONE * fp64.ONE;
#else
  float err = ((a_fp64.x * a_fp64.x - prod) + 2.0 * a_fp64.x * a_fp64.y) + a_fp64.y * a_fp64.y;
#endif
  return vec2(prod, err);
}

vec2 twoProd(float a, float b) {
  float prod = a * b;
  vec2 a_fp64 = split(a);
  vec2 b_fp64 = split(b);
  // twoProd is especially sensitive because mul_fp64 and div_fp64 both depend
  // on the split terms and cross terms staying in the original evaluation
  // order. If the compiler folds or reassociates them, the low part tends to
  // collapse to zero or NaN on some drivers.
  float highProduct = prevent_fp64_optimization(a_fp64.x * b_fp64.x);
  float crossProduct1 = prevent_fp64_optimization(a_fp64.x * b_fp64.y);
  float crossProduct2 = prevent_fp64_optimization(a_fp64.y * b_fp64.x);
  float lowProduct = prevent_fp64_optimization(a_fp64.y * b_fp64.y);
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  float err1 = (highProduct - prod) * fp64.ONE;
  float err2 = crossProduct1 * fp64.ONE * fp64.ONE;
  float err3 = crossProduct2 * fp64.ONE * fp64.ONE * fp64.ONE;
  float err4 = lowProduct * fp64.ONE * fp64.ONE * fp64.ONE * fp64.ONE;
#else
  float err1 = highProduct - prod;
  float err2 = crossProduct1;
  float err3 = crossProduct2;
  float err4 = lowProduct;
#endif
  float err = ((err1 + err2) + err3) + err4;
  return vec2(prod, err);
}

vec2 sum_fp64(vec2 a, vec2 b) {
  vec2 s, t;
  s = twoSum(a.x, b.x);
  t = twoSum(a.y, b.y);
  s.y += t.x;
  s = quickTwoSum(s.x, s.y);
  s.y += t.y;
  s = quickTwoSum(s.x, s.y);
  return s;
}

vec2 sub_fp64(vec2 a, vec2 b) {
  vec2 s, t;
  s = twoSub(a.x, b.x);
  t = twoSub(a.y, b.y);
  s.y += t.x;
  s = quickTwoSum(s.x, s.y);
  s.y += t.y;
  s = quickTwoSum(s.x, s.y);
  return s;
}

vec2 mul_fp64(vec2 a, vec2 b) {
  vec2 prod = twoProd(a.x, b.x);
  // y component is for the error
  prod.y += a.x * b.y;
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  prod.y += a.y * b.x;
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  return prod;
}

vec2 div_fp64(vec2 a, vec2 b) {
  float xn = 1.0 / b.x;
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  vec2 yn = mul_fp64(a, vec2(xn, 0));
#else
  vec2 yn = a * xn;
#endif
  float diff = (sub_fp64(a, mul_fp64(b, yn))).x;
  vec2 prod = twoProd(xn, diff);
  return sum_fp64(yn, prod);
}

vec2 sqrt_fp64(vec2 a) {
  if (a.x == 0.0 && a.y == 0.0) return vec2(0.0, 0.0);
  if (a.x < 0.0) return vec2(0.0 / 0.0, 0.0 / 0.0);

  float x = 1.0 / sqrt(a.x);
  float yn = a.x * x;
#if defined(LUMA_FP64_CODE_ELIMINATION_WORKAROUND)
  vec2 yn_sqr = twoSqr(yn) * fp64.ONE;
#else
  vec2 yn_sqr = twoSqr(yn);
#endif
  float diff = sub_fp64(a, yn_sqr).x;
  vec2 prod = twoProd(x * 0.5, diff);
#if defined(LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND)
  return sum_fp64(split(yn), prod);
#else
  return sum_fp64(vec2(yn, 0.0), prod);
#endif
}
`,cj=`\
struct Fp64F32Bits {
  sign: u32,
  baseExponent: i32,
  significand: u32,
  isZero: bool,
  isInf: bool,
  isNan: bool,
};

// Decode an f32 as (-1)^sign * significand * 2^baseExponent.
fn fp64_decode_f32_bits(bits: u32) -> Fp64F32Bits {
  let sign = bits >> 31u;
  let exponentBits = (bits >> 23u) & 0xffu;
  let fraction = bits & 0x7fffffu;

  if (exponentBits == 0xffu) {
    return Fp64F32Bits(sign, 0, 0u, false, fraction == 0u, fraction != 0u);
  }
  if (exponentBits == 0u) {
    return Fp64F32Bits(sign, -149, fraction, fraction == 0u, false, false);
  }
  return Fp64F32Bits(sign, i32(exponentBits) - 150, 0x800000u | fraction, false, false, false);
}

fn fp64_f32_magnitude_compare(aBits: u32, bBits: u32) -> i32 {
  let aMagnitude = aBits & 0x7fffffffu;
  let bMagnitude = bBits & 0x7fffffffu;
  if (aMagnitude == bMagnitude) {
    return 0;
  }
  return select(-1, 1, aMagnitude > bMagnitude);
}

fn fp64_make_residual_f32_bits(
  exactSign: u32,
  exactMagnitude: vec2u,
  exactBaseExponent: i32,
  highBits: u32
) -> u32 {
  if (fp64_u64_is_zero(exactMagnitude)) {
    return 0u;
  }

  let high = fp64_decode_f32_bits(highBits);
  if (high.isInf || high.isNan) {
    return exactSign << 31u;
  }
  if (high.isZero) {
    return fp64_make_f32_bits_from_u64(exactSign, exactMagnitude, exactBaseExponent);
  }

  let commonBaseExponent = min(exactBaseExponent, high.baseExponent);
  let exactShift = exactBaseExponent - commonBaseExponent;
  let highShift = high.baseExponent - commonBaseExponent;

  // A normal two-sum/two-product residual never needs a shift this large.
  // This guard gives deterministic underflow behavior outside that contract.
  if (exactShift >= 64 || highShift >= 64) {
    return exactSign << 31u;
  }

  let exactAligned = fp64_u64_shift_left(exactMagnitude, u32(exactShift));
  let highAligned = fp64_u64_shift_left(vec2u(0u, high.significand), u32(highShift));
  let comparison = fp64_u64_compare(exactAligned, highAligned);
  if (comparison == 0) {
    return 0u;
  }

  var residualSign = exactSign;
  var residualMagnitude: vec2u;
  if (comparison > 0) {
    residualMagnitude = fp64_u64_sub(exactAligned, highAligned);
  } else {
    residualSign = exactSign ^ 1u;
    residualMagnitude = fp64_u64_sub(highAligned, exactAligned);
  }
  return fp64_make_f32_bits_from_u64(
    residualSign,
    residualMagnitude,
    commonBaseExponent
  );
}

fn fp64_split_accumulator_bits(
  sign: u32,
  magnitude: vec2u,
  baseExponent: i32
) -> vec2u {
  let highBits = fp64_make_f32_bits_from_u64(sign, magnitude, baseExponent);
  let lowBits = fp64_make_residual_f32_bits(sign, magnitude, baseExponent, highBits);
  return vec2u(highBits, lowBits);
}

fn fp64_two_sum_integer_bits(aBits: u32, bBits: u32) -> vec2u {
  let a = fp64_decode_f32_bits(aBits);
  let b = fp64_decode_f32_bits(bBits);

  if (a.isNan || b.isNan) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf || b.isInf) {
    if (a.isInf && b.isInf && a.sign != b.sign) {
      return vec2u(0x7fc00000u, 0u);
    }
    return select(vec2u(bBits, 0u), vec2u(aBits, 0u), a.isInf);
  }
  if (a.isZero && b.isZero) {
    return vec2u((a.sign & b.sign) << 31u, 0u);
  }
  if (a.isZero) {
    return vec2u(bBits, 0u);
  }
  if (b.isZero) {
    return vec2u(aBits, 0u);
  }

  let exponentDifference = select(
    b.baseExponent - a.baseExponent,
    a.baseExponent - b.baseExponent,
    a.baseExponent >= b.baseExponent
  );

  // Beyond half an ulp, rounding cannot change the larger operand. Returning
  // the smaller operand intact also avoids an unbounded integer alignment.
  // At a power-of-two boundary the spacing below the larger operand is half
  // the spacing above it, so an opposite-sign gap-25 operand can still change
  // the rounded high limb. Gap 26 is the first universally safe early-out.
  if (exponentDifference > 25) {
    if (fp64_f32_magnitude_compare(aBits, bBits) >= 0) {
      return vec2u(aBits, bBits);
    }
    return vec2u(bBits, aBits);
  }

  let commonBaseExponent = min(a.baseExponent, b.baseExponent);
  let aMagnitude = fp64_u64_shift_left(
    vec2u(0u, a.significand),
    u32(a.baseExponent - commonBaseExponent)
  );
  let bMagnitude = fp64_u64_shift_left(
    vec2u(0u, b.significand),
    u32(b.baseExponent - commonBaseExponent)
  );

  var resultSign = a.sign;
  var resultMagnitude: vec2u;
  if (a.sign == b.sign) {
    resultMagnitude = fp64_u64_add(aMagnitude, bMagnitude);
  } else {
    let comparison = fp64_u64_compare(aMagnitude, bMagnitude);
    if (comparison == 0) {
      return vec2u(0u, 0u);
    }
    if (comparison > 0) {
      resultMagnitude = fp64_u64_sub(aMagnitude, bMagnitude);
    } else {
      resultSign = b.sign;
      resultMagnitude = fp64_u64_sub(bMagnitude, aMagnitude);
    }
  }

  return fp64_split_accumulator_bits(resultSign, resultMagnitude, commonBaseExponent);
}

fn fp64_two_sum_integer(a: f32, b: f32) -> vec2f {
  let resultBits = fp64_two_sum_integer_bits(bitcast<u32>(a), bitcast<u32>(b));
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

fn fp64_multiply_significands(a: u32, b: u32) -> vec2u {
  let aLow = a & 0xffffu;
  let aHigh = a >> 16u;
  let bLow = b & 0xffffu;
  let bHigh = b >> 16u;
  let lowProduct = aLow * bLow;
  let crossProduct = aLow * bHigh + aHigh * bLow;
  let highProduct = aHigh * bHigh;

  var result = vec2u(0u, lowProduct);
  result = fp64_u64_add(
    result,
    fp64_u64_shift_left(vec2u(0u, crossProduct), 16u)
  );
  result = fp64_u64_add(result, vec2u(highProduct, 0u));
  return result;
}

fn fp64_two_prod_integer_bits(aBits: u32, bBits: u32) -> vec2u {
  let a = fp64_decode_f32_bits(aBits);
  let b = fp64_decode_f32_bits(bBits);
  let resultSign = a.sign ^ b.sign;

  if (a.isNan || b.isNan || ((a.isZero || b.isZero) && (a.isInf || b.isInf))) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf || b.isInf) {
    return vec2u((resultSign << 31u) | 0x7f800000u, resultSign << 31u);
  }
  if (a.isZero || b.isZero) {
    return vec2u(resultSign << 31u, resultSign << 31u);
  }

  let magnitude = fp64_multiply_significands(a.significand, b.significand);
  return fp64_split_accumulator_bits(
    resultSign,
    magnitude,
    a.baseExponent + b.baseExponent
  );
}

fn fp64_two_prod_integer(a: f32, b: f32) -> vec2f {
  let resultBits = fp64_two_prod_integer_bits(bitcast<u32>(a), bitcast<u32>(b));
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

fn fp64_round_add_integer(a: f32, b: f32) -> f32 {
  return fp64_two_sum_integer(a, b).x;
}

fn fp64_round_mul_integer(a: f32, b: f32) -> f32 {
  return fp64_two_prod_integer(a, b).x;
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_f32_finite_exponent(value: Fp64F32Bits) -> i32 {
  let mostSignificantBit = 31u - countLeadingZeros(value.significand);
  return value.baseExponent + i32(mostSignificantBit);
}

fn fp64_scale_f32_integer(value: f32, exponent: i32) -> f32 {
  let decoded = fp64_decode_f32_bits(bitcast<u32>(value));
  if (decoded.isZero || decoded.isInf || decoded.isNan) {
    return value;
  }
  let resultBits = fp64_make_f32_bits_from_u64(
    decoded.sign,
    vec2u(0u, decoded.significand),
    decoded.baseExponent + exponent
  );
  return bitcast<f32>(resultBits);
}

// Divide normalized significands so the hardware operation cannot overflow,
// underflow, or flush a subnormal result. Reapply the exponent with integer
// packing, which also produces subnormal correction limbs without relying on
// floating-point arithmetic to preserve them.
fn fp64_divide_f32_integer(aValue: f32, bValue: f32) -> f32 {
  let a = fp64_decode_f32_bits(bitcast<u32>(aValue));
  let b = fp64_decode_f32_bits(bitcast<u32>(bValue));
  if (a.isZero || b.isZero || a.isInf || b.isInf || a.isNan || b.isNan) {
    return aValue / bValue;
  }

  let aMostSignificantBit = 31u - countLeadingZeros(a.significand);
  let bMostSignificantBit = 31u - countLeadingZeros(b.significand);
  let normalizedABits = fp64_make_f32_bits_from_u64(
    a.sign,
    vec2u(0u, a.significand),
    -i32(aMostSignificantBit)
  );
  let normalizedBBits = fp64_make_f32_bits_from_u64(
    b.sign,
    vec2u(0u, b.significand),
    -i32(bMostSignificantBit)
  );
  let normalizedQuotient = bitcast<f32>(normalizedABits) / bitcast<f32>(normalizedBBits);
  let quotient = fp64_decode_f32_bits(bitcast<u32>(normalizedQuotient));
  let exponentShift =
    a.baseExponent + i32(aMostSignificantBit) -
    b.baseExponent - i32(bMostSignificantBit);
  let quotientBits = fp64_make_f32_bits_from_u64(
    quotient.sign,
    vec2u(0u, quotient.significand),
    quotient.baseExponent + exponentShift
  );
  return bitcast<f32>(quotientBits);
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn split(a: f32) -> vec2f {
  let aBits = bitcast<u32>(a);
  let decoded = fp64_decode_f32_bits(aBits);
  if (decoded.isZero || decoded.isInf || decoded.isNan) {
    return vec2f(a, 0.0);
  }

  var roundedHigh = decoded.significand >> 12u;
  let remainder = decoded.significand & 0xfffu;
  if (remainder > 0x800u || (remainder == 0x800u && (roundedHigh & 1u) == 1u)) {
    roundedHigh = roundedHigh + 1u;
  }
  var highMagnitude = vec2u(0u, roundedHigh << 12u);
  var highBits = fp64_make_f32_bits_from_u64(
    decoded.sign,
    highMagnitude,
    decoded.baseExponent
  );
  // Rounding the high limb of a maximum-exponent value can overflow even
  // though the original value is finite. Truncate only in that boundary case
  // so split remains an exact finite decomposition.
  if (fp64_decode_f32_bits(highBits).isInf) {
    roundedHigh = decoded.significand >> 12u;
    highMagnitude = vec2u(0u, roundedHigh << 12u);
    highBits = fp64_make_f32_bits_from_u64(
      decoded.sign,
      highMagnitude,
      decoded.baseExponent
    );
  }
  let lowBits = fp64_make_residual_f32_bits(
    decoded.sign,
    vec2u(0u, decoded.significand),
    decoded.baseExponent,
    highBits
  );
  return vec2f(bitcast<f32>(highBits), bitcast<f32>(lowBits));
}

fn split2(a: vec2f) -> vec2f {
  var result = split(a.x);
  result.y = fp64_round_add_integer(result.y, a.y);
  return result;
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn quickTwoSum(a: f32, b: f32) -> vec2f {
  return fp64_two_sum_integer(a, b);
}
#endif

fn twoSum(a: f32, b: f32) -> vec2f {
  return fp64_two_sum_integer(a, b);
}

fn twoSub(a: f32, b: f32) -> vec2f {
  let bBits = bitcast<u32>(b) ^ 0x80000000u;
  let resultBits = fp64_two_sum_integer_bits(bitcast<u32>(a), bBits);
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn twoSqr(a: f32) -> vec2f {
  return fp64_two_prod_integer(a, a);
}

fn twoProd(a: f32, b: f32) -> vec2f {
  return fp64_two_prod_integer(a, b);
}
#endif

fn sum_fp64(a: vec2f, b: vec2f) -> vec2f {
  var sum = fp64_two_sum_integer(a.x, b.x);
  let lowSum = fp64_two_sum_integer(a.y, b.y);
  sum.y = fp64_round_add_integer(sum.y, lowSum.x);
  sum = fp64_two_sum_integer(sum.x, sum.y);
  sum.y = fp64_round_add_integer(sum.y, lowSum.y);
  return fp64_two_sum_integer(sum.x, sum.y);
}

fn sub_fp64(a: vec2f, b: vec2f) -> vec2f {
  let negatedB = vec2f(
    bitcast<f32>(bitcast<u32>(b.x) ^ 0x80000000u),
    bitcast<f32>(bitcast<u32>(b.y) ^ 0x80000000u)
  );
  return sum_fp64(a, negatedB);
}

fn mul_fp64(a: vec2f, b: vec2f) -> vec2f {
  var product = fp64_two_prod_integer(a.x, b.x);
  let crossProduct1 = fp64_round_mul_integer(a.x, b.y);
  product.y = fp64_round_add_integer(product.y, crossProduct1);
  product = fp64_two_sum_integer(product.x, product.y);
  let crossProduct2 = fp64_round_mul_integer(a.y, b.x);
  product.y = fp64_round_add_integer(product.y, crossProduct2);
  return fp64_two_sum_integer(product.x, product.y);
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_scale_fp64_integer(value: vec2f, exponent: i32) -> vec2f {
  let high = fp64_scale_f32_integer(value.x, exponent);
  let low = fp64_scale_f32_integer(value.y, exponent);
  return sum_fp64(vec2f(high, 0.0), vec2f(low, 0.0));
}

fn fp64_div_fp64_normalized(a: vec2f, b: vec2f) -> vec2f {
  let quotientHigh = fp64_divide_f32_integer(a.x, b.x);
  var quotient = vec2f(quotientHigh, 0.0);

  let remainder = sub_fp64(a, mul_fp64(b, quotient));
  let quotientLow = fp64_divide_f32_integer(remainder.x, b.x);
  quotient = sum_fp64(quotient, vec2f(quotientLow, 0.0));

  let secondRemainder = sub_fp64(a, mul_fp64(b, quotient));
  let correction = fp64_divide_f32_integer(secondRemainder.x, b.x);
  return sum_fp64(quotient, vec2f(correction, 0.0));
}

fn div_fp64(a: vec2f, b: vec2f) -> vec2f {
  let decodedA = fp64_decode_f32_bits(bitcast<u32>(a.x));
  let decodedB = fp64_decode_f32_bits(bitcast<u32>(b.x));
  if (
    decodedA.isZero || decodedB.isZero ||
    decodedA.isInf || decodedB.isInf ||
    decodedA.isNan || decodedB.isNan
  ) {
    return fp64_div_fp64_normalized(a, b);
  }

  let exponentA = fp64_f32_finite_exponent(decodedA);
  let exponentB = fp64_f32_finite_exponent(decodedB);
  // Correct the quotient near unity so b * q and the remainder stay clear of
  // both f32 underflow and overflow. The exponent difference is applied once.
  let normalizedA = fp64_scale_fp64_integer(a, -exponentA);
  let normalizedB = fp64_scale_fp64_integer(b, -exponentB);
  let normalizedQuotient = fp64_div_fp64_normalized(normalizedA, normalizedB);
  return fp64_scale_fp64_integer(normalizedQuotient, exponentA - exponentB);
}

fn fp64_sqrt_fp64_normalized(a: vec2f) -> vec2f {
  let estimate = sqrt(a.x);
  let difference = sub_fp64(a, fp64_two_prod_integer(estimate, estimate)).x;
  let denominator = fp64_round_add_integer(estimate, estimate);
  let correction = fp64_divide_f32_integer(difference, denominator);
  return sum_fp64(vec2f(estimate, 0.0), vec2f(correction, 0.0));
}

fn sqrt_fp64(a: vec2f) -> vec2f {
  let decoded = fp64_decode_f32_bits(bitcast<u32>(a.x));
  let decodedLow = fp64_decode_f32_bits(bitcast<u32>(a.y));
  if (decoded.isZero && decodedLow.isZero) {
    return vec2f(0.0, 0.0);
  }
  if (decoded.sign == 1u) {
    let nanValue = fp64_nan(a.x);
    return vec2f(nanValue, nanValue);
  }

  if (decoded.isInf || decoded.isNan) {
    return fp64_sqrt_fp64_normalized(a);
  }
  let exponent = fp64_f32_finite_exponent(decoded);
  // An even scale lets the final square-root rescale use an integer exponent.
  let evenExponent = exponent - (exponent & 1);
  let normalizedA = fp64_scale_fp64_integer(a, -evenExponent);
  let normalizedRoot = fp64_sqrt_fp64_normalized(normalizedA);
  return fp64_scale_fp64_integer(normalizedRoot, evenExponent / 2);
}
#endif
`,cT={name:"fp64arithmetic",source:`\
struct Fp64ArithmeticUniforms {
  ONE: f32,
  SPLIT: f32,
};

@group(0) @binding(auto) var<uniform> fp64arithmetic : Fp64ArithmeticUniforms;

#ifndef LUMA_FP64_F32_INPUT_ONLY
struct Fp64Bits {
  sign: u32,
  exponent: i32,
  significand: vec2u,
  isZero: bool,
  isInf: bool,
  isNan: bool,
};
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_nan(seed: f32) -> f32 {
  let nanBits = 0x7fc00000u | select(0u, 1u, seed < 0.0);
  return bitcast<f32>(nanBits);
}
#endif

fn fp64_u64_is_zero(value: vec2u) -> bool {
  return value.x == 0u && value.y == 0u;
}

fn fp64_u64_compare(a: vec2u, b: vec2u) -> i32 {
  if (a.x != b.x) {
    return select(-1, 1, a.x > b.x);
  }
  if (a.y != b.y) {
    return select(-1, 1, a.y > b.y);
  }
  return 0;
}

fn fp64_u64_add(a: vec2u, b: vec2u) -> vec2u {
  let low = a.y + b.y;
  let carry = select(0u, 1u, low < a.y);
  return vec2u(a.x + b.x + carry, low);
}

fn fp64_u64_sub(a: vec2u, b: vec2u) -> vec2u {
  let borrow = select(0u, 1u, a.y < b.y);
  return vec2u(a.x - b.x - borrow, a.y - b.y);
}

fn fp64_u64_shift_left(value: vec2u, shift: u32) -> vec2u {
  if (shift == 0u) {
    return value;
  }
  if (shift < 32u) {
    return vec2u((value.x << shift) | (value.y >> (32u - shift)), value.y << shift);
  }
  if (shift == 32u) {
    return vec2u(value.y, 0u);
  }
  if (shift < 64u) {
    return vec2u(value.y << (shift - 32u), 0u);
  }
  return vec2u(0u);
}

fn fp64_u64_shift_right(value: vec2u, shift: u32) -> vec2u {
  if (shift == 0u) {
    return value;
  }
  if (shift < 32u) {
    return vec2u(value.x >> shift, (value.y >> shift) | (value.x << (32u - shift)));
  }
  if (shift == 32u) {
    return vec2u(0u, value.x);
  }
  if (shift < 64u) {
    return vec2u(0u, value.x >> (shift - 32u));
  }
  return vec2u(0u);
}

fn fp64_u64_get_bit(value: vec2u, bitIndex: u32) -> bool {
  if (bitIndex >= 64u) {
    return false;
  }
  if (bitIndex >= 32u) {
    return ((value.x >> (bitIndex - 32u)) & 1u) != 0u;
  }
  return ((value.y >> bitIndex) & 1u) != 0u;
}

fn fp64_u64_has_bits_below(value: vec2u, bitCount: u32) -> bool {
  if (bitCount == 0u) {
    return false;
  }
  if (bitCount >= 64u) {
    return !fp64_u64_is_zero(value);
  }
  if (bitCount > 32u) {
    let highBitCount = bitCount - 32u;
    let highMask = (1u << highBitCount) - 1u;
    return value.y != 0u || (value.x & highMask) != 0u;
  }
  if (bitCount == 32u) {
    return value.y != 0u;
  }
  let lowMask = (1u << bitCount) - 1u;
  return (value.y & lowMask) != 0u;
}

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_u64_shift_right_sticky(value: vec2u, shift: u32) -> vec2u {
  var shifted = fp64_u64_shift_right(value, shift);
  if (fp64_u64_has_bits_below(value, shift)) {
    shifted.y = shifted.y | 1u;
  }
  return shifted;
}
#endif

fn fp64_u64_count_leading_zeros(value: vec2u) -> u32 {
  if (value.x != 0u) {
    return countLeadingZeros(value.x);
  }
  return 32u + countLeadingZeros(value.y);
}

fn fp64_round_shift_right_to_u32(value: vec2u, shift: u32) -> u32 {
  if (shift == 0u) {
    return value.y;
  }

  let truncated = fp64_u64_shift_right(value, shift);
  var rounded = truncated.y;
  let guard = fp64_u64_get_bit(value, shift - 1u);
  let hasTrailingBits = fp64_u64_has_bits_below(value, shift - 1u);
  if (guard && (hasTrailingBits || (rounded & 1u) == 1u)) {
    rounded = rounded + 1u;
  }
  return rounded;
}

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_round_shift_right(value: vec2u, shift: u32) -> vec2u {
  if (shift == 0u) {
    return value;
  }

  var rounded = fp64_u64_shift_right(value, shift);
  let guard = fp64_u64_get_bit(value, shift - 1u);
  let hasTrailingBits = fp64_u64_has_bits_below(value, shift - 1u);
  if (guard && (hasTrailingBits || (rounded.y & 1u) == 1u)) {
    rounded = fp64_u64_add(rounded, vec2u(0u, 1u));
  }
  return rounded;
}
#endif

fn fp64_make_f32_bits_from_u64(sign: u32, significand: vec2u, baseExponent: i32) -> u32 {
  if (fp64_u64_is_zero(significand)) {
    return sign << 31u;
  }

  let leadingZeros = fp64_u64_count_leading_zeros(significand);
  let mostSignificantBit = 63u - leadingZeros;
  var exponent = baseExponent + i32(mostSignificantBit);

  if (exponent > 127) {
    return (sign << 31u) | 0x7f800000u;
  }

  if (exponent >= -126) {
    let shift = i32(mostSignificantBit) - 23;
    var significand24: u32;
    if (shift > 0) {
      significand24 = fp64_round_shift_right_to_u32(significand, u32(shift));
    } else {
      significand24 = fp64_u64_shift_left(significand, u32(-shift)).y;
    }

    if (significand24 >= 0x1000000u) {
      significand24 = significand24 >> 1u;
      exponent = exponent + 1;
      if (exponent > 127) {
        return (sign << 31u) | 0x7f800000u;
      }
    }

    return (sign << 31u) | (u32(exponent + 127) << 23u) | (significand24 & 0x7fffffu);
  }

  let scaleExponent = baseExponent + 149;
  var mantissa: u32;
  if (scaleExponent >= 0) {
    mantissa = fp64_u64_shift_left(significand, u32(scaleExponent)).y;
  } else {
    mantissa = fp64_round_shift_right_to_u32(significand, u32(-scaleExponent));
  }

  if (mantissa >= 0x800000u) {
    return (sign << 31u) | 0x00800000u;
  }
  return (sign << 31u) | mantissa;
}

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_decode_bits(bits: vec2u) -> Fp64Bits {
  let sign = bits.x >> 31u;
  let exponentBits = (bits.x >> 20u) & 0x7ffu;
  let fractionHigh = bits.x & 0xfffffu;
  let fractionLow = bits.y;
  let fraction = vec2u(fractionHigh, fractionLow);

  if (exponentBits == 0x7ffu) {
    let isInf = fp64_u64_is_zero(fraction);
    return Fp64Bits(sign, 0, vec2u(0u), false, isInf, !isInf);
  }

  if (exponentBits == 0u) {
    let isZero = fp64_u64_is_zero(fraction);
    return Fp64Bits(sign, -1022, fraction, isZero, false, false);
  }

  return Fp64Bits(sign, i32(exponentBits) - 1023, vec2u((1u << 20u) | fractionHigh, fractionLow), false, false, false);
}

fn fp64_finite_magnitude_compare(a: Fp64Bits, b: Fp64Bits) -> i32 {
  if (a.exponent != b.exponent) {
    return select(-1, 1, a.exponent > b.exponent);
  }
  return fp64_u64_compare(a.significand, b.significand);
}
#endif

#ifndef LUMA_FP64_F32_INPUT_ONLY
struct Fp64RawF32Bits {
  sign: u32,
  baseExponent: i32,
  significand: u32,
  isZero: bool,
  isInf: bool,
  isNan: bool,
};

// Decode an f32 as (-1)^sign * significand * 2^baseExponent. This shared
// integer representation lets normalization remain independent of the
// selected double-single arithmetic implementation.
fn fp64_decode_raw_f32_bits(bits: u32) -> Fp64RawF32Bits {
  let sign = bits >> 31u;
  let exponentBits = (bits >> 23u) & 0xffu;
  let fraction = bits & 0x7fffffu;

  if (exponentBits == 0xffu) {
    return Fp64RawF32Bits(sign, 0, 0u, false, fraction == 0u, fraction != 0u);
  }
  if (exponentBits == 0u) {
    return Fp64RawF32Bits(sign, -149, fraction, fraction == 0u, false, false);
  }
  return Fp64RawF32Bits(
    sign,
    i32(exponentBits) - 150,
    0x800000u | fraction,
    false,
    false,
    false
  );
}

fn fp64_raw_f32_magnitude_compare(aBits: u32, bBits: u32) -> i32 {
  let aMagnitude = aBits & 0x7fffffffu;
  let bMagnitude = bBits & 0x7fffffffu;
  if (aMagnitude == bMagnitude) {
    return 0;
  }
  return select(-1, 1, aMagnitude > bMagnitude);
}

fn fp64_make_raw_residual_f32_bits(
  exactSign: u32,
  exactMagnitude: vec2u,
  exactBaseExponent: i32,
  highBits: u32
) -> u32 {
  if (fp64_u64_is_zero(exactMagnitude)) {
    return 0u;
  }

  let high = fp64_decode_raw_f32_bits(highBits);
  if (high.isInf || high.isNan) {
    return 0u;
  }
  if (high.isZero) {
    return fp64_make_f32_bits_from_u64(exactSign, exactMagnitude, exactBaseExponent);
  }

  let commonBaseExponent = min(exactBaseExponent, high.baseExponent);
  let exactShift = exactBaseExponent - commonBaseExponent;
  let highShift = high.baseExponent - commonBaseExponent;
  if (exactShift >= 64 || highShift >= 64) {
    return 0u;
  }

  let exactAligned = fp64_u64_shift_left(exactMagnitude, u32(exactShift));
  let highAligned = fp64_u64_shift_left(vec2u(0u, high.significand), u32(highShift));
  let comparison = fp64_u64_compare(exactAligned, highAligned);
  if (comparison == 0) {
    return 0u;
  }

  var residualSign = exactSign;
  var residualMagnitude: vec2u;
  if (comparison > 0) {
    residualMagnitude = fp64_u64_sub(exactAligned, highAligned);
  } else {
    residualSign = exactSign ^ 1u;
    residualMagnitude = fp64_u64_sub(highAligned, exactAligned);
  }
  return fp64_make_f32_bits_from_u64(
    residualSign,
    residualMagnitude,
    commonBaseExponent
  );
}

fn fp64_split_raw_accumulator_bits(
  sign: u32,
  magnitude: vec2u,
  baseExponent: i32
) -> vec2u {
  if (fp64_u64_is_zero(magnitude)) {
    return vec2u(0u);
  }
  let highBits = fp64_make_f32_bits_from_u64(sign, magnitude, baseExponent);
  let rawLowBits = fp64_make_raw_residual_f32_bits(sign, magnitude, baseExponent, highBits);
  let lowBits = select(rawLowBits, 0u, (rawLowBits & 0x7fffffffu) == 0u);
  if ((highBits & 0x7fffffffu) == 0u && (lowBits & 0x7fffffffu) == 0u) {
    return vec2u(0u);
  }
  return vec2u(highBits, lowBits);
}
#endif

#ifndef LUMA_FP64_F32_INPUT_ONLY
// Round an arithmetic accumulator to binary64 before splitting it. The
// aligned add/subtract paths retain three guard bits plus a sticky bit, which
// is sufficient for round-to-nearest-even at the binary64 boundary.
fn fp64_split_binary64_accumulator_bits(
  sign: u32,
  magnitude: vec2u,
  baseExponent: i32
) -> vec2u {
  if (fp64_u64_is_zero(magnitude)) {
    return vec2u(0u);
  }

  let mostSignificantBit = 63u - fp64_u64_count_leading_zeros(magnitude);
  let exponent = baseExponent + i32(mostSignificantBit);
  if (exponent > 1023) {
    return vec2u((sign << 31u) | 0x7f800000u, 0u);
  }

  var roundedMagnitude = magnitude;
  var roundedBaseExponent = baseExponent;
  if (exponent >= -1022) {
    if (mostSignificantBit > 52u) {
      let shift = mostSignificantBit - 52u;
      roundedMagnitude = fp64_round_shift_right(magnitude, shift);
      roundedBaseExponent = baseExponent + i32(shift);
    }
  } else {
    let shift = -1074 - baseExponent;
    if (shift > 0) {
      roundedMagnitude = fp64_round_shift_right(magnitude, u32(shift));
      roundedBaseExponent = -1074;
    }
  }

  if (fp64_u64_is_zero(roundedMagnitude)) {
    return vec2u(0u);
  }
  return fp64_split_raw_accumulator_bits(sign, roundedMagnitude, roundedBaseExponent);
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_add_raw_f32_bits(aBits: u32, bBits: u32) -> vec2u {
  let a = fp64_decode_raw_f32_bits(aBits);
  let b = fp64_decode_raw_f32_bits(bBits);

  if (a.isNan || b.isNan) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf || b.isInf) {
    if (a.isInf && b.isInf && a.sign != b.sign) {
      return vec2u(0x7fc00000u, 0u);
    }
    return select(vec2u(bBits, 0u), vec2u(aBits, 0u), a.isInf);
  }
  if (a.isZero && b.isZero) {
    return vec2u(0u);
  }
  if (a.isZero) {
    return vec2u(bBits, 0u);
  }
  if (b.isZero) {
    return vec2u(aBits, 0u);
  }

  let exponentDifference = abs(a.baseExponent - b.baseExponent);
  if (exponentDifference > 25) {
    if (fp64_raw_f32_magnitude_compare(aBits, bBits) >= 0) {
      return vec2u(aBits, bBits);
    }
    return vec2u(bBits, aBits);
  }

  let commonBaseExponent = min(a.baseExponent, b.baseExponent);
  let aMagnitude = fp64_u64_shift_left(
    vec2u(0u, a.significand),
    u32(a.baseExponent - commonBaseExponent)
  );
  let bMagnitude = fp64_u64_shift_left(
    vec2u(0u, b.significand),
    u32(b.baseExponent - commonBaseExponent)
  );

  var resultSign = a.sign;
  var resultMagnitude: vec2u;
  if (a.sign == b.sign) {
    resultMagnitude = fp64_u64_add(aMagnitude, bMagnitude);
  } else {
    let comparison = fp64_u64_compare(aMagnitude, bMagnitude);
    if (comparison == 0) {
      return vec2u(0u);
    }
    if (comparison > 0) {
      resultMagnitude = fp64_u64_sub(aMagnitude, bMagnitude);
    } else {
      resultSign = b.sign;
      resultMagnitude = fp64_u64_sub(bMagnitude, aMagnitude);
    }
  }

  return fp64_split_raw_accumulator_bits(
    resultSign,
    resultMagnitude,
    commonBaseExponent
  );
}
#endif

#ifndef LUMA_FP64_F32_INPUT_ONLY
fn fp64_add_aligned_magnitudes_to_fp64_bits(
  sign: u32,
  larger: Fp64Bits,
  smaller: Fp64Bits
) -> vec2u {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_add(largeSignificand, smallSignificand);
  return fp64_split_binary64_accumulator_bits(
    sign,
    resultSignificand,
    larger.exponent - 55
  );
}

fn fp64_sub_aligned_magnitudes_to_fp64_bits(
  sign: u32,
  larger: Fp64Bits,
  smaller: Fp64Bits
) -> vec2u {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_sub(largeSignificand, smallSignificand);
  return fp64_split_binary64_accumulator_bits(
    sign,
    resultSignificand,
    larger.exponent - 55
  );
}

fn fp64_add_aligned_magnitudes_to_f32_bits(sign: u32, larger: Fp64Bits, smaller: Fp64Bits) -> u32 {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_add(largeSignificand, smallSignificand);
  return fp64_make_f32_bits_from_u64(sign, resultSignificand, larger.exponent - 55);
}

fn fp64_sub_aligned_magnitudes_to_f32_bits(sign: u32, larger: Fp64Bits, smaller: Fp64Bits) -> u32 {
  let largeSignificand = fp64_u64_shift_left(larger.significand, 3u);
  let smallSignificand = fp64_u64_shift_right_sticky(
    fp64_u64_shift_left(smaller.significand, 3u),
    u32(larger.exponent - smaller.exponent)
  );
  let resultSignificand = fp64_u64_sub(largeSignificand, smallSignificand);
  return fp64_make_f32_bits_from_u64(sign, resultSignificand, larger.exponent - 55);
}

// Subtract two raw binary64 values and round the exact result once to f32.
// The input words are canonical high/low words: .x contains sign/exponent/high
// fraction bits, and .y contains the low 32 fraction bits.
fn sub_fp64u32_to_f32_bits(aBits: vec2u, bBits: vec2u) -> u32 {
  let a = fp64_decode_bits(aBits);
  let b = fp64_decode_bits(bBits);
  let bSubtractionSign = b.sign ^ 1u;

  if (a.isNan || b.isNan) {
    return 0x7fc00000u;
  }
  if (a.isInf && b.isInf) {
    if (a.sign == bSubtractionSign) {
      return (a.sign << 31u) | 0x7f800000u;
    }
    return 0x7fc00000u;
  }
  if (a.isInf) {
    return (a.sign << 31u) | 0x7f800000u;
  }
  if (b.isInf) {
    return (bSubtractionSign << 31u) | 0x7f800000u;
  }
  if (a.isZero && b.isZero) {
    return select(0u, 0x80000000u, a.sign == 1u && b.sign == 0u);
  }

  let magnitudeComparison = fp64_finite_magnitude_compare(a, b);
  if (a.sign == bSubtractionSign) {
    if (magnitudeComparison >= 0) {
      return fp64_add_aligned_magnitudes_to_f32_bits(a.sign, a, b);
    }
    return fp64_add_aligned_magnitudes_to_f32_bits(a.sign, b, a);
  }

  if (magnitudeComparison == 0) {
    return 0u;
  }
  if (magnitudeComparison > 0) {
    return fp64_sub_aligned_magnitudes_to_f32_bits(a.sign, a, b);
  }
  return fp64_sub_aligned_magnitudes_to_f32_bits(bSubtractionSign, b, a);
}

fn sub_fp64u32_to_f32(aBits: vec2u, bBits: vec2u) -> f32 {
  return bitcast<f32>(sub_fp64u32_to_f32_bits(aBits, bBits));
}

// Subtract two raw binary64 values, round once to binary64, then split the
// result into normalized f32 limbs. Finite results must fit within the f32
// exponent range; larger magnitudes map to infinity and smaller magnitudes
// map to zero. The input words use canonical high/low word order.
fn sub_fp64u32_to_fp64_bits(aBits: vec2u, bBits: vec2u) -> vec2u {
  let a = fp64_decode_bits(aBits);
  let b = fp64_decode_bits(bBits);
  let bSubtractionSign = b.sign ^ 1u;

  if (a.isNan || b.isNan) {
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf && b.isInf) {
    if (a.sign == bSubtractionSign) {
      return vec2u((a.sign << 31u) | 0x7f800000u, 0u);
    }
    return vec2u(0x7fc00000u, 0u);
  }
  if (a.isInf) {
    return vec2u((a.sign << 31u) | 0x7f800000u, 0u);
  }
  if (b.isInf) {
    return vec2u((bSubtractionSign << 31u) | 0x7f800000u, 0u);
  }
  if (a.isZero && b.isZero) {
    return vec2u(0u);
  }

  let magnitudeComparison = fp64_finite_magnitude_compare(a, b);
  if (a.sign == bSubtractionSign) {
    if (magnitudeComparison >= 0) {
      return fp64_add_aligned_magnitudes_to_fp64_bits(a.sign, a, b);
    }
    return fp64_add_aligned_magnitudes_to_fp64_bits(a.sign, b, a);
  }

  if (magnitudeComparison == 0) {
    return vec2u(0u);
  }
  if (magnitudeComparison > 0) {
    return fp64_sub_aligned_magnitudes_to_fp64_bits(a.sign, a, b);
  }
  return fp64_sub_aligned_magnitudes_to_fp64_bits(bSubtractionSign, b, a);
}

fn sub_fp64u32_to_fp64(aBits: vec2u, bBits: vec2u) -> vec2f {
  let resultBits = sub_fp64u32_to_fp64_bits(aBits, bBits);
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_runtime_zero() -> f32 {
  return fp64arithmetic.ONE * 0.0;
}

fn prevent_fp64_optimization(value: f32) -> f32 {
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  return value + fp64_runtime_zero();
#else
  return value;
#endif
}
#endif

#ifdef LUMA_FP64_INTEGER_ARITHMETIC
${cj}
#else
fn split(a: f32) -> vec2f {
  let splitValue = prevent_fp64_optimization(fp64arithmetic.SPLIT + fp64_runtime_zero());
  let t = prevent_fp64_optimization(a * splitValue);
  let temp = prevent_fp64_optimization(t - a);
  let aHi = prevent_fp64_optimization(t - temp);
  let aLo = prevent_fp64_optimization(a - aHi);
  return vec2f(aHi, aLo);
}

fn split2(a: vec2f) -> vec2f {
  var b = split(a.x);
  b.y = b.y + a.y;
  return b;
}

fn quickTwoSum(a: f32, b: f32) -> vec2f {
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let sum = prevent_fp64_optimization((a + b) * fp64arithmetic.ONE);
  let err = prevent_fp64_optimization(b - (sum - a) * fp64arithmetic.ONE);
#else
  let sum = prevent_fp64_optimization(a + b);
  let err = prevent_fp64_optimization(b - (sum - a));
#endif
  return vec2f(sum, err);
}

fn twoSum(a: f32, b: f32) -> vec2f {
  let s = prevent_fp64_optimization(a + b);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let v = prevent_fp64_optimization((s * fp64arithmetic.ONE - a) * fp64arithmetic.ONE);
  let err =
    prevent_fp64_optimization((a - (s - v) * fp64arithmetic.ONE) *
      fp64arithmetic.ONE *
      fp64arithmetic.ONE *
      fp64arithmetic.ONE) +
    prevent_fp64_optimization(b - v);
#else
  let v = prevent_fp64_optimization(s - a);
  let err = prevent_fp64_optimization(a - (s - v)) + prevent_fp64_optimization(b - v);
#endif
  return vec2f(s, err);
}

fn twoSub(a: f32, b: f32) -> vec2f {
  let s = prevent_fp64_optimization(a - b);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let v = prevent_fp64_optimization((s * fp64arithmetic.ONE - a) * fp64arithmetic.ONE);
  let err =
    prevent_fp64_optimization((a - (s - v) * fp64arithmetic.ONE) *
      fp64arithmetic.ONE *
      fp64arithmetic.ONE *
      fp64arithmetic.ONE) -
    prevent_fp64_optimization(b + v);
#else
  let v = prevent_fp64_optimization(s - a);
  let err = prevent_fp64_optimization(a - (s - v)) - prevent_fp64_optimization(b + v);
#endif
  return vec2f(s, err);
}

fn twoSqr(a: f32) -> vec2f {
  let prod = prevent_fp64_optimization(a * a);
  let aFp64 = split(a);
  let highProduct = prevent_fp64_optimization(aFp64.x * aFp64.x);
  let crossProduct = prevent_fp64_optimization(2.0 * aFp64.x * aFp64.y);
  let lowProduct = prevent_fp64_optimization(aFp64.y * aFp64.y);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let err =
    (prevent_fp64_optimization(highProduct - prod) * fp64arithmetic.ONE +
      crossProduct * fp64arithmetic.ONE * fp64arithmetic.ONE) +
    lowProduct * fp64arithmetic.ONE * fp64arithmetic.ONE * fp64arithmetic.ONE;
#else
  let err = ((prevent_fp64_optimization(highProduct - prod) + crossProduct) + lowProduct);
#endif
  return vec2f(prod, err);
}

fn twoProd(a: f32, b: f32) -> vec2f {
  let prod = prevent_fp64_optimization(a * b);
  let aFp64 = split(a);
  let bFp64 = split(b);
  let highProduct = prevent_fp64_optimization(aFp64.x * bFp64.x);
  let crossProduct1 = prevent_fp64_optimization(aFp64.x * bFp64.y);
  let crossProduct2 = prevent_fp64_optimization(aFp64.y * bFp64.x);
  let lowProduct = prevent_fp64_optimization(aFp64.y * bFp64.y);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let err1 = (highProduct - prod) * fp64arithmetic.ONE;
  let err2 = crossProduct1 * fp64arithmetic.ONE * fp64arithmetic.ONE;
  let err3 = crossProduct2 * fp64arithmetic.ONE * fp64arithmetic.ONE * fp64arithmetic.ONE;
  let err4 =
    lowProduct *
    fp64arithmetic.ONE *
    fp64arithmetic.ONE *
    fp64arithmetic.ONE *
    fp64arithmetic.ONE;
#else
  let err1 = highProduct - prod;
  let err2 = crossProduct1;
  let err3 = crossProduct2;
  let err4 = lowProduct;
#endif
  let err12InputA = prevent_fp64_optimization(err1);
  let err12InputB = prevent_fp64_optimization(err2);
  let err12 = prevent_fp64_optimization(err12InputA + err12InputB);
  let err123InputA = prevent_fp64_optimization(err12);
  let err123InputB = prevent_fp64_optimization(err3);
  let err123 = prevent_fp64_optimization(err123InputA + err123InputB);
  let err1234InputA = prevent_fp64_optimization(err123);
  let err1234InputB = prevent_fp64_optimization(err4);
  let err = prevent_fp64_optimization(err1234InputA + err1234InputB);
  return vec2f(prod, err);
}

fn sum_fp64(a: vec2f, b: vec2f) -> vec2f {
  var s = twoSum(a.x, b.x);
  let t = twoSum(a.y, b.y);
  s.y = prevent_fp64_optimization(s.y + t.x);
  s = quickTwoSum(s.x, s.y);
  s.y = prevent_fp64_optimization(s.y + t.y);
  s = quickTwoSum(s.x, s.y);
  return s;
}

fn sub_fp64(a: vec2f, b: vec2f) -> vec2f {
  var s = twoSub(a.x, b.x);
  let t = twoSub(a.y, b.y);
  s.y = prevent_fp64_optimization(s.y + t.x);
  s = quickTwoSum(s.x, s.y);
  s.y = prevent_fp64_optimization(s.y + t.y);
  s = quickTwoSum(s.x, s.y);
  return s;
}

fn mul_fp64(a: vec2f, b: vec2f) -> vec2f {
  var prod = twoProd(a.x, b.x);
  let crossProduct1 = prevent_fp64_optimization(a.x * b.y);
  prod.y = prevent_fp64_optimization(prod.y + crossProduct1);
#ifdef LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  let crossProduct2 = prevent_fp64_optimization(a.y * b.x);
  prod.y = prevent_fp64_optimization(prod.y + crossProduct2);
#ifdef LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND
  prod = split2(prod);
#endif
  prod = quickTwoSum(prod.x, prod.y);
  return prod;
}

#ifndef LUMA_FP64_PREDICATE_ONLY
fn div_fp64(a: vec2f, b: vec2f) -> vec2f {
  let xn = prevent_fp64_optimization(1.0 / b.x);
  let yn = mul_fp64(a, vec2f(xn, fp64_runtime_zero()));
  let diff = prevent_fp64_optimization(sub_fp64(a, mul_fp64(b, yn)).x);
  let prod = twoProd(xn, diff);
  return sum_fp64(yn, prod);
}

fn sqrt_fp64(a: vec2f) -> vec2f {
  if (a.x == 0.0 && a.y == 0.0) {
    return vec2f(0.0, 0.0);
  }
  if (a.x < 0.0) {
    let nanValue = fp64_nan(a.x);
    return vec2f(nanValue, nanValue);
  }

  let x = prevent_fp64_optimization(1.0 / sqrt(a.x));
  let yn = prevent_fp64_optimization(a.x * x);
#ifdef LUMA_FP64_CODE_ELIMINATION_WORKAROUND
  let ynSqr = twoSqr(yn) * fp64arithmetic.ONE;
#else
  let ynSqr = twoSqr(yn);
#endif
  let diff = prevent_fp64_optimization(sub_fp64(a, ynSqr).x);
  let prod = twoProd(prevent_fp64_optimization(x * 0.5), diff);
#ifdef LUMA_FP64_HIGH_BITS_OVERFLOW_WORKAROUND
  return sum_fp64(split(yn), prod);
#else
  return sum_fp64(vec2f(yn, 0.0), prod);
#endif
}
#endif
#endif

#ifndef LUMA_FP64_PREDICATE_ONLY
fn fp64_f32_bits_is_nan(bits: u32) -> bool {
  return (bits & 0x7fffffffu) > 0x7f800000u;
}

fn fp64_f32_bits_is_inf(bits: u32) -> bool {
  return (bits & 0x7fffffffu) == 0x7f800000u;
}

fn fp64_compare_f32_bits(aBits: u32, bBits: u32) -> i32 {
  let aMagnitude = aBits & 0x7fffffffu;
  let bMagnitude = bBits & 0x7fffffffu;
  if (aMagnitude == 0u && bMagnitude == 0u) {
    return 0;
  }
  let aSign = aBits >> 31u;
  let bSign = bBits >> 31u;
  if (aSign != bSign) {
    return select(1, -1, aSign == 1u);
  }
  if (aMagnitude == bMagnitude) {
    return 0;
  }
  let magnitudeComparison = select(-1, 1, aMagnitude > bMagnitude);
  return select(magnitudeComparison, -magnitudeComparison, aSign == 1u);
}

// Normalize an arbitrary pair of finite f32 limbs with integer accumulation.
// This is independent of LUMA_FP64_INTEGER_ARITHMETIC and canonicalizes every
// representation of zero to vec2f(+0.0, +0.0).
fn normalize_fp64(value: vec2f) -> vec2f {
  let resultBits = fp64_add_raw_f32_bits(bitcast<u32>(value.x), bitcast<u32>(value.y));
  return vec2f(bitcast<f32>(resultBits.x), bitcast<f32>(resultBits.y));
}

fn is_nan_fp64(value: vec2f) -> bool {
  let normalized = normalize_fp64(value);
  return fp64_f32_bits_is_nan(bitcast<u32>(normalized.x)) ||
    fp64_f32_bits_is_nan(bitcast<u32>(normalized.y));
}

fn is_finite_fp64(value: vec2f) -> bool {
  let normalized = normalize_fp64(value);
  let highBits = bitcast<u32>(normalized.x);
  let lowBits = bitcast<u32>(normalized.y);
  return !fp64_f32_bits_is_nan(highBits) && !fp64_f32_bits_is_nan(lowBits) &&
    !fp64_f32_bits_is_inf(highBits) && !fp64_f32_bits_is_inf(lowBits);
}

// Returns -1, 0, or 1. NaN is unordered and returns 0; call is_nan_fp64 or
// is_finite_fp64 first when 0 must mean a finite zero.
fn sign_fp64(value: vec2f) -> i32 {
  let normalized = normalize_fp64(value);
  let highBits = bitcast<u32>(normalized.x);
  let lowBits = bitcast<u32>(normalized.y);
  if (fp64_f32_bits_is_nan(highBits) || fp64_f32_bits_is_nan(lowBits)) {
    return 0;
  }
  if ((highBits & 0x7fffffffu) != 0u) {
    return select(1, -1, (highBits >> 31u) == 1u);
  }
  if ((lowBits & 0x7fffffffu) != 0u) {
    return select(1, -1, (lowBits >> 31u) == 1u);
  }
  return 0;
}

// Compares double-single values and returns -1, 0, or 1. NaN is unordered
// and returns 0; callers that require equality semantics must first check
// is_nan_fp64 or is_finite_fp64.
fn compare_fp64(a: vec2f, b: vec2f) -> i32 {
  let normalizedA = normalize_fp64(a);
  let normalizedB = normalize_fp64(b);
  let aHighBits = bitcast<u32>(normalizedA.x);
  let aLowBits = bitcast<u32>(normalizedA.y);
  let bHighBits = bitcast<u32>(normalizedB.x);
  let bLowBits = bitcast<u32>(normalizedB.y);
  if (fp64_f32_bits_is_nan(aHighBits) || fp64_f32_bits_is_nan(aLowBits) ||
      fp64_f32_bits_is_nan(bHighBits) || fp64_f32_bits_is_nan(bLowBits)) {
    return 0;
  }
  let highComparison = fp64_compare_f32_bits(aHighBits, bHighBits);
  if (highComparison != 0) {
    return highComparison;
  }
  return fp64_compare_f32_bits(aLowBits, bLowBits);
}
#endif
`,fs:cA,vs:cA,defaultUniforms:{ONE:1,SPLIT:4097},uniformTypes:{ONE:"f32",SPLIT:"f32"},fp64ify:ck,fp64LowPart:function(e){return e-Math.fround(e)},fp64ifyMatrix4:function(e){let t=new Float32Array(32);for(let i=0;i<4;++i)for(let n=0;n<4;++n){let r=4*i+n;ck(e[4*n+i],t,2*r)}return t}};function cO(e){let{source:t,target:i,start:n=0,size:r,getData:s}=e,o=e.end||i.length,a=t.length,l=o-n;if(a>l)return void i.set(t.subarray(0,l),n);if(i.set(t,n),!s)return;let c=a;for(;c<l;){let e=s(c,t);for(let t=0;t<r;t++)i[n+c]=e[t]||0,c++}}function cI(e){switch(e){case 1:return"float";case 2:return"vec2";case 3:return"vec3";case 4:return"vec4";default:throw Error(`No defined attribute type for size "${e}"`)}}function cR(e){switch(e){case 1:return"float32";case 2:return"float32x2";case 3:return"float32x3";case 4:return"float32x4";default:throw Error("invalid type size")}}function cz(e){e.push(e.shift())}function cN({device:e,source:t,target:i}){return(!i||i.byteLength<t.byteLength)&&(i?.destroy(),i=e.createBuffer({byteLength:t.byteLength,usage:t.usage})),i}function cD({device:e,buffer:t,attribute:i,fromLength:n,toLength:r,fromStartIndices:s,getData:o=e=>e}){let a=i.isDoublePrecisionBuffer?2:1,l=i.size*a,c=i.byteOffset,d=i.settings.bytesPerElement<4?c/i.settings.bytesPerElement*4:c,h=i.startIndices,u=s&&h,p=i.isConstant;if(!u&&t&&n>=r)return t;let f=i.value instanceof Float64Array?Float32Array:i.value.constructor,g=p?i.value:new f(i.getBuffer().readSyncWebGL(c,r*f.BYTES_PER_ELEMENT).buffer);if(i.settings.normalized&&!p){let e=o;o=(t,n)=>i.normalizeConstant(e(t,n))}let m=p?(e,t)=>o(g,t):(e,t)=>o(g.subarray(e,e+l),t),v=new Float32Array(t?t.readSyncWebGL(d,4*n).buffer:0),_=new Float32Array(r);return!function({source:e,target:t,size:i,getData:n,sourceStartIndices:r,targetStartIndices:s}){if(!r||!s)return cO({source:e,target:t,size:i,getData:n});let o=0,a=0,l=n&&((e,t)=>n(e+a,t)),c=Math.min(r.length,s.length);for(let n=1;n<c;n++){let c=r[n]*i,d=s[n]*i;cO({source:e.subarray(o,c),target:t,start:a,end:d,size:i,getData:l}),o=c,a=d}a<t.length&&cO({source:[],target:t,start:a,size:i,getData:l})}({source:v,target:_,sourceStartIndices:s,targetStartIndices:h,size:l,getData:m}),(!t||t.byteLength<_.byteLength+d)&&(t?.destroy(),t=e.createBuffer({byteLength:_.byteLength+d,usage:35050})),t.write(_,d),t}class cB{constructor({device:e,attribute:t,timeline:i}){this.buffers=[],this.currentLength=0,this.device=e,this.transition=new od(i),this.attribute=t,this.attributeInTransition=function(e){let{device:t,settings:i,value:n}=e,r=new cs(t,i);return r.setData({value:n instanceof Float64Array?new Float64Array(0):new Float32Array(0),normalized:i.normalized}),r}(t),this.currentStartIndices=t.startIndices}get inProgress(){return this.transition.inProgress}start(e,t,i=1/0){this.settings=e,this.currentStartIndices=this.attribute.startIndices,this.currentLength=function(e,t){let{settings:i,value:n,size:r}=e,s=e.isDoublePrecisionBuffer?2:1,o=0,{shaderAttributes:a}=e.settings;if(a)for(let e of Object.values(a))o=Math.max(o,e.vertexOffset??0);return(i.noAlloc?n.length:(t+o)*r)*s}(this.attribute,t),this.transition.start({...e,duration:i})}update(){let e=this.transition.update();return e&&this.onUpdate(),e}setBuffer(e){let{stride:t}=this.attributeInTransition.getAccessor();this.attributeInTransition.setData({buffer:e,normalized:this.attribute.settings.normalized,value:this.attributeInTransition.value,stride:t})}cancel(){this.transition.cancel()}delete(){for(let e of(this.cancel(),this.buffers))e.destroy();this.buffers.length=0}}let cF={name:"interpolation",vs:`\
layout(std140) uniform interpolationUniforms {
  float time;
} interpolation;
`,uniformTypes:{time:"f32"}},cU=`\
#version 300 es
#define SHADER_NAME interpolation-transition-vertex-shader

in ATTRIBUTE_TYPE aFrom;
in ATTRIBUTE_TYPE aTo;
out ATTRIBUTE_TYPE vCurrent;

void main(void) {
  vCurrent = mix(aFrom, aTo, interpolation.time);
  gl_Position = vec4(0.0);
}
`,cV=`\
#version 300 es
#define SHADER_NAME interpolation-transition-vertex-shader

in ATTRIBUTE_TYPE aFrom;
in ATTRIBUTE_TYPE aFrom64Low;
in ATTRIBUTE_TYPE aTo;
in ATTRIBUTE_TYPE aTo64Low;
out ATTRIBUTE_TYPE vCurrent;
out ATTRIBUTE_TYPE vCurrent64Low;

vec2 mix_fp64(vec2 a, vec2 b, float x) {
  vec2 range = sub_fp64(b, a);
  return sum_fp64(a, mul_fp64(range, vec2(x, 0.0)));
}

void main(void) {
  for (int i=0; i<ATTRIBUTE_SIZE; i++) {
    vec2 value = mix_fp64(vec2(aFrom[i], aFrom64Low[i]), vec2(aTo[i], aTo64Low[i]), interpolation.time);
    vCurrent[i] = value.x;
    vCurrent64Low[i] = value.y;
  }
  gl_Position = vec4(0.0);
}
`;function cW(e){return e.isDoublePrecisionBuffer}let cG={name:"spring",vs:`\
layout(std140) uniform springUniforms {
  float damping;
  float stiffness;
} spring;
`,uniformTypes:{damping:"f32",stiffness:"f32"}},c$=`\
#version 300 es
#define SHADER_NAME spring-transition-vertex-shader

#define EPSILON 0.00001

in ATTRIBUTE_TYPE aPrev;
in ATTRIBUTE_TYPE aCur;
in ATTRIBUTE_TYPE aTo;
out ATTRIBUTE_TYPE vNext;
out float vIsTransitioningFlag;

ATTRIBUTE_TYPE getNextValue(ATTRIBUTE_TYPE cur, ATTRIBUTE_TYPE prev, ATTRIBUTE_TYPE dest) {
  ATTRIBUTE_TYPE velocity = cur - prev;
  ATTRIBUTE_TYPE delta = dest - cur;
  ATTRIBUTE_TYPE force = delta * spring.stiffness;
  ATTRIBUTE_TYPE resistance = velocity * spring.damping;
  return force - resistance + velocity + cur;
}

void main(void) {
  bool isTransitioning = length(aCur - aPrev) > EPSILON || length(aTo - aCur) > EPSILON;
  vIsTransitioningFlag = isTransitioning ? 1.0 : 0.0;

  vNext = getNextValue(aCur, aPrev, aTo);
  gl_Position = vec4(0, 0, 0, 1);
  gl_PointSize = 100.0;
}
`,cH=`\
#version 300 es
#define SHADER_NAME spring-transition-is-transitioning-fragment-shader

in float vIsTransitioningFlag;

out vec4 fragColor;

void main(void) {
  if (vIsTransitioningFlag == 0.0) {
    discard;
  }
  fragColor = vec4(1.0);
}`,cq={interpolation:class extends cB{constructor({device:e,attribute:t,timeline:i}){var n,r;let s,o,a,l;super({device:e,attribute:t,timeline:i}),this.type="interpolation",this.hasUpdated=!1,this.transform=(n=e,o=cI(s=(r=t).size),a=cR(s),l=r.getBufferLayout(),cW(r)?new cL.f(n,{vs:cV,bufferLayout:[{name:"aFrom",byteStride:8*s,attributes:[{attribute:"aFrom",format:a,byteOffset:0},{attribute:"aFrom64Low",format:a,byteOffset:4*s}]},{name:"aTo",byteStride:8*s,attributes:[{attribute:"aTo",format:a,byteOffset:0},{attribute:"aTo64Low",format:a,byteOffset:4*s}]}],modules:[cT,cF],defines:{ATTRIBUTE_TYPE:o,ATTRIBUTE_SIZE:s},moduleSettings:{},varyings:["vCurrent","vCurrent64Low"],bufferMode:35980,disableWarnings:!0}):new cL.f(n,{vs:cU,bufferLayout:[{name:"aFrom",format:a},{name:"aTo",format:l.attributes[0].format}],modules:[cF],defines:{ATTRIBUTE_TYPE:o},varyings:["vCurrent"],disableWarnings:!0}))}start(e,t){let i=this.currentLength,n=this.currentStartIndices;if(super.start(e,t,e.duration),e.duration<=0)return void this.transition.cancel();let{buffers:r,attribute:s}=this;this.hasUpdated&&cz(r),this.hasUpdated=!1,r[0]=cD({device:this.device,buffer:r[0],attribute:s,fromLength:i,toLength:this.currentLength,fromStartIndices:n,getData:e.enter}),r[1]=cN({device:this.device,source:r[0],target:r[1]}),this.setBuffer(r[1]);let{transform:o}=this,a=o.model,l=Math.floor(this.currentLength/s.size);cW(s)&&(l/=2),a.setVertexCount(l),s.isConstant?(a.setAttributes({aFrom:r[0]}),a.setConstantAttributes({aTo:s.value})):a.setAttributes({aFrom:r[0],aTo:s.getBuffer()}),o.transformFeedback.setBuffers({vCurrent:r[1]})}onUpdate(){let{duration:e,easing:t}=this.settings,{time:i}=this.transition,n=i/e;t&&(n=t(n));let{model:r}=this.transform,s={time:n};r.shaderInputs.setProps({interpolation:s}),this.transform.run({discard:!0}),this.hasUpdated=!0}delete(){super.delete(),this.transform.destroy()}},spring:class extends cB{constructor({device:e,attribute:t,timeline:i}){var n,r,s,o;let a,l;super({device:e,attribute:t,timeline:i}),this.type="spring",this.texture=e.createTexture({data:new Uint8Array(4),format:"rgba8unorm",width:1,height:1}),this.framebuffer=(n=e,r=this.texture,n.createFramebuffer({id:"spring-transition-is-transitioning-framebuffer",width:1,height:1,colorAttachments:[r]})),this.transform=(s=e,a=cI((o=t).size),l=cR(o.size),new cL.f(s,{vs:c$,fs:cH,bufferLayout:[{name:"aPrev",format:l},{name:"aCur",format:l},{name:"aTo",format:o.getBufferLayout().attributes[0].format}],varyings:["vNext"],modules:[cG],defines:{ATTRIBUTE_TYPE:a},parameters:{depthCompare:"always",blendColorOperation:"max",blendColorSrcFactor:"one",blendColorDstFactor:"one",blendAlphaOperation:"max",blendAlphaSrcFactor:"one",blendAlphaDstFactor:"one"}}))}start(e,t){let i=this.currentLength,n=this.currentStartIndices;super.start(e,t);let{buffers:r,attribute:s}=this;for(let t=0;t<2;t++)r[t]=cD({device:this.device,buffer:r[t],attribute:s,fromLength:i,toLength:this.currentLength,fromStartIndices:n,getData:e.enter});r[2]=cN({device:this.device,source:r[0],target:r[2]}),this.setBuffer(r[1]);let{model:o}=this.transform;o.setVertexCount(Math.floor(this.currentLength/s.size)),s.isConstant?o.setConstantAttributes({aTo:s.value}):o.setAttributes({aTo:s.getBuffer()})}onUpdate(){let{buffers:e,transform:t,framebuffer:i,transition:n}=this,r=this.settings;t.model.setAttributes({aPrev:e[0],aCur:e[1]}),t.transformFeedback.setBuffers({vNext:e[2]});let s={stiffness:r.stiffness,damping:r.damping};t.model.shaderInputs.setProps({spring:s}),t.run({framebuffer:i,discard:!1,parameters:{viewport:[0,0,1,1]},clearColor:[0,0,0,0]}),cz(e),this.setBuffer(e[1]),this.device.readPixelsToArrayWebGL(i)[0]>0||n.end()}delete(){super.delete(),this.transform.destroy(),this.texture.destroy(),this.framebuffer.destroy()}}};class cY{constructor(e,{id:t,timeline:i}){if(!e)throw Error("AttributeTransitionManager is constructed without device");this.id=t,this.device=e,this.timeline=i,this.transitions={},this.needsRedraw=!1,this.numInstances=1}finalize(){for(let e in this.transitions)this._removeTransition(e)}update({attributes:e,transitions:t,numInstances:i}){for(let n in this.numInstances=i||1,e){let i=e[n],r=i.getTransitionSetting(t);r&&this._updateAttribute(n,i,r)}for(let i in this.transitions){let n=e[i];n&&n.getTransitionSetting(t)||this._removeTransition(i)}}hasAttribute(e){let t=this.transitions[e];return t&&t.inProgress}getAttributes(){let e={};for(let t in this.transitions){let i=this.transitions[t];i.inProgress&&(e[t]=i.attributeInTransition)}return e}run(){if(0===this.numInstances)return!1;for(let e in this.transitions)this.transitions[e].update()&&(this.needsRedraw=!0);let e=this.needsRedraw;return this.needsRedraw=!1,e}_removeTransition(e){this.transitions[e].delete(),delete this.transitions[e]}_updateAttribute(e,t,i){let n=this.transitions[e],r=!n||n.type!==i.type;if(r){n&&this._removeTransition(e);let s=cq[i.type];s?this.transitions[e]=new s({attribute:t,timeline:this.timeline,device:this.device}):(tD.error(`unsupported transition type '${i.type}'`)(),r=!1)}(r||t.needsRedraw())&&(this.needsRedraw=!0,this.transitions[e].start(i,this.numInstances))}}let cZ="attributeManager.invalidate";class cX{constructor(e,{id:t="attribute-manager",stats:i,timeline:n}={}){this.mergeBoundsMemoized=iO(sY),this.id=t,this.device=e,this.attributes={},this.updateTriggers={},this.needsRedraw=!0,this.userData={},this.stats=i,this.attributeTransitionManager=new cY(e,{id:`${t}-transitions`,timeline:n}),this.attributeBufferGroups="webgpu"===e.type?new cS(e,{id:t,isTransitionAttribute:e=>this.attributeTransitionManager.hasAttribute(e)}):null,Object.seal(this)}finalize(){for(let e in this.attributeBufferGroups?.finalize(),this.attributes)this.attributes[e].delete();this.attributeTransitionManager.finalize()}getNeedsRedraw(e={clearRedrawFlags:!1}){let t=this.needsRedraw;return this.needsRedraw=this.needsRedraw&&!e.clearRedrawFlags,t&&this.id}setNeedsRedraw(){this.needsRedraw=!0}add(e){this._add(e)}addInstanced(e){this._add(e,{stepMode:"instance"})}remove(e){for(let t of e)void 0!==this.attributes[t]&&(this.attributes[t].delete(),delete this.attributes[t])}invalidate(e,t){let i=this._invalidateTrigger(e,t);ru(cZ,this,e,i)}invalidateAll(e){for(let t in this.attributes)this.attributes[t].setNeedsUpdate(t,e);ru(cZ,this,"all")}update({data:e,numInstances:t,startIndices:i=null,transitions:n,props:r={},buffers:s={},context:o={}}){let a=!1;for(let n in ru("attributeManager.updateStart",this),this.stats&&this.stats.get("Update Attributes").timeStart(),this.attributes){let l=this.attributes[n],c=l.settings.accessor;l.startIndices=i,l.numInstances=t,r[n]&&tD.removed(`props.${n}`,`data.attributes.${n}`)(),l.setExternalBuffer(s[n])||l.setBinaryValue("string"==typeof c?s[c]:void 0,e.startIndices)||"string"==typeof c&&!s[c]&&l.setConstantValue(o,r[c])||l.needsUpdate()&&(a=!0,this._updateAttribute({attribute:l,numInstances:t,data:e,props:r,context:o})),this.needsRedraw=this.needsRedraw||l.needsRedraw()}a&&ru("attributeManager.updateEnd",this,t),this.stats&&(this.stats.get("Update Attributes").timeEnd(),a&&this.stats.get("Attributes updated").incrementCount()),this.attributeTransitionManager.update({attributes:this.attributes,numInstances:t,transitions:n})}updateTransition(){let{attributeTransitionManager:e}=this,t=e.run();return this.needsRedraw=this.needsRedraw||t,t}getAttributes(){return{...this.attributes,...this.attributeTransitionManager.getAttributes()}}getBounds(e){let t=e.map(e=>this.attributes[e]?.getBounds());return this.mergeBoundsMemoized(t)}getChangedAttributes(e={clearChangedFlags:!1}){let{attributes:t,attributeTransitionManager:i}=this,n={...i.getAttributes()};for(let r in t){let s=t[r];s.needsRedraw(e)&&!i.hasAttribute(r)&&(n[r]=s)}return n}getBufferLayouts(e){return this.hasBufferGroups()?this.attributeBufferGroups.getBufferLayouts(this.getAttributes(),e):Object.values(this.getAttributes()).map(t=>t.getBufferLayout(e))}hasBufferGroups(){return!!this.attributeBufferGroups?.hasGroups(this.attributes)}getBufferGroupBindings(e,t,i={}){return this.attributeBufferGroups?this.attributeBufferGroups.getBindings(this.getAttributes(),e,t,i):{bufferLayouts:this.getBufferLayouts(t),buffers:{},groupedAttributeIds:new Set}}_add(e,t){for(let i in e){let n=e[i],r={...n,id:i,size:n.isIndexed&&1||n.size||1,...t};this.attributes[i]=new cs(this.device,r)}this._mapUpdateTriggersToAttributes()}_mapUpdateTriggersToAttributes(){let e={};for(let t in this.attributes)this.attributes[t].getUpdateTriggers().forEach(i=>{e[i]||(e[i]=[]),e[i].push(t)});this.updateTriggers=e}_invalidateTrigger(e,t){let{attributes:i,updateTriggers:n}=this,r=n[e];return r&&r.forEach(e=>{let n=i[e];n&&n.setNeedsUpdate(n.id,t)}),r}_updateAttribute(e){let{attribute:t,numInstances:i}=e;(ru("attribute.updateStart",t),t.constant)?t.setConstantValue(e.context,t.value):(t.allocate(i)&&ru("attribute.allocate",t,i),t.updateBuffer(e)&&(this.needsRedraw=!0,ru("attribute.updateEnd",t,i)))}}function cK(e,t,i,n,r){let s=t-e;return(i-t)*r+-s*n+s+t}function cJ(e,t){if(Array.isArray(e)){let i=0;for(let n=0;n<e.length;n++){let r=e[n]-t[n];i+=r*r}return Math.sqrt(i)}return Math.abs(e-t)}let cQ={interpolation:class extends od{get value(){return this._value}_onUpdate(){let{time:e,settings:{fromValue:t,toValue:i,duration:n,easing:r}}=this,s=r(e/n);this._value=i4(t,i,s)}},spring:class extends od{get value(){return this._currValue}_onUpdate(){let{fromValue:e,toValue:t,damping:i,stiffness:n}=this.settings,{_prevValue:r=e,_currValue:s=e}=this,o=function(e,t,i,n,r){if(Array.isArray(i)){let s=[];for(let o=0;o<i.length;o++)s[o]=cK(e[o],t[o],i[o],n,r);return s}return cK(e,t,i,n,r)}(r,s,t,i,n),a=cJ(o,t),l=cJ(o,s);a<1e-5&&l<1e-5&&(o=t,this.end()),this._prevValue=s,this._currValue=o}}};class c0{constructor(e){this.transitions=new Map,this.timeline=e}get active(){return this.transitions.size>0}add(e,t,i,n){let{transitions:r}=this;if(r.has(e)){let i=r.get(e),{value:n=i.settings.fromValue}=i;t=n,this.remove(e)}if(!(n=cr(n)))return;let s=cQ[n.type];if(!s)return void tD.error(`unsupported transition type '${n.type}'`)();let o=new s(this.timeline);o.start({...n,fromValue:t,toValue:i}),r.set(e,o)}remove(e){let{transitions:t}=this;t.has(e)&&(t.get(e).cancel(),t.delete(e))}update(){let e={};for(let[t,i]of this.transitions)i.update(),e[t]=i.value,i.inProgress||this.remove(t);return e}clear(){for(let e of this.transitions.keys())this.remove(e)}}function c1({newProps:e,oldProps:t,ignoreProps:i={},propTypes:n={},triggerName:r="props"}){if(t===e)return!1;if("object"!=typeof e||null===e||"object"!=typeof t||null===t)return`${r} changed shallowly`;for(let s of Object.keys(e))if(!(s in i)){if(!(s in t))return`${r}.${s} added`;let i=c2(e[s],t[s],n[s]);if(i)return`${r}.${s} ${i}`}for(let s of Object.keys(t))if(!(s in i)){if(!(s in e))return`${r}.${s} dropped`;if(!Object.hasOwnProperty.call(e,s)){let i=c2(e[s],t[s],n[s]);if(i)return`${r}.${s} ${i}`}}return!1}function c2(e,t,i){let n=i&&i.equal;return n&&!n(e,t,i)||!n&&(n=e&&t&&e.equals)&&!n.call(e,t)?"changed deeply":n||t===e?null:"changed shallowly"}function c3(e,t,i){let n=e.updateTriggers[i];n=null==n?{}:n;let r=t.updateTriggers[i];return c1({oldProps:r=null==r?{}:r,newProps:n,triggerName:i})}function c4(e,t){if(!t)return e;let i={...e,...t};if("defines"in t&&(i.defines={...e.defines,...t.defines}),"modules"in t&&(i.modules=(e.modules||[]).concat(t.modules),t.modules.some(e=>"project64"===e.name))){let e=i.modules.findIndex(e=>"project32"===e.name);e>=0&&i.modules.splice(e,1)}if("inject"in t)if(e.inject){let n={...e.inject};for(let e in t.inject)n[e]=(n[e]||"")+t.inject[e];i.inject=n}else i.inject=t.inject;return i}var a9=nT,tz=tz;let c6=[0,0,0];function c5(e,t,i=!1){let n=t.projectPosition(e);if(i&&t instanceof oc){let[i,r,s=0]=e,o=t.getDistanceScales([i,r]);n[2]=s*o.unitsPerMeter[2]}return n}function c8(e,{viewport:t,modelMatrix:i,coordinateSystem:n,coordinateOrigin:r,offsetMode:s}){let[o,a,l=0]=e;switch(i&&([o,a,l]=tz.transformMat4([],[o,a,l,1],i)),n){case"default":return c8(e,{viewport:t,modelMatrix:i,coordinateSystem:t.isGeospatial?"lnglat":"cartesian",coordinateOrigin:r,offsetMode:s});case"lnglat":return c5([o,a,l],t,s);case"lnglat-offsets":return c5([o+r[0],a+r[1],l+(r[2]||0)],t,s);case"meter-offsets":return c5(nV(r,[o,a,l]),t,s);case"cartesian":return t.isGeospatial?[o+r[0],a+r[1],l+r[2]]:t.projectPosition([o,a,l]);default:throw Error(`Invalid coordinateSystem: ${n}`)}}let c7={minFilter:"linear",mipmapFilter:"linear",magFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"},c9={},de={boolean:{validate:(e,t)=>!0,equal:(e,t,i)=>!!e==!!t},number:{validate:(e,t)=>Number.isFinite(e)&&(!("max"in t)||e<=t.max)&&(!("min"in t)||e>=t.min)},color:{validate:(e,t)=>t.optional&&!e||di(e)&&(3===e.length||4===e.length),equal:(e,t,i)=>s3(e,t,1)},accessor:{validate(e,t){let i=dn(e);return"function"===i||i===dn(t.value)},equal:(e,t,i)=>"function"==typeof t||s3(e,t,1)},array:{validate:(e,t)=>t.optional&&!e||di(e),equal(e,t,i){let{compare:n}=i,r=Number.isInteger(n)?n:+!!n;return n?s3(e,t,r):e===t}},object:{equal(e,t,i){if(i.ignore)return!0;let{compare:n}=i,r=Number.isInteger(n)?n:+!!n;return n?s3(e,t,r):e===t}},function:{validate:(e,t)=>t.optional&&!e||"function"==typeof e,equal:(e,t,i)=>!i.compare&&!1!==i.ignore||e===t},data:{transform:(e,t,i)=>{if(!e)return e;let{dataTransform:n}=i.props;return n?n(e):"string"==typeof e.shape&&e.shape.endsWith("-table")&&Array.isArray(e.data)?e.data:e}},image:{transform:(e,t,i)=>{let n=i.context;return n&&n.device?function(e,t,i,n){if(i instanceof ar.f)return i;i.constructor&&"Object"!==i.constructor.name&&(i={data:i});let r=null;i.compressed&&(r={minFilter:"linear",mipmapFilter:i.data.length>1?"nearest":"linear"});let{width:s,height:o}=i.data,a=t.createTexture({...i,sampler:{...c7,...r,...n},mipLevels:t.getMipLevelCount(s,o)});return"webgl"===t.type?a.generateMipmapsWebGL():"webgpu"===t.type&&t.generateMipmapsWebGPU(a),c9[a.id]=e,a}(i.id,n.device,e,{...t.parameters,...i.props.textureParameters}):null},release:(e,t,i)=>{var n;n=i.id,e&&e instanceof ar.f&&c9[e.id]===n&&(e.delete(),delete c9[e.id])}}};function dt(e,t){return"type"in t?{name:e,...de[t.type],...t}:"value"in t?{name:e,type:dn(t.value),...t}:{name:e,type:"object",value:t}}function di(e){return Array.isArray(e)||ArrayBuffer.isView(e)}function dn(e){return di(e)?"array":null===e?"null":typeof e}function dr(e,t){return Object.prototype.hasOwnProperty.call(e,t)}let ds=0;class da{constructor(...e){this.props=function(e,t){let i;for(let e=t.length-1;e>=0;e--){let n=t[e];"extensions"in n&&(i=n.extensions)}let n=Object.create(function e(t,i){var n,r;if(!(t instanceof dl.constructor))return{};let s="_mergedDefaultProps";if(i)for(let e of i){let t=e.constructor;t&&(s+=`:${t.extensionName||t.name}`)}let o=dr(n=t,r=s)&&n[r];return o||(t[s]=function(t,i){var n;let r;if(!t.prototype)return null;let s=e(Object.getPrototypeOf(t)),o=function(e){let t={},i={},n={};for(let[r,s]of Object.entries(e)){let e=s?.deprecatedFor;if(e)n[r]=Array.isArray(e)?e:[e];else{let e=function(e,t){switch(dn(t)){case"object":return dt(e,t);case"array":return dt(e,{type:"array",value:t,compare:!1});case"boolean":return dt(e,{type:"boolean",value:t});case"number":return dt(e,{type:"number",value:t});case"function":return dt(e,{type:"function",value:t,compare:!0});default:return{name:e,type:"unknown",value:t}}}(r,s);t[r]=e,i[r]=e.value}}return{propTypes:t,defaultProps:i,deprecatedProps:n}}(function(e,t){return dr(e,t)&&e[t]}(t,"defaultProps")||{}),a=Object.assign(Object.create(null),s,o.defaultProps),l=Object.assign(Object.create(null),s?.[rr],o.propTypes),c=Object.assign(Object.create(null),s?.[rs],o.deprecatedProps);for(let t of i){let i=e(t.constructor);i&&(Object.assign(a,i),Object.assign(l,i[rr]),Object.assign(c,i[rs]))}return Object.defineProperties(a,{id:{writable:!0,value:((r=(n=t).componentName)||tD.warn(`${n.name}.componentName not specified`)(),r||n.name)}}),function(e,t){let i={},n={};for(let e in t){let r=t[e],{name:s,value:o}=r;r.async&&(i[s]=o,n[s]=function(e){return{enumerable:!0,set(t){"string"==typeof t||t instanceof Promise||l9(t)?this[ra][e]=t:this[rl][e]=t},get(){if(this[rl]){if(e in this[rl])return this[rl][e]||this[ro][e];if(e in this[ra]){let t=this[rn]&&this[rn].internalState;if(t&&t.hasAsyncProp(e))return t.getAsyncProp(e)||this[ro][e]}}return this[ro][e]}}}(s))}e[ro]=i,e[ra]={},Object.defineProperties(e,n)}(a,l),function(e,t){for(let i in t)Object.defineProperty(e,i,{enumerable:!1,set(e){let n=`${this.id}: ${i}`;for(let n of t[i])dr(this,n)||(this[n]=e);tD.deprecated(n,t[i].join("/"))()}})}(a,c),a[rr]=l,a[rs]=c,0!==i.length||dr(t,"_propTypes")||(t._propTypes=l),a}(t,i||[]))}(e.constructor,i));n[rn]=e,n[ra]={},n[rl]={};for(let e=0;e<t.length;++e){let i=t[e];for(let e in i)n[e]=i[e]}return Object.freeze(n),n}(this,e),this.id=this.props.id,this.count=ds++}clone(e){let{props:t}=this,i={};for(let e in t[ro])e in t[rl]?i[e]=t[rl][e]:e in t[ra]&&(i[e]=t[ra][e]);return new this.constructor({...t,...i,...e})}}da.componentName="Component",da.defaultProps={};let dl=da,dc=Object.freeze({});class dd{constructor(e){this.component=e,this.asyncProps={},this.onAsyncPropUpdated=()=>{},this.oldProps=null,this.oldAsyncProps=null}finalize(){for(let e in this.asyncProps){let t=this.asyncProps[e];t&&t.type&&t.type.release&&t.type.release(t.resolvedValue,t.type,this.component)}this.asyncProps={},this.component=null,this.resetOldProps()}getOldProps(){return this.oldAsyncProps||this.oldProps||dc}resetOldProps(){this.oldAsyncProps=null,this.oldProps=this.component?this.component.props:null}hasAsyncProp(e){return e in this.asyncProps}getAsyncProp(e){let t=this.asyncProps[e];return t&&t.resolvedValue}isAsyncPropLoading(e){if(e){let t=this.asyncProps[e];return!!(t&&t.pendingLoadCount>0&&t.pendingLoadCount!==t.resolvedLoadCount)}for(let e in this.asyncProps)if(this.isAsyncPropLoading(e))return!0;return!1}reloadAsyncProp(e,t){this._watchPromise(e,Promise.resolve(t))}setAsyncProps(e){this.component=e[rn]||this.component;let t=e[rl]||{},i=e[ra]||e,n=e[ro]||{};for(let e in t){let i=t[e];this._createAsyncPropData(e,n[e]),this._updateAsyncProp(e,i),t[e]=this.getAsyncProp(e)}for(let e in i){let t=i[e];this._createAsyncPropData(e,n[e]),this._updateAsyncProp(e,t)}}_fetch(e,t){return null}_onResolve(e,t){}_onError(e,t){}_updateAsyncProp(e,t){if(this._didAsyncInputValueChange(e,t)){if("string"==typeof t&&(t=this._fetch(e,t)),t instanceof Promise)return void this._watchPromise(e,t);if(l9(t))return void this._resolveAsyncIterable(e,t);this._setPropValue(e,t)}}_freezeAsyncOldProps(){if(!this.oldAsyncProps&&this.oldProps)for(let e in this.oldAsyncProps=Object.create(this.oldProps),this.asyncProps)Object.defineProperty(this.oldAsyncProps,e,{enumerable:!0,value:this.oldProps[e]})}_didAsyncInputValueChange(e,t){let i=this.asyncProps[e];return t!==i.resolvedValue&&t!==i.lastValue&&(i.lastValue=t,!0)}_setPropValue(e,t){this._freezeAsyncOldProps();let i=this.asyncProps[e];i&&(t=this._postProcessValue(i,t),i.resolvedValue=t,i.pendingLoadCount++,i.resolvedLoadCount=i.pendingLoadCount)}_setAsyncPropValue(e,t,i){let n=this.asyncProps[e];n&&i>=n.resolvedLoadCount&&void 0!==t&&(this._freezeAsyncOldProps(),n.resolvedValue=t,n.resolvedLoadCount=i,this.onAsyncPropUpdated(e,t))}_watchPromise(e,t){let i=this.asyncProps[e];if(i){i.pendingLoadCount++;let n=i.pendingLoadCount;t.then(t=>{!this.component||n<i.resolvedLoadCount||(t=this._postProcessValue(i,t),this._setAsyncPropValue(e,t,n),this._onResolve(e,t))}).catch(t=>{this._onError(e,t)})}}async _resolveAsyncIterable(e,t){if("data"!==e)return void this._setPropValue(e,t);let i=this.asyncProps[e];if(!i)return;i.pendingLoadCount++;let n=i.pendingLoadCount,r=[],s=0;for await(let i of t){if(!this.component)return;let{dataTransform:t}=this.component.props;Object.defineProperty(r=t?t(i,r):r.concat(i),"__diff",{enumerable:!1,value:[{startRow:s,endRow:r.length}]}),s=r.length,this._setAsyncPropValue(e,r,n)}this._onResolve(e,r)}_postProcessValue(e,t){let i=e.type;return i&&this.component&&(i.release&&i.release(e.resolvedValue,i,this.component),i.transform)?i.transform(t,i,this.component):t}_createAsyncPropData(e,t){if(!this.asyncProps[e]){let i=this.component&&this.component.props[rr];this.asyncProps[e]={type:i&&i[e],lastValue:null,resolvedValue:t,pendingLoadCount:0,resolvedLoadCount:0}}}}class dh extends dd{constructor({attributeManager:e,layer:t}){super(t),this.attributeManager=e,this.needsRedraw=!0,this.needsUpdate=!0,this.subLayers=null,this.usesPickingColorCache=!1,this.disabledPickingIndices=[]}get layer(){return this.component}_fetch(e,t){let i=this.layer,n=i?.props.fetch;return n?n(t,{propName:e,layer:i}):super._fetch(e,t)}_onResolve(e,t){let i=this.layer;if(i){let n=i.props.onDataLoad;"data"===e&&n&&n(t,{propName:e,layer:i})}}_onError(e,t){let i=this.layer;i&&i.raiseError(t,`loading ${e} of ${this.layer}`)}}let du=Object.freeze([]),dp=iO(({oldViewport:e,viewport:t})=>e.equals(t)),df=new Uint8ClampedArray(0);function dg(e){return e.rowIndexes||e.pickingColors||e.instancePickingColors}function dm(e){return e.rowIndexes}function dv(e){return e.pickingColors||e.instancePickingColors}let d_={data:{type:"data",value:du,async:!0},dataComparator:{type:"function",value:null,optional:!0},_dataDiff:{type:"function",value:e=>e&&e.__diff,optional:!0},dataTransform:{type:"function",value:null,optional:!0},onDataLoad:{type:"function",value:null,optional:!0},onError:{type:"function",value:null,optional:!0},fetch:{type:"function",value:(e,{propName:t,layer:i,loaders:n,loadOptions:r,signal:s})=>{let{resourceManager:o}=i.context;r=r||i.getLoadOptions(),n=n||i.props.loaders,s&&(r={...r,core:{...r?.core,fetch:{...r?.core?.fetch,signal:s}}});let a=o.contains(e);return(a||r||(o.add({resourceId:e,data:sB(e,n),persistent:!1}),a=!0),a)?o.subscribe({resourceId:e,onChange:e=>i.internalState?.reloadAsyncProp(t,e),consumerId:i.id,requestId:t}):sB(e,n,r)}},updateTriggers:{},visible:!0,pickable:!1,opacity:{type:"number",min:0,max:1,value:1},operation:"draw",onHover:{type:"function",value:null,optional:!0},onClick:{type:"function",value:null,optional:!0},onDragStart:{type:"function",value:null,optional:!0},onDrag:{type:"function",value:null,optional:!0},onDragEnd:{type:"function",value:null,optional:!0},coordinateSystem:"default",coordinateOrigin:{type:"array",value:[0,0,0],compare:!0},modelMatrix:{type:"array",value:null,compare:!0,optional:!0},wrapLongitude:!1,positionFormat:"XYZ",colorFormat:"RGBA",parameters:{type:"object",value:{},optional:!0,compare:2},loadOptions:{type:"object",value:null,optional:!0,ignore:!0},transitions:null,extensions:[],loaders:{type:"array",value:[],optional:!0,ignore:!0},getPolygonOffset:{type:"function",value:({layerIndex:e})=>[0,-(100*e)]},highlightedObjectIndex:null,autoHighlight:!1,highlightColor:{type:"accessor",value:[0,0,128,128]}};class dy extends dl{constructor(){super(...arguments),this.internalState=null,this.lifecycle="Awaiting state",this.parent=null}static get componentName(){return Object.prototype.hasOwnProperty.call(this,"layerName")?this.layerName:""}get root(){let e=this;for(;e.parent;)e=e.parent;return e}toString(){let e=this.constructor.layerName||this.constructor.name;return`${e}({id: '${this.props.id}'})`}project(e){om(this.internalState);let t=this.internalState.viewport||this.context.viewport,[i,n,r]=n$(c8(e,{viewport:t,modelMatrix:this.props.modelMatrix,coordinateOrigin:this.props.coordinateOrigin,coordinateSystem:this.props.coordinateSystem}),t.pixelProjectionMatrix);return 2===e.length?[i,n]:[i,n,r]}unproject(e){return om(this.internalState),(this.internalState.viewport||this.context.viewport).unproject(e)}projectPosition(e,t){return om(this.internalState),function(e,t){let{viewport:i,coordinateSystem:n,coordinateOrigin:r,modelMatrix:s,fromCoordinateSystem:o,fromCoordinateOrigin:a}=function(e){let{viewport:t,modelMatrix:i,coordinateOrigin:n}=e,{coordinateSystem:r,fromCoordinateSystem:s,fromCoordinateOrigin:o}=e;return"default"===r&&(r=t.isGeospatial?"lnglat":"cartesian"),void 0===s?s=r:"default"===s&&(s=t.isGeospatial?"lnglat":"cartesian"),void 0===o&&(o=n),{viewport:t,coordinateSystem:r,coordinateOrigin:n,modelMatrix:i,fromCoordinateSystem:s,fromCoordinateOrigin:o}}(t),{autoOffset:l=!0}=t,{geospatialOrigin:c=c6,shaderCoordinateOrigin:d=c6,offsetMode:h=!1}=l?iV(i,n,r):{},u=c8(e,{viewport:i,modelMatrix:s,coordinateSystem:o,coordinateOrigin:a,offsetMode:h});if(h){let e=i.projectPosition(c||d);a9.sub(u,u,e)}return u}(e,{viewport:this.internalState.viewport||this.context.viewport,modelMatrix:this.props.modelMatrix,coordinateOrigin:this.props.coordinateOrigin,coordinateSystem:this.props.coordinateSystem,...t})}get isComposite(){return!1}get isDrawable(){return!0}setState(e){this.setChangeFlags({stateChanged:!0}),Object.assign(this.state,e),this.setNeedsRedraw()}setNeedsRedraw(){this.internalState&&(this.internalState.needsRedraw=!0)}setNeedsUpdate(){this.internalState&&(this.context.layerManager.setNeedsUpdate(String(this)),this.internalState.needsUpdate=!0)}get isLoaded(){return!!this.internalState&&!this.internalState.isAsyncPropLoading()}get wrapLongitude(){return this.props.wrapLongitude}isPickable(){return this.props.pickable&&this.props.visible}getModels(){let e=this.state;return e&&(e.models||e.model&&[e.model])||[]}setShaderModuleProps(...e){for(let t of this.getModels())t.shaderInputs.setProps(...e)}getAttributeManager(){return this.internalState&&this.internalState.attributeManager}getCurrentLayer(){return this.internalState&&this.internalState.layer}getLoadOptions(){return this.props.loadOptions}use64bitPositions(){let{coordinateSystem:e}=this.props;return"default"===e||"lnglat"===e||"cartesian"===e}onHover(e,t){return!!this.props.onHover&&(this.props.onHover(e,t)||!1)}onClick(e,t){return!!this.props.onClick&&(this.props.onClick(e,t)||!1)}nullPickingColor(){return[0,0,0]}encodePickingColor(e,t=[]){return t[0]=e+1&255,t[1]=e+1>>8&255,t[2]=e+1>>8>>8&255,t}decodePickingColor(e){om(e instanceof Uint8Array);let[t,i,n]=e;return t+256*i+65536*n-1}getNumInstances(){if(Number.isFinite(this.props.numInstances))return this.props.numInstances;if(this.state&&void 0!==this.state.numInstances)return this.state.numInstances;var e,t,i=this.props.data;if(null===(e=i)||"object"!=typeof e)throw Error("count(): argument not an object");if("function"==typeof i.count)return i.count();if(Number.isFinite(i.size))return i.size;if(Number.isFinite(i.length))return i.length;if(null!==(t=i)&&"object"==typeof t&&t.constructor===Object)return Object.keys(i).length;throw Error("count(): argument not a container")}getStartIndices(){return this.props.startIndices?this.props.startIndices:this.state&&this.state.startIndices?this.state.startIndices:null}getBounds(){return this.getAttributeManager()?.getBounds(["positions","instancePositions"])}getShaders(e){for(let t of(e=c4(e,{disableWarnings:!0,modules:this.context.defaultShaderModules}),this.props.extensions))e=c4(e,t.getShaders.call(this,t));return e}shouldUpdateState(e){return e.changeFlags.propsOrDataChanged}updateState(e){let t=this.getAttributeManager(),{dataChanged:i}=e.changeFlags;if(i&&t)if(Array.isArray(i))for(let e of i)t.invalidateAll(e);else t.invalidateAll();if(t){let{props:i}=e,n=this.internalState.hasPickingBuffer,r=Number.isInteger(i.highlightedObjectIndex)||!!i.pickable||i.extensions.some(e=>e.getNeedsPickingBuffer.call(this,e));if(n!==r){this.internalState.hasPickingBuffer=r;let e=dg(t.attributes);e&&(r&&e.constant&&(e.constant=!1,t.invalidate(e.id)),e.value||r||(e.constant=!0,e.value=dm(t.attributes)?[0xffffff]:[0,0,0]))}}}finalizeState(e){for(let e of this.getModels())e.destroy();let t=this.getAttributeManager();t&&t.finalize(),this.context&&this.context.resourceManager.unsubscribe({consumerId:this.id}),this.internalState&&(this.internalState.uniformTransitions.clear(),this.internalState.finalize())}draw(e){for(let t of this.getModels())t.draw(e.renderPass)}getPickingInfo({info:e,mode:t,sourceLayer:i}){let{index:n}=e;return n>=0&&Array.isArray(this.props.data)&&(e.object=this.props.data[n]),e}raiseError(e,t){t&&(e=Error(`${t}: ${e.message}`,{cause:e})),this.props.onError?.(e)||this.context?.onError?.(e,this)}getNeedsRedraw(e={clearRedrawFlags:!1}){return this._getNeedsRedraw(e)}needsUpdate(){return!!this.internalState&&(this.internalState.needsUpdate||this.hasUniformTransition()||this.shouldUpdateState(this._getUpdateParams()))}hasUniformTransition(){return this.internalState?.uniformTransitions.active||!1}activateViewport(e){if(!this.internalState)return;let t=this.internalState.viewport;this.internalState.viewport=e,t&&dp({oldViewport:t,viewport:e})||(this.setChangeFlags({viewportChanged:!0}),this.isComposite?this.needsUpdate()&&this.setNeedsUpdate():this._update())}invalidateAttribute(e="all"){let t=this.getAttributeManager();t&&("all"===e?t.invalidateAll():t.invalidate(e))}updateAttributes(e){let t=!1;for(let i in e)e[i].layoutChanged()&&(t=!0);for(let i of this.getModels())this._setModelAttributes(i,e,t)}_updateAttributes(){let e=this.getAttributeManager();if(!e)return;let t=this.props,i=this.getNumInstances(),n=this.getStartIndices();e.update({data:t.data,numInstances:i,startIndices:n,props:t,transitions:t.transitions,buffers:t.data.attributes,context:this});let r=e.getChangedAttributes({clearChangedFlags:!0});this.updateAttributes(r)}_updateAttributeTransition(){let e=this.getAttributeManager();e&&e.updateTransition()}_updateUniformTransition(){let{uniformTransitions:e}=this.internalState;if(e.active){let t=e.update(),i=Object.create(this.props);for(let e in t)Object.defineProperty(i,e,{value:t[e]});return i}return this.props}calculateInstancePickingColors(e,{numInstances:t}){if(e.constant)return;let i=Math.floor(df.length/4);this.internalState.usesPickingColorCache=!0;let n=t>0&&0===df[0];if(i<t||n){t>0xffffff&&tD.warn("Layer has too many data objects. Picking might not be able to distinguish all objects.")();let e=Math.floor((df=sV.allocate(df,t,{size:4,copy:!0,maxCount:Math.max(t,0xffffff)})).length/4),r=[0,0,0],s=n?0:i;for(let t=s;t<e;t++)this.encodePickingColor(t,r),df[4*t+0]=r[0],df[4*t+1]=r[1],df[4*t+2]=r[2],df[4*t+3]=0}e.value=df.subarray(0,4*t)}_setModelAttributes(e,t,i=!1){if(!Object.keys(t).length)return;let n=this.getAttributeManager();if(n?.hasBufferGroups())return void this._setGroupedModelAttributes(e,n,t);if(i){let i=this.getAttributeManager();e.setBufferLayout(i.getBufferLayouts(e)),t=i.getAttributes()}let r=e.userData?.excludeAttributes||{},s={},o={};for(let i in t){if(r[i])continue;let n=t[i].getValue();for(let r in n){let a=n[r];a instanceof an.f?t[i].settings.isIndexed?e.setIndexBuffer(a):s[r]=a:a&&(o[r]=a)}}e.setAttributes(s),e.setConstantAttributes(o)}_setGroupedModelAttributes(e,t,i){let n=e.userData?.excludeAttributes||{},r=t.getBufferGroupBindings(i,e,n);e.setBufferLayout(r.bufferLayouts);let s={...r.buffers},o={},a=t.getAttributes();for(let t in a){if(n[t]||r.groupedAttributeIds.has(t))continue;let i=a[t],l=i.getValue();for(let t in l){let n=l[t];n instanceof an.f?i.settings.isIndexed?e.setIndexBuffer(n):s[t]=n:n&&(o[t]=n)}}e.setAttributes(s),e.setConstantAttributes(o)}disablePickingIndex(e){let t=this.props.data;if(!("attributes"in t))return void this._disablePickingIndex(e);let i=this.getAttributeManager().attributes,n=dm(i),r=dv(i),s=n&&t.attributes&&t.attributes[n.id];if(s&&s.value){let i=s.value;for(let r=0;r<t.length;r++)i[n.getVertexOffset(r)]===e&&this._disablePickingIndex(r);return}let o=r&&t.attributes&&t.attributes[r.id];if(o&&o.value){let i=o.value,n=this.encodePickingColor(e);for(let e=0;e<t.length;e++){let t=r.getVertexOffset(e);i[t]===n[0]&&i[t+1]===n[1]&&i[t+2]===n[2]&&this._disablePickingIndex(e)}}else this._disablePickingIndex(e)}_disablePickingIndex(e){let t=this.getAttributeManager().attributes,i=dm(t);if(i){let t=i.getVertexOffset(e),n=new Uint32Array(i.getVertexOffset(e+1)-t);n.fill(0xffffff),i.buffer.write(n,t*n.BYTES_PER_ELEMENT);return}let n=dv(t);if(!n){var r;this.internalState&&(r=this.internalState.disabledPickingIndices,10===r.length?tD.warn("pickMultipleObjects can only exclude 10 previously picked objects for layers without picking buffers")():r.push(e));return}let s=n.getVertexOffset(e),o=n.getVertexOffset(e+1);n.buffer.write(new Uint8Array(o-s),s)}restorePickingColors(){let e=this.getAttributeManager().attributes,t=dg(e);if(!t){this.internalState&&(this.internalState.disabledPickingIndices.length=0);return}let i=dv(e);this.internalState.usesPickingColorCache&&i&&i.value.buffer!==df.buffer&&(i.value=df.subarray(0,i.value.length)),t.updateSubBuffer({startOffset:0})}_initialize(){om(!this.internalState),ru("layer.initialize",this);let e=this._getAttributeManager();for(let t of(this.internalState=new dh({attributeManager:e,layer:this}),this._clearChangeFlags(),this.state={},Object.defineProperty(this.state,"attributeManager",{get:()=>(tD.deprecated("layer.state.attributeManager","layer.getAttributeManager()")(),e)}),this.internalState.uniformTransitions=new c0(this.context.timeline),this.internalState.onAsyncPropUpdated=this._onAsyncPropUpdated.bind(this),this.internalState.setAsyncProps(this.props),this.initializeState(this.context),this.props.extensions))t.initializeState.call(this,this.context,t);this.setChangeFlags({dataChanged:"init",propsChanged:"init",viewportChanged:!0,extensionsChanged:!0}),this._update()}_transferState(e){ru("layer.matched",this,this===e);let{state:t,internalState:i}=e;this!==e&&(this.internalState=i,this.state=t,this.internalState.setAsyncProps(this.props),this._diffProps(this.props,this.internalState.getOldProps()))}_update(){let e=this.needsUpdate();if(ru("layer.update",this,e),!e)return;this.context.stats.get("Layer updates").incrementCount();let t=this.props,i=this.context,n=this.internalState,r=i.viewport,s=this._updateUniformTransition();n.propsInTransition=s,i.viewport=n.viewport||r,this.props=s;try{let e=this._getUpdateParams(),t=this.getModels();if(i.device)this.updateState(e);else try{this.updateState(e)}catch(e){}for(let t of this.props.extensions)t.updateState.call(this,e,t);this.setNeedsRedraw(),this._updateAttributes();let n=this.getModels()[0]!==t[0];this._postUpdate(e,n)}finally{i.viewport=r,this.props=t,this._clearChangeFlags(),n.needsUpdate=!1,n.resetOldProps()}}_finalize(){for(let e of(ru("layer.finalize",this),this.finalizeState(this.context),this.props.extensions))e.finalizeState.call(this,this.context,e)}_drawLayer({renderPass:e,shaderModuleProps:t=null,uniforms:i={},parameters:n={}}){this._updateAttributeTransition();let r=this.props,s=this.context;this.props=this.internalState.propsInTransition||r;try{t&&this.setShaderModuleProps(t);let{getPolygonOffset:r}=this.props,o=r&&r(i)||[0,0];s.device instanceof lJ.WebGLDevice&&s.device.setParametersWebGL({polygonOffset:o});let a=s.device instanceof lJ.WebGLDevice?null:function(e){let{blendConstant:t,...i}=e;return t?{pipelineParameters:i,renderPassParameters:{blendConstant:t}}:{pipelineParameters:i}}(n);if(function(e,t,i,n){for(let r of e)"webgpu"===r.device.type?(function(e,t){let i=t.props.framebuffer||(t.framebuffer??null);if(!i)return;let n=i.colorAttachments.map(e=>e?.texture?.format??null),r=i.depthStencilAttachment?.texture?.format;(!function(e,t){if(e===t)return!0;if(!e||!t||e.length!==t.length)return!1;for(let i=0;i<e.length;i++)if(e[i]!==t[i])return!1;return!0}(e.props.colorAttachmentFormats,n)||e.props.depthStencilAttachmentFormat!==r)&&(e.props.colorAttachmentFormats=n,e.props.depthStencilAttachmentFormat=r,e._setPipelineNeedsUpdate("attachment formats"))}(r,t),r.setParameters({...r.parameters,...n?.pipelineParameters})):r.setParameters(i)}(this.getModels(),e,n,a),s.device instanceof lJ.WebGLDevice)s.device.withParametersWebGL(n,()=>{let r={renderPass:e,shaderModuleProps:t,uniforms:i,parameters:n,context:s};for(let e of this.props.extensions)e.draw.call(this,r,e);this.draw(r)});else{a?.renderPassParameters&&e.setParameters(a.renderPassParameters);let r={renderPass:e,shaderModuleProps:t,uniforms:i,parameters:n,context:s};for(let e of this.props.extensions)e.draw.call(this,r,e);this.draw(r)}}finally{this.props=r}}getChangeFlags(){return this.internalState?.changeFlags}setChangeFlags(e){if(!this.internalState)return;let{changeFlags:t}=this.internalState;for(let i in e)if(e[i]){let n=!1;if("dataChanged"===i){let r=e[i],s=t[i];r&&Array.isArray(s)&&(t.dataChanged=Array.isArray(r)?s.concat(r):r,n=!0)}t[i]||(t[i]=e[i],n=!0),n&&ru("layer.changeFlag",this,i,e)}let i=!!(t.dataChanged||t.updateTriggersChanged||t.propsChanged||t.extensionsChanged);t.propsOrDataChanged=i,t.somethingChanged=i||t.viewportChanged||t.stateChanged}_clearChangeFlags(){this.internalState.changeFlags={dataChanged:!1,propsChanged:!1,updateTriggersChanged:!1,viewportChanged:!1,stateChanged:!1,extensionsChanged:!1,propsOrDataChanged:!1,somethingChanged:!1}}_diffProps(e,t){let i,n,r,s=(i=c1({newProps:e,oldProps:t,propTypes:e[rr],ignoreProps:{data:null,updateTriggers:null,extensions:null,transitions:null}}),n=function(e,t){if(null===t)return"oldProps is null, initial diff";let i=!1,{dataComparator:n,_dataDiff:r}=e;return n?n(e.data,t.data)||(i="Data comparator detected a change"):e.data!==t.data&&(i="A new data container was supplied"),i&&r&&(i=r(e.data,t.data)||i),i}(e,t),r=!1,n||(r=function(e,t){if(null===t||"all"in e.updateTriggers&&c3(e,t,"all"))return{all:!0};let i={},n=!1;for(let r in e.updateTriggers)"all"!==r&&c3(e,t,r)&&(i[r]=!0,n=!0);return!!n&&i}(e,t)),{dataChanged:n,propsChanged:i,updateTriggersChanged:r,extensionsChanged:function(e,t){if(null===t)return!0;let i=t.extensions,{extensions:n}=e;if(n===i)return!1;if(!i||!n||n.length!==i.length)return!0;for(let e=0;e<n.length;e++)if(!n[e].equals(i[e]))return!0;return!1}(e,t),transitionsChanged:function(e,t){if(!e.transitions)return!1;let i={},n=e[rr],r=!1;for(let s in e.transitions){let o=n[s],a=o&&o.type;("number"===a||"color"===a||"array"===a)&&c2(e[s],t[s],o)&&(i[s]=!0,r=!0)}return!!r&&i}(e,t)});if(s.updateTriggersChanged)for(let e in s.updateTriggersChanged)s.updateTriggersChanged[e]&&this.invalidateAttribute(e);if(s.transitionsChanged)for(let i in s.transitionsChanged)this.internalState.uniformTransitions.add(i,t[i],e[i],e.transitions?.[i]);return this.setChangeFlags(s)}validateProps(){!function(e){let t=e[rr];for(let i in t){let n=t[i],{validate:r}=n;if(r&&!r(e[i],n))throw Error(`Invalid prop ${i}: ${e[i]}`)}}(this.props)}updateAutoHighlight(e){this.props.autoHighlight&&!Number.isInteger(this.props.highlightedObjectIndex)&&this._updateAutoHighlight(e)}_updateAutoHighlight(e){let t={highlightedObjectColor:e.picked?e.color:null},{highlightColor:i}=this.props;e.picked&&"function"==typeof i&&(t.highlightColor=i(e)),this.setShaderModuleProps({picking:t}),this.setNeedsRedraw()}_getAttributeManager(){let e=this.context;return new cX(e.device,{id:this.props.id,stats:e.stats,timeline:e.timeline})}_postUpdate(e,t){let{props:i,oldProps:n}=e,r=this.state.model;r?.isInstanced&&r.setInstanceCount(this.getNumInstances());let{autoHighlight:s,highlightedObjectIndex:o,highlightColor:a}=i;if(t||n.autoHighlight!==s||n.highlightedObjectIndex!==o||n.highlightColor!==a){let e={};Array.isArray(a)&&(e.highlightColor=a),(t||n.autoHighlight!==s||o!==n.highlightedObjectIndex)&&(e.highlightedObjectColor=Number.isFinite(o)&&o>=0?this.encodePickingColor(o):null),this.setShaderModuleProps({picking:e})}}_getUpdateParams(){return{props:this.props,oldProps:this.internalState.getOldProps(),context:this.context,changeFlags:this.internalState.changeFlags}}_getNeedsRedraw(e){if(!this.internalState)return!1;let t=!1;t=this.internalState.needsRedraw&&this.id;let i=this.getAttributeManager(),n=!!i&&i.getNeedsRedraw(e);if(t=t||n)for(let e of this.props.extensions)e.onNeedsRedraw.call(this,e);return this.internalState.needsRedraw=this.internalState.needsRedraw&&!e.clearRedrawFlags,t}_onAsyncPropUpdated(){this._diffProps(this.props,this.internalState.getOldProps()),this.setNeedsUpdate()}}dy.defaultProps=d_,dy.layerName="Layer";let dx=dy;var db=e.i(87809),dw=e.i(60543);let dP=`\
layout(std140) uniform scatterplotUniforms {
  float radiusScale;
  float radiusMinPixels;
  float radiusMaxPixels;
  float lineWidthScale;
  float lineWidthMinPixels;
  float lineWidthMaxPixels;
  float stroked;
  float filled;
  bool antialiasing;
  bool billboard;
  highp int radiusUnits;
  highp int lineWidthUnits;
} scatterplot;
`,dC={name:"scatterplot",vs:dP,fs:dP,source:"",uniformTypes:{radiusScale:"f32",radiusMinPixels:"f32",radiusMaxPixels:"f32",lineWidthScale:"f32",lineWidthMinPixels:"f32",lineWidthMaxPixels:"f32",stroked:"f32",filled:"f32",antialiasing:"f32",billboard:"f32",radiusUnits:"i32",lineWidthUnits:"i32"}},dS=`\
#version 300 es
#define SHADER_NAME scatterplot-layer-vertex-shader
in vec3 positions;
in vec3 instancePositions;
in vec3 instancePositions64Low;
in float instanceRadius;
in float instanceLineWidths;
in vec4 instanceFillColors;
in vec4 instanceLineColors;
#ifdef USE_ROW_INDEXES
in float rowIndexes;
#endif
in vec2 instancePixelOffset;
out vec4 vFillColor;
out vec4 vLineColor;
out vec2 unitPosition;
out float innerUnitRadius;
out float outerRadiusPixels;
void main(void) {
geometry.worldPosition = instancePositions;
outerRadiusPixels = clamp(
project_size_to_pixel(scatterplot.radiusScale * instanceRadius, scatterplot.radiusUnits),
scatterplot.radiusMinPixels, scatterplot.radiusMaxPixels
);
float lineWidthPixels = clamp(
project_size_to_pixel(scatterplot.lineWidthScale * instanceLineWidths, scatterplot.lineWidthUnits),
scatterplot.lineWidthMinPixels, scatterplot.lineWidthMaxPixels
);
outerRadiusPixels += scatterplot.stroked * lineWidthPixels / 2.0;
float edgePadding = scatterplot.antialiasing ? (outerRadiusPixels + SMOOTH_EDGE_RADIUS) / outerRadiusPixels : 1.0;
unitPosition = edgePadding * positions.xy;
geometry.uv = unitPosition;
#ifdef USE_ROW_INDEXES
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
#else
geometry.pickingColor = picking_getPickingColorFromInstanceID();
#endif
innerUnitRadius = 1.0 - scatterplot.stroked * lineWidthPixels / outerRadiusPixels;
if (scatterplot.billboard) {
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0), geometry.position);
gl_Position = project_globe_billboard_clipspace(gl_Position, geometry.position.xyz);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
vec3 offset = edgePadding * positions * outerRadiusPixels;
offset.xy += instancePixelOffset;
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position.xy += project_pixel_size_to_clipspace(offset.xy);
if (project_globe_is_occluded(geometry.position.xyz)) {
gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
}
} else {
vec3 offset = edgePadding * positions * project_pixel_size(outerRadiusPixels);
offset.xy += project_pixel_size(instancePixelOffset);
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, offset, geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
vFillColor = vec4(instanceFillColors.rgb, instanceFillColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vFillColor, geometry);
vLineColor = vec4(instanceLineColors.rgb, instanceLineColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vLineColor, geometry);
}
`,dE=`\
#version 300 es
#define SHADER_NAME scatterplot-layer-fragment-shader
precision highp float;
in vec4 vFillColor;
in vec4 vLineColor;
in vec2 unitPosition;
in float innerUnitRadius;
in float outerRadiusPixels;
out vec4 fragColor;
void main(void) {
geometry.uv = unitPosition;
float distToCenter = length(unitPosition) * outerRadiusPixels;
float inCircle = scatterplot.antialiasing ?
smoothedge(distToCenter, outerRadiusPixels) :
step(distToCenter, outerRadiusPixels);
if (inCircle == 0.0) {
discard;
}
if (scatterplot.stroked > 0.5) {
float isLine = scatterplot.antialiasing ?
smoothedge(innerUnitRadius * outerRadiusPixels, distToCenter) :
step(innerUnitRadius * outerRadiusPixels, distToCenter);
if (scatterplot.filled > 0.5) {
fragColor = mix(vFillColor, vLineColor, isLine);
} else {
if (isLine == 0.0) {
discard;
}
fragColor = vec4(vLineColor.rgb, vLineColor.a * isLine);
}
} else if (scatterplot.filled < 0.5) {
discard;
} else {
fragColor = vFillColor;
}
fragColor.a *= inCircle;
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`,dM=`\
// Main shaders

struct ScatterplotUniforms {
  radiusScale: f32,
  radiusMinPixels: f32,
  radiusMaxPixels: f32,
  lineWidthScale: f32,
  lineWidthMinPixels: f32,
  lineWidthMaxPixels: f32,
  stroked: f32,
  filled: i32,
  antialiasing: i32,
  billboard: i32,
  radiusUnits: i32,
  lineWidthUnits: i32,
};

@group(0) @binding(0) var<uniform> scatterplot: ScatterplotUniforms;

struct Attributes {
  @builtin(instance_index) instanceIndex : u32,
  @builtin(vertex_index) vertexIndex : u32,
  @location(0) positions: vec3<f32>,
  @location(1) instancePositions: vec3<f32>,
  @location(2) instancePositions64Low: vec3<f32>,
  @location(3) instanceRadius: f32,
  @location(4) instanceLineWidths: f32,
  @location(5) instanceFillColors: vec4<f32>,
  @location(6) instanceLineColors: vec4<f32>,
  @location(7) instancePixelOffset: vec2<f32>,
  PICKING_COLOR_ATTRIBUTE
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vFillColor: vec4<f32>,
  @location(1) vLineColor: vec4<f32>,
  @location(2) unitPosition: vec2<f32>,
  @location(3) innerUnitRadius: f32,
  @location(4) outerRadiusPixels: f32,
  @location(5) pickingColor: vec3<f32>,
  @location(6) clipCoordinates: vec2<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var varyings: Varyings;

  // Draw an inline geometry constant array clip space triangle to verify that rendering works.
  // var positions = array<vec2<f32>, 3>(vec2(0.0, 0.5), vec2(-0.5, -0.5), vec2(0.5, -0.5));
  // if (attributes.instanceIndex == 0) {
  //   varyings.position = vec4<f32>(positions[attributes.vertexIndex], 0.0, 1.0);
  //   return varyings;
  // }

  geometry.worldPosition = attributes.instancePositions;

  // Multiply out radius and clamp to limits
  varyings.outerRadiusPixels = clamp(
    project_unit_size_to_pixel(scatterplot.radiusScale * attributes.instanceRadius, scatterplot.radiusUnits),
    scatterplot.radiusMinPixels, scatterplot.radiusMaxPixels
  );

  // Multiply out line width and clamp to limits
  let lineWidthPixels = clamp(
    project_unit_size_to_pixel(scatterplot.lineWidthScale * attributes.instanceLineWidths, scatterplot.lineWidthUnits),
    scatterplot.lineWidthMinPixels, scatterplot.lineWidthMaxPixels
  );

  // outer radius needs to offset by half stroke width
  varyings.outerRadiusPixels += scatterplot.stroked * lineWidthPixels / 2.0;
  // Expand geometry to accommodate edge smoothing
  // WGSL selects the second value when the condition is true, so keep the antialiased path second.
  let edgePadding = select(
    1.0,
    (varyings.outerRadiusPixels + SMOOTH_EDGE_RADIUS) / varyings.outerRadiusPixels,
    scatterplot.antialiasing != 0
  );

  // position on the containing square in [-1, 1] space
  varyings.unitPosition = edgePadding * attributes.positions.xy;
  geometry.uv = varyings.unitPosition;
  geometry.pickingColor = PICKING_COLOR_VALUE;

  varyings.innerUnitRadius = 1.0 - scatterplot.stroked * lineWidthPixels / varyings.outerRadiusPixels;

  if (scatterplot.billboard != 0) {
    let projectedPosition = project_position_to_clipspace_and_commonspace(
      attributes.instancePositions,
      attributes.instancePositions64Low,
      vec3<f32>(0.0)
    );
    geometry.position = projectedPosition.commonPosition;
    varyings.position = project_globe_billboard_clipspace(projectedPosition.clipPosition, geometry.position.xyz);
    // DECKGL_FILTER_GL_POSITION(varyings.position, geometry);
    var offset = edgePadding * attributes.positions * varyings.outerRadiusPixels;
    offset = vec3<f32>(offset.xy + attributes.instancePixelOffset, offset.z);
    // DECKGL_FILTER_SIZE(offset, geometry);
    let clipPixels = project_pixel_size_to_clipspace(offset.xy);
    varyings.position = vec4<f32>(varyings.position.x + clipPixels.x, varyings.position.y + clipPixels.y, varyings.position.z, varyings.position.w);
    geometry.position = vec4<f32>(
      geometry.position.xy + project_pixel_size_vec2(offset.xy),
      geometry.position.zw
    );
    // Hide points whose anchor is behind the globe; culling handles non-billboard points
    if (project_globe_is_occluded(projectedPosition.commonPosition.xyz)) {
      varyings.position = vec4<f32>(0.0, 0.0, 2.0, 1.0);
    }
  } else {
    var offset = edgePadding * attributes.positions * project_pixel_size_float(varyings.outerRadiusPixels);
    offset = vec3<f32>(offset.xy + project_pixel_size_vec2(attributes.instancePixelOffset), offset.z);
    // DECKGL_FILTER_SIZE(offset, geometry);
    let projectedPosition = project_position_to_clipspace_and_commonspace(
      attributes.instancePositions,
      attributes.instancePositions64Low,
      offset
    );
    geometry.position = projectedPosition.commonPosition;
    varyings.position = projectedPosition.clipPosition;
    // DECKGL_FILTER_GL_POSITION(varyings.position, geometry);
  }

  varyings.clipCoordinates = clip_getCoordinates(geometry.position);
  clip_filterPosition(&varyings.position, geometry.worldPosition.xy);

  // Apply opacity to instance color, or return instance picking color
  varyings.vFillColor = vec4<f32>(attributes.instanceFillColors.rgb, attributes.instanceFillColors.a * layer.opacity);
  // DECKGL_FILTER_COLOR(varyings.vFillColor, geometry);
  varyings.vLineColor = vec4<f32>(attributes.instanceLineColors.rgb, attributes.instanceLineColors.a * layer.opacity);
  // DECKGL_FILTER_COLOR(varyings.vLineColor, geometry);
  varyings.pickingColor = geometry.pickingColor;

  return varyings;
}

@fragment
fn fragmentMain(varyings: Varyings) -> @location(0) vec4<f32> {
  // var geometry: Geometry;
  // geometry.uv = unitPosition;

  let distToCenter = length(varyings.unitPosition) * varyings.outerRadiusPixels;
  let inCircle = select(
    step(distToCenter, varyings.outerRadiusPixels),
    smoothedge(distToCenter, varyings.outerRadiusPixels),
    scatterplot.antialiasing != 0
  );

  if (inCircle == 0.0) {
    discard;
  }

  var fragColor: vec4<f32>;

  if (scatterplot.stroked != 0) {
    let isLine = select(
      step(varyings.innerUnitRadius * varyings.outerRadiusPixels, distToCenter),
      smoothedge(varyings.innerUnitRadius * varyings.outerRadiusPixels, distToCenter),
      scatterplot.antialiasing != 0
    );

    if (scatterplot.filled != 0) {
      fragColor = mix(varyings.vFillColor, varyings.vLineColor, isLine);
    } else {
      if (isLine == 0.0) {
        discard;
      }
      fragColor = vec4<f32>(varyings.vLineColor.rgb, varyings.vLineColor.a * isLine);
    }
  } else if (scatterplot.filled == 0) {
    discard;
  } else {
    fragColor = varyings.vFillColor;
  }

  fragColor.a *= inCircle;

  clip_filterColor(varyings.clipCoordinates);

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(varyings.pickingColor)) {
      discard;
    }
    return vec4<f32>(varyings.pickingColor, 1.0);
  }

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(varyings.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  // Apply premultiplied alpha as required by transparent canvas
  fragColor = deckgl_premultiplied_alpha(fragColor);

  return fragColor;
  // return vec4<f32>(0, 0, 1, 1);
}
`,dL={name:"clip",source:`\
struct ClipUniforms {
  enabled: i32,
  mode: i32,
  bounds: vec4<f32>,
  worldWidth: f32,
};

@group(2) @binding(auto) var<uniform> clipUniforms: ClipUniforms;

fn clip_isInBounds(coordinates: vec2<f32>) -> bool {
  return coordinates.x >= clipUniforms.bounds.x &&
    coordinates.y >= clipUniforms.bounds.y &&
    coordinates.x < clipUniforms.bounds.z &&
    coordinates.y < clipUniforms.bounds.w;
}

// Geometry-mode coordinates: flat (Mercator / cartesian) common space, matching the bounds set by
// ClipExtension.draw() in every projection mode including globe. Continuous within each triangle
// (the globe seam is moved opposite the camera); clip_filterColor wraps about the bounds centre.
fn clip_getCoordinates(commonPosition: vec4<f32>) -> vec2<f32> {
  return project_common_position_to_flat_continuous(
    commonPosition.xyz, project_common_position_to_flat(project.cameraPosition).x
  );
}

// Move a flat position to the world copy nearest the bounds centre, so bounds that cross the
// antimeridian (right edge unwrapped past one world width) clip correctly
fn clip_isGeometryInBounds(coordinates: vec2<f32>) -> bool {
  var position = coordinates;
  if (clipUniforms.worldWidth > 0.0) {
    let centerX = 0.5 * (clipUniforms.bounds.x + clipUniforms.bounds.z);
    position.x -= clipUniforms.worldWidth * floor((position.x - centerX) / clipUniforms.worldWidth + 0.5);
  }
  return clip_isInBounds(position);
}

fn clip_filterPosition(position: ptr<function, vec4<f32>>, instanceCoordinates: vec2<f32>) {
  if (
    clipUniforms.enabled != 0 &&
    clipUniforms.mode == 1 &&
    !clip_isInBounds(instanceCoordinates)
  ) {
    *position = vec4<f32>(2.0, 2.0, 2.0, 1.0);
  }
}

fn clip_filterColor(geometryCoordinates: vec2<f32>) {
  if (
    clipUniforms.enabled != 0 &&
    clipUniforms.mode == 0 &&
    !clip_isGeometryInBounds(geometryCoordinates)
  ) {
    discard;
  }
}
`,props:{},uniforms:{},bindingLayout:[{name:"clip",group:2}],uniformTypes:{enabled:"i32",mode:"i32",bounds:"vec4<f32>",worldWidth:"f32"},defaultUniforms:{enabled:0,mode:0,bounds:[0,0,1,1],worldWidth:0},getUniforms(e={}){let t={};return void 0!==e.enabled&&(t.enabled=+!!e.enabled),void 0!==e.mode&&(t.mode=+("instance"===e.mode)),void 0!==e.bounds&&(t.bounds=e.bounds),void 0!==e.worldWidth&&(t.worldWidth=e.worldWidth),t}},dk=[0,0,0,255],dA={radiusUnits:"meters",radiusScale:{type:"number",min:0,value:1},radiusMinPixels:{type:"number",min:0,value:0},radiusMaxPixels:{type:"number",min:0,value:Number.MAX_SAFE_INTEGER},lineWidthUnits:"meters",lineWidthScale:{type:"number",min:0,value:1},lineWidthMinPixels:{type:"number",min:0,value:0},lineWidthMaxPixels:{type:"number",min:0,value:Number.MAX_SAFE_INTEGER},stroked:!1,filled:!0,billboard:!1,antialiasing:!0,getPosition:{type:"accessor",value:e=>e.position},getRadius:{type:"accessor",value:1},getFillColor:{type:"accessor",value:dk},getLineColor:{type:"accessor",value:dk},getLineWidth:{type:"accessor",value:1},getPixelOffset:{type:"accessor",value:[0,0]},strokeWidth:{deprecatedFor:"getLineWidth"},outline:{deprecatedFor:"stroked"},getColor:{deprecatedFor:["getFillColor","getLineColor"]}};class dj extends dx{getShaders(){let e=!!this.props.data?.attributes?.rowIndexes;return super.getShaders({vs:dS,fs:dE,source:dM.replace("PICKING_COLOR_ATTRIBUTE",e?"@location(8) rowIndexes: u32,":"").replace("PICKING_COLOR_VALUE",e?"picking_getPickingColorFromIndex(attributes.rowIndexes)":"picking_getPickingColorFromIndex(attributes.instanceIndex)"),defines:e?{USE_ROW_INDEXES:!0}:{},modules:[i0,to,n9,dC,..."webgpu"===this.context.device.type?[dL]:[]]})}initializeState(){let e=this.props.data?.attributes?.rowIndexes?{rowIndexes:{size:1,type:"uint32",noAlloc:!0}}:{};this.getAttributeManager().addInstanced({instancePositions:{size:3,type:"float64",fp64:this.use64bitPositions(),transition:!0,accessor:"getPosition"},instanceRadius:{size:1,transition:!0,accessor:"getRadius",defaultValue:1,bufferGroup:"scatterplot-instance-data"},instanceFillColors:{size:this.props.colorFormat.length,transition:!0,type:"unorm8",accessor:"getFillColor",defaultValue:[0,0,0,255],bufferGroup:"scatterplot-instance-data"},instanceLineColors:{size:this.props.colorFormat.length,transition:!0,type:"unorm8",accessor:"getLineColor",defaultValue:[0,0,0,255],bufferGroup:"scatterplot-instance-data"},instanceLineWidths:{size:1,transition:!0,accessor:"getLineWidth",defaultValue:1,bufferGroup:"scatterplot-instance-data"},instancePixelOffset:{size:2,transition:!0,accessor:"getPixelOffset",bufferGroup:"scatterplot-instance-data"},...e})}updateState(e){super.updateState(e),e.changeFlags.extensionsChanged&&(this.state.model?.destroy(),this.state.model=this._getModel(),this.getAttributeManager().invalidateAll())}draw({uniforms:e}){let{radiusUnits:t,radiusScale:i,radiusMinPixels:n,radiusMaxPixels:r,stroked:s,filled:o,billboard:a,antialiasing:l,lineWidthUnits:c,lineWidthScale:d,lineWidthMinPixels:h,lineWidthMaxPixels:u}=this.props,p={stroked:s,filled:o,billboard:a,antialiasing:l,radiusUnits:iA[t],radiusScale:i,radiusMinPixels:n,radiusMaxPixels:r,lineWidthUnits:iA[c],lineWidthScale:d,lineWidthMinPixels:h,lineWidthMaxPixels:u},f=this.state.model;f.shaderInputs.setProps({scatterplot:p}),f.draw(this.context.renderPass)}_getModel(){return new db.f(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:this.getAttributeManager().getBufferLayouts(),geometry:new dw.n({topology:"triangle-strip",attributes:{positions:{size:3,value:new Float32Array([-1,-1,0,1,-1,0,-1,1,0,1,1,0])}}}),isInstanced:!0})}}dj.defaultProps=dA,dj.layerName="ScatterplotLayer";class dT extends dx{get isComposite(){return!0}get isDrawable(){return!1}get isLoaded(){return super.isLoaded&&this.getSubLayers().every(e=>e.isLoaded)}getSubLayers(){return this.internalState&&this.internalState.subLayers||[]}initializeState(e){}setState(e){super.setState(e),this.setNeedsUpdate()}getPickingInfo({info:e}){let{object:t}=e;return t&&t.__source&&t.__source.parent&&t.__source.parent.id===this.id&&(e.object=t.__source.object,e.index=t.__source.index),e}filterSubLayer(e){return!0}shouldRenderSubLayer(e,t){return t&&t.length}getSubLayerClass(e,t){let{_subLayerProps:i}=this.props;return i&&i[e]&&i[e].type||t}getSubLayerRow(e,t,i){return e.__source={parent:this,object:t,index:i},e}getSubLayerAccessor(e){if("function"==typeof e){let t={index:-1,data:this.props.data,target:[]};return(i,n)=>i&&i.__source?(t.index=i.__source.index,e(i.__source.object,t)):e(i,n)}return e}getSubLayerProps(e={}){let{opacity:t,pickable:i,visible:n,parameters:r,getPolygonOffset:s,highlightedObjectIndex:o,autoHighlight:a,highlightColor:l,coordinateSystem:c,coordinateOrigin:d,wrapLongitude:h,positionFormat:u,modelMatrix:p,extensions:f,fetch:g,operation:m,_subLayerProps:v}=this.props,_={id:"",updateTriggers:{},opacity:t,pickable:i,visible:n,parameters:r,getPolygonOffset:s,highlightedObjectIndex:o,autoHighlight:a,highlightColor:l,coordinateSystem:c,coordinateOrigin:d,wrapLongitude:h,positionFormat:u,modelMatrix:p,extensions:f,fetch:g,operation:m},y=v&&e.id&&v[e.id],x=y&&y.updateTriggers,b=e.id||"sublayer";if(y){let t=this.props[rr],i=e.type?e.type._propTypes:{};for(let e in y){let n=i[e]||t[e];n&&"accessor"===n.type&&(y[e]=this.getSubLayerAccessor(y[e]))}}for(let t of(Object.assign(_,e,y),_.id=`${this.props.id}-${b}`,_.updateTriggers={all:this.props.updateTriggers?.all,...e.updateTriggers,...x},f)){let e=t.getSubLayerProps.call(this,t);e&&Object.assign(_,e,{updateTriggers:Object.assign(_.updateTriggers,e.updateTriggers)})}return _}_updateAutoHighlight(e){for(let t of this.getSubLayers())t.updateAutoHighlight(e)}_getAttributeManager(){return null}_postUpdate(e,t){let i=this.internalState.subLayers,n=!i||this.needsUpdate();for(let e of(n&&(i=rp(this.renderLayers(),Boolean),this.internalState.subLayers=i),ru("compositeLayer.renderLayers",this,n,i),i))e.parent=this}}dT.layerName="CompositeLayer";let dO=dT,dI=`\
layout(std140) uniform iconUniforms {
  float sizeScale;
  vec2 iconsTextureDim;
  float sizeBasis;
  float sizeMinPixels;
  float sizeMaxPixels;
  bool billboard;
  highp int sizeUnits;
  float alphaCutoff;
} icon;
`,dR={name:"icon",vs:dI,fs:dI,uniformTypes:{sizeScale:"f32",iconsTextureDim:"vec2<f32>",sizeBasis:"f32",sizeMinPixels:"f32",sizeMaxPixels:"f32",billboard:"f32",sizeUnits:"i32",alphaCutoff:"f32"}},dz=`\
#version 300 es
#define SHADER_NAME icon-layer-vertex-shader
in vec2 positions;
in vec3 instancePositions;
in vec3 instancePositions64Low;
in float instanceSizes;
in float instanceAngles;
in vec4 instanceColors;
#ifdef USE_ROW_INDEXES
in float rowIndexes;
#endif
in vec4 instanceIconFrames;
in float instanceColorModes;
in vec2 instanceOffsets;
in vec2 instancePixelOffset;
out float vColorMode;
out vec4 vColor;
out vec2 vTextureCoords;
out vec2 uv;
vec2 rotate_by_angle(vec2 vertex, float angle) {
float angle_radian = angle * PI / 180.0;
float cos_angle = cos(angle_radian);
float sin_angle = sin(angle_radian);
mat2 rotationMatrix = mat2(cos_angle, -sin_angle, sin_angle, cos_angle);
return rotationMatrix * vertex;
}
void main(void) {
geometry.worldPosition = instancePositions;
geometry.uv = positions;
#ifdef USE_ROW_INDEXES
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
#else
geometry.pickingColor = picking_getPickingColorFromInstanceID();
#endif
uv = positions;
vec2 iconSize = instanceIconFrames.zw;
float sizePixels = clamp(
project_size_to_pixel(instanceSizes * icon.sizeScale, icon.sizeUnits),
icon.sizeMinPixels, icon.sizeMaxPixels
);
float iconConstraint = icon.sizeBasis == 0.0 ? iconSize.x : iconSize.y;
float instanceScale = iconConstraint == 0.0 ? 0.0 : sizePixels / iconConstraint;
vec2 pixelOffset = positions / 2.0 * iconSize + instanceOffsets;
pixelOffset = rotate_by_angle(pixelOffset, instanceAngles) * instanceScale;
pixelOffset += instancePixelOffset;
pixelOffset.y *= -1.0;
if (icon.billboard)  {
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0), geometry.position);
gl_Position = project_globe_billboard_clipspace(gl_Position, geometry.position.xyz);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
vec3 offset = vec3(pixelOffset, 0.0);
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position.xy += project_pixel_size_to_clipspace(offset.xy);
if (project_globe_is_occluded(geometry.position.xyz)) {
gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
}
} else {
vec3 offset_common = vec3(project_pixel_size(pixelOffset), 0.0);
DECKGL_FILTER_SIZE(offset_common, geometry);
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, offset_common, geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
vTextureCoords = mix(
instanceIconFrames.xy,
instanceIconFrames.xy + iconSize,
(positions.xy + 1.0) / 2.0
) / icon.iconsTextureDim;
vColor = instanceColors;
DECKGL_FILTER_COLOR(vColor, geometry);
vColorMode = instanceColorModes;
}
`,dN=`\
#version 300 es
#define SHADER_NAME icon-layer-fragment-shader
precision highp float;
uniform sampler2D iconsTexture;
in float vColorMode;
in vec4 vColor;
in vec2 vTextureCoords;
in vec2 uv;
out vec4 fragColor;
void main(void) {
geometry.uv = uv;
vec4 texColor = texture(iconsTexture, vTextureCoords);
vec3 color = mix(texColor.rgb, vColor.rgb, vColorMode);
float a = texColor.a * layer.opacity * vColor.a;
if (a < icon.alphaCutoff) {
discard;
}
fragColor = vec4(color, a);
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`,dD=`\
struct IconUniforms {
  sizeScale: f32,
  iconsTextureDim: vec2<f32>,
  sizeBasis: f32,
  sizeMinPixels: f32,
  sizeMaxPixels: f32,
  billboard: i32,
  sizeUnits: i32,
  alphaCutoff: f32
};

@group(0) @binding(auto) var<uniform> icon: IconUniforms;
@group(0) @binding(auto) var iconsTexture : texture_2d<f32>;
@group(0) @binding(auto) var iconsTextureSampler : sampler;

fn rotate_by_angle(vertex: vec2<f32>, angle_deg: f32) -> vec2<f32> {
  let angle_radian = angle_deg * PI / 180.0;
  let c = cos(angle_radian);
  let s = sin(angle_radian);
  let rotation = mat2x2<f32>(vec2<f32>(c, s), vec2<f32>(-s, c));
  return rotation * vertex;
}

struct Attributes {
  @builtin(instance_index) instanceIndex : u32,
  @location(0) positions: vec2<f32>,

  @location(1) instancePositions: vec3<f32>,
  @location(2) instancePositions64Low: vec3<f32>,
  @location(3) instanceSizes: f32,
  @location(4) instanceAngles: f32,
  @location(5) instanceColors: vec4<f32>,
  @location(6) instanceIconFrames: vec4<f32>,
  @location(7) instanceColorModes: f32,
  @location(8) instanceOffsets: vec2<f32>,
  @location(9) instancePixelOffset: vec2<f32>,
  PICKING_COLOR_ATTRIBUTE
};

struct Varyings {
  @builtin(position) position: vec4<f32>,

  @location(0) vColorMode: f32,
  @location(1) vColor: vec4<f32>,
  @location(2) vTextureCoords: vec2<f32>,
  @location(3) uv: vec2<f32>,
  @location(4) pickingColor: vec3<f32>,
};

@vertex
fn vertexMain(inp: Attributes) -> Varyings {
  // write geometry fields used by filters + FS
  geometry.worldPosition = inp.instancePositions;
  geometry.uv = inp.positions;
  geometry.pickingColor = PICKING_COLOR_VALUE;

  var outp: Varyings;
  outp.uv = inp.positions;

  let iconSize = inp.instanceIconFrames.zw;

  // convert size in meters to pixels, then clamp
  let sizePixels = clamp(
    project_unit_size_to_pixel(inp.instanceSizes * icon.sizeScale, icon.sizeUnits),
    icon.sizeMinPixels, icon.sizeMaxPixels
  );

  // scale icon height to match instanceSize
  let iconConstraint = select(iconSize.y, iconSize.x, icon.sizeBasis == 0.0);
  let instanceScale = select(sizePixels / iconConstraint, 0.0, iconConstraint == 0.0);

  // scale and rotate vertex in "pixel" units; then add per-instance pixel offset
  var pixelOffset = inp.positions / 2.0 * iconSize + inp.instanceOffsets;
  pixelOffset = rotate_by_angle(pixelOffset, inp.instanceAngles) * instanceScale;
  pixelOffset = pixelOffset + inp.instancePixelOffset;
  pixelOffset.y = pixelOffset.y * -1.0;

  if (icon.billboard != 0) {
    let anchorCommon = project_position_vec3_f64(inp.instancePositions, inp.instancePositions64Low);
    var pos = project_position_to_clipspace(inp.instancePositions, inp.instancePositions64Low, vec3<f32>(0.0)); // TODO, &geometry.position);
    pos = project_globe_billboard_clipspace(pos, anchorCommon);
    // DECKGL_FILTER_GL_POSITION(pos, geometry);

    var offset = vec3<f32>(pixelOffset, 0.0);
    // DECKGL_FILTER_SIZE(offset, geometry);
    let clipOffset = project_pixel_size_to_clipspace(offset.xy);
    pos = vec4<f32>(pos.x + clipOffset.x, pos.y + clipOffset.y, pos.z, pos.w);
    // Hide icons whose anchor is behind the globe; culling handles non-billboard icons
    if (project_globe_is_occluded(anchorCommon)) {
      pos = vec4<f32>(0.0, 0.0, 2.0, 1.0);
    }
    outp.position = pos;
  } else {
    var offset_common = vec3<f32>(project_pixel_size_vec2(pixelOffset), 0.0);
    // DECKGL_FILTER_SIZE(offset_common, geometry);
    var pos = project_position_to_clipspace(inp.instancePositions, inp.instancePositions64Low, offset_common); // TODO, &geometry.position);
    // DECKGL_FILTER_GL_POSITION(pos, geometry);
    outp.position = pos;
  }

  let uvMix = (inp.positions.xy + vec2<f32>(1.0, 1.0)) * 0.5;
  outp.vTextureCoords = mix(inp.instanceIconFrames.xy, inp.instanceIconFrames.xy + iconSize, uvMix) / icon.iconsTextureDim;

  outp.vColor = inp.instanceColors;
  // DECKGL_FILTER_COLOR(outp.vColor, geometry);

  outp.vColorMode = inp.instanceColorModes;
  outp.pickingColor = geometry.pickingColor;

  return outp;
}

@fragment
fn fragmentMain(inp: Varyings) -> @location(0) vec4<f32> {
  // expose to deck.gl filter hooks
  geometry.uv = inp.uv;

  let texColor = textureSample(iconsTexture, iconsTextureSampler, inp.vTextureCoords);

  // if colorMode == 0, use pixel color from the texture
  // if colorMode == 1 (or picking), use texture as transparency mask
  let rgb = mix(texColor.rgb, inp.vColor.rgb, inp.vColorMode);
  let a = texColor.a * layer.opacity * inp.vColor.a;

  if (a < icon.alphaCutoff) {
    discard;
  }

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(inp.pickingColor)) {
      discard;
    }
    return vec4<f32>(inp.pickingColor, 1.0);
  }

  var fragColor = deckgl_premultiplied_alpha(vec4<f32>(rgb, a));

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(inp.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  return fragColor;
}
`,dB=()=>{},dF={minFilter:"linear",mipmapFilter:"linear",magFilter:"linear",addressModeU:"clamp-to-edge",addressModeV:"clamp-to-edge"},dU={x:0,y:0,width:0,height:0};function dV(e){return e&&(e.id||e.url)}function dW(e){let{device:t}=e;"webgl"===t.type?e.generateMipmapsWebGL():"webgpu"===t.type&&t.generateMipmapsWebGPU(e)}function dG(e,t,i){for(let n=0;n<t.length;n++){let{icon:r,xOffset:s}=t[n];e[dV(r)]={...r,x:s,y:i}}}class d${constructor(e,{onUpdate:t=dB,onError:i=dB}){this._loadOptions=null,this._texture=null,this._externalTexture=null,this._mapping={},this._samplerParameters=null,this._pendingCount=0,this._autoPacking=!1,this._xOffset=0,this._yOffset=0,this._rowHeight=0,this._buffer=4,this._canvasWidth=1024,this._canvasHeight=0,this._canvas=null,this.device=e,this.onUpdate=t,this.onError=i}finalize(){this._texture?.delete(),this._texture=null}getTexture(){return this._texture||this._externalTexture}getIconMapping(e){let t=this._autoPacking?dV(e):e;return this._mapping[t]||dU}setProps({loadOptions:e,autoPacking:t,iconAtlas:i,iconMapping:n,textureParameters:r}){e&&(this._loadOptions=e),void 0!==t&&(this._autoPacking=t),n&&(this._mapping=n),i&&(this._texture?.delete(),this._texture=null,this._externalTexture=i),r&&(this._samplerParameters=r)}get isLoaded(){return 0===this._pendingCount}packIcons(e,t){if(!this._autoPacking||"u"<typeof document)return;let i=Object.values(function(e,t,i){if(!e||!t)return null;i=i||{};let n={},{iterable:r,objectInfo:s}=l7(e);for(let e of r){s.index++;let r=t(e,s),o=dV(r);if(!r)throw Error("Icon is missing.");if(!r.url)throw Error("Icon url is missing.");n[o]||i[o]&&r.url===i[o].url||(n[o]={...r,source:e,sourceIndex:s.index})}return n}(e,t,this._mapping)||{});if(i.length>0){let{mapping:e,xOffset:t,yOffset:n,rowHeight:r,canvasHeight:s}=function({icons:e,buffer:t,mapping:i={},xOffset:n=0,yOffset:r=0,rowHeight:s=0,canvasWidth:o}){let a=[];for(let l=0;l<e.length;l++){let c=e[l];if(!i[dV(c)]){let{height:e,width:l}=c;n+l+t>o&&(dG(i,a,r),n=0,r=s+r+t,s=0,a=[]),a.push({icon:c,xOffset:n}),n=n+l+t,s=Math.max(s,e)}}return a.length>0&&dG(i,a,r),{mapping:i,rowHeight:s,xOffset:n,yOffset:r,canvasWidth:o,canvasHeight:Math.pow(2,Math.ceil(Math.log2(s+r+t)))}}({icons:i,buffer:this._buffer,canvasWidth:this._canvasWidth,mapping:this._mapping,rowHeight:this._rowHeight,xOffset:this._xOffset,yOffset:this._yOffset});this._rowHeight=r,this._mapping=e,this._xOffset=t,this._yOffset=n,this._canvasHeight=s,this._texture||(this._texture=this.device.createTexture({format:"rgba8unorm",data:null,width:this._canvasWidth,height:this._canvasHeight,sampler:this._samplerParameters||dF,mipLevels:this.device.getMipLevelCount(this._canvasWidth,this._canvasHeight)})),this._texture.height!==this._canvasHeight&&(this._texture=function(e,t,i,n){let{width:r,height:s,device:o}=e,a=o.createTexture({format:"rgba8unorm",width:t,height:i,sampler:n,mipLevels:o.getMipLevelCount(t,i)}),l=o.createCommandEncoder();l.copyTextureToTexture({sourceTexture:e,destinationTexture:a,width:r,height:s});let c=l.finish();return o.submit(c),dW(a),e.destroy(),a}(this._texture,this._canvasWidth,this._canvasHeight,this._samplerParameters||dF)),this.onUpdate(!0),this._canvas=this._canvas||document.createElement("canvas"),this._loadIcons(i)}}_loadIcons(e){let t=this._canvas.getContext("2d",{willReadFrequently:!0});for(let i of e)this._pendingCount++,sB(i.url,this._loadOptions).then(e=>{let n=dV(i),r=this._mapping[n],{x:s,y:o,width:a,height:l}=r,{image:c,width:d,height:h}=function(e,t,i,n){let r=Math.min(i/t.width,n/t.height),s=Math.floor(t.width*r),o=Math.floor(t.height*r);return 1===r?{image:t,width:s,height:o}:(e.canvas.height=o,e.canvas.width=s,e.clearRect(0,0,s,o),e.drawImage(t,0,0,t.width,t.height,0,0,s,o),{image:e.canvas,width:s,height:o})}(t,e,a,l),u=s+(a-d)/2,p=o+(l-h)/2;this._texture?.copyExternalImage({image:c,x:u,y:p,width:d,height:h}),r.x=u,r.y=p,r.width=d,r.height=h,this._texture&&dW(this._texture),this.onUpdate(d!==a||h!==l)}).catch(e=>{this.onError({url:i.url,source:i.source,sourceIndex:i.sourceIndex,loadOptions:this._loadOptions,error:e})}).finally(()=>{this._pendingCount--})}}let dH=[0,0,0,255],dq={iconAtlas:{type:"image",value:null,async:!0},iconMapping:{type:"object",value:{},async:!0},sizeScale:{type:"number",value:1,min:0},billboard:!0,sizeUnits:"pixels",sizeBasis:"height",sizeMinPixels:{type:"number",min:0,value:0},sizeMaxPixels:{type:"number",min:0,value:Number.MAX_SAFE_INTEGER},alphaCutoff:{type:"number",value:.05,min:0,max:1},getPosition:{type:"accessor",value:e=>e.position},getIcon:{type:"accessor",value:e=>e.icon},getColor:{type:"accessor",value:dH},getSize:{type:"accessor",value:1},getAngle:{type:"accessor",value:0},getPixelOffset:{type:"accessor",value:[0,0]},onIconError:{type:"function",value:null,optional:!0},textureParameters:{type:"object",ignore:!0,value:null}};class dY extends dx{getShaders(){let e=!!this.props.data?.attributes?.rowIndexes;return super.getShaders({vs:dz,fs:dN,source:dD.replace("PICKING_COLOR_ATTRIBUTE",e?"@location(10) rowIndexes: u32,":"").replace("PICKING_COLOR_VALUE",e?"picking_getPickingColorFromIndex(inp.rowIndexes)":"picking_getPickingColorFromIndex(inp.instanceIndex)"),defines:e?{USE_ROW_INDEXES:!0}:{},modules:[i0,to,n9,dR]})}initializeState(){this.state={iconManager:new d$(this.context.device,{onUpdate:this._onUpdate.bind(this),onError:this._onError.bind(this)})},this.getAttributeManager().addInstanced({instancePositions:{size:3,type:"float64",fp64:this.use64bitPositions(),transition:!0,accessor:"getPosition"},instanceSizes:{size:1,transition:!0,bufferGroup:"icon-instance-data",accessor:"getSize",defaultValue:1},instanceIconDefs:{size:7,bufferGroup:"icon-instance-data",accessor:"getIcon",transform:this.getInstanceIconDef,shaderAttributes:{instanceOffsets:{size:2,elementOffset:0},instanceIconFrames:{size:4,elementOffset:2},instanceColorModes:{size:1,elementOffset:6}}},instanceColors:{size:this.props.colorFormat.length,type:"unorm8",transition:!0,bufferGroup:"icon-instance-data",accessor:"getColor",defaultValue:dH},instanceAngles:{size:1,transition:!0,bufferGroup:"icon-instance-data",accessor:"getAngle"},instancePixelOffset:{size:2,transition:!0,bufferGroup:"icon-instance-data",accessor:"getPixelOffset"},...this.props.data?.attributes?.rowIndexes?{rowIndexes:{size:1,type:"uint32",noAlloc:!0}}:{}})}updateState(e){super.updateState(e);let{props:t,oldProps:i,changeFlags:n}=e,r=this.getAttributeManager(),{iconAtlas:s,iconMapping:o,data:a,getIcon:l,textureParameters:c}=t,{iconManager:d}=this.state;if("string"==typeof s)return;let h=s||this.internalState.isAsyncPropLoading("iconAtlas");d.setProps({loadOptions:t.loadOptions,autoPacking:!h,iconAtlas:s,iconMapping:h?o:null,textureParameters:c}),h?i.iconMapping!==t.iconMapping&&r.invalidate("getIcon"):(n.dataChanged||n.updateTriggersChanged&&(n.updateTriggersChanged.all||n.updateTriggersChanged.getIcon))&&d.packIcons(a,l),n.extensionsChanged&&(this.state.model?.destroy(),this.state.model=this._getModel(),r.invalidateAll())}get isLoaded(){return super.isLoaded&&this.state.iconManager.isLoaded}finalizeState(e){super.finalizeState(e),this.state.iconManager.finalize()}draw({uniforms:e}){this._drawModel(this.state.model)}_drawModel(e){let{sizeScale:t,sizeBasis:i,sizeMinPixels:n,sizeMaxPixels:r,sizeUnits:s,billboard:o,alphaCutoff:a}=this.props,{iconManager:l}=this.state,c=l.getTexture();if(c){let l={iconsTexture:c,iconsTextureDim:[c.width,c.height],sizeUnits:iA[s],sizeScale:t,sizeBasis:+("height"===i),sizeMinPixels:n,sizeMaxPixels:r,billboard:o,alphaCutoff:a};e.shaderInputs.setProps({icon:l}),e.draw(this.context.renderPass)}}_getModel(e=this.props.id){return new db.f(this.context.device,{...this.getShaders(),id:e,bufferLayout:this.getAttributeManager().getBufferLayouts(),geometry:new dw.n({topology:"triangle-strip",attributes:{positions:{size:2,value:new Float32Array([-1,1,1,1,-1,-1,1,-1])}}}),isInstanced:!0})}_onUpdate(e){e?(this.getAttributeManager()?.invalidate("getIcon"),this.setNeedsUpdate()):this.setNeedsRedraw()}_onError(e){let t=this.getCurrentLayer()?.props.onIconError;t?t(e):tD.error(e.error.message)()}getInstanceIconDef(e){let{x:t,y:i,width:n,height:r,mask:s,anchorX:o=n/2,anchorY:a=r/2}=this.state.iconManager.getIconMapping(e);return[n/2-o,r/2-a,t,i,n,r,+!!s]}}dY.defaultProps=dq,dY.layerName="IconLayer";let dZ=dY,dX=`\
layout(std140) uniform sdfUniforms {
  float gamma;
  bool enabled;
  float buffer;
  float outlineBuffer;
  vec4 outlineColor;
} sdf;
`,dK={name:"sdf",vs:dX,fs:dX,uniformTypes:{gamma:"f32",enabled:"f32",buffer:"f32",outlineBuffer:"f32",outlineColor:"vec4<f32>"}},dJ={none:0,start:1,center:2,end:3},dQ={name:"text",vs:`\
layout(std140) uniform textUniforms {
  highp vec2 cutoffPixels;
  highp ivec2 align;
  highp float fontSize;
  bool flipY;
} text;

#define ALIGN_MODE_START ${dJ.start}
#define ALIGN_MODE_CENTER ${dJ.center}
#define ALIGN_MODE_END ${dJ.end}
`,getUniforms:({contentCutoffPixels:e=[0,0],contentAlignHorizontal:t="none",contentAlignVertical:i="none",fontSize:n,viewport:r})=>({cutoffPixels:e,align:[dJ[t],dJ[i]],fontSize:n,flipY:r?.flipY??!1}),uniformTypes:{cutoffPixels:"vec2<f32>",align:"vec2<i32>",fontSize:"f32",flipY:"f32"}},d0=`\
#version 300 es
#define SHADER_NAME multi-icon-layer-vertex-shader
in vec2 positions;
in vec3 instancePositions;
in vec3 instancePositions64Low;
in float instanceSizes;
in float instanceAngles;
in vec4 instanceColors;
in float rowIndexes;
in vec4 instanceIconFrames;
in float instanceColorModes;
in vec2 instanceOffsets;
in vec2 instancePixelOffset;
in vec4 instanceClipRect;
out float vColorMode;
out vec4 vColor;
out vec2 vTextureCoords;
out vec2 uv;
vec2 rotate_by_angle(vec2 vertex, float angle) {
float angle_radian = angle * PI / 180.0;
float cos_angle = cos(angle_radian);
float sin_angle = sin(angle_radian);
mat2 rotationMatrix = mat2(cos_angle, -sin_angle, sin_angle, cos_angle);
return rotationMatrix * vertex;
}
float getPixelOffsetFromAlignment(float anchor, float extent, float clipStart, float clipEnd, int mode) {
if (clipEnd < clipStart) return 0.0;
if (mode == ALIGN_MODE_START) {
return max(- (anchor + clipStart), 0.0);
}
if (mode == ALIGN_MODE_CENTER) {
float _min = max(0., anchor + clipStart);
float _max = min(extent, anchor + clipEnd);
return _min < _max ? (_min + _max) / 2.0 - anchor : 0.0;
}
if (mode == ALIGN_MODE_END) {
return min(extent - (anchor + clipEnd), 0.);
}
return 0.0;
}
void main(void) {
geometry.worldPosition = instancePositions;
geometry.uv = positions;
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
uv = positions;
vec2 iconSize = instanceIconFrames.zw;
float sizePixels = clamp(
project_size_to_pixel(instanceSizes * icon.sizeScale, icon.sizeUnits),
icon.sizeMinPixels, icon.sizeMaxPixels
);
float instanceScale = sizePixels / text.fontSize;
vec2 pixelOffset = positions / 2.0 * iconSize + instanceOffsets;
pixelOffset = rotate_by_angle(pixelOffset, instanceAngles) * instanceScale;
pixelOffset += instancePixelOffset;
pixelOffset.y *= -1.0;
vec2 anchorPosScreen;
bool globeOccluded = false;
if (icon.billboard)  {
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0), geometry.position);
gl_Position = project_globe_billboard_clipspace(gl_Position, geometry.position.xyz);
globeOccluded = project_globe_is_occluded(geometry.position.xyz);
anchorPosScreen = gl_Position.xy / gl_Position.w;
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
vec3 offset = vec3(pixelOffset, 0.0);
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position.xy += project_pixel_size_to_clipspace(offset.xy);
} else {
vec3 offset_common = vec3(project_pixel_size(pixelOffset), 0.0);
if (text.flipY) {
offset_common.y *= -1.;
}
DECKGL_FILTER_SIZE(offset_common, geometry);
vec4 anchorPos = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0));
anchorPosScreen = anchorPos.xy / anchorPos.w;
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, offset_common, geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
anchorPosScreen = vec2(anchorPosScreen.x + 1.0, 1.0 - anchorPosScreen.y) / 2.0 * project.viewportSize / project.devicePixelRatio;
vec2 xy = project_size_to_pixel(instanceClipRect.xy);
vec2 wh = project_size_to_pixel(instanceClipRect.zw);
if (text.flipY) {
xy.y = -xy.y - wh.y;
}
if (text.align.x > 0 || text.align.y > 0) {
vec2 viewportPixels = project.viewportSize / project.devicePixelRatio;
vec2 scrollPixels = vec2(
getPixelOffsetFromAlignment(anchorPosScreen.x, viewportPixels.x, xy.x, xy.x + wh.x, text.align.x),
-getPixelOffsetFromAlignment(anchorPosScreen.y, viewportPixels.y, -xy.y - wh.y, -xy.y, text.align.y)
);
pixelOffset += scrollPixels;
gl_Position.xy += project_pixel_size_to_clipspace(scrollPixels);
}
if (instanceClipRect.z >= 0.) {
if (pixelOffset.x < xy.x || pixelOffset.x > xy.x + wh.x) {
gl_Position = vec4(0.0);
}
else if (text.cutoffPixels.x > 0.) {
float vpWidth = project.viewportSize.x / project.devicePixelRatio;
float l = max(anchorPosScreen.x + xy.x, 0.0);
float r = min(anchorPosScreen.x + xy.x + wh.x, vpWidth);
if (r - l < text.cutoffPixels.x) {
gl_Position = vec4(0.0);
}
}
}
if (instanceClipRect.w >= 0.) {
if (pixelOffset.y < xy.y || pixelOffset.y > xy.y + wh.y) {
gl_Position = vec4(0.0);
}
else if (text.cutoffPixels.y > 0.) {
float vpHeight = project.viewportSize.y / project.devicePixelRatio;
float t = max(anchorPosScreen.y - xy.y - wh.y, 0.0);
float b = min(anchorPosScreen.y - xy.y, vpHeight);
if (b - t < text.cutoffPixels.y) {
gl_Position = vec4(0.0);
}
}
}
if (globeOccluded) {
gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
}
vTextureCoords = mix(
instanceIconFrames.xy,
instanceIconFrames.xy + iconSize,
(positions.xy + 1.0) / 2.0
) / icon.iconsTextureDim;
vColor = instanceColors;
DECKGL_FILTER_COLOR(vColor, geometry);
vColorMode = instanceColorModes;
}
`,d1=`\
#version 300 es
#define SHADER_NAME multi-icon-layer-fragment-shader
precision highp float;
uniform sampler2D iconsTexture;
in vec4 vColor;
in vec2 vTextureCoords;
in vec2 uv;
out vec4 fragColor;
void main(void) {
geometry.uv = uv;
if (!bool(picking.isActive)) {
float alpha = texture(iconsTexture, vTextureCoords).a;
vec4 color = vColor;
if (sdf.enabled) {
float distance = alpha;
alpha = smoothstep(sdf.buffer - sdf.gamma, sdf.buffer + sdf.gamma, distance);
if (sdf.outlineBuffer > 0.0) {
float inFill = alpha;
float inBorder = smoothstep(sdf.outlineBuffer - sdf.gamma, sdf.outlineBuffer + sdf.gamma, distance);
color = mix(sdf.outlineColor, vColor, inFill);
alpha = inBorder;
}
}
float a = alpha * color.a;
if (a < icon.alphaCutoff) {
discard;
}
fragColor = vec4(color.rgb, a * layer.opacity);
}
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`,d2=function({collision:e=!1}={}){return`\
struct IconUniforms {
  sizeScale: f32,
  iconsTextureDim: vec2<f32>,
  sizeBasis: f32,
  sizeMinPixels: f32,
  sizeMaxPixels: f32,
  billboard: i32,
  sizeUnits: i32,
  alphaCutoff: f32
};

struct TextUniforms {
  cutoffPixels: vec2<f32>,
  align: vec2<i32>,
  fontSize: f32,
  flipY: f32
};

struct SdfUniforms {
  gamma: f32,
  enabled: f32,
  buffer: f32,
  outlineBuffer: f32,
  outlineColor: vec4<f32>
};

${e?`\
struct CollisionUniforms {
  sort: i32,
  enabled: i32
};
`:""}

const ALIGN_MODE_START: i32 = 1;
const ALIGN_MODE_CENTER: i32 = 2;
const ALIGN_MODE_END: i32 = 3;

@group(0) @binding(auto) var<uniform> icon: IconUniforms;
@group(0) @binding(auto) var<uniform> text: TextUniforms;
@group(0) @binding(auto) var<uniform> sdf: SdfUniforms;
${e?"@group(0) @binding(auto) var<uniform> collision: CollisionUniforms;":""}
@group(0) @binding(auto) var iconsTexture : texture_2d<f32>;
@group(0) @binding(auto) var iconsTextureSampler : sampler;
${e?`\
@group(0) @binding(auto) var collision_texture : texture_2d<f32>;
`:""}

fn rotate_by_angle(vertex: vec2<f32>, angle_deg: f32) -> vec2<f32> {
  let angle_radian = angle_deg * PI / 180.0;
  let c = cos(angle_radian);
  let s = sin(angle_radian);
  let rotation = mat2x2<f32>(vec2<f32>(c, -s), vec2<f32>(s, c));
  return rotation * vertex;
}

fn get_pixel_offset_from_alignment(
  anchor: f32,
  extent: f32,
  clipStart: f32,
  clipEnd: f32,
  mode: i32
) -> f32 {
  if (clipEnd < clipStart) {
    return 0.0;
  }
  if (mode == ALIGN_MODE_START) {
    return max(-(anchor + clipStart), 0.0);
  }
  if (mode == ALIGN_MODE_CENTER) {
    let minValue = max(0.0, anchor + clipStart);
    let maxValue = min(extent, anchor + clipEnd);
    if (minValue < maxValue) {
      return (minValue + maxValue) / 2.0 - anchor;
    }
    return 0.0;
  }
  if (mode == ALIGN_MODE_END) {
    return min(extent - (anchor + clipEnd), 0.0);
  }
  return 0.0;
}

${e?`\
fn collision_match(texCoords: vec2<f32>, pickingColor: vec3<f32>) -> f32 {
  let textureSize = vec2<i32>(textureDimensions(collision_texture));
  let pixelCoords = clamp(
    vec2<i32>(texCoords * vec2<f32>(textureSize)),
    vec2<i32>(0),
    textureSize - vec2<i32>(1)
  );
  let collisionPickingColor = textureLoad(collision_texture, pixelCoords, 0);
  let delta = dot(abs(collisionPickingColor.rgb - pickingColor), vec3<f32>(1.0));
  return step(delta, 0.001);
}

fn collision_is_visible(texCoords: vec2<f32>, pickingColor: vec3<f32>) -> f32 {
  if (collision.enabled == 0) {
    return 1.0;
  }

  var accumulator = 0.0;
  let stepSize = vec2<f32>(1.0) / project.viewportSize;

  for (var i: i32 = -2; i <= 2; i = i + 1) {
    for (var j: i32 = -2; j <= 2; j = j + 1) {
      let delta = vec2<f32>(f32(j), f32(i)) * stepSize;
      accumulator = accumulator + collision_match(texCoords + delta, pickingColor);
    }
  }

  return pow(accumulator / 25.0, 2.2);
}
`:""}

struct Attributes {
  @location(0) positions: vec2<f32>,

  @location(1) instancePositions: vec3<f32>,
  @location(2) instancePositions64Low: vec3<f32>,
  @location(3) instanceSizes: f32,
  @location(4) instanceAngles: f32,
  @location(5) instanceColors: vec4<f32>,
  @location(6) instanceIconFrames: vec4<f32>,
  @location(7) instanceColorModes: f32,
  @location(8) instanceOffsets: vec2<f32>,
  @location(9) instancePixelOffset: vec2<f32>,
  @location(10) rowIndexes: u32,
  @location(11) instanceClipRect: vec4<f32>,
  ${e?"@location(12) collisionPriorities: f32,":""}
};

struct Varyings {
  @builtin(position) position: vec4<f32>,

  @location(0) vColorMode: f32,
  @location(1) vColor: vec4<f32>,
  @location(2) vTextureCoords: vec2<f32>,
  @location(3) uv: vec2<f32>,
  @location(4) pickingColor: vec3<f32>,
};

@vertex
fn vertexMain(inp: Attributes) -> Varyings {
  geometry.worldPosition = inp.instancePositions;
  geometry.uv = inp.positions;
  geometry.pickingColor = picking_getPickingColorFromIndex(inp.rowIndexes);

  var outp: Varyings;
  outp.uv = inp.positions;

  let iconSize = inp.instanceIconFrames.zw;

  let sizePixels = clamp(
    project_unit_size_to_pixel(inp.instanceSizes * icon.sizeScale, icon.sizeUnits),
    icon.sizeMinPixels, icon.sizeMaxPixels
  );
  let instanceScale = sizePixels / text.fontSize;

  var pixelOffset = inp.positions / 2.0 * iconSize + inp.instanceOffsets;
  pixelOffset = rotate_by_angle(pixelOffset, inp.instanceAngles) * instanceScale;
  pixelOffset = pixelOffset + inp.instancePixelOffset;
  pixelOffset.y = pixelOffset.y * -1.0;

  var pos: vec4<f32>;
  var anchorPosScreen: vec2<f32>;
  // Hide glyphs whose anchor is behind the globe; culling handles non-billboard glyphs
  var globeOccluded = false;
  if (icon.billboard != 0) {
    let anchorCommon = project_position_vec3_f64(inp.instancePositions, inp.instancePositions64Low);
    pos = project_position_to_clipspace(inp.instancePositions, inp.instancePositions64Low, vec3<f32>(0.0));
    pos = project_globe_billboard_clipspace(pos, anchorCommon);
    globeOccluded = project_globe_is_occluded(anchorCommon);
    anchorPosScreen = pos.xy / pos.w;

    let clipOffset = project_pixel_size_to_clipspace(pixelOffset);
    pos = vec4<f32>(pos.x + clipOffset.x, pos.y + clipOffset.y, pos.z, pos.w);
  } else {
    var offsetCommon = vec3<f32>(project_pixel_size_vec2(pixelOffset), 0.0);
    if (text.flipY > 0.5) {
      offsetCommon.y = offsetCommon.y * -1.0;
    }
    let anchorPos = project_position_to_clipspace(inp.instancePositions, inp.instancePositions64Low, vec3<f32>(0.0));
    anchorPosScreen = anchorPos.xy / anchorPos.w;
    pos = project_position_to_clipspace(inp.instancePositions, inp.instancePositions64Low, offsetCommon);
  }

  anchorPosScreen = vec2<f32>(anchorPosScreen.x + 1.0, 1.0 - anchorPosScreen.y) / 2.0 *
    project.viewportSize / project.devicePixelRatio;
  var xy = project_size_vec2(inp.instanceClipRect.xy) * project.scale;
  var wh = project_size_vec2(inp.instanceClipRect.zw) * project.scale;

  if (text.flipY > 0.5) {
    xy.y = -xy.y - wh.y;
  }
  if (text.align.x > 0 || text.align.y > 0) {
    let viewportPixels = project.viewportSize / project.devicePixelRatio;
    let scrollPixels = vec2<f32>(
      get_pixel_offset_from_alignment(anchorPosScreen.x, viewportPixels.x, xy.x, xy.x + wh.x, text.align.x),
      -get_pixel_offset_from_alignment(anchorPosScreen.y, viewportPixels.y, -xy.y - wh.y, -xy.y, text.align.y)
    );
    pixelOffset = pixelOffset + scrollPixels;
    let scrollClipOffset = project_pixel_size_to_clipspace(scrollPixels);
    pos.x = pos.x + scrollClipOffset.x;
    pos.y = pos.y + scrollClipOffset.y;
  }

  if (inp.instanceClipRect.z >= 0.0) {
    if (pixelOffset.x < xy.x || pixelOffset.x > xy.x + wh.x) {
      pos = vec4<f32>(0.0);
    } else if (text.cutoffPixels.x > 0.0) {
      let viewportWidth = project.viewportSize.x / project.devicePixelRatio;
      let left = max(anchorPosScreen.x + xy.x, 0.0);
      let right = min(anchorPosScreen.x + xy.x + wh.x, viewportWidth);
      if (right - left < text.cutoffPixels.x) {
        pos = vec4<f32>(0.0);
      }
    }
  }
  if (inp.instanceClipRect.w >= 0.0) {
    if (pixelOffset.y < xy.y || pixelOffset.y > xy.y + wh.y) {
      pos = vec4<f32>(0.0);
    } else if (text.cutoffPixels.y > 0.0) {
      let viewportHeight = project.viewportSize.y / project.devicePixelRatio;
      let top = max(anchorPosScreen.y - xy.y - wh.y, 0.0);
      let bottom = min(anchorPosScreen.y - xy.y, viewportHeight);
      if (bottom - top < text.cutoffPixels.y) {
        pos = vec4<f32>(0.0);
      }
    }
  }

  ${e?`\
  if (collision.sort != 0) {
    pos.z = -0.001 * inp.collisionPriorities * pos.w;
  }
  `:""}

  if (globeOccluded) {
    pos = vec4<f32>(0.0, 0.0, 2.0, 1.0);
  }

  let uvMix = (inp.positions.xy + vec2<f32>(1.0, 1.0)) * 0.5;
  outp.vTextureCoords = mix(inp.instanceIconFrames.xy, inp.instanceIconFrames.xy + iconSize, uvMix) / icon.iconsTextureDim;

  outp.position = pos;
  outp.vColor = inp.instanceColors;
  outp.vColorMode = inp.instanceColorModes;
  outp.pickingColor = picking_getPickingColorFromIndex(inp.rowIndexes);

  return outp;
}

@fragment
fn fragmentMain(inp: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = inp.uv;

  let texColor = textureSample(iconsTexture, iconsTextureSampler, inp.vTextureCoords);
  var alpha = texColor.a;
  var color = inp.vColor;

  if (sdf.enabled > 0.5) {
    let distance = alpha;
    alpha = smoothstep(sdf.buffer - sdf.gamma, sdf.buffer + sdf.gamma, distance);

    if (sdf.outlineBuffer > 0.0) {
      let inFill = alpha;
      let inBorder = smoothstep(sdf.outlineBuffer - sdf.gamma, sdf.outlineBuffer + sdf.gamma, distance);
      color = mix(sdf.outlineColor, inp.vColor, inFill);
      alpha = inBorder;
    }
  } else if (inp.vColorMode == 0.0) {
    color = texColor;
  }

  var a = alpha * color.a * layer.opacity;
  if (a < icon.alphaCutoff) {
    discard;
  }

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(inp.pickingColor)) {
      discard;
    }
    return vec4<f32>(inp.pickingColor, 1.0);
  }

  ${e?`\
  let collisionFade = collision_is_visible(inp.position.xy / project.viewportSize, inp.pickingColor);
  a = a * collisionFade;
  if (a <= 0.0001) {
    discard;
  }
  `:""}

  var fragColor = deckgl_premultiplied_alpha(vec4<f32>(color.rgb, a));

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(inp.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  return fragColor;
}
`}();class d3 extends dZ{getShaders(){let e=super.getShaders();return{...e,modules:[...e.modules,dQ,dK],vs:d0,fs:d1,source:d2}}initializeState(){super.initializeState();let e=this.getAttributeManager();e.attributes.instanceIconDefs.settings.update=this.calculateInstanceIconDefs,e.addInstanced({rowIndexes:{type:"uint32",size:1,bufferGroup:"icon-instance-data",accessor:(e,{index:t})=>t},instanceClipRect:{size:4,bufferGroup:"icon-instance-data",accessor:"getContentBox",defaultValue:[0,0,-1,-1]}})}updateState(e){super.updateState(e);let{props:t,oldProps:i,changeFlags:n}=e,{outlineColor:r}=t;if(n.extensionsChanged){this.state.fillModel?.destroy();let e="webgpu"===this.context.device.type?this._getModel(`${this.props.id}-fill`):void 0;this.setState({fillModel:e,models:e?[this.state.model,e]:[this.state.model]})}if(n.updateTriggersChanged&&(n.updateTriggersChanged.getIcon||n.updateTriggersChanged.getIconOffsets)&&this.getAttributeManager().invalidate("instanceIconDefs"),r!==i.outlineColor){let e=[r[0]/255,r[1]/255,r[2]/255,(r[3]??255)/255];this.setState({outlineColor:e})}!t.sdf&&t.outlineWidth&&tD.warn(`${this.id}: fontSettings.sdf is required to render outline`)()}draw(e){let{sdf:t,smoothing:i,fontSize:n,outlineWidth:r,contentCutoffPixels:s,contentAlignHorizontal:o,contentAlignVertical:a}=this.props,{outlineColor:l}=this.state,c=r?Math.max(i,.75*(1-r)):-1,d=this.state.model,h={buffer:.75,outlineBuffer:c,gamma:i,enabled:!!t,outlineColor:l},u={contentCutoffPixels:s,contentAlignHorizontal:o,contentAlignVertical:a,fontSize:n,viewport:this.context.viewport};if(d.shaderInputs.setProps({sdf:h,text:u}),super.draw(e),t&&r){let{iconManager:e}=this.state;if(e.getTexture()){let e=this.state.fillModel||d;e.shaderInputs.setProps({sdf:{...h,outlineBuffer:.75},text:u}),this._drawModel(e)}}}calculateInstanceIconDefs(e,{startRow:t,endRow:i}){let{data:n,getIcon:r,getIconOffsets:s}=this.props,o=e.getVertexOffset(t),a=e.value,{iterable:l,objectInfo:c}=l7(n,t,i);for(let t of l){c.index++;let i=r(t,c),n=s(t,c);if(i){let t=0;for(let r of Array.from(i)){let i=super.getInstanceIconDef(r);i[0]=n[2*t],i[1]+=n[2*t+1],i[6]=1,a.set(i,o),o+=e.size,t++}}}}}d3.defaultProps={getIconOffsets:{type:"accessor",value:e=>e.offsets},getContentBox:{type:"accessor",value:[0,0,-1,-1]},fontSize:1,alphaCutoff:.001,smoothing:.1,outlineWidth:0,outlineColor:{type:"color",value:[0,0,0,255]},contentCutoffPixels:{type:"array",value:[0,0]},contentAlignHorizontal:"none",contentAlignVertical:"none"},d3.layerName="MultiIconLayer";let d4=new Float64Array(256);for(let e=0;e<256;e++){let t=.5-Math.pow(e/255,1/2.2);d4[e]=t*Math.abs(t)}d4[255]=-1e20;class d6{constructor({fontSize:e=24,buffer:t=3,radius:i=8,cutoff:n=.25,fontFamily:r="sans-serif",fontWeight:s="normal",fontStyle:o="normal",lang:a=null}={}){t=this.buffer=Math.round(t),this.radius=i,this.cutoff=n,this.lang=a;let l=this.size=Math.ceil(e)+4*t,c=this._createCanvas(l),d=this.ctx=c.getContext("2d",{willReadFrequently:!0});d.font=`${o} ${s} ${e}px ${r}`,d.textBaseline="alphabetic",d.textAlign="left",d.fillStyle="black",a&&(d.lang=a);let h=(this.maxGlyphDim=l-t)+2*t;this.gridOuter=new Float64Array(h*h),this.gridInner=new Float64Array(h*h),this.f=new Float64Array(h),this.z=new Float64Array(h+1),this.v=new Uint16Array(h)}_createCanvas(e){if("u">typeof OffscreenCanvas)return new OffscreenCanvas(e,e);let t=document.createElement("canvas");return t.width=t.height=e,t}draw(e){let{width:t,actualBoundingBoxAscent:i,actualBoundingBoxDescent:n,actualBoundingBoxLeft:r,actualBoundingBoxRight:s}=this.ctx.measureText(e),o=Math.ceil(i),a=Math.floor(-r),l=Math.max(0,Math.min(this.maxGlyphDim,Math.ceil(s)-a)),c=Math.max(0,Math.min(this.maxGlyphDim,o+Math.ceil(n))),d=l+2*this.buffer,h=c+2*this.buffer,u=d*h,p=new Uint8ClampedArray(u),f={data:p,width:d,height:h,glyphWidth:l,glyphHeight:c,glyphTop:o,glyphLeft:a,glyphAdvance:t};if(0===l||0===c)return f;let{ctx:g,buffer:m,gridInner:v,gridOuter:_}=this;g.clearRect(m,m,l,c),g.fillText(e,m-a,m+o);let y=g.getImageData(m,m,l,c);_.fill(1e20,0,u),v.fill(0,0,u);let x=3;for(let e=0;e<c;e++){let t=(e+m)*d+m;for(let e=0;e<l;e++,x+=4,t++){let e=y.data[x];if(0===e)continue;let i=d4[e];_[t]=Math.max(0,i),v[t]=Math.max(0,-i)}}d5(_,0,0,d,h,d,this.f,this.v,this.z,m);let b=Math.min(m,1);d5(v,m-b,m-b,l+2*b,c+2*b,d,this.f,this.v,this.z);let w=255/this.radius,P=255*(1-this.cutoff);for(let e=0;e<u;e++){let t=Math.sqrt(_[e])-Math.sqrt(v[e]);p[e]=P-w*t}return f}}function d5(e,t,i,n,r,s,o,a,l,c=0){for(let d=t+c;d<t+n-c;d++)d8(e,i*s+d,s,r,o,a,l);for(let c=i;c<i+r;c++)d8(e,c*s+t,1,n,o,a,l)}function d8(e,t,i,n,r,s,o){s[0]=0,o[0]=-1e20,o[1]=1e20,r[0]=e[t];for(let a=1,l=0;a<n;a++){let n,c=r[a]=e[t+a*i],d=a*a;do{let e=s[l];n=(c-r[e]+d-e*e)/(a-e)/2}while(n<=o[l]&&--l>-1)s[++l]=a,o[l]=n,o[l+1]=1e20}for(let a=0,l=0;a<n;a++){for(;o[l+1]<a;)l++;let n=s[l],c=a-n;e[t+a*i]=r[n]+c*c}}let d7=[];function d9(e,t,i,n){let r=0;for(let s=t;s<i;s++){let t=e[s];r+=n[t]?.advance||0}return r}function he(e,t,i,n,r,s){let o=t,a=0;for(let l=t;l<i;l++){let t=d9(e,l,l+1,r);a+t>n&&(o<l&&s.push(l),o=l,a=0),a+=t}return a}class ht{constructor(e=5){this._cache={},this._order=[],this.limit=e}get(e){let t=this._cache[e];return t&&(this._deleteOrder(e),this._appendOrder(e)),t}set(e,t){this._cache[e]?this.delete(e):Object.keys(this._cache).length===this.limit&&this.delete(this._order[0]),this._cache[e]=t,this._appendOrder(e)}delete(e){this._cache[e]&&(delete this._cache[e],this._deleteOrder(e))}_deleteOrder(e){let t=this._order.indexOf(e);t>=0&&this._order.splice(t,1)}_appendOrder(e){this._order.push(e)}}let hi={fontFamily:"Monaco, monospace",fontWeight:"normal",characterSet:function(){let e=[];for(let t=32;t<128;t++)e.push(String.fromCharCode(t));return e}(),fontSize:64,buffer:4,sdf:!1,cutoff:.25,radius:12,smoothing:.1},hn=new ht(3);function hr(e,t,i,n){e.font=`${n} ${i}px ${t}`,e.fillStyle="#000",e.textBaseline="alphabetic",e.textAlign="left"}class hs{constructor(){this.props={...hi}}get atlas(){return this._atlas}get mapping(){return this._atlas&&this._atlas.mapping}setProps(e={}){Object.assign(this.props,e),e._getFontRenderer&&(this._getFontRenderer=e._getFontRenderer),this._key=this._getKey();let t=function(e,t){let i;i=new Set("string"==typeof t?Array.from(t):t);let n=hn.get(e);if(!n)return i;for(let e in n.mapping)i.has(e)&&i.delete(e);return i}(this._key,this.props.characterSet),i=hn.get(this._key);if(i&&0===t.size){this._atlas!==i&&(this._atlas=i);return}let n=this._generateFontAtlas(t,i);this._atlas=n,hn.set(this._key,n)}_generateFontAtlas(e,t){let i,{fontFamily:n,fontWeight:r,fontSize:s,buffer:o,sdf:a,radius:l,cutoff:c}=this.props,d=t&&t.data;d||((d=document.createElement("canvas")).width=1024);let h=d.getContext("2d",{willReadFrequently:!0});hr(h,n,s,r);let u=e=>(function(e,t,i){if(void 0===i){let i=e.measureText("A");return i.fontBoundingBoxAscent?{advance:0,width:0,ascent:Math.ceil(i.fontBoundingBoxAscent),descent:Math.ceil(i.fontBoundingBoxDescent)}:{advance:0,width:0,ascent:.9*t,descent:.3*t}}let n=e.measureText(i);return n.actualBoundingBoxAscent?{advance:n.width,width:Math.ceil(n.actualBoundingBoxRight-n.actualBoundingBoxLeft),ascent:Math.ceil(n.actualBoundingBoxAscent),descent:Math.ceil(n.actualBoundingBoxDescent)}:{advance:n.width,width:n.width,ascent:.9*t,descent:.3*t}})(h,s,e);this._getFontRenderer?i=this._getFontRenderer(this.props):a&&(i={measure:u,draw:function({fontSize:e,buffer:t,radius:i,cutoff:n,fontFamily:r,fontWeight:s}){let o=new d6({fontSize:e,buffer:t,radius:i,cutoff:n,fontFamily:r,fontWeight:`${s}`});return e=>{let{data:i,width:n,height:r}=o.draw(e),s=new ImageData(n,r);for(let e=0;e<i.length;e++)s.data[4*e+3]=i[e];return{data:s,left:t,top:t}}}(this.props)});let{mapping:p,canvasHeight:f,xOffset:g,yOffsetMin:m,yOffsetMax:v}=function({characterSet:e,measureText:t,buffer:i,maxCanvasWidth:n,mapping:r={},xOffset:s=0,yOffsetMin:o=0,yOffsetMax:a=0}){let l=s,c=o,d=a;for(let s of e)if(!r[s]){let{advance:e,width:o,ascent:a,descent:h}=t(s),u=a+h;l+o+2*i>n&&(l=0,c=d),r[s]={x:l+i,y:c+i,width:o,height:u,advance:e,anchorX:o/2,anchorY:a},l+=o+2*i,d=Math.max(d,c+u+2*i)}return{mapping:r,xOffset:l,yOffsetMin:c,yOffsetMax:d,canvasHeight:Math.pow(2,Math.ceil(Math.log2(d)))}}({measureText:e=>i?i.measure(e):u(e),buffer:o,characterSet:e,maxCanvasWidth:1024,...t&&{mapping:t.mapping,xOffset:t.xOffset,yOffsetMin:t.yOffsetMin,yOffsetMax:t.yOffsetMax}});if(d.height!==f){let e=d.height>0?h.getImageData(0,0,d.width,d.height):null;d.height=f,e&&h.putImageData(e,0,0)}if(hr(h,n,s,r),i)for(let t of e){let e=p[t],n=e.width,{data:r,left:s=0,top:o=0}=i.draw(t),a=e.x-s,l=e.y-o,c=Math.max(0,Math.round(a)),u=Math.max(0,Math.round(l)),f=Math.min(r.width,d.width-c),g=Math.min(r.height,d.height-u);h.putImageData(r,c,u,0,0,f,g),e.x=c,e.y=u,e.width=f,e.height=g,e.anchorX+=f/2-s-n/2,e.anchorY+=o}else for(let t of e){let e=p[t];h.fillText(t,e.x,e.y+e.anchorY)}let _=i?i.measure():u();return{baselineOffset:(_.ascent-_.descent)/2,xOffset:g,yOffsetMin:m,yOffsetMax:v,mapping:p,data:d,width:d.width,height:d.height}}_getKey(){let{fontFamily:e,fontWeight:t,fontSize:i,buffer:n,sdf:r,radius:s,cutoff:o}=this.props;return r?`${e} ${t} ${i} ${n} ${s} ${o}`:`${e} ${t} ${i} ${n}`}}let ho=`\
layout(std140) uniform textBackgroundUniforms {
  bool billboard;
  float sizeScale;
  float sizeMinPixels;
  float sizeMaxPixels;
  vec4 borderRadius;
  vec4 padding;
  highp int sizeUnits;
  bool stroked;
} textBackground;
`,ha={name:"textBackground",source:`\
struct TextBackgroundUniforms {
  billboard: f32,
  sizeScale: f32,
  sizeMinPixels: f32,
  sizeMaxPixels: f32,
  borderRadius: vec4<f32>,
  padding: vec4<f32>,
  sizeUnits: i32,
  stroked: f32,
};

@group(0) @binding(auto) var<uniform> textBackground: TextBackgroundUniforms;
`,vs:ho,fs:ho,uniformTypes:{billboard:"f32",sizeScale:"f32",sizeMinPixels:"f32",sizeMaxPixels:"f32",borderRadius:"vec4<f32>",padding:"vec4<f32>",sizeUnits:"i32",stroked:"f32"}},hl=`\
#version 300 es
#define SHADER_NAME text-background-layer-vertex-shader
in vec2 positions;
in vec3 instancePositions;
in vec3 instancePositions64Low;
in vec4 instanceRects;
in vec4 instanceClipRect;
in float instanceSizes;
in float instanceAngles;
in vec2 instancePixelOffsets;
in float instanceLineWidths;
in vec4 instanceFillColors;
in vec4 instanceLineColors;
out vec4 vFillColor;
out vec4 vLineColor;
out float vLineWidth;
out vec2 uv;
out vec2 dimensions;
vec2 rotate_by_angle(vec2 vertex, float angle) {
float angle_radian = radians(angle);
float cos_angle = cos(angle_radian);
float sin_angle = sin(angle_radian);
mat2 rotationMatrix = mat2(cos_angle, -sin_angle, sin_angle, cos_angle);
return rotationMatrix * vertex;
}
void main(void) {
geometry.worldPosition = instancePositions;
geometry.uv = positions;
geometry.pickingColor = picking_getPickingColorFromInstanceID();
uv = positions;
vLineWidth = instanceLineWidths;
float sizePixels = clamp(
project_size_to_pixel(instanceSizes * textBackground.sizeScale, textBackground.sizeUnits),
textBackground.sizeMinPixels, textBackground.sizeMaxPixels
);
float instanceScale = sizePixels / text.fontSize;
dimensions = instanceRects.zw * instanceScale + textBackground.padding.xy + textBackground.padding.zw;
vec2 pixelOffset = (positions * instanceRects.zw + instanceRects.xy) * instanceScale + mix(-textBackground.padding.xy, textBackground.padding.zw, positions);
pixelOffset = rotate_by_angle(pixelOffset, instanceAngles);
pixelOffset += instancePixelOffsets;
pixelOffset.y *= -1.0;
vec2 xy = project_size_to_pixel(instanceClipRect.xy);
vec2 wh = project_size_to_pixel(instanceClipRect.zw);
if (text.flipY) {
xy.y = -xy.y - wh.y;
}
if (instanceClipRect.z >= 0.0) {
dimensions.x = wh.x;
pixelOffset.x = xy.x + uv.x * wh.x + mix(-textBackground.padding.x, textBackground.padding.z, uv.x);
}
if (instanceClipRect.w >= 0.0) {
dimensions.y = wh.y;
float v = 1.0 - uv.y;
pixelOffset.y = xy.y + v * wh.y + mix(-textBackground.padding.y, textBackground.padding.w, v);
}
if (textBackground.billboard)  {
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, vec3(0.0), geometry.position);
gl_Position = project_globe_billboard_clipspace(gl_Position, geometry.position.xyz);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
vec3 offset = vec3(pixelOffset, 0.0);
DECKGL_FILTER_SIZE(offset, geometry);
gl_Position.xy += project_pixel_size_to_clipspace(offset.xy);
if (project_globe_is_occluded(geometry.position.xyz)) {
gl_Position = vec4(0.0, 0.0, 2.0, 1.0);
}
} else {
vec3 offset_common = vec3(project_pixel_size(pixelOffset), 0.0);
if (text.flipY) {
offset_common.y *= -1.;
}
DECKGL_FILTER_SIZE(offset_common, geometry);
gl_Position = project_position_to_clipspace(instancePositions, instancePositions64Low, offset_common, geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
vFillColor = vec4(instanceFillColors.rgb, instanceFillColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vFillColor, geometry);
vLineColor = vec4(instanceLineColors.rgb, instanceLineColors.a * layer.opacity);
DECKGL_FILTER_COLOR(vLineColor, geometry);
}
`,hc=`\
#version 300 es
#define SHADER_NAME text-background-layer-fragment-shader
precision highp float;
in vec4 vFillColor;
in vec4 vLineColor;
in float vLineWidth;
in vec2 uv;
in vec2 dimensions;
out vec4 fragColor;
float round_rect(vec2 p, vec2 size, vec4 radii) {
vec2 pixelPositionCB = (p - 0.5) * size;
vec2 sizeCB = size * 0.5;
float maxBorderRadius = min(size.x, size.y) * 0.5;
vec4 borderRadius = vec4(min(radii, maxBorderRadius));
borderRadius.xy =
(pixelPositionCB.x > 0.0) ? borderRadius.xy : borderRadius.zw;
borderRadius.x = (pixelPositionCB.y > 0.0) ? borderRadius.x : borderRadius.y;
vec2 q = abs(pixelPositionCB) - sizeCB + borderRadius.x;
return -(min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - borderRadius.x);
}
float rect(vec2 p, vec2 size) {
vec2 pixelPosition = p * size;
return min(min(pixelPosition.x, size.x - pixelPosition.x),
min(pixelPosition.y, size.y - pixelPosition.y));
}
vec4 get_stroked_fragColor(float dist) {
float isBorder = smoothedge(dist, vLineWidth);
return mix(vFillColor, vLineColor, isBorder);
}
void main(void) {
geometry.uv = uv;
if (textBackground.borderRadius != vec4(0.0)) {
float distToEdge = round_rect(uv, dimensions, textBackground.borderRadius);
float shapeAlpha = smoothedge(-distToEdge, 0.0);
if (shapeAlpha == 0.0) {
discard;
}
if (textBackground.stroked) {
fragColor = get_stroked_fragColor(distToEdge);
} else {
fragColor = vFillColor;
}
fragColor.a *= shapeAlpha;
} else {
if (textBackground.stroked) {
float distToEdge = rect(uv, dimensions);
fragColor = get_stroked_fragColor(distToEdge);
} else {
fragColor = vFillColor;
}
}
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`,hd=`\
struct TextUniforms {
  cutoffPixels: vec2<f32>,
  align: vec2<i32>,
  fontSize: f32,
  flipY: f32,
};

@group(0) @binding(auto) var<uniform> text: TextUniforms;

fn rotate_by_angle(vertex: vec2<f32>, angle: f32) -> vec2<f32> {
  let angleRadian = radians(angle);
  let cosine = cos(angleRadian);
  let sine = sin(angleRadian);
  let rotationMatrix = mat2x2<f32>(
    vec2<f32>(cosine, -sine),
    vec2<f32>(sine, cosine)
  );
  return rotationMatrix * vertex;
}

struct Attributes {
  @builtin(instance_index) instanceIndex: u32,
  @location(0) positions: vec2<f32>,
  @location(1) instancePositions: vec3<f32>,
  @location(2) instancePositions64Low: vec3<f32>,
  @location(3) instanceSizes: f32,
  @location(4) instanceAngles: f32,
  @location(5) instanceRects: vec4<f32>,
  @location(6) instanceClipRect: vec4<f32>,
  @location(7) instancePixelOffsets: vec2<f32>,
  @location(8) instanceFillColors: vec4<f32>,
  @location(9) instanceLineColors: vec4<f32>,
  @location(10) instanceLineWidths: f32,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vFillColor: vec4<f32>,
  @location(1) vLineColor: vec4<f32>,
  @location(2) vLineWidth: f32,
  @location(3) uv: vec2<f32>,
  @location(4) dimensions: vec2<f32>,
  @location(5) pickingColor: vec3<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  geometry.worldPosition = attributes.instancePositions;
  geometry.uv = attributes.positions;
  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.instanceIndex);

  var varyings: Varyings;
  varyings.uv = attributes.positions;
  varyings.vLineWidth = attributes.instanceLineWidths;

  let sizePixels = clamp(
    project_unit_size_to_pixel(
      attributes.instanceSizes * textBackground.sizeScale,
      textBackground.sizeUnits
    ),
    textBackground.sizeMinPixels,
    textBackground.sizeMaxPixels
  );
  let instanceScale = sizePixels / text.fontSize;

  varyings.dimensions = attributes.instanceRects.zw * instanceScale +
    textBackground.padding.xy + textBackground.padding.zw;

  var pixelOffset =
    (attributes.positions * attributes.instanceRects.zw + attributes.instanceRects.xy) *
      instanceScale +
    mix(-textBackground.padding.xy, textBackground.padding.zw, attributes.positions);
  pixelOffset = rotate_by_angle(pixelOffset, attributes.instanceAngles);
  pixelOffset = pixelOffset + attributes.instancePixelOffsets;
  pixelOffset.y = pixelOffset.y * -1.0;

  var xy = project_size_vec2(attributes.instanceClipRect.xy) * project.scale;
  let wh = project_size_vec2(attributes.instanceClipRect.zw) * project.scale;
  if (text.flipY > 0.5) {
    xy.y = -xy.y - wh.y;
  }
  if (attributes.instanceClipRect.z >= 0.0) {
    varyings.dimensions.x = wh.x;
    pixelOffset.x = xy.x + varyings.uv.x * wh.x + mix(
      -textBackground.padding.x,
      textBackground.padding.z,
      varyings.uv.x
    );
  }
  if (attributes.instanceClipRect.w >= 0.0) {
    varyings.dimensions.y = wh.y;
    // Assign the same corners in the flipped order of the default offset above so the strip
    // stays front-facing
    let v = 1.0 - varyings.uv.y;
    pixelOffset.y = xy.y + v * wh.y + mix(
      -textBackground.padding.y,
      textBackground.padding.w,
      v
    );
  }

  if (textBackground.billboard > 0.5) {
    let anchorCommon = project_position_vec3_f64(attributes.instancePositions, attributes.instancePositions64Low);
    var position = project_position_to_clipspace(
      attributes.instancePositions,
      attributes.instancePositions64Low,
      vec3<f32>(0.0)
    );
    position = project_globe_billboard_clipspace(position, anchorCommon);
    let clipOffset = project_pixel_size_to_clipspace(pixelOffset);
    position = vec4<f32>(
      position.x + clipOffset.x,
      position.y + clipOffset.y,
      position.z,
      position.w
    );
    // Hide backgrounds whose anchor is behind the globe; culling handles non-billboard ones
    if (project_globe_is_occluded(anchorCommon)) {
      position = vec4<f32>(0.0, 0.0, 2.0, 1.0);
    }
    varyings.position = position;
  } else {
    var offsetCommon = vec3<f32>(project_pixel_size_vec2(pixelOffset), 0.0);
    if (text.flipY > 0.5) {
      offsetCommon.y = offsetCommon.y * -1.0;
    }
    varyings.position = project_position_to_clipspace(
      attributes.instancePositions,
      attributes.instancePositions64Low,
      offsetCommon
    );
  }

  varyings.vFillColor = vec4<f32>(
    attributes.instanceFillColors.rgb,
    attributes.instanceFillColors.a * layer.opacity
  );
  varyings.vLineColor = vec4<f32>(
    attributes.instanceLineColors.rgb,
    attributes.instanceLineColors.a * layer.opacity
  );
  varyings.pickingColor = geometry.pickingColor;
  return varyings;
}

fn round_rect(point: vec2<f32>, size: vec2<f32>, radii: vec4<f32>) -> f32 {
  let pixelPosition = (point - 0.5) * size;
  let halfSize = size * 0.5;
  let maxBorderRadius = min(size.x, size.y) * 0.5;
  var borderRadius = min(radii, vec4<f32>(maxBorderRadius));

  borderRadius = select(borderRadius.zwxy, borderRadius, pixelPosition.x > 0.0);
  let radius = select(borderRadius.y, borderRadius.x, pixelPosition.y > 0.0);
  let q = abs(pixelPosition) - halfSize + radius;
  return -(min(max(q.x, q.y), 0.0) + length(max(q, vec2<f32>(0.0))) - radius);
}

fn rect(point: vec2<f32>, size: vec2<f32>) -> f32 {
  let pixelPosition = point * size;
  return min(
    min(pixelPosition.x, size.x - pixelPosition.x),
    min(pixelPosition.y, size.y - pixelPosition.y)
  );
}

fn get_stroked_frag_color(
  distanceToEdge: f32,
  lineWidth: f32,
  fillColor: vec4<f32>,
  lineColor: vec4<f32>
) -> vec4<f32> {
  let isBorder = smoothedge(distanceToEdge, lineWidth);
  return mix(fillColor, lineColor, isBorder);
}

@fragment
fn fragmentMain(varyings: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = varyings.uv;
  var fragColor: vec4<f32>;

  if (any(textBackground.borderRadius != vec4<f32>(0.0))) {
    let distanceToEdge = round_rect(
      varyings.uv,
      varyings.dimensions,
      textBackground.borderRadius
    );
    let shapeAlpha = smoothedge(-distanceToEdge, 0.0);
    if (shapeAlpha == 0.0) {
      discard;
    }
    if (textBackground.stroked > 0.5) {
      fragColor = get_stroked_frag_color(
        distanceToEdge,
        varyings.vLineWidth,
        varyings.vFillColor,
        varyings.vLineColor
      );
    } else {
      fragColor = varyings.vFillColor;
    }
    fragColor.a = fragColor.a * shapeAlpha;
  } else if (textBackground.stroked > 0.5) {
    let distanceToEdge = rect(varyings.uv, varyings.dimensions);
    fragColor = get_stroked_frag_color(
      distanceToEdge,
      varyings.vLineWidth,
      varyings.vFillColor,
      varyings.vLineColor
    );
  } else {
    fragColor = varyings.vFillColor;
  }

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(varyings.pickingColor)) {
      discard;
    }
    return vec4<f32>(varyings.pickingColor, 1.0);
  }

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(varyings.pickingColor - highlightedObjectColor))) {
      let highlightAlpha = picking.highlightColor.a;
      let blendedAlpha = highlightAlpha + fragColor.a * (1.0 - highlightAlpha);
      if (blendedAlpha > 0.0) {
        let highlightRatio = highlightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highlightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  return deckgl_premultiplied_alpha(fragColor);
}
`,hh={billboard:!0,sizeScale:1,sizeUnits:"pixels",sizeMinPixels:0,sizeMaxPixels:Number.MAX_SAFE_INTEGER,fontSize:1,borderRadius:{type:"object",value:0},padding:{type:"array",value:[0,0,0,0]},getPosition:{type:"accessor",value:e=>e.position},getSize:{type:"accessor",value:1},getAngle:{type:"accessor",value:0},getPixelOffset:{type:"accessor",value:[0,0]},getBoundingRect:{type:"accessor",value:[0,0,0,0]},getClipRect:{type:"accessor",value:[0,0,-1,-1]},getFillColor:{type:"accessor",value:[0,0,0,255]},getLineColor:{type:"accessor",value:[0,0,0,255]},getLineWidth:{type:"accessor",value:1}};class hu extends dx{getShaders(){return super.getShaders({vs:hl,fs:hc,source:hd,modules:[i0,to,n9,ha,dQ]})}initializeState(){this.getAttributeManager().addInstanced({instancePositions:{size:3,type:"float64",fp64:this.use64bitPositions(),transition:!0,accessor:"getPosition"},instanceSizes:{size:1,transition:!0,bufferGroup:"text-background-instance-data",accessor:"getSize",defaultValue:1},instanceAngles:{size:1,transition:!0,bufferGroup:"text-background-instance-data",accessor:"getAngle"},instanceRects:{size:4,bufferGroup:"text-background-instance-data",accessor:"getBoundingRect"},instanceClipRect:{size:4,bufferGroup:"text-background-instance-data",accessor:"getClipRect",defaultValue:[0,0,-1,-1]},instancePixelOffsets:{size:2,transition:!0,bufferGroup:"text-background-instance-data",accessor:"getPixelOffset"},instanceFillColors:{size:4,transition:!0,type:"unorm8",accessor:"getFillColor",defaultValue:[0,0,0,255]},instanceLineColors:{size:4,transition:!0,type:"unorm8",accessor:"getLineColor",defaultValue:[0,0,0,255]},instanceLineWidths:{size:1,transition:!0,bufferGroup:"text-background-instance-data",accessor:"getLineWidth",defaultValue:1}})}updateState(e){super.updateState(e);let{changeFlags:t}=e;t.extensionsChanged&&(this.state.model?.destroy(),this.state.model=this._getModel(),this.getAttributeManager().invalidateAll())}draw({uniforms:e}){let{billboard:t,sizeScale:i,sizeUnits:n,sizeMinPixels:r,sizeMaxPixels:s,getLineWidth:o,fontSize:a}=this.props,{padding:l,borderRadius:c}=this.props;l.length<4&&(l=[l[0],l[1],l[0],l[1]]),Array.isArray(c)||(c=[c,c,c,c]);let d=this.state.model,h={billboard:t,stroked:!!o,borderRadius:c,padding:l,sizeUnits:iA[n],sizeScale:i,sizeMinPixels:r,sizeMaxPixels:s},u={fontSize:a,viewport:this.context.viewport};d.shaderInputs.setProps({textBackground:h,text:u}),d.draw(this.context.renderPass)}_getModel(){return new db.f(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:this.getAttributeManager().getBufferLayouts(),geometry:new dw.n({topology:"triangle-strip",vertexCount:4,attributes:{positions:{size:2,value:new Float32Array([0,1,1,1,0,0,1,0])}}}),isInstanced:!0})}}hu.defaultProps=hh,hu.layerName="TextBackgroundLayer";let hp={start:1,middle:0,end:-1},hf={top:1,center:0,bottom:-1},hg=[0,0,0,255],hm={billboard:!0,sizeScale:1,sizeUnits:"pixels",sizeMinPixels:0,sizeMaxPixels:Number.MAX_SAFE_INTEGER,background:!1,getBackgroundColor:{type:"accessor",value:[255,255,255,255]},getBorderColor:{type:"accessor",value:hg},getBorderWidth:{type:"accessor",value:0},backgroundBorderRadius:{type:"object",value:0},backgroundPadding:{type:"array",value:[0,0,0,0]},characterSet:{type:"object",value:hi.characterSet},fontFamily:hi.fontFamily,fontWeight:hi.fontWeight,lineHeight:1,outlineWidth:{type:"number",value:0,min:0},outlineColor:{type:"color",value:hg},fontSettings:{type:"object",value:{},compare:1},wordBreak:"break-word",maxWidth:{type:"number",value:-1},contentCutoffPixels:{type:"array",value:[0,0]},contentAlignHorizontal:"none",contentAlignVertical:"none",getText:{type:"accessor",value:e=>e.text},getPosition:{type:"accessor",value:e=>e.position},getColor:{type:"accessor",value:hg},getSize:{type:"accessor",value:32},getAngle:{type:"accessor",value:0},getTextAnchor:{type:"accessor",value:"middle"},getAlignmentBaseline:{type:"accessor",value:"center"},getPixelOffset:{type:"accessor",value:[0,0]},getContentBox:{type:"accessor",value:[0,0,-1,-1]},backgroundColor:{deprecatedFor:["background","getBackgroundColor"]}};class hv extends dO{constructor(){super(...arguments),this.getBoundingRect=(e,t)=>{let{size:[i,n]}=this.transformParagraph(e,t),{getTextAnchor:r,getAlignmentBaseline:s}=this.props;return[(hp["function"==typeof r?r(e,t):r]-1)*i/2,(hf["function"==typeof s?s(e,t):s]-1)*n/2,i,n]},this.getIconOffsets=(e,t)=>{let{getTextAnchor:i,getAlignmentBaseline:n}=this.props,{x:r,y:s,rowWidth:o,size:[,a]}=this.transformParagraph(e,t),l=hp["function"==typeof i?i(e,t):i],c=hf["function"==typeof n?n(e,t):n],d=r.length,h=Array(2*d),u=0;for(let e=0;e<d;e++)h[u++]=(l-1)*o[e]/2+r[e],h[u++]=(c-1)*a/2+s[e];return h}}initializeState(){this.state={styleVersion:0,fontAtlasManager:new hs},this.props.maxWidth>0&&tD.once(1,"v8.9 breaking change: TextLayer maxWidth is now relative to text size")()}updateState(e){let{props:t,oldProps:i,changeFlags:n}=e;(n.dataChanged||n.updateTriggersChanged&&(n.updateTriggersChanged.all||n.updateTriggersChanged.getText))&&this._updateText(),(this._updateFontAtlas()||t.lineHeight!==i.lineHeight||t.wordBreak!==i.wordBreak||t.maxWidth!==i.maxWidth)&&this.setState({styleVersion:this.state.styleVersion+1})}getPickingInfo({info:e}){return e.object=e.index>=0?this.props.data[e.index]:null,e}_updateFontAtlas(){let{fontSettings:e,fontFamily:t,fontWeight:i,_getFontRenderer:n}=this.props,{fontAtlasManager:r,characterSet:s}=this.state,o={...e,characterSet:s,fontFamily:t,fontWeight:i,_getFontRenderer:n};if(!r.mapping)return r.setProps(o),!0;for(let e in o)if(o[e]!==r.props[e])return r.setProps(o),!0;return!1}_updateText(){let e,{data:t,characterSet:i}=this.props,n=t.attributes?.getText,{getText:r}=this.props,s=t.startIndices,o="auto"===i&&new Set;if(n&&s){let{texts:i,characterCount:a}=function({value:e,length:t,stride:i,offset:n,startIndices:r,characterSet:s}){let o=e.BYTES_PER_ELEMENT,a=i?i/o:1,l=n?n/o:0,c=r[t]||Math.ceil((e.length-l)/a),d=s&&new Set,h=Array(t),u=e;if(a>1||l>0){u=new e.constructor(c);for(let t=0;t<c;t++)u[t]=e[t*a+l]}for(let e=0;e<t;e++){let t=r[e],i=r[e+1]||c,n=u.subarray(t,i);h[e]=String.fromCodePoint.apply(null,n),d&&n.forEach(d.add,d)}if(d)for(let e of d)s.add(String.fromCodePoint(e));return{texts:h,characterCount:c}}({...ArrayBuffer.isView(n)?{value:n}:n,length:t.length,startIndices:s,characterSet:o});e=a,r=(e,{index:t})=>i[t]}else{let{iterable:i,objectInfo:n}=l7(t);for(let t of(s=[0],e=0,i)){n.index++;let i=Array.from(r(t,n)||"");o&&i.forEach(o.add,o),e+=i.length,s.push(e)}}this.setState({getText:r,startIndices:s,numInstances:e,characterSet:o||i})}transformParagraph(e,t){let{fontAtlasManager:i}=this.state,n=i.mapping,{baselineOffset:r}=i.atlas,{fontSize:s}=i.props,o=this.state.getText,{wordBreak:a,lineHeight:l,maxWidth:c}=this.props;return function(e,t,i,n,r,s){let o=Array.from(e),a=o.length,l=Array(a),c=Array(a),d=Array(a),h=("break-word"===n||"break-all"===n)&&isFinite(r)&&r>0,u=[0,0],p=[0,0],f=0,g=t+i/2,m=0,v=0;for(let e=0;e<=a;e++){let t=o[e];if(("\n"===t||e===a)&&(v=e),v>m){let e=h?function(e,t,i,n,r=0,s){void 0===s&&(s=e.length);let o=[];return"break-all"===t?he(e,r,s,i,n,o):!function(e,t,i,n,r,s){let o=t,a=t,l=t,c=0;for(let d=t;d<i;d++)if(" "===e[d]?l=d+1:(" "===e[d+1]||d+1===i)&&(l=d+1),l>a){let t=d9(e,a,l,r);c+t>n&&(o<a&&(s.push(a),o=a,c=0),t>n&&(t=he(e,a,l,n,r,s),o=s[s.length-1])),a=l,c+=t}}(e,r,s,i,n,o),o}(o,n,r,s,m,v):d7;for(let t=0;t<=e.length;t++){let n=0===t?m:e[t-1],r=t<e.length?e[t]:v;!function(e,t,i,n,r,s){let o=0,a=0;for(let r=t;r<i;r++){let t=n[e[r]];t&&(a=Math.max(a,t.height))}for(let s=t;s<i;s++){let t=e[s],i=n[t];i?(r[s]=o+i.anchorX,o+=i.advance):(tD.warn(`Missing character: ${t} (${t.codePointAt(0)})`)(),r[s]=o,o+=32)}s[0]=o,s[1]=a}(o,n,r,s,l,p);for(let e=n;e<r;e++)c[e]=g,d[e]=p[0];f++,g+=i,u[0]=Math.max(u[0],p[0])}m=v}"\n"===t&&(l[m]=0,c[m]=0,d[m]=0,m++)}return u[1]=f*i,{x:l,y:c,rowWidth:d,size:u}}(o(e,t)||"",r,l*s,a,c*s,n)}renderLayers(){let{startIndices:e,numInstances:t,getText:i,fontAtlasManager:{atlas:n,mapping:r},styleVersion:s}=this.state,{data:o,_dataDiff:a,getPosition:l,getColor:c,getSize:d,getAngle:h,getPixelOffset:u,getBackgroundColor:p,getBorderColor:f,getBorderWidth:g,getContentBox:m,backgroundBorderRadius:v,backgroundPadding:_,background:y,billboard:x,fontSettings:b,outlineWidth:w,outlineColor:P,sizeScale:C,sizeUnits:S,sizeMinPixels:E,sizeMaxPixels:M,contentCutoffPixels:L,contentAlignHorizontal:k,contentAlignVertical:A,transitions:j,updateTriggers:T}=this.props,O=this.getSubLayerClass("characters",d3),I=this.getSubLayerClass("background",hu),{fontSize:R}=this.state.fontAtlasManager.props;return[y&&new I({getFillColor:p,getLineColor:f,getLineWidth:g,borderRadius:v,padding:_,getPosition:l,getSize:d,getAngle:h,getPixelOffset:u,getClipRect:m,billboard:x,sizeScale:C,sizeUnits:S,sizeMinPixels:E,sizeMaxPixels:M,fontSize:R,transitions:j&&{getPosition:j.getPosition,getAngle:j.getAngle,getSize:j.getSize,getFillColor:j.getBackgroundColor,getLineColor:j.getBorderColor,getLineWidth:j.getBorderWidth,getPixelOffset:j.getPixelOffset}},this.getSubLayerProps({id:"background",updateTriggers:{getPosition:T.getPosition,getAngle:T.getAngle,getSize:T.getSize,getFillColor:T.getBackgroundColor,getLineColor:T.getBorderColor,getLineWidth:T.getBorderWidth,getPixelOffset:T.getPixelOffset,getBoundingRect:{getText:T.getText,getTextAnchor:T.getTextAnchor,getAlignmentBaseline:T.getAlignmentBaseline,styleVersion:s}}}),{data:o.attributes&&o.attributes.background?{length:o.length,attributes:o.attributes.background}:o,_dataDiff:a,autoHighlight:!1,getBoundingRect:this.getBoundingRect}),new O({sdf:b.sdf,smoothing:Number.isFinite(b.smoothing)?b.smoothing:hi.smoothing,outlineWidth:w/(b.radius||hi.radius),outlineColor:P,iconAtlas:n,iconMapping:r,getPosition:l,getColor:c,getSize:d,getAngle:h,getPixelOffset:u,getContentBox:m,billboard:x,sizeScale:C,sizeUnits:S,sizeMinPixels:E,sizeMaxPixels:M,fontSize:R,contentCutoffPixels:L,contentAlignHorizontal:k,contentAlignVertical:A,transitions:j&&{getPosition:j.getPosition,getAngle:j.getAngle,getColor:j.getColor,getSize:j.getSize,getPixelOffset:j.getPixelOffset,getContentBox:j.getContentBox}},this.getSubLayerProps({id:"characters",updateTriggers:{all:T.getText,getPosition:T.getPosition,getAngle:T.getAngle,getColor:T.getColor,getSize:T.getSize,getPixelOffset:T.getPixelOffset,getContentBox:T.getContentBox,getIconOffsets:{getTextAnchor:T.getTextAnchor,getAlignmentBaseline:T.getAlignmentBaseline,styleVersion:s}}}),{data:o,_dataDiff:a,startIndices:e,numInstances:t,getIconOffsets:this.getIconOffsets,getIcon:i})]}static set fontAtlasCacheLimit(e){tD.assert(Number.isFinite(e)&&e>=3,"Invalid cache limit"),hn=new ht(e)}}hv.defaultProps=hm,hv.layerName="TextLayer";class h_{constructor(e){this.indexStarts=[0],this.vertexStarts=[0],this.vertexCount=0,this.instanceCount=0;let{attributes:t={}}=e;this.typedArrayManager=sV,this.attributes={},this._attributeDefs=t,this.opts=e,this.updateGeometry(e)}updateGeometry(e){Object.assign(this.opts,e);let{data:t,buffers:i={},getGeometry:n,geometryBuffer:r,positionFormat:s,dataChanged:o,normalize:a=!0}=this.opts;if(this.data=t,this.getGeometry=n,this.positionSize=r&&r.size||("XY"===s?2:3),this.buffers=i,this.normalize=a,r&&(om(t.startIndices),this.getGeometry=this.getGeometryFromBuffer(r),a||(i.vertexPositions=r)),this.geometryBuffer=i.vertexPositions,Array.isArray(o))for(let e of o)this._rebuildGeometry(e);else this._rebuildGeometry()}updatePartialGeometry({startRow:e,endRow:t}){this._rebuildGeometry({startRow:e,endRow:t})}getGeometryFromBuffer(e){let t=e.value||e;return ArrayBuffer.isView(t)?ce(t,{size:this.positionSize,offset:e.offset,stride:e.stride,startIndices:this.data.startIndices}):null}_allocate(e,t){let{attributes:i,buffers:n,_attributeDefs:r,typedArrayManager:s}=this;for(let o in r)if(o in n)s.release(i[o]),i[o]=null;else{let n=r[o];n.copy=t,i[o]=s.allocate(i[o],e,n)}}_forEachGeometry(e,t,i){let{data:n,getGeometry:r}=this,{iterable:s,objectInfo:o}=l7(n,t,i);for(let t of s)o.index++,e(r?r(t,o):null,o.index)}_rebuildGeometry(e){if(!this.data)return;let{indexStarts:t,vertexStarts:i,instanceCount:n}=this,{data:r,geometryBuffer:s}=this,{startRow:o=0,endRow:a=1/0}=e||{},l={};if(e||(t=[0],i=[0]),this.normalize||!s)this._forEachGeometry((e,t)=>{let n=e&&this.normalizeGeometry(e);l[t]=n,i[t+1]=i[t]+(n?this.getGeometrySize(n):0)},o,a),n=i[i.length-1];else if(n=(i=r.startIndices)[r.length]||0,ArrayBuffer.isView(s))n=n||s.length/this.positionSize;else if(s instanceof an.f){let e=4*this.positionSize;n=n||s.byteLength/e}else if(s.buffer){let e=s.stride||4*this.positionSize;n=n||s.buffer.byteLength/e}else if(s.value){let e=s.value,t=s.stride/e.BYTES_PER_ELEMENT||this.positionSize;n=n||e.length/t}this._allocate(n,!!e),this.indexStarts=t,this.vertexStarts=i,this.instanceCount=n;let c={};this._forEachGeometry((e,r)=>{let s=l[r]||e;c.vertexStart=i[r],c.indexStart=t[r],c.geometrySize=(r<i.length-1?i[r+1]:n)-i[r],c.geometryIndex=r,this.updateGeometryAttributes(s,c)},o,a),this.vertexCount=t[t.length-1]}}function hy(e,t,i,n,r=[]){let s,o;if(8&i)s=(n[3]-e[1])/(t[1]-e[1]),o=3;else if(4&i)s=(n[1]-e[1])/(t[1]-e[1]),o=1;else if(2&i)s=(n[2]-e[0])/(t[0]-e[0]),o=2;else{if(!(1&i))return null;s=(n[0]-e[0])/(t[0]-e[0]),o=0}for(let i=0;i<e.length;i++)r[i]=(1&o)===i?n[o]:s*(t[i]-e[i])+e[i];return r}function hx(e,t){let i=0;return e[0]<t[0]?i|=1:e[0]>t[2]&&(i|=2),e[1]<t[1]?i|=4:e[1]>t[3]&&(i|=8),i}function hb(e,t){let i=t.length,n=e.length;if(n>0){let r=!0;for(let s=0;s<i;s++)if(e[n-i+s]!==t[s]){r=!1;break}if(r)return!1}for(let r=0;r<i;r++)e[n+r]=t[r];return!0}function hw(e,t){let i=t.length;for(let n=0;n<i;n++)e[n]=t[n]}function hP(e,t,i,n,r=[]){let s=n+t*i;for(let t=0;t<i;t++)r[t]=e[s+t];return r}function hC(e,t){let i,n,{size:r=2,broken:s=!1,gridResolution:o=10,gridOffset:a=[0,0],startIndex:l=0,endIndex:c=e.length}=t||{},d=(c-l)/r,h=[],u=[h],p=hP(e,0,r,l),f=hM(p,o,a,[]),g=[];hb(h,p);for(let t=1;t<d;t++){for(n=hx(i=hP(e,t,r,l,i),f);n;){var m,v,_;hy(p,i,n,f,g);let e=hx(g,f);e&&(hy(p,g,e,f,g),n=e),hb(h,g),hw(p,g),m=f,v=o,8&(_=n)?(m[1]+=v,m[3]+=v):4&_?(m[1]-=v,m[3]-=v):2&_?(m[0]+=v,m[2]+=v):1&_&&(m[0]-=v,m[2]-=v),s&&h.length>r&&(h=[],u.push(h),hb(h,p)),n=hx(i,f)}hb(h,i),hw(p,i)}return s?u:u[0]}function hS(e,t=null,i){if(!e.length)return[];let{size:n=2,gridResolution:r=10,gridOffset:s=[0,0],edgeTypes:o=!1}=i||{},a=[],l=[{pos:e,types:o?Array(e.length/n).fill(1):null,holes:t||[]}],c=[[],[]],d=[];for(;l.length;){let{pos:e,types:t,holes:i}=l.shift();(function(e,t,i,n){let r=1/0,s=-1/0,o=1/0,a=-1/0;for(let n=0;n<i;n+=t){let t=e[n],i=e[n+1];r=t<r?t:r,s=t>s?t:s,o=i<o?i:o,a=i>a?i:a}n[0][0]=r,n[0][1]=o,n[1][0]=s,n[1][1]=a})(e,n,i[0]||e.length,c),d=hM(c[0],r,s,d);let h=hx(c[1],d);if(h){let r=hE(e,t,n,0,i[0]||e.length,d,h),s={pos:r[0].pos,types:r[0].types,holes:[]},a={pos:r[1].pos,types:r[1].types,holes:[]};l.push(s,a);for(let l=0;l<i.length;l++)(r=hE(e,t,n,i[l],i[l+1]||e.length,d,h))[0]&&(s.holes.push(s.pos.length),s.pos=hL(s.pos,r[0].pos),o&&(s.types=hL(s.types,r[0].types))),r[1]&&(a.holes.push(a.pos.length),a.pos=hL(a.pos,r[1].pos),o&&(a.types=hL(a.types,r[1].types)))}else{let n={positions:e};o&&(n.edgeTypes=t),i.length&&(n.holeIndices=i),a.push(n)}}return a}function hE(e,t,i,n,r,s,o){let a,l,c,d=(r-n)/i,h=[],u=[],p=[],f=[],g=[],m=hP(e,d-1,i,n),v=Math.sign(8&o?m[1]-s[3]:m[0]-s[2]),_=t&&t[d-1],y=0,x=0;for(let r=0;r<d;r++)a=hP(e,r,i,n,a),l=Math.sign(8&o?a[1]-s[3]:a[0]-s[2]),c=t&&t[n/i+r],l&&v&&v!==l&&(hy(m,a,o,s,g),hb(h,g)&&p.push(_),hb(u,g)&&f.push(_)),l<=0?(hb(h,a)&&p.push(c),y-=l):p.length&&(p[p.length-1]=0),l>=0?(hb(u,a)&&f.push(c),x+=l):f.length&&(f[f.length-1]=0),hw(m,a),v=l,_=c;return[y?{pos:h,types:t&&p}:null,x?{pos:u,types:t&&f}:null]}function hM(e,t,i,n){let r=Math.floor((e[0]-i[0])/t)*t+i[0],s=Math.floor((e[1]-i[1])/t)*t+i[1];return n[0]=r,n[1]=s,n[2]=r+t,n[3]=s+t,n}function hL(e,t){for(let i=0;i<t.length;i++)e.push(t[i]);return e}function hk(e,t,i,n){let r,s=e[0];for(let o=i;o<n;o+=t){let t=(r=e[o])-s;(t>180||t<-180)&&(r-=360*Math.round(t/360)),e[o]=s=r}}function hA(e,t){let i,n=e.length/t;for(let r=0;r<n&&((i=e[r*t])+180)%360==0;r++);let r=-(360*Math.round(i/360));if(0!==r)for(let i=0;i<n;i++)e[i*t]+=r}class hj extends h_{constructor(e){super({...e,attributes:{positions:{size:3,padding:18,initialize:!0,type:e.fp64?Float64Array:Float32Array},segmentTypes:{size:1,type:e.isWebGPU?Float32Array:Uint8ClampedArray}}})}get(e){return this.attributes[e]}getPathSegmentIndices(e){let t=this.attributes.segmentTypes,i=this.vertexStarts[e],n=Math.min(this.vertexStarts[e+1]??this.instanceCount,this.instanceCount),r=[];for(let e=i;e<n-1;e++)(4&t[e])==0&&r.push(e);return r.length&&(4&t[i])!=0&&r.unshift(r.pop()),r}getGeometryFromBuffer(e){return this.normalize||this.opts.isWebGPU?super.getGeometryFromBuffer(e):null}normalizeGeometry(e){return this.normalize?function(e,t,i,n){let r;if(Array.isArray(e[0])){r=Array(e.length*t);for(let i=0;i<e.length;i++)for(let n=0;n<t;n++)r[i*t+n]=e[i][n]||0}else r=e;return i?hC(r,{size:t,gridResolution:i}):n?function(e,t){let{size:i=2,startIndex:n=0,endIndex:r=e.length,normalize:s=!0}=t||{},o=e.slice(n,r);hk(o,i,0,r-n);let a=hC(o,{size:i,broken:!0,gridResolution:360,gridOffset:[-180,-180]});if(s)for(let e of a)hA(e,i);return a}(r,{size:t}):r}(e,this.positionSize,this.opts.resolution,this.opts.wrapLongitude):e}getGeometrySize(e){if(hT(e)){let t=0;for(let i of e)t+=this.getGeometrySize(i);return t}let t=this.getPathLength(e);return t<2?0:this.isClosed(e)?t<3?0:t+2:t}updateGeometryAttributes(e,t){if(0!==t.geometrySize)if(e&&hT(e))for(let i of e){let e=this.getGeometrySize(i);t.geometrySize=e,this.updateGeometryAttributes(i,t),t.vertexStart+=e}else this._updateSegmentTypes(e,t),this._updatePositions(e,t)}_updateSegmentTypes(e,t){let i=this.attributes.segmentTypes,n=!!e&&this.isClosed(e),{vertexStart:r,geometrySize:s}=t;i.fill(0,r,r+s),n?(i[r]=4,i[r+s-2]=4):(i[r]+=1,i[r+s-2]+=2),i[r+s-1]=4}_updatePositions(e,t){let{positions:i}=this.attributes;if(!i||!e)return;let{vertexStart:n,geometrySize:r}=t,s=[,,,];for(let t=n,o=0;o<r;t++,o++)this.getPointOnPath(e,o,s),i[3*t]=s[0],i[3*t+1]=s[1],i[3*t+2]=s[2]}getPathLength(e){return e.length/this.positionSize}getPointOnPath(e,t,i=[]){let{positionSize:n}=this;t*n>=e.length&&(t+=1-e.length/n);let r=t*n;return i[0]=e[r],i[1]=e[r+1],i[2]=3===n&&e[r+2]||0,i}isClosed(e){if(!this.normalize)return!!this.opts.loop;let{positionSize:t}=this,i=e.length-t;return e[0]===e[i]&&e[1]===e[i+1]&&(2===t||e[2]===e[i+2])}}function hT(e){return Array.isArray(e[0])}let hO=`\
layout(std140) uniform pathUniforms {
  float widthScale;
  float widthMinPixels;
  float widthMaxPixels;
  float jointType;
  float capType;
  float miterLimit;
  bool billboard;
  highp int widthUnits;
} path;
`,hI={name:"path",source:`\
struct PathUniforms {
  widthScale: f32,
  widthMinPixels: f32,
  widthMaxPixels: f32,
  jointType: f32,
  capType: f32,
  miterLimit: f32,
  billboard: f32,
  widthUnits: i32,
};

@group(0) @binding(auto)
var<uniform> path: PathUniforms;
`,vs:hO,fs:hO,uniformTypes:{widthScale:"f32",widthMinPixels:"f32",widthMaxPixels:"f32",jointType:"f32",capType:"f32",miterLimit:"f32",billboard:"f32",widthUnits:"i32"}},hR=`\
const EPSILON: f32 = 0.001;
const ZERO_OFFSET: vec3<f32> = vec3<f32>(0.0, 0.0, 0.0);

struct JoinResult {
  offset: vec3<f32>,
  cornerOffset: vec2<f32>,
  miterLength: f32,
  pathPosition: vec2<f32>,
  pathLength: f32,
  jointType: f32,
};

struct Attributes {
  @location(0) positions: vec2<f32>,
  @location(1) instanceTypes: f32,
  @location(2) instanceLeftPositions: vec3<f32>,
  @location(3) instanceStartPositions: vec3<f32>,
  @location(4) instanceEndPositions: vec3<f32>,
  @location(5) instanceRightPositions: vec3<f32>,
  @location(6) instanceLeftPositions64Low: vec3<f32>,
  @location(7) instanceStartPositions64Low: vec3<f32>,
  @location(8) instanceEndPositions64Low: vec3<f32>,
  @location(9) instanceRightPositions64Low: vec3<f32>,
  @location(10) instanceStrokeWidths: f32,
  @location(11) instanceColors: vec4<f32>,
  @location(12) rowIndexes: u32,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vColor: vec4<f32>,
  @location(1) vCornerOffset: vec2<f32>,
  @location(2) vMiterLength: f32,
  @location(3) vPathPosition: vec2<f32>,
  @location(4) vPathLength: f32,
  @location(5) vJointType: f32,
  // Location 6 is reserved for TripsLayer's injected vTime varying.
  @location(7) clipCoordinates: vec2<f32>,
#ifdef DASH_ENABLED
  @location(8) vPathBounds: vec2<f32>,
#endif
};

fn flipIfTrue(flag: bool) -> f32 {
  return select(1.0, -1.0, flag);
}

fn clipLine(position: vec4<f32>, refPosition: vec4<f32>) -> vec4<f32> {
  if (position.w < EPSILON) {
    let r = (EPSILON - refPosition.w) / (position.w - refPosition.w);
    return refPosition + (position - refPosition) * r;
  }
  return position;
}

#ifdef DASH_ENABLED
// Return the visible interval of the original segment before clipLine moves either endpoint.
fn getClippedPathRange(startW: f32, endW: f32) -> vec2<f32> {
  let startClipped = startW < EPSILON;
  let endClipped = endW < EPSILON;
  if (startClipped && endClipped) {
    return vec2<f32>(0.0, 0.0);
  }
  if (startClipped || endClipped) {
    let intersection = clamp((EPSILON - startW) / (endW - startW), 0.0, 1.0);
    if (startClipped) {
      return vec2<f32>(intersection, 1.0);
    }
    return vec2<f32>(0.0, intersection);
  }
  return vec2<f32>(0.0, 1.0);
}
#endif

fn getLineJoinOffset(
  prevPoint: vec3<f32>,
  currPoint: vec3<f32>,
  nextPoint: vec3<f32>,
  width: vec2<f32>,
#ifdef DASH_ENABLED
  sourcePathLength: f32,
  sourcePathRange: vec2<f32>,
#endif
#ifdef ANTIALIASING
  coverageScale: f32,
#endif
  positions: vec2<f32>,
  instanceTypes: f32
) -> JoinResult {
  let isEnd = positions.x > 0.0;
  let sideOfPath = positions.y;
  let isJoint = select(0.0, 1.0, sideOfPath == 0.0);

  var deltaA3 = currPoint - prevPoint;
  var deltaB3 = nextPoint - currPoint;

  let rotationResult = project_needs_rotation(currPoint);
  if (path.billboard == 0.0 && rotationResult.needsRotation) {
    deltaA3 = rotationResult.transform * deltaA3;
    deltaB3 = rotationResult.transform * deltaB3;
  }

  let deltaA = deltaA3.xy / width;
  let deltaB = deltaB3.xy / width;

  let lenA = length(deltaA);
  let lenB = length(deltaB);

  let dirA = select(vec2<f32>(0.0, 0.0), normalize(deltaA), lenA > 0.0);
  let dirB = select(vec2<f32>(0.0, 0.0), normalize(deltaB), lenB > 0.0);

  let perpA = vec2<f32>(-dirA.y, dirA.x);
  let perpB = vec2<f32>(-dirB.y, dirB.x);

  var tangent = dirA + dirB;
  tangent = select(perpA, normalize(tangent), length(tangent) > 0.0);
  let miterVec = vec2<f32>(-tangent.y, tangent.x);
  let dir = select(dirB, dirA, isEnd);
  let perp = select(perpB, perpA, isEnd);
#ifdef DASH_ENABLED
  let segmentLength2D = select(lenB, lenA, isEnd);

  // Extrusion happens in the XY plane, so segmentLength2D is a 2D length and pathPosition.y
  // below measures 2D distance along the segment. For a path that also moves in Z the true
  // arc length is longer by this ratio. Scaling pathLength and pathPosition.y by it makes
  // the coordinate measure real 3D distance while leaving the joint tests unchanged, since
  // they compare the two against each other and both are scaled alike. Billboard mode
  // extrudes in clip space, where the perspective divide has already reduced the segment to
  // its screen projection, so its complete common-space length is supplied by the caller.
  // Mirrors path-layer-vertex.glsl.ts.
  let currDelta3 = select(deltaB3, deltaA3, isEnd);
  let currLength2D = length(currDelta3.xy);
  // Do not clamp a valid denominator to EPSILON: high-zoom Web Mercator deltas are often
  // smaller than that in common space, and changing their scale corrupts even flat paths.
  let safeLength2D = select(1.0, currLength2D, currLength2D > 0.0);
  var arcLengthRatio = 1.0;
  var pathPositionOffset = 0.0;
  var pathLength = segmentLength2D;
  if (path.billboard != 0.0) {
    // clipLine may shorten the visible screen-space segment. Preserve the corresponding interval
    // of the complete common-space arclength instead of compressing the full dash period into the
    // visible span. Keep pathLength complete so justification is stable as the camera clips it.
    let visiblePathLength = sourcePathLength * (sourcePathRange.y - sourcePathRange.x);
    arcLengthRatio = 0.0;
    if (segmentLength2D > 0.0) {
      arcLengthRatio = visiblePathLength / segmentLength2D;
    }
    pathPositionOffset = sourcePathLength * sourcePathRange.x;
    pathLength = sourcePathLength;
  } else if (currLength2D > 0.0) {
    arcLengthRatio = length(currDelta3) / safeLength2D;
    pathLength = segmentLength2D * arcLengthRatio;
  }
#else
  let pathLength = select(lenB, lenA, isEnd);
#endif

  let sinHalfA = abs(dot(miterVec, perp));
  let cosHalfA = abs(dot(dirA, miterVec));
  let turnDirection = flipIfTrue(dirA.x * dirB.y >= dirA.y * dirB.x);
  let cornerPosition = sideOfPath * turnDirection;

  var miterSize = 1.0 / max(sinHalfA, EPSILON);
  miterSize = mix(
    min(miterSize, max(lenA, lenB) / max(cosHalfA, EPSILON)),
    miterSize,
    step(0.0, cornerPosition)
  );

  var offsetVec =
    mix(miterVec * miterSize, perp, step(0.5, cornerPosition)) *
    (sideOfPath + isJoint * turnDirection);

  let isStartCap = lenA == 0.0 || (!isEnd && (instanceTypes == 1.0 || instanceTypes == 3.0));
  let isEndCap = lenB == 0.0 || (isEnd && (instanceTypes == 2.0 || instanceTypes == 3.0));
  let isCap = isStartCap || isEndCap;

  var jointType = path.jointType;
  if (isCap) {
    offsetVec = mix(
      perp * sideOfPath,
      dir * path.capType * 4.0 * flipIfTrue(isStartCap),
      isJoint
    );
    jointType = path.capType;
  }

#ifdef ANTIALIASING
  let coverageOffsetVec = offsetVec * coverageScale;
  var miterLength = dot(coverageOffsetVec, miterVec * turnDirection);
#else
  var miterLength = dot(offsetVec, miterVec * turnDirection);
#endif
  miterLength = select(miterLength, isJoint, isCap);

#ifdef ANTIALIASING
  let offsetFromStartOfPath = coverageOffsetVec + deltaA * select(0.0, 1.0, isEnd);
#else
  let offsetFromStartOfPath = offsetVec + deltaA * select(0.0, 1.0, isEnd);
#endif
  let pathPosition = vec2<f32>(
    dot(offsetFromStartOfPath, perp),
#ifdef DASH_ENABLED
    pathPositionOffset + dot(offsetFromStartOfPath, dir) * arcLengthRatio
#else
    dot(offsetFromStartOfPath, dir)
#endif
  );
  let isValid = step(f32(instanceTypes), 3.5);
#ifdef ANTIALIASING
  var offset = vec3<f32>(coverageOffsetVec * width * isValid, 0.0);
#else
  var offset = vec3<f32>(offsetVec * width * isValid, 0.0);
#endif

  if (path.billboard == 0.0 && rotationResult.needsRotation) {
    offset = rotationResult.transform * offset;
  }

#ifdef ANTIALIASING
  return JoinResult(
    offset, coverageOffsetVec, miterLength, pathPosition, pathLength, jointType
  );
#else
  return JoinResult(offset, offsetVec, miterLength, pathPosition, pathLength, jointType);
#endif
}

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var varyings: Varyings;

  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.rowIndexes);

  let isEnd = attributes.positions.x;

  let prevPosition = mix(attributes.instanceLeftPositions, attributes.instanceStartPositions, isEnd);
  let prevPosition64Low = mix(
    attributes.instanceLeftPositions64Low,
    attributes.instanceStartPositions64Low,
    isEnd
  );
  let currPosition = mix(attributes.instanceStartPositions, attributes.instanceEndPositions, isEnd);
  let currPosition64Low = mix(
    attributes.instanceStartPositions64Low,
    attributes.instanceEndPositions64Low,
    isEnd
  );
  let nextPosition = mix(attributes.instanceEndPositions, attributes.instanceRightPositions, isEnd);
  let nextPosition64Low = mix(
    attributes.instanceEndPositions64Low,
    attributes.instanceRightPositions64Low,
    isEnd
  );

  geometry.worldPosition = currPosition;

  let widthPixels =
    clamp(
      project_unit_size_to_pixel(attributes.instanceStrokeWidths * path.widthScale, path.widthUnits),
      path.widthMinPixels,
      path.widthMaxPixels
    ) / 2.0;

  if (path.billboard != 0.0) {
#ifdef DASH_ENABLED
    let prevProjection = project_position_to_clipspace_and_commonspace(
      prevPosition, prevPosition64Low, ZERO_OFFSET
    );
    let nextProjection = project_position_to_clipspace_and_commonspace(
      nextPosition, nextPosition64Low, ZERO_OFFSET
    );
    let prevPositionCommon = prevProjection.commonPosition.xyz;
    let nextPositionCommon = nextProjection.commonPosition.xyz;
    var prevPositionScreen = prevProjection.clipPosition;
    var nextPositionScreen = nextProjection.clipPosition;
#else
    var prevPositionScreen = project_position_to_clipspace(
      prevPosition, prevPosition64Low, ZERO_OFFSET
    );
    var nextPositionScreen = project_position_to_clipspace(
      nextPosition, nextPosition64Low, ZERO_OFFSET
    );
#endif
    let currProjection = project_position_to_clipspace_and_commonspace(
      currPosition, currPosition64Low, ZERO_OFFSET
    );
    geometry.position = currProjection.commonPosition;
    var currPositionScreen = currProjection.clipPosition;
#ifdef DASH_ENABLED
    let currPositionCommon = currProjection.commonPosition.xyz;
    let sourcePathStartScreen = mix(currPositionScreen, prevPositionScreen, isEnd);
    let sourcePathEndScreen = mix(nextPositionScreen, currPositionScreen, isEnd);
    let billboardPathRange = getClippedPathRange(
      sourcePathStartScreen.w, sourcePathEndScreen.w
    );
#endif

    prevPositionScreen = clipLine(prevPositionScreen, currPositionScreen);
    nextPositionScreen = clipLine(nextPositionScreen, currPositionScreen);
    currPositionScreen = clipLine(currPositionScreen, mix(nextPositionScreen, prevPositionScreen, isEnd));

#ifdef ANTIALIASING
    let coverageScale = select(
      1.0,
      (widthPixels + 0.5 / project.devicePixelRatio) / max(widthPixels, 1e-6),
      widthPixels > 0.0
    );
#endif
#ifdef DASH_ENABLED
    let currentDeltaCommon = select(
      nextPositionCommon - currPositionCommon,
      currPositionCommon - prevPositionCommon,
      isEnd > 0.0
    );
    let billboardPathLength = select(
      0.0,
      length(currentDeltaCommon) * project.scale / (widthPixels * project.focalDistance),
      widthPixels > 0.0
    );
#endif
    let join = getLineJoinOffset(
      prevPositionScreen.xyz / prevPositionScreen.w,
      currPositionScreen.xyz / currPositionScreen.w,
      nextPositionScreen.xyz / nextPositionScreen.w,
      project_pixel_size_to_clipspace(vec2<f32>(widthPixels, widthPixels)),
#ifdef DASH_ENABLED
      billboardPathLength,
      billboardPathRange,
#endif
#ifdef ANTIALIASING
      coverageScale,
#endif
      attributes.positions,
      attributes.instanceTypes
    );
#ifdef DASH_ENABLED
    // Phase and justification use the complete source segment, while cap and joint coverage
    // must still recognize the endpoints moved by clipLine.
    varyings.vPathBounds = billboardPathLength * billboardPathRange;
#endif

    geometry.uv = join.pathPosition;
    varyings.position = vec4<f32>(
      currPositionScreen.xyz + join.offset * currPositionScreen.w,
      currPositionScreen.w
    );
    varyings.vCornerOffset = join.cornerOffset;
    varyings.vMiterLength = join.miterLength;
    varyings.vPathPosition = join.pathPosition;
    varyings.vPathLength = join.pathLength;
    varyings.vJointType = join.jointType;
  } else {
    let prevPositionCommon = project_position_vec3_f64(prevPosition, prevPosition64Low);
    let currPositionCommon = project_position_vec3_f64(currPosition, currPosition64Low);
    let nextPositionCommon = project_position_vec3_f64(nextPosition, nextPosition64Low);

    let width = vec2<f32>(
      project_pixel_size_float(widthPixels),
      project_pixel_size_float(widthPixels)
    );
#ifdef ANTIALIASING
    let coverageScale = select(
      1.0,
      (widthPixels + 0.5 / project.devicePixelRatio) / max(widthPixels, 1e-6),
      widthPixels > 0.0
    );
#endif
    let join = getLineJoinOffset(
      prevPositionCommon,
      currPositionCommon,
      nextPositionCommon,
      width,
#ifdef DASH_ENABLED
      1.0,
      vec2<f32>(0.0, 1.0),
#endif
#ifdef ANTIALIASING
      coverageScale,
#endif
      attributes.positions,
      attributes.instanceTypes
    );
#ifdef DASH_ENABLED
    varyings.vPathBounds = vec2<f32>(0.0, join.pathLength);
#endif

    geometry.position = vec4<f32>(currPositionCommon + join.offset, 1.0);
    geometry.uv = join.pathPosition;
    varyings.position = project_common_position_to_clipspace(geometry.position);
    varyings.vCornerOffset = join.cornerOffset;
    varyings.vMiterLength = join.miterLength;
    varyings.vPathPosition = join.pathPosition;
    varyings.vPathLength = join.pathLength;
    varyings.vJointType = join.jointType;
  }

  varyings.clipCoordinates = clip_getCoordinates(geometry.position);
  clip_filterPosition(&varyings.position, geometry.worldPosition.xy);

  varyings.vColor = vec4<f32>(
    attributes.instanceColors.rgb,
    attributes.instanceColors.a * layer.opacity
  );
  return varyings;
}

@fragment
fn fragmentMain(varyings: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = varyings.vPathPosition;

#ifdef ANTIALIASING
  // Coordinates of the outer silhouette, in units of half-width: rounded joints and caps are
  // bounded by the corner offset, everywhere else by the edge of the stroke. Dividing by the
  // screen-space derivative converts the distance to the boundary into device pixels, which stays
  // correct under perspective foreshortening and under extensions that rescale the stroke.
#ifdef DASH_ENABLED
  let isCorner =
    varyings.vPathPosition.y < varyings.vPathBounds.x ||
    varyings.vPathPosition.y > varyings.vPathBounds.y;
#else
  let isCorner = varyings.vPathPosition.y < 0.0 || varyings.vPathPosition.y > varyings.vPathLength;
#endif
  let isRound = varyings.vJointType > 0.5;

  // Distance to the silhouette in device pixels, from the derivative of the coordinate that
  // bounds it. Computed before the discards below: derivatives need uniform control flow and are
  // undefined after a discard in the quad. See dev-docs/RFCs/v9.4/analytic-antialiasing-rfc.md
  let bodyCoord = abs(varyings.vPathPosition.x);
  let cornerCoord = length(varyings.vCornerOffset);
  // Both evaluated so each derivative stays on one field across the corner/body boundary
  let bodyPixels = (1.0 - bodyCoord) / max(fwidth(bodyCoord), 1e-6);
  let cornerPixels = (1.0 - cornerCoord) / max(fwidth(cornerCoord), 1e-6);
#ifdef PATH_STYLE_OFFSET
  // Rounded corners still intersect the stroke-width envelope. Extensions may remap
  // vPathPosition.x independently of vCornerOffset, as PathStyleExtension does for offsets.
  let edgePixels = select(bodyPixels, min(cornerPixels, bodyPixels), isRound && isCorner);
#else
  let edgePixels = select(bodyPixels, cornerPixels, isRound && isCorner);
#endif

  // Fragments outside the coverage ramp must not write depth or picking colors.
  if (edgePixels <= -SMOOTH_EDGE_RADIUS) {
    discard;
  }

  if (isCorner) {
    if (!isRound && varyings.vMiterLength > path.miterLimit + 1.0) {
      discard;
    }
  }

  var color = varyings.vColor;

  // Feather one device pixel across the width only, before premultiplication. edgePixels is a
  // signed device-pixel distance and SMOOTH_EDGE_RADIUS is 0.5, so this ramps across one pixel.
  color.a *= smoothedge(0.0, edgePixels);
#else
#ifdef DASH_ENABLED
  if (
    varyings.vPathPosition.y < varyings.vPathBounds.x ||
    varyings.vPathPosition.y > varyings.vPathBounds.y
  ) {
#else
  if (
    varyings.vPathPosition.y < 0.0 ||
    varyings.vPathPosition.y > varyings.vPathLength
  ) {
#endif
    if (varyings.vJointType > 0.5 && length(varyings.vCornerOffset) > 1.0) {
      discard;
    }
    if (
      varyings.vJointType < 0.5 &&
      varyings.vMiterLength > path.miterLimit + 1.0
    ) {
      discard;
    }
  }
#endif

  // Fragment-layer injections that discard pixels must run after analytic coverage derivatives.
  // See TripsLayer, which rejects fragments outside of the active time window at this anchor.
  // DECKGL_FILTER_COLOR
  clip_filterColor(varyings.clipCoordinates);
#ifdef ANTIALIASING
  return deckgl_premultiplied_alpha(color);
#else
  return deckgl_premultiplied_alpha(varyings.vColor);
#endif
}
`,hz=`\
#version 300 es
#define SHADER_NAME path-layer-vertex-shader
in vec2 positions;
in float instanceTypes;
in vec3 instanceStartPositions;
in vec3 instanceEndPositions;
in vec3 instanceLeftPositions;
in vec3 instanceRightPositions;
in vec3 instanceLeftPositions64Low;
in vec3 instanceStartPositions64Low;
in vec3 instanceEndPositions64Low;
in vec3 instanceRightPositions64Low;
in float instanceStrokeWidths;
in vec4 instanceColors;
in float rowIndexes;
uniform float opacity;
out vec4 vColor;
out vec2 vCornerOffset;
out float vMiterLength;
out vec2 vPathPosition;
out float vPathLength;
out float vJointType;
#ifdef DASH_ENABLED
out vec2 vPathBounds;
#endif
const float EPSILON = 0.001;
const vec3 ZERO_OFFSET = vec3(0.0);
float flipIfTrue(bool flag) {
return -(float(flag) * 2. - 1.);
}
vec3 getLineJoinOffset(
vec3 prevPoint, vec3 currPoint, vec3 nextPoint,
vec2 width
#ifdef DASH_ENABLED
, float sourcePathLength, vec2 sourcePathRange
#endif
#ifdef ANTIALIASING
, float coverageScale
#endif
) {
bool isEnd = positions.x > 0.0;
float sideOfPath = positions.y;
float isJoint = float(sideOfPath == 0.0);
vec3 deltaA3 = (currPoint - prevPoint);
vec3 deltaB3 = (nextPoint - currPoint);
mat3 rotationMatrix;
bool needsRotation = !path.billboard && project_needs_rotation(currPoint, rotationMatrix);
if (needsRotation) {
deltaA3 = deltaA3 * rotationMatrix;
deltaB3 = deltaB3 * rotationMatrix;
}
vec2 deltaA = deltaA3.xy / width;
vec2 deltaB = deltaB3.xy / width;
float lenA = length(deltaA);
float lenB = length(deltaB);
vec2 dirA = lenA > 0. ? normalize(deltaA) : vec2(0.0, 0.0);
vec2 dirB = lenB > 0. ? normalize(deltaB) : vec2(0.0, 0.0);
vec2 perpA = vec2(-dirA.y, dirA.x);
vec2 perpB = vec2(-dirB.y, dirB.x);
vec2 tangent = dirA + dirB;
tangent = length(tangent) > 0. ? normalize(tangent) : perpA;
vec2 miterVec = vec2(-tangent.y, tangent.x);
vec2 dir = isEnd ? dirA : dirB;
vec2 perp = isEnd ? perpA : perpB;
float L = isEnd ? lenA : lenB;
#ifdef DASH_ENABLED
vec3 currDelta3 = isEnd ? deltaA3 : deltaB3;
float currLength2D = length(currDelta3.xy);
float arcLengthRatio = 1.0;
float pathPositionOffset = 0.0;
float pathLength = L;
if (path.billboard) {
float visiblePathLength = sourcePathLength * (sourcePathRange.y - sourcePathRange.x);
arcLengthRatio = L > 0.0 ? visiblePathLength / L : 0.0;
pathPositionOffset = sourcePathLength * sourcePathRange.x;
pathLength = sourcePathLength;
} else if (currLength2D > 0.0) {
arcLengthRatio = length(currDelta3) / currLength2D;
pathLength = L * arcLengthRatio;
}
#endif
float sinHalfA = abs(dot(miterVec, perp));
float cosHalfA = abs(dot(dirA, miterVec));
float turnDirection = flipIfTrue(dirA.x * dirB.y >= dirA.y * dirB.x);
float cornerPosition = sideOfPath * turnDirection;
float miterSize = 1.0 / max(sinHalfA, EPSILON);
miterSize = mix(
min(miterSize, max(lenA, lenB) / max(cosHalfA, EPSILON)),
miterSize,
step(0.0, cornerPosition)
);
vec2 offsetVec = mix(miterVec * miterSize, perp, step(0.5, cornerPosition))
* (sideOfPath + isJoint * turnDirection);
bool isStartCap = lenA == 0.0 || (!isEnd && (instanceTypes == 1.0 || instanceTypes == 3.0));
bool isEndCap = lenB == 0.0 || (isEnd && (instanceTypes == 2.0 || instanceTypes == 3.0));
bool isCap = isStartCap || isEndCap;
if (isCap) {
offsetVec = mix(perp * sideOfPath, dir * path.capType * 4.0 * flipIfTrue(isStartCap), isJoint);
vJointType = path.capType;
} else {
vJointType = path.jointType;
}
#ifdef ANTIALIASING
vec2 coverageOffsetVec = offsetVec * coverageScale;
#ifdef DASH_ENABLED
vPathLength = pathLength;
#else
vPathLength = L;
#endif
vCornerOffset = coverageOffsetVec;
vMiterLength = dot(vCornerOffset, miterVec * turnDirection);
vMiterLength = isCap ? isJoint : vMiterLength;
vec2 offsetFromStartOfPath = coverageOffsetVec + deltaA * float(isEnd);
vPathPosition = vec2(
dot(offsetFromStartOfPath, perp),
#ifdef DASH_ENABLED
pathPositionOffset + dot(offsetFromStartOfPath, dir) * arcLengthRatio
#else
dot(offsetFromStartOfPath, dir)
#endif
);
geometry.uv = vPathPosition;
float isValid = step(instanceTypes, 3.5);
vec3 offset = vec3(coverageOffsetVec * width * isValid, 0.0);
#else
#ifdef DASH_ENABLED
vPathLength = pathLength;
#else
vPathLength = L;
#endif
vCornerOffset = offsetVec;
vMiterLength = dot(vCornerOffset, miterVec * turnDirection);
vMiterLength = isCap ? isJoint : vMiterLength;
vec2 offsetFromStartOfPath = vCornerOffset + deltaA * float(isEnd);
vPathPosition = vec2(
dot(offsetFromStartOfPath, perp),
#ifdef DASH_ENABLED
pathPositionOffset + dot(offsetFromStartOfPath, dir) * arcLengthRatio
#else
dot(offsetFromStartOfPath, dir)
#endif
);
geometry.uv = vPathPosition;
float isValid = step(instanceTypes, 3.5);
vec3 offset = vec3(offsetVec * width * isValid, 0.0);
#endif
if (needsRotation) {
offset = rotationMatrix * offset;
}
return offset;
}
void clipLine(inout vec4 position, vec4 refPosition) {
if (position.w < EPSILON) {
float r = (EPSILON - refPosition.w) / (position.w - refPosition.w);
position = refPosition + (position - refPosition) * r;
}
}
#ifdef DASH_ENABLED
vec2 getClippedPathRange(float startW, float endW) {
bool startClipped = startW < EPSILON;
bool endClipped = endW < EPSILON;
if (startClipped && endClipped) {
return vec2(0.0);
}
if (startClipped || endClipped) {
float intersection = clamp((EPSILON - startW) / (endW - startW), 0.0, 1.0);
return startClipped ? vec2(intersection, 1.0) : vec2(0.0, intersection);
}
return vec2(0.0, 1.0);
}
#endif
void main() {
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
vColor = vec4(instanceColors.rgb, instanceColors.a * layer.opacity);
float isEnd = positions.x;
vec3 prevPosition = mix(instanceLeftPositions, instanceStartPositions, isEnd);
vec3 prevPosition64Low = mix(instanceLeftPositions64Low, instanceStartPositions64Low, isEnd);
vec3 currPosition = mix(instanceStartPositions, instanceEndPositions, isEnd);
vec3 currPosition64Low = mix(instanceStartPositions64Low, instanceEndPositions64Low, isEnd);
vec3 nextPosition = mix(instanceEndPositions, instanceRightPositions, isEnd);
vec3 nextPosition64Low = mix(instanceEndPositions64Low, instanceRightPositions64Low, isEnd);
geometry.worldPosition = currPosition;
vec2 widthPixels = vec2(clamp(
project_size_to_pixel(instanceStrokeWidths * path.widthScale, path.widthUnits),
path.widthMinPixels, path.widthMaxPixels) / 2.0);
vec3 width;
if (path.billboard) {
#ifdef DASH_ENABLED
vec4 prevPositionCommon;
vec4 nextPositionCommon;
vec4 prevPositionScreen = project_position_to_clipspace(
prevPosition, prevPosition64Low, ZERO_OFFSET, prevPositionCommon
);
#else
vec4 prevPositionScreen = project_position_to_clipspace(
prevPosition, prevPosition64Low, ZERO_OFFSET
);
#endif
vec4 currPositionScreen = project_position_to_clipspace(currPosition, currPosition64Low, ZERO_OFFSET, geometry.position);
#ifdef DASH_ENABLED
vec4 nextPositionScreen = project_position_to_clipspace(
nextPosition, nextPosition64Low, ZERO_OFFSET, nextPositionCommon
);
#else
vec4 nextPositionScreen = project_position_to_clipspace(
nextPosition, nextPosition64Low, ZERO_OFFSET
);
#endif
#ifdef DASH_ENABLED
vec4 sourcePathStartScreen = mix(currPositionScreen, prevPositionScreen, isEnd);
vec4 sourcePathEndScreen = mix(nextPositionScreen, currPositionScreen, isEnd);
vec2 billboardPathRange = getClippedPathRange(
sourcePathStartScreen.w, sourcePathEndScreen.w
);
#endif
clipLine(prevPositionScreen, currPositionScreen);
clipLine(nextPositionScreen, currPositionScreen);
clipLine(currPositionScreen, mix(nextPositionScreen, prevPositionScreen, isEnd));
width = vec3(widthPixels, 0.0);
DECKGL_FILTER_SIZE(width, geometry);
#ifdef ANTIALIASING
vec2 coveragePadding = vec2(0.5 / project.devicePixelRatio);
float coverageScale = length(width.xy) > 0.0
? length(width.xy + coveragePadding) / length(width.xy)
: 1.0;
#endif
#ifdef DASH_ENABLED
vec3 currentDeltaCommon = isEnd > 0.0
? geometry.position.xyz - prevPositionCommon.xyz
: nextPositionCommon.xyz - geometry.position.xyz;
float billboardPathLength = width.x > 0.0
? length(currentDeltaCommon) * project.scale / (width.x * project.focalDistance)
: 0.0;
#endif
vec3 offset = getLineJoinOffset(
prevPositionScreen.xyz / prevPositionScreen.w,
currPositionScreen.xyz / currPositionScreen.w,
nextPositionScreen.xyz / nextPositionScreen.w,
project_pixel_size_to_clipspace(width.xy)
#ifdef DASH_ENABLED
,
billboardPathLength, billboardPathRange
#endif
#ifdef ANTIALIASING
,
coverageScale
#endif
);
#ifdef DASH_ENABLED
vPathBounds = billboardPathLength * billboardPathRange;
#endif
DECKGL_FILTER_GL_POSITION(currPositionScreen, geometry);
gl_Position = vec4(currPositionScreen.xyz + offset * currPositionScreen.w, currPositionScreen.w);
} else {
prevPosition = project_position(prevPosition, prevPosition64Low);
currPosition = project_position(currPosition, currPosition64Low);
nextPosition = project_position(nextPosition, nextPosition64Low);
width = vec3(project_pixel_size(widthPixels), 0.0);
DECKGL_FILTER_SIZE(width, geometry);
#ifdef ANTIALIASING
vec2 coveragePadding = project_pixel_size(vec2(0.5 / project.devicePixelRatio));
float coverageScale = length(width.xy) > 0.0
? length(width.xy + coveragePadding) / length(width.xy)
: 1.0;
#endif
vec3 offset = getLineJoinOffset(
prevPosition, currPosition, nextPosition, width.xy
#ifdef DASH_ENABLED
, 1.0, vec2(0.0, 1.0)
#endif
#ifdef ANTIALIASING
, coverageScale
#endif
);
#ifdef DASH_ENABLED
vPathBounds = vec2(0.0, vPathLength);
#endif
geometry.position = vec4(currPosition + offset, 1.0);
gl_Position = project_common_position_to_clipspace(geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
}
DECKGL_FILTER_COLOR(vColor, geometry);
}
`,hN=`\
#version 300 es
#define SHADER_NAME path-layer-fragment-shader
precision highp float;
in vec4 vColor;
in vec2 vCornerOffset;
in float vMiterLength;
in vec2 vPathPosition;
in float vPathLength;
in float vJointType;
#ifdef DASH_ENABLED
in vec2 vPathBounds;
#endif
out vec4 fragColor;
void main(void) {
geometry.uv = vPathPosition;
#ifdef ANTIALIASING
#ifdef DASH_ENABLED
bool isCorner = vPathPosition.y < vPathBounds.x || vPathPosition.y > vPathBounds.y;
#else
bool isCorner = vPathPosition.y < 0.0 || vPathPosition.y > vPathLength;
#endif
bool isRound = vJointType > 0.5;
float bodyCoord = abs(vPathPosition.x);
float cornerCoord = length(vCornerOffset);
float bodyPixels = (1.0 - bodyCoord) / max(fwidth(bodyCoord), 1e-6);
float cornerPixels = (1.0 - cornerCoord) / max(fwidth(cornerCoord), 1e-6);
#ifdef PATH_STYLE_OFFSET
float edgePixels = isRound && isCorner ? min(cornerPixels, bodyPixels) : bodyPixels;
#else
float edgePixels = isRound && isCorner ? cornerPixels : bodyPixels;
#endif
if (edgePixels <= -SMOOTH_EDGE_RADIUS) {
discard;
}
if (isCorner) {
if (!isRound && vMiterLength > path.miterLimit + 1.0) {
discard;
}
}
fragColor = vColor;
fragColor.a *= smoothedge(0.0, edgePixels);
#else
#ifdef DASH_ENABLED
if (vPathPosition.y < vPathBounds.x || vPathPosition.y > vPathBounds.y) {
#else
if (vPathPosition.y < 0.0 || vPathPosition.y > vPathLength) {
#endif
if (vJointType > 0.5 && length(vCornerOffset) > 1.0) {
discard;
}
if (vJointType < 0.5 && vMiterLength > path.miterLimit + 1.0) {
discard;
}
}
fragColor = vColor;
#endif
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`,hD=[0,0,0,255],hB={widthUnits:"meters",widthScale:{type:"number",min:0,value:1},widthMinPixels:{type:"number",min:0,value:0},widthMaxPixels:{type:"number",min:0,value:Number.MAX_SAFE_INTEGER},jointRounded:!1,capRounded:!1,miterLimit:{type:"number",min:0,value:4},antialiasing:!1,billboard:!1,_pathType:null,getPath:{type:"accessor",value:e=>e.path},getColor:{type:"accessor",value:hD},getWidth:{type:"accessor",value:1},rounded:{deprecatedFor:["jointRounded","capRounded"]}},hF={enter:(e,t)=>t.length?t.subarray(t.length-e.length):e};function hU(e,t){return e===t||!!(e&&t&&e.length===t.length&&e.every((e,i)=>e===t[i]))}class hV extends dx{getShaders(){let{antialiasing:e}=this.props;return super.getShaders({vs:hz,fs:hN,source:hR,defines:e?{ANTIALIASING:1}:{},modules:[i0,to,n9,hI,..."webgpu"===this.context.device.type?[dL]:[]]})}get wrapLongitude(){return!1}getBounds(){return"webgpu"===this.context.device.type?null:this.getAttributeManager()?.getBounds(["vertexPositions"])}getPathProjectionScale(e){let t=this.props.coordinateSystem;if(!this.getAttributeManager()?.getAttributes().instanceDashOffsets)return null;if(e instanceof oc&&e.zoom>=12&&("default"===t||"lnglat"===t||"cartesian"===t)){let i=iQ.getUniforms({viewport:e,coordinateSystem:t,coordinateOrigin:this.props.coordinateOrigin,autoWrapLongitude:this.wrapLongitude});return[e.projectionMode,i.coordinateOrigin[1],i.commonOrigin[1],...i.commonUnitsPerWorldUnit,...i.commonUnitsPerWorldUnit2,i.commonUnitsPerMeter[2]]}let i=function(e){if(e.isGeospatial)return null;let{unitsPerMeter:t}=e.distanceScales;return[t[0],t[1],t[2]]}(e);return i?[e.projectionMode,...i]:[e.projectionMode]}shouldUpdateState(e){let{viewport:t}=this.context;return super.shouldUpdateState(e)||this.state?.tessellationResolution!==t.resolution||!hU(this.state?.pathProjectionScale,this.getPathProjectionScale(t))}initializeState(){let e="webgpu"===this.context.device.type;this.getAttributeManager().addInstanced({...e?{pathPositions:{size:24,type:"float32",transition:!1,accessor:"getPath",update:this.calculateWebGPUPositions,shaderAttributes:{instanceLeftPositions:{size:3,elementOffset:0},instanceStartPositions:{size:3,elementOffset:3},instanceEndPositions:{size:3,elementOffset:6},instanceRightPositions:{size:3,elementOffset:9},instanceLeftPositions64Low:{size:3,elementOffset:12},instanceStartPositions64Low:{size:3,elementOffset:15},instanceEndPositions64Low:{size:3,elementOffset:18},instanceRightPositions64Low:{size:3,elementOffset:21}},noAlloc:!0}}:{vertexPositions:{size:3,vertexOffset:1,type:"float64",fp64:this.use64bitPositions(),transition:hF,accessor:"getPath",update:this.calculatePositions,noAlloc:!0,shaderAttributes:{instanceLeftPositions:{vertexOffset:0},instanceStartPositions:{vertexOffset:1},instanceEndPositions:{vertexOffset:2},instanceRightPositions:{vertexOffset:3}}}},instanceTypes:{size:1,type:e?"float32":"uint8",update:this.calculateSegmentTypes,noAlloc:!0},instanceStrokeWidths:{size:1,accessor:"getWidth",transition:!e&&hF,defaultValue:1,bufferGroup:"path-instance-data"},instanceColors:{size:this.props.colorFormat.length,type:"unorm8",accessor:"getColor",transition:!e&&hF,defaultValue:hD,bufferGroup:"path-instance-data"},rowIndexes:{size:1,type:"uint32",accessor:(e,{index:t})=>e&&e.__source?e.__source.index:t,bufferGroup:"path-instance-data"}}),this.setState({pathTesselator:new hj({fp64:this.use64bitPositions(),isWebGPU:e}),tessellationResolution:this.context.viewport.resolution,pathProjectionScale:this.getPathProjectionScale(this.context.viewport)})}updateState(e){super.updateState(e);let{props:t,oldProps:i,changeFlags:n}=e,r=this.getAttributeManager(),{viewport:s}=this.context,o=this.state.tessellationResolution!==s.resolution,a=this.getPathProjectionScale(s),l=!hU(this.state.pathProjectionScale,a),c=n.updateTriggersChanged&&(n.updateTriggersChanged.all||n.updateTriggersChanged.getPath)||t._pathType!==i._pathType||t.positionFormat!==i.positionFormat||t.wrapLongitude!==i.wrapLongitude||o;if(n.dataChanged||c){let{pathTesselator:e}=this.state,i=t.data.attributes||{};e.updateGeometry({data:t.data,geometryBuffer:i.getPath,buffers:i,normalize:!t._pathType,loop:"loop"===t._pathType,getGeometry:t.getPath,positionFormat:t.positionFormat,wrapLongitude:t.wrapLongitude,resolution:s.resolution,dataChanged:c?void 0:n.dataChanged}),this.setState({numInstances:e.instanceCount,startIndices:e.vertexStarts,tessellationResolution:s.resolution,pathProjectionScale:a}),!n.dataChanged||c?r.invalidateAll():l&&r.invalidate("instanceDashOffsets")}else l&&(this.setState({pathProjectionScale:a}),r.invalidate("instanceDashOffsets"));(n.extensionsChanged||t.antialiasing!==i.antialiasing)&&(this.state.model?.destroy(),this.state.model=this._getModel(),r.invalidateAll())}getPickingInfo(e){let t=super.getPickingInfo(e),{index:i}=t,n=this.props.data;return n[0]&&n[0].__source&&(t.object=n.find(e=>e.__source.index===i)),t}disablePickingIndex(e){let t=this.props.data;if(t[0]&&t[0].__source)for(let i=0;i<t.length;i++)t[i].__source.index===e&&this._disablePickingIndex(i);else super.disablePickingIndex(e)}draw({uniforms:e}){let{jointRounded:t,capRounded:i,billboard:n,miterLimit:r,widthUnits:s,widthScale:o,widthMinPixels:a,widthMaxPixels:l}=this.props,c=this.state.model,d={jointType:Number(t),capType:Number(i),billboard:n,widthUnits:iA[s],widthScale:o,miterLimit:r,widthMinPixels:a,widthMaxPixels:l};c.shaderInputs.setProps({path:d}),c.draw(this.context.renderPass)}_getModel(){return new db.f(this.context.device,{...this.getShaders(),id:this.props.id,bufferLayout:this.getAttributeManager().getBufferLayouts(),geometry:new dw.n({topology:"triangle-list",attributes:{indices:new Uint16Array([0,1,2,1,4,2,1,3,4,3,5,4]),positions:{value:new Float32Array([0,0,0,-1,0,1,1,-1,1,1,1,0]),size:2}}}),isInstanced:!0})}calculatePositions(e){let{pathTesselator:t}=this.state;e.startIndices=t.vertexStarts,e.value=t.get("positions")}calculateSegmentTypes(e){let{pathTesselator:t}=this.state;e.startIndices=t.vertexStarts,e.value=t.get("segmentTypes")}calculateWebGPUPositions(e){let{pathTesselator:t}=this.state,i=t.get("positions");if(!i){e.value=null;return}let n=t.instanceCount,r=new Float32Array(24*n),s=[-1,0,1,2];for(let e=0;e<n;e++){let t=24*e;for(let o=0;o<4;o++){let a=e+s[o],l=t+3*o;for(let e=0;e<3;e++){let t=a>=0&&a<n?i[3*a+e]:0,s=Math.fround(t);r[l+e]=s,r[l+e+12]=t-s}}}e.startIndices=t.vertexStarts,e.value=r}}hV.defaultProps=hB,hV.layerName="PathLayer";var hW=e.i(29523);function hG(e,t,i={}){return function(e,t={}){return Math.sign(function(e,t={}){let{start:i=0,end:n=e.length,plane:r="xy"}=t,s=t.size||2,o=0,a=h$[r[0]],l=h$[r[1]];for(let t=i,r=n-s;t<n;t+=s)o+=(e[t+a]-e[r+a])*(e[t+l]+e[r+l]),r=t;return o/2}(e,t))}(e,i)!==t&&(function(e,t){let{start:i=0,end:n=e.length,size:r=2}=t,s=(n-i)/r,o=Math.floor(s/2);for(let t=0;t<o;++t){let n=i+t*r,o=i+(s-1-t)*r;for(let t=0;t<r;++t){let i=e[n+t];e[n+t]=e[o+t],e[o+t]=i}}}(e,i),!0)}let h$={x:0,y:1,z:2},hH={isClosed:!0};function hq(e){return"positions"in e?e.positions:e}function hY(e){return"holeIndices"in e?e.holeIndices:null}function hZ(e,t,i,n,r){let s,o,a=t,l=i.length;for(let t=0;t<l;t++)for(let r=0;r<n;r++)e[a++]=i[t][r]||0;if(s=i[0],o=i[i.length-1],s[0]!==o[0]||s[1]!==o[1]||s[2]!==o[2])for(let t=0;t<n;t++)e[a++]=i[0][t]||0;return hH.start=t,hH.end=a,hH.size=n,hG(e,r,hH),a}function hX(e,t,i,n,r=0,s,o){let a=(s=s||i.length)-r;if(a<=0)return t;let l=t;for(let t=0;t<a;t++)e[l++]=i[r+t];if(!function(e,t,i,n){for(let r=0;r<t;r++)if(e[i+r]!==e[n-t+r])return!1;return!0}(i,n,r,s))for(let t=0;t<n;t++)e[l++]=i[r+t];return hH.start=t,hH.end=l,hH.size=n,hG(e,o,hH),l}function hK(e,t){var i,n=e;if(!Array.isArray(n=n&&n.positions||n)&&!ArrayBuffer.isView(n))throw Error("invalid polygon");let r=[],s=[];if("positions"in e){let{positions:i,holeIndices:n}=e;if(n){let e=0;for(let o=0;o<=n.length;o++)e=hX(r,e,i,t,n[o-1],n[o],0===o?1:-1),s.push(e);return s.pop(),{positions:r,holeIndices:s}}e=i}if(!Array.isArray(e[0]))return hX(r,0,e,t,0,r.length,1),r;if(!((i=e).length>=1&&i[0].length>=2&&Number.isFinite(i[0][0]))){let i=0;for(let[n,o]of e.entries())i=hZ(r,i,o,t,0===n?1:-1),s.push(i);return s.pop(),{positions:r,holeIndices:s}}return hZ(r,0,e,t,1),r}function hJ(e,t,i){let n=e.length/3,r=0;for(let s=0;s<n;s++){let o=(s+1)%n;r+=e[3*s+t]*e[3*o+i],r-=e[3*o+t]*e[3*s+i]}return Math.abs(r/2)}function hQ(e,t,i,n){let r=e.length/3;for(let s=0;s<r;s++){let r=3*s,o=e[r+0],a=e[r+1],l=e[r+2];e[r+t]=o,e[r+i]=a,e[r+n]=l}}class h0 extends h_{constructor(e){let{fp64:t,IndexType:i=Uint32Array}=e;super({...e,attributes:{positions:{size:3,type:t?Float64Array:Float32Array},vertexValid:{type:Uint16Array,size:1},indices:{type:i,size:1}}})}get(e){let{attributes:t}=this;return"indices"===e?t.indices&&t.indices.subarray(0,this.vertexCount):t[e]}updateGeometry(e){super.updateGeometry(e);let t=this.buffers.indices;if(t)this.vertexCount=(t.value||t).length;else if(this.data&&!this.getGeometry)throw Error("missing indices buffer")}normalizeGeometry(e){if(this.normalize){let t=hK(e,this.positionSize);return this.opts.resolution?hS(hq(t),hY(t),{size:this.positionSize,gridResolution:this.opts.resolution,edgeTypes:!0}):this.opts.wrapLongitude?function(e,t=null,i){let{size:n=2,normalize:r=!0,edgeTypes:s=!1}=i||{};t=t||[];let o=[],a=[],l=0,c=0;for(let r=0;r<=t.length;r++){let s=t[r]||e.length,d=c,h=function(e,t,i,n){let r=-1,s=-1;for(let o=i+1;o<n;o+=t){let t=Math.abs(e[o]);t>r&&(r=t,s=o-1)}return s}(e,n,l,s);for(let t=h;t<s;t++)o[c++]=e[t];for(let t=l;t<h;t++)o[c++]=e[t];hk(o,n,d,c),function(e,t,i,n,r=85.051129){let s=e[i],o=e[n-t];if(Math.abs(s-o)>180){let n=hP(e,0,t,i);n[0]+=360*Math.round((o-s)/360),hb(e,n),n[1]=Math.sign(n[1])*r,hb(e,n),n[0]=s,hb(e,n)}}(o,n,d,c,i?.maxLatitude),l=s,a[r]=c}a.pop();let d=hS(o,a,{size:n,gridResolution:360,gridOffset:[-180,-180],edgeTypes:s});if(r)for(let e of d)hA(e.positions,n);return d}(hq(t),hY(t),{size:this.positionSize,maxLatitude:86,edgeTypes:!0}):t}return e}getGeometrySize(e){if(h1(e)){let t=0;for(let i of e)t+=this.getGeometrySize(i);return t}return hq(e).length/this.positionSize}getGeometryFromBuffer(e){return this.normalize||!this.buffers.indices?super.getGeometryFromBuffer(e):null}updateGeometryAttributes(e,t){if(e&&h1(e))for(let i of e){let e=this.getGeometrySize(i);t.geometrySize=e,this.updateGeometryAttributes(i,t),t.vertexStart+=e,t.indexStart=this.indexStarts[t.geometryIndex+1]}else this._updateIndices(e,t),this._updatePositions(e,t),this._updateVertexValid(e,t)}_updateIndices(e,{geometryIndex:t,vertexStart:i,indexStart:n}){let{attributes:r,indexStarts:s,typedArrayManager:o}=this,a=r.indices;if(!a||!e)return;let l=n,c=function(e,t,i,n){let r=hY(e);r&&(r=r.map(e=>e/t));let s=hq(e),o=n&&3===t;if(i){let e=s.length;s=s.slice();let n=[];for(let r=0;r<e;r+=t){n[0]=s[r],n[1]=s[r+1],o&&(n[2]=s[r+2]);let e=i(n);s[r]=e[0],s[r+1]=e[1],o&&(s[r+2]=e[2])}}if(o){let e=hJ(s,0,1),t=hJ(s,0,2),n=hJ(s,1,2);if(!e&&!t&&!n)return[];e>t&&e>n||(t>n?(i||(s=s.slice()),hQ(s,0,2,1)):(i||(s=s.slice()),hQ(s,2,0,1)))}return(0,hW.default)(s,r,t)}(e,this.positionSize,this.opts.preproject,this.opts.full3d);a=o.allocate(a,n+c.length,{copy:!0});for(let e=0;e<c.length;e++)a[l++]=c[e]+i;s[t+1]=n+c.length,r.indices=a}_updatePositions(e,{vertexStart:t,geometrySize:i}){let{attributes:{positions:n},positionSize:r}=this;if(!n||!e)return;let s=hq(e);for(let e=t,o=0;o<i;e++,o++){let t=s[o*r],i=s[o*r+1],a=r>2?s[o*r+2]:0;n[3*e]=t,n[3*e+1]=i,n[3*e+2]=a}}_updateVertexValid(e,{vertexStart:t,geometrySize:i}){let{positionSize:n}=this,r=this.attributes.vertexValid,s=e&&hY(e);if(e&&e.edgeTypes?r.set(e.edgeTypes,t):r.fill(1,t,t+i),s)for(let e=0;e<s.length;e++)r[t+s[e]/n-1]=0;r[t+i-1]=0}}function h1(e){return Array.isArray(e)&&e.length>0&&!Number.isFinite(e[0])}let h2=`\
layout(std140) uniform solidPolygonUniforms {
  bool extruded;
  bool isWireframe;
  float elevationScale;
} solidPolygon;
`,h3={name:"solidPolygon",source:`\
struct SolidPolygonUniforms {
  extruded: f32,
  isWireframe: f32,
  elevationScale: f32,
};

@group(0) @binding(auto) var<uniform> solidPolygon: SolidPolygonUniforms;
`,vs:h2,fs:h2,uniformTypes:{extruded:"f32",isWireframe:"f32",elevationScale:"f32"}},h4=`\
in vec4 fillColors;
in vec4 lineColors;
in float rowIndexes;
out vec4 vColor;
struct PolygonProps {
vec3 positions;
vec3 positions64Low;
vec3 normal;
float elevations;
};
vec3 project_offset_normal(vec3 vector) {
if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSETS) {
return normalize(vector * project.commonUnitsPerWorldUnit);
}
return project_normal(vector);
}
void calculatePosition(PolygonProps props) {
vec3 pos = props.positions;
vec3 pos64Low = props.positions64Low;
vec3 normal = props.normal;
vec4 colors = solidPolygon.isWireframe ? lineColors : fillColors;
geometry.worldPosition = props.positions;
geometry.pickingColor = picking_getPickingColorFromIndex(rowIndexes);
if (solidPolygon.extruded) {
pos.z += props.elevations * solidPolygon.elevationScale;
}
gl_Position = project_position_to_clipspace(pos, pos64Low, vec3(0.), geometry.position);
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
if (solidPolygon.extruded) {
#ifdef IS_SIDE_VERTEX
normal = project_offset_normal(normal);
#else
normal = project_normal(normal);
#endif
geometry.normal = normal;
vec3 lightColor = lighting_getLightColor(colors.rgb, project.cameraPosition, geometry.position.xyz, geometry.normal);
vColor = vec4(lightColor, colors.a * layer.opacity);
} else {
vColor = vec4(colors.rgb, colors.a * layer.opacity);
}
DECKGL_FILTER_COLOR(vColor, geometry);
}
`,h6=`\
#version 300 es
#define SHADER_NAME solid-polygon-layer-vertex-shader
in vec3 vertexPositions;
in vec3 vertexPositions64Low;
in float elevations;
${h4}
void main(void) {
PolygonProps props;
props.positions = vertexPositions;
props.positions64Low = vertexPositions64Low;
props.elevations = elevations;
props.normal = vec3(0.0, 0.0, 1.0);
calculatePosition(props);
}
`,h5=`\
#version 300 es
#define SHADER_NAME solid-polygon-layer-vertex-shader-side
#define IS_SIDE_VERTEX
in vec2 positions;
in vec3 vertexPositions;
in vec3 nextVertexPositions;
in vec3 vertexPositions64Low;
in vec3 nextVertexPositions64Low;
in float elevations;
in float instanceVertexValid;
${h4}
void main(void) {
if(instanceVertexValid < 0.5){
gl_Position = vec4(0.);
return;
}
PolygonProps props;
vec3 pos;
vec3 pos64Low;
vec3 nextPos;
vec3 nextPos64Low;
#if RING_WINDING_ORDER_CW == 1
pos = vertexPositions;
pos64Low = vertexPositions64Low;
nextPos = nextVertexPositions;
nextPos64Low = nextVertexPositions64Low;
#else
pos = nextVertexPositions;
pos64Low = nextVertexPositions64Low;
nextPos = vertexPositions;
nextPos64Low = vertexPositions64Low;
#endif
props.positions = mix(pos, nextPos, positions.x);
props.positions64Low = mix(pos64Low, nextPos64Low, positions.x);
props.normal = vec3(
pos.y - nextPos.y + (pos64Low.y - nextPos64Low.y),
nextPos.x - pos.x + (nextPos64Low.x - pos64Low.x),
0.0);
props.elevations = elevations * positions.y;
calculatePosition(props);
}
`,h8=`\
#version 300 es
#define SHADER_NAME solid-polygon-layer-fragment-shader
precision highp float;
in vec4 vColor;
out vec4 fragColor;
void main(void) {
fragColor = vColor;
geometry.uv = vec2(0.);
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`;function h7(){return`\
fn project_offset_normal(vector: vec3<f32>) -> vec3<f32> {
  if (project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT ||
      project.coordinateSystem == COORDINATE_SYSTEM_LNGLAT_OFFSETS) {
    return normalize(vector * project.commonUnitsPerWorldUnit);
  }
  return project_normal(vector);
}

fn apply_polygon_color(
  colors: vec4<f32>,
  normal: vec3<f32>,
  position: vec4<f32>
) -> vec4<f32> {
  if (solidPolygon.extruded > 0.5) {
    let lightColor = lighting_getLightColor2(
      colors.rgb,
      project.cameraPosition,
      position.xyz,
      normal
    );
    return vec4<f32>(lightColor, colors.a * layer.opacity);
  }
  return vec4<f32>(colors.rgb, colors.a * layer.opacity);
}
`}function h9(){return`\
@fragment
fn fragmentMain(inp: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = vec2<f32>(0.0, 0.0);

  clip_filterColor(inp.clipCoordinates);

  if (picking.isActive > 0.5) {
    if (!picking_isColorValid(inp.pickingColor)) {
      discard;
    }
    return vec4<f32>(inp.pickingColor, 1.0);
  }

  var fragColor = inp.vColor;

  if (picking.isHighlightActive > 0.5) {
    let highlightedObjectColor = picking_normalizeColor(picking.highlightedObjectColor);
    if (picking_isColorZero(abs(inp.pickingColor - highlightedObjectColor))) {
      let highLightAlpha = picking.highlightColor.a;
      let blendedAlpha = highLightAlpha + fragColor.a * (1.0 - highLightAlpha);
      if (blendedAlpha > 0.0) {
        let highLightRatio = highLightAlpha / blendedAlpha;
        fragColor = vec4<f32>(
          mix(fragColor.rgb, picking.highlightColor.rgb, highLightRatio),
          blendedAlpha
        );
      } else {
        fragColor = vec4<f32>(fragColor.rgb, 0.0);
      }
    }
  }

  return deckgl_premultiplied_alpha(fragColor);
}
`}let ue=[0,0,0,255],ut={enter:(e,t)=>t.length?t.subarray(t.length-e.length):e};class ui extends dx{getShaders(e){var t;let i=this.props._normalize||"CCW"!==this.props._windingOrder?1:0;return super.getShaders({vs:"top"===e?h6:h5,fs:h8,source:(t=!!i,"top"===e?`\
${h7()}

struct Attributes {
  @location(0) vertexPositions: vec3<f32>,
  @location(1) vertexPositions64Low: vec3<f32>,
  @location(2) elevations: f32,
  @location(3) fillColors: vec4<f32>,
  @location(4) lineColors: vec4<f32>,
  @location(5) rowIndexes: u32,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vColor: vec4<f32>,
  @location(1) pickingColor: vec3<f32>,
  @location(2) clipCoordinates: vec2<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var outp: Varyings;

  var pos = attributes.vertexPositions;
  if (solidPolygon.extruded > 0.5) {
    pos.z += attributes.elevations * solidPolygon.elevationScale;
  }

  geometry.worldPosition = attributes.vertexPositions;
  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.rowIndexes);

  let projectedPosition = project_position_to_clipspace_and_commonspace(
    pos,
    attributes.vertexPositions64Low,
    vec3<f32>(0.0)
  );
  geometry.position = projectedPosition.commonPosition;
  outp.position = projectedPosition.clipPosition;

  let normal = project_normal(vec3<f32>(0.0, 0.0, 1.0));
  geometry.normal = normal;

  let colors = select(
    attributes.fillColors,
    attributes.lineColors,
    solidPolygon.isWireframe > 0.5
  );
  outp.vColor = apply_polygon_color(colors, normal, geometry.position);
  outp.pickingColor = geometry.pickingColor;

  outp.clipCoordinates = clip_getCoordinates(geometry.position);
  clip_filterPosition(&outp.position, geometry.worldPosition.xy);

  return outp;
}

${h9()}
`:`\
const RING_WINDING_ORDER_CW: bool = ${t?"true":"false"};

${h7()}

struct Attributes {
  @location(0) positions: vec2<f32>,
  @location(1) vertexPositions: vec3<f32>,
  @location(2) vertexPositions64Low: vec3<f32>,
  @location(3) nextVertexPositions: vec3<f32>,
  @location(4) nextVertexPositions64Low: vec3<f32>,
  @location(5) vertexValid: f32,
  @location(6) elevations: f32,
  @location(7) fillColors: vec4<f32>,
  @location(8) lineColors: vec4<f32>,
  @location(9) rowIndexes: u32,
};

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) vColor: vec4<f32>,
  @location(1) pickingColor: vec3<f32>,
  @location(2) clipCoordinates: vec2<f32>,
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var outp: Varyings;
  outp.position = vec4<f32>(0.0);
  outp.vColor = vec4<f32>(0.0);
  outp.pickingColor = picking_getPickingColorFromIndex(attributes.rowIndexes);
  outp.clipCoordinates = vec2<f32>(0.0);

  if (attributes.vertexValid < 0.5) {
    return outp;
  }

  let pos = select(attributes.nextVertexPositions, attributes.vertexPositions, RING_WINDING_ORDER_CW);
  let pos64Low = select(
    attributes.nextVertexPositions64Low,
    attributes.vertexPositions64Low,
    RING_WINDING_ORDER_CW
  );
  let nextPos = select(attributes.vertexPositions, attributes.nextVertexPositions, RING_WINDING_ORDER_CW);
  let nextPos64Low = select(
    attributes.vertexPositions64Low,
    attributes.nextVertexPositions64Low,
    RING_WINDING_ORDER_CW
  );

  let position = mix(pos, nextPos, attributes.positions.x);
  let position64Low = mix(pos64Low, nextPos64Low, attributes.positions.x);

  var worldPosition = position;
  if (solidPolygon.extruded > 0.5) {
    worldPosition.z += attributes.elevations * attributes.positions.y * solidPolygon.elevationScale;
  }

  geometry.worldPosition = position;
  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.rowIndexes);

  let projectedPosition = project_position_to_clipspace_and_commonspace(
    worldPosition,
    position64Low,
    vec3<f32>(0.0)
  );
  geometry.position = projectedPosition.commonPosition;
  outp.position = projectedPosition.clipPosition;

  let normal = project_offset_normal(vec3<f32>(
    pos.y - nextPos.y + (pos64Low.y - nextPos64Low.y),
    nextPos.x - pos.x + (nextPos64Low.x - pos64Low.x),
    0.0
  ));
  geometry.normal = normal;

  let colors = select(
    attributes.fillColors,
    attributes.lineColors,
    solidPolygon.isWireframe > 0.5
  );
  outp.vColor = apply_polygon_color(colors, normal, geometry.position);
  outp.pickingColor = geometry.pickingColor;

  outp.clipCoordinates = clip_getCoordinates(geometry.position);
  clip_filterPosition(&outp.position, geometry.worldPosition.xy);

  return outp;
}

${h9()}
`),defines:{RING_WINDING_ORDER_CW:i},modules:[i0,to,ti,n9,h3,..."webgpu"===this.context.device.type?[dL]:[]]})}get wrapLongitude(){return!1}getBounds(){return this.getAttributeManager()?.getBounds(["vertexPositions"])}initializeState(){let e,{viewport:t}=this.context,{coordinateSystem:i}=this.props,{_full3d:n}=this.props;t.isGeospatial&&"default"===i&&(i="lnglat"),"lnglat"===i&&(e=n?t.projectPosition.bind(t):t.projectFlat.bind(t)),this.setState({numInstances:0,polygonTesselator:new h0({preproject:e,fp64:this.use64bitPositions(),IndexType:Uint32Array})});let r=this.getAttributeManager(),s="webgpu"===this.context.device.type;r.add({indices:{size:1,isIndexed:!0,update:this.calculateIndices,noAlloc:!0},vertexPositions:{size:3,type:"float64",stepMode:"dynamic",fp64:this.use64bitPositions(),transition:ut,accessor:"getPolygon",update:this.calculatePositions,noAlloc:!0,shaderAttributes:{nextVertexPositions:{vertexOffset:1}}},[s?"vertexValid":"instanceVertexValid"]:{size:1,type:s?"float32":"uint16",stepMode:"instance",update:this.calculateVertexValid,noAlloc:!0},elevations:{size:1,stepMode:"dynamic",transition:ut,accessor:"getElevation",bufferGroup:"solid-polygon-instance-data"},fillColors:{size:this.props.colorFormat.length,type:"unorm8",stepMode:"dynamic",transition:ut,accessor:"getFillColor",defaultValue:ue,bufferGroup:"solid-polygon-instance-data"},lineColors:{size:this.props.colorFormat.length,type:"unorm8",stepMode:"dynamic",transition:ut,accessor:"getLineColor",defaultValue:ue,bufferGroup:"solid-polygon-instance-data"},rowIndexes:{size:1,type:"uint32",stepMode:"dynamic",accessor:(e,{index:t})=>e&&e.__source?e.__source.index:t,bufferGroup:"solid-polygon-instance-data"}})}getPickingInfo(e){let t=super.getPickingInfo(e),{index:i}=t,n=this.props.data;return n[0]&&n[0].__source&&(t.object=n.find(e=>e.__source.index===i)),t}disablePickingIndex(e){let t=this.props.data;if(t[0]&&t[0].__source)for(let i=0;i<t.length;i++)t[i].__source.index===e&&this._disablePickingIndex(i);else super.disablePickingIndex(e)}draw({uniforms:e}){let{extruded:t,filled:i,wireframe:n,elevationScale:r}=this.props,{topModel:s,sideModel:o,wireframeModel:a,polygonTesselator:l}=this.state,c={extruded:!!t,elevationScale:r,isWireframe:!1};a&&n&&(a.setInstanceCount(l.instanceCount-1),a.shaderInputs.setProps({solidPolygon:{...c,isWireframe:!0}}),a.draw(this.context.renderPass)),o&&i&&(o.setInstanceCount(l.instanceCount-1),o.shaderInputs.setProps({solidPolygon:c}),o.draw(this.context.renderPass)),s&&i&&(s.setVertexCount(l.vertexCount),s.shaderInputs.setProps({solidPolygon:c}),s.draw(this.context.renderPass))}updateState(e){super.updateState(e),this.updateGeometry(e);let{props:t,oldProps:i,changeFlags:n}=e,r=this.getAttributeManager();(n.extensionsChanged||t.filled!==i.filled||t.extruded!==i.extruded)&&(this.state.models?.forEach(e=>e.destroy()),this.setState(this._getModels()),r.invalidateAll())}updateGeometry({props:e,oldProps:t,changeFlags:i}){if(i.dataChanged||i.updateTriggersChanged&&(i.updateTriggersChanged.all||i.updateTriggersChanged.getPolygon)){let{polygonTesselator:t}=this.state,n=e.data.attributes||{};t.updateGeometry({data:e.data,normalize:e._normalize,geometryBuffer:n.getPolygon,buffers:n,getGeometry:e.getPolygon,positionFormat:e.positionFormat,wrapLongitude:e.wrapLongitude,resolution:this.context.viewport.resolution,fp64:this.use64bitPositions(),dataChanged:i.dataChanged,full3d:e._full3d}),this.setState({numInstances:t.instanceCount,startIndices:t.vertexStarts}),i.dataChanged||this.getAttributeManager().invalidateAll()}}_getModels(){let e,t,i,{id:n,filled:r,extruded:s}=this.props;if(r){let t=this.getShaders("top");t.defines={...t.defines,NON_INSTANCED_MODEL:1};let i=this.getAttributeManager().getBufferLayouts({isInstanced:!1});"webgpu"===this.context.device.type&&(i=i.filter(e=>"indices"!==e.name&&"vertexValid"!==e.name&&"instanceVertexValid"!==e.name&&"nextVertexPositions"!==e.name)),e=new db.f(this.context.device,{...t,id:`${n}-top`,topology:"triangle-list",bufferLayout:i,isIndexed:!0,userData:{excludeAttributes:{vertexValid:!0,instanceVertexValid:!0,nextVertexPositions:!0}}})}if(s){let e=this.getAttributeManager().getBufferLayouts({isInstanced:!0});"webgpu"===this.context.device.type&&(e=e.filter(e=>"indices"!==e.name)),t=new db.f(this.context.device,{...this.getShaders("side"),id:`${n}-side`,bufferLayout:e,geometry:new dw.n({topology:"triangle-strip",attributes:{positions:{size:2,value:new Float32Array([1,0,0,0,1,1,0,1])}}}),isInstanced:!0,userData:{excludeAttributes:{indices:!0}}}),i=new db.f(this.context.device,{...this.getShaders("side"),id:`${n}-wireframe`,bufferLayout:e,geometry:new dw.n({topology:"line-strip",attributes:{positions:{size:2,value:new Float32Array([1,0,0,0,0,1,1,1])}}}),isInstanced:!0,userData:{excludeAttributes:{indices:!0}}})}return{models:[t,i,e].filter(Boolean),topModel:e,sideModel:t,wireframeModel:i}}calculateIndices(e){let{polygonTesselator:t}=this.state;e.startIndices=t.indexStarts,e.value=t.get("indices")}calculatePositions(e){let{polygonTesselator:t}=this.state;e.startIndices=t.vertexStarts,e.value=t.get("positions")}calculateVertexValid(e){let t=this.props.data.attributes?.instanceVertexValid?.value,i="webgpu"===this.context.device.type&&t?t:this.state.polygonTesselator.get("vertexValid");e.value="webgpu"===this.context.device.type&&i?Float32Array.from(i):i}}ui.defaultProps={filled:!0,extruded:!1,wireframe:!1,_normalize:!0,_windingOrder:"CW",_full3d:!1,elevationScale:{type:"number",min:0,value:1},getPolygon:{type:"accessor",value:e=>e.polygon},getElevation:{type:"accessor",value:1e3},getFillColor:{type:"accessor",value:ue},getLineColor:{type:"accessor",value:ue},material:!0},ui.layerName="SolidPolygonLayer";let un=[0,0,0,255],ur={stroked:!0,filled:!0,extruded:!1,elevationScale:1,wireframe:!1,_normalize:!0,_windingOrder:"CW",lineWidthUnits:"meters",lineWidthScale:1,lineWidthMinPixels:0,lineWidthMaxPixels:Number.MAX_SAFE_INTEGER,lineJointRounded:!1,lineMiterLimit:4,lineAntialiasing:!1,getPolygon:{type:"accessor",value:e=>e.polygon},getFillColor:{type:"accessor",value:[0,0,0,255]},getLineColor:{type:"accessor",value:un},getLineWidth:{type:"accessor",value:1},getElevation:{type:"accessor",value:1e3},material:!0};class us extends dO{initializeState(){this.state={paths:[],pathsDiff:null},this.props.getLineDashArray&&tD.removed("getLineDashArray","PathStyleExtension")()}updateState({changeFlags:e}){let t=e.dataChanged||e.updateTriggersChanged&&(e.updateTriggersChanged.all||e.updateTriggersChanged.getPolygon);if(t&&Array.isArray(e.dataChanged)){let t=this.state.paths.slice(),i=e.dataChanged.map(e=>(function({data:e,getIndex:t,dataRange:i,replace:n}){let{startRow:r=0,endRow:s=1/0}=i,o=e.length,a=o,l=o;for(let i=0;i<o;i++){let n=t(e[i]);if(a>i&&n>=r&&(a=i),n>=s){l=i;break}}let c=a,d=l-a!==n.length?e.slice(l):void 0;for(let t=0;t<n.length;t++)e[c++]=n[t];if(d){for(let t=0;t<d.length;t++)e[c++]=d[t];e.length=c}return{startRow:a,endRow:a+n.length}})({data:t,getIndex:e=>e.__source.index,dataRange:e,replace:this._getPaths(e)}));this.setState({paths:t,pathsDiff:i})}else t&&this.setState({paths:this._getPaths(),pathsDiff:null})}_getPaths(e={}){let{data:t,getPolygon:i,positionFormat:n,_normalize:r}=this.props,s=[],o="XY"===n?2:3,{startRow:a,endRow:l}=e,{iterable:c,objectInfo:d}=l7(t,a,l);for(let e of c){d.index++;let t=i(e,d);r&&(t=hK(t,o));let{holeIndices:n}=t,a=t.positions||t;if(n)for(let t=0;t<=n.length;t++){let i=a.slice(n[t-1]||0,n[t]||a.length);s.push(this.getSubLayerRow({path:i},e,d.index))}else s.push(this.getSubLayerRow({path:a},e,d.index))}return s}renderLayers(){let{data:e,_dataDiff:t,stroked:i,filled:n,extruded:r,wireframe:s,_normalize:o,_windingOrder:a,elevationScale:l,transitions:c,positionFormat:d}=this.props,{lineWidthUnits:h,lineWidthScale:u,lineWidthMinPixels:p,lineWidthMaxPixels:f,lineJointRounded:g,lineMiterLimit:m,lineAntialiasing:v,lineDashJustified:_}=this.props,{getFillColor:y,getLineColor:x,getLineWidth:b,getLineDashArray:w,getElevation:P,getPolygon:C,updateTriggers:S,material:E}=this.props,{paths:M,pathsDiff:L}=this.state,k=this.getSubLayerClass("fill",ui),A=this.getSubLayerClass("stroke",hV),j=this.shouldRenderSubLayer("fill",M)&&new k({_dataDiff:t,extruded:r,elevationScale:l,filled:n,wireframe:s,_normalize:o,_windingOrder:a,getElevation:P,getFillColor:y,getLineColor:r&&s?x:un,material:E,transitions:c},this.getSubLayerProps({id:"fill",updateTriggers:S&&{getPolygon:S.getPolygon,getElevation:S.getElevation,getFillColor:S.getFillColor,lineColors:r&&s,getLineColor:S.getLineColor}}),{data:e,positionFormat:d,getPolygon:C}),T=!r&&i&&this.shouldRenderSubLayer("stroke",M)&&new A({_dataDiff:L&&(()=>L),widthUnits:h,widthScale:u,widthMinPixels:p,widthMaxPixels:f,jointRounded:g,miterLimit:m,antialiasing:v,dashJustified:_,_pathType:"loop",transitions:c&&{getWidth:c.getLineWidth,getColor:c.getLineColor,getPath:c.getPolygon},getColor:this.getSubLayerAccessor(x),getWidth:this.getSubLayerAccessor(b),getDashArray:this.getSubLayerAccessor(w)},this.getSubLayerProps({id:"stroke",updateTriggers:S&&{getWidth:S.getLineWidth,getColor:S.getLineColor,getDashArray:S.getLineDashArray}}),{data:M,positionFormat:d,getPath:e=>e.path});return[!r&&j,T,r&&j]}}us.layerName="PolygonLayer",us.defaultProps=ur;var uo=e.i(21004),ua=dw;class ul extends ua.n{constructor(e){let{indices:t,attributes:i}=function(e){let{radius:t,height:i=1,nradial:n=10}=e,{vertices:r}=e;r&&(tD.assert(r.length>=n),hG(r=r.flatMap(e=>[e[0],e[1]]),-1));let s=i>0,o=n+1,a=s?3*o+1:n,l=2*Math.PI/n,c=new Uint16Array(s?3*n*2:0),d=new Float32Array(3*a),h=new Float32Array(3*a),u=0;if(s){for(let e=0;e<o;e++){let s=e*l,o=e%n,a=Math.sin(s),c=Math.cos(s);for(let e=0;e<2;e++)d[u+0]=r?r[2*o]:c*t,d[u+1]=r?r[2*o+1]:a*t,d[u+2]=(.5-e)*i,h[u+0]=r?r[2*o]:c,h[u+1]=r?r[2*o+1]:a,u+=3}d[u+0]=d[u-3],d[u+1]=d[u-2],d[u+2]=d[u-1],u+=3}for(let e=+!s;e<o;e++){let s=Math.floor(e/2)*Math.sign(.5-e%2),o=s*l,a=(s+n)%n,c=Math.sin(o),p=Math.cos(o);d[u+0]=r?r[2*a]:p*t,d[u+1]=r?r[2*a+1]:c*t,d[u+2]=i/2,h[u+2]=1,u+=3}if(s){let e=0;for(let t=0;t<n;t++)c[e++]=2*t+0,c[e++]=2*t+2,c[e++]=2*t+0,c[e++]=2*t+1,c[e++]=2*t+1,c[e++]=2*t+3}return{indices:c,attributes:{POSITION:{size:3,value:d},NORMAL:{size:3,value:h}}}}(e);super({...e,topology:"line-list",indices:t,attributes:i})}}let uc=`\
layout(std140) uniform columnUniforms {
  float radius;
  float angle;
  vec2 offset;
  bool extruded;
  bool stroked;
  bool isStroke;
  float coverage;
  float elevationScale;
  float edgeDistance;
  float widthScale;
  float widthMinPixels;
  float widthMaxPixels;
  highp int radiusUnits;
  highp int widthUnits;
} column;
`,ud={name:"column",source:`\
struct ColumnUniforms {
  radius: f32,
  angle: f32,
  offset: vec2<f32>,
  extruded: f32,
  stroked: f32,
  isStroke: f32,
  coverage: f32,
  elevationScale: f32,
  edgeDistance: f32,
  widthScale: f32,
  widthMinPixels: f32,
  widthMaxPixels: f32,
  radiusUnits: i32,
  widthUnits: i32,
};

@group(0) @binding(auto) var<uniform> column: ColumnUniforms;
`,vs:uc,fs:uc,uniformTypes:{radius:"f32",angle:"f32",offset:"vec2<f32>",extruded:"f32",stroked:"f32",isStroke:"f32",coverage:"f32",elevationScale:"f32",edgeDistance:"f32",widthScale:"f32",widthMinPixels:"f32",widthMaxPixels:"f32",radiusUnits:"i32",widthUnits:"i32"}},uh=`\
struct Attributes {
  @builtin(instance_index) instanceIndex: u32,
  @location(0) positions: vec3<f32>,
  @location(1) normals: vec3<f32>,
  @location(2) instancePositions: vec3<f32>,
  @location(3) instancePositions64Low: vec3<f32>,
  @location(4) instanceElevations: f32,
  @location(5) instanceFillColors: vec4<f32>,
  @location(6) instanceLineColors: vec4<f32>,
  @location(7) instanceStrokeWidths: f32
};

fn getRotationMatrix(angle: f32) -> mat2x2<f32> {
  let s = sin(angle);
  let c = cos(angle);
  return mat2x2<f32>(
    vec2<f32>(c, s),
    vec2<f32>(-s, c)
  );
}

fn getOffset(
  positions: vec3<f32>,
  strokeOffsetRatio: f32,
  dotRadius: f32,
  rotationMatrix: mat2x2<f32>
) -> vec3<f32> {
  var offset = (rotationMatrix * positions.xy * strokeOffsetRatio + column.offset) * dotRadius;
  if (column.radiusUnits == UNIT_METERS) {
    offset = project_size_vec2(offset);
  } else if (column.radiusUnits == UNIT_PIXELS) {
    offset = project_pixel_size_vec2(offset);
  }
  return vec3<f32>(offset, 0.0);
}
`,uu=`\
${uh}

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) color: vec4<f32>
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var varyings: Varyings;

  geometry.worldPosition = attributes.instancePositions;
  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.instanceIndex);

  let isStroke = column.isStroke > 0.5;
  let baseColor = select(attributes.instanceFillColors, attributes.instanceLineColors, isStroke);
  let rotationMatrix = getRotationMatrix(column.angle);

  var elevation = 0.0;
  var strokeOffsetRatio = 1.0;

  if (column.extruded > 0.5) {
    elevation =
      attributes.instanceElevations * (attributes.positions.z + 1.0) / 2.0 * column.elevationScale;
  } else if (column.stroked > 0.5) {
    let widthPixels = clamp(
      project_unit_size_to_pixel(attributes.instanceStrokeWidths * column.widthScale, column.widthUnits),
      column.widthMinPixels,
      column.widthMaxPixels
    ) / 2.0;
    let halfOffset =
      project_pixel_size_float(widthPixels) /
      project_size_float(column.edgeDistance * column.coverage * column.radius);
    if (isStroke) {
      strokeOffsetRatio -= sign(attributes.positions.z) * halfOffset;
    } else {
      strokeOffsetRatio -= halfOffset;
    }
  }

  let shouldRender = select(0.0, 1.0, baseColor.a > 0.0 && attributes.instanceElevations >= 0.0);
  let dotRadius = column.radius * column.coverage * shouldRender;
  let centroidPosition =
    vec3<f32>(
      attributes.instancePositions.xy,
      attributes.instancePositions.z + elevation
    );
  let offset = getOffset(attributes.positions, strokeOffsetRatio, dotRadius, rotationMatrix);
  let projected = project_position_to_clipspace_and_commonspace(
    centroidPosition,
    attributes.instancePositions64Low,
    offset
  );

  geometry.position = projected.commonPosition;
  geometry.normal = project_normal(vec3<f32>(rotationMatrix * attributes.normals.xy, attributes.normals.z));

  let lightColor = lighting_getLightColor2(
    baseColor.rgb,
    project.cameraPosition,
    geometry.position.xyz,
    geometry.normal
  );

  varyings.position = projected.clipPosition;
  varyings.color = vec4<f32>(
    select(baseColor.rgb, lightColor, column.extruded > 0.5 && !isStroke),
    baseColor.a * layer.opacity
  );

  return varyings;
}

@fragment
fn fragmentMain(varyings: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = vec2<f32>(0.0);
  return deckgl_premultiplied_alpha(varyings.color);
}
`,up=`\
${uh}

struct Varyings {
  @builtin(position) position: vec4<f32>,
  @location(0) color: vec4<f32>,
  @location(1) cameraPosition: vec3<f32>,
  @location(2) positionCommonspace: vec4<f32>
};

@vertex
fn vertexMain(attributes: Attributes) -> Varyings {
  var varyings: Varyings;

  geometry.worldPosition = attributes.instancePositions;
  geometry.pickingColor = picking_getPickingColorFromIndex(attributes.instanceIndex);

  let isStroke = column.isStroke > 0.5;
  let baseColor = select(attributes.instanceFillColors, attributes.instanceLineColors, isStroke);
  let rotationMatrix = getRotationMatrix(column.angle);

  var elevation = 0.0;
  var strokeOffsetRatio = 1.0;

  if (column.extruded > 0.5) {
    elevation =
      attributes.instanceElevations * (attributes.positions.z + 1.0) / 2.0 * column.elevationScale;
  } else if (column.stroked > 0.5) {
    let widthPixels = clamp(
      project_unit_size_to_pixel(attributes.instanceStrokeWidths * column.widthScale, column.widthUnits),
      column.widthMinPixels,
      column.widthMaxPixels
    ) / 2.0;
    let halfOffset =
      project_pixel_size_float(widthPixels) /
      project_size_float(column.edgeDistance * column.coverage * column.radius);
    if (isStroke) {
      strokeOffsetRatio -= sign(attributes.positions.z) * halfOffset;
    } else {
      strokeOffsetRatio -= halfOffset;
    }
  }

  let shouldRender = select(0.0, 1.0, baseColor.a > 0.0 && attributes.instanceElevations >= 0.0);
  let dotRadius = column.radius * column.coverage * shouldRender;
  let centroidPosition =
    vec3<f32>(
      attributes.instancePositions.xy,
      attributes.instancePositions.z + elevation
    );
  let offset = getOffset(attributes.positions, strokeOffsetRatio, dotRadius, rotationMatrix);
  let projected = project_position_to_clipspace_and_commonspace(
    centroidPosition,
    attributes.instancePositions64Low,
    offset
  );

  geometry.position = projected.commonPosition;
  geometry.normal = project_normal(vec3<f32>(rotationMatrix * attributes.normals.xy, attributes.normals.z));

  varyings.position = projected.clipPosition;
  varyings.color = vec4<f32>(baseColor.rgb, baseColor.a * layer.opacity);
  varyings.cameraPosition = project.cameraPosition;
  varyings.positionCommonspace = projected.commonPosition;

  return varyings;
}

@fragment
fn fragmentMain(varyings: Varyings) -> @location(0) vec4<f32> {
  geometry.uv = vec2<f32>(0.0);

  var fragColor = varyings.color;
  if (column.extruded > 0.5 && column.isStroke < 0.5) {
    // WebGPU's screen-space Y axis reverses the derivative orientation used by GLSL flat shading.
    let normal = normalize(cross(dpdy(varyings.positionCommonspace.xyz), dpdx(varyings.positionCommonspace.xyz)));
    fragColor = vec4<f32>(
      lighting_getLightColor2(
        varyings.color.rgb,
        varyings.cameraPosition,
        varyings.positionCommonspace.xyz,
        normal
      ),
      varyings.color.a
    );
  }

  return deckgl_premultiplied_alpha(fragColor);
}
`,uf=`#version 300 es
#define SHADER_NAME column-layer-vertex-shader
in vec3 positions;
in vec3 normals;
in vec3 instancePositions;
in float instanceElevations;
in vec3 instancePositions64Low;
in vec4 instanceFillColors;
in vec4 instanceLineColors;
in float instanceStrokeWidths;
out vec4 vColor;
#ifdef FLAT_SHADING
out vec3 cameraPosition;
out vec4 position_commonspace;
#endif
void main(void) {
geometry.worldPosition = instancePositions;
vec4 color = column.isStroke ? instanceLineColors : instanceFillColors;
mat2 rotationMatrix = mat2(cos(column.angle), sin(column.angle), -sin(column.angle), cos(column.angle));
float elevation = 0.0;
float strokeOffsetRatio = 1.0;
if (column.extruded) {
elevation = instanceElevations * (positions.z + 1.0) / 2.0 * column.elevationScale;
} else if (column.stroked) {
float widthPixels = clamp(
project_size_to_pixel(instanceStrokeWidths * column.widthScale, column.widthUnits),
column.widthMinPixels, column.widthMaxPixels) / 2.0;
float halfOffset = project_pixel_size(widthPixels) / project_size(column.edgeDistance * column.coverage * column.radius);
if (column.isStroke) {
strokeOffsetRatio -= sign(positions.z) * halfOffset;
} else {
strokeOffsetRatio -= halfOffset;
}
}
float shouldRender = float(color.a > 0.0 && instanceElevations >= 0.0);
float dotRadius = column.radius * column.coverage * shouldRender;
geometry.pickingColor = picking_getPickingColorFromInstanceID();
vec3 centroidPosition = vec3(instancePositions.xy, instancePositions.z + elevation);
vec3 centroidPosition64Low = instancePositions64Low;
vec2 offset = (rotationMatrix * positions.xy * strokeOffsetRatio + column.offset) * dotRadius;
if (column.radiusUnits == UNIT_METERS) {
offset = project_size(offset);
} else if (column.radiusUnits == UNIT_PIXELS) {
offset = project_pixel_size(offset);
}
vec3 pos = vec3(offset, 0.);
DECKGL_FILTER_SIZE(pos, geometry);
gl_Position = project_position_to_clipspace(centroidPosition, centroidPosition64Low, pos, geometry.position);
geometry.normal = project_normal(vec3(rotationMatrix * normals.xy, normals.z));
DECKGL_FILTER_GL_POSITION(gl_Position, geometry);
if (column.extruded && !column.isStroke) {
#ifdef FLAT_SHADING
cameraPosition = project.cameraPosition;
position_commonspace = geometry.position;
vColor = vec4(color.rgb, color.a * layer.opacity);
#else
vec3 lightColor = lighting_getLightColor(color.rgb, project.cameraPosition, geometry.position.xyz, geometry.normal);
vColor = vec4(lightColor, color.a * layer.opacity);
#endif
} else {
vColor = vec4(color.rgb, color.a * layer.opacity);
}
DECKGL_FILTER_COLOR(vColor, geometry);
}
`,ug=`#version 300 es
#define SHADER_NAME column-layer-fragment-shader
precision highp float;
out vec4 fragColor;
in vec4 vColor;
#ifdef FLAT_SHADING
in vec3 cameraPosition;
in vec4 position_commonspace;
#endif
void main(void) {
fragColor = vColor;
geometry.uv = vec2(0.);
#ifdef FLAT_SHADING
if (column.extruded && !column.isStroke && !bool(picking.isActive)) {
vec3 normal = normalize(cross(dFdx(position_commonspace.xyz), dFdy(position_commonspace.xyz)));
fragColor.rgb = lighting_getLightColor(vColor.rgb, cameraPosition, position_commonspace.xyz, normal);
}
#endif
DECKGL_FILTER_COLOR(fragColor, geometry);
}
`,um=[0,0,0,255],uv={name:"geometry",stepMode:"vertex",byteStride:24,attributes:[{attribute:"positions",format:"float32x3",byteOffset:0},{attribute:"normals",format:"float32x3",byteOffset:12}]},u_={diskResolution:{type:"number",min:4,value:20},vertices:null,radius:{type:"number",min:0,value:1e3},angle:{type:"number",value:0},offset:{type:"array",value:[0,0]},coverage:{type:"number",min:0,max:1,value:1},elevationScale:{type:"number",min:0,value:1},radiusUnits:"meters",lineWidthUnits:"meters",lineWidthScale:1,lineWidthMinPixels:0,lineWidthMaxPixels:Number.MAX_SAFE_INTEGER,extruded:!0,wireframe:!1,filled:!0,stroked:!1,flatShading:!1,getPosition:{type:"accessor",value:e=>e.position},getFillColor:{type:"accessor",value:um},getLineColor:{type:"accessor",value:um},getLineWidth:{type:"accessor",value:1},getElevation:{type:"accessor",value:1e3},material:!0,getColor:{deprecatedFor:["getFillColor","getLineColor"]}};class uy extends dx{getShaders(){let e={},{flatShading:t}=this.props;return t&&(e.FLAT_SHADING=1),super.getShaders({vs:uf,fs:ug,source:t?up:uu,defines:e,modules:[i0,to,t?tn:ti,n9,ud]})}initializeState(){this.getAttributeManager().addInstanced({instancePositions:{size:3,type:"float64",fp64:this.use64bitPositions(),transition:!0,accessor:"getPosition"},instanceElevations:{size:1,transition:!0,accessor:"getElevation"},instanceFillColors:{size:this.props.colorFormat.length,type:"unorm8",transition:!0,accessor:"getFillColor",defaultValue:um},instanceLineColors:{size:this.props.colorFormat.length,type:"unorm8",transition:!0,accessor:"getLineColor",defaultValue:um},instanceStrokeWidths:{size:1,accessor:"getLineWidth",transition:!0}})}updateState(e){super.updateState(e);let{props:t,oldProps:i,changeFlags:n}=e,r=n.extensionsChanged||t.flatShading!==i.flatShading;r&&(this.state.models?.forEach(e=>e.destroy()),this.setState(this._getModels()),this.getAttributeManager().invalidateAll());let s=this.getNumInstances();this.state.fillModel.setInstanceCount(s),this.state.strokeModel.setInstanceCount(s),this.state.wireframeModel.setInstanceCount(s),(r||t.diskResolution!==i.diskResolution||t.vertices!==i.vertices||t.extruded!==i.extruded||t.stroked!==i.stroked)&&this._updateGeometry(t)}getGeometry(e,t,i){let n=new ul({radius:1,height:2*!!i,vertices:t,nradial:e}),r=0;if(t)for(let i=0;i<e;i++){let n=t[i];r+=Math.sqrt(n[0]*n[0]+n[1]*n[1])/e}else r=1;return this.setState({edgeDistance:Math.cos(Math.PI/e)*r}),n}_getModels(){let e=this.getShaders(),t=[...this.getAttributeManager().getBufferLayouts(),uv],i=new db.f(this.context.device,{...e,id:`${this.props.id}-fill`,bufferLayout:t,isInstanced:!0}),n=new db.f(this.context.device,{...e,id:`${this.props.id}-stroke`,bufferLayout:t,isInstanced:!0}),r=new db.f(this.context.device,{...e,id:`${this.props.id}-wireframe`,bufferLayout:t,isInstanced:!0});return{fillModel:i,strokeModel:n,wireframeModel:r,models:[r,i,n]}}_updateGeometry({diskResolution:e,vertices:t,extruded:i,stroked:n}){let r=this.getGeometry(e,t,i||n),s=r.attributes.POSITION,o=r.attributes.NORMAL;if(this._setFillGeometry(new dw.n({topology:"triangle-strip",attributes:{POSITION:s,NORMAL:o}})),!i&&n){let t=s.value.length/3;this._setStrokeGeometry(new dw.n({topology:"triangle-strip",vertexCount:t-e-1,attributes:{POSITION:s,NORMAL:o}}))}i&&this._setWireframeGeometry(r)}_setFillGeometry(e){let t=(0,uo.f)(e,{attributes:["POSITION","NORMAL"]});this.state.fillModel.setGeometry(t)}_setStrokeGeometry(e){let t=(0,uo.f)(e,{attributes:["POSITION","NORMAL"]});this.state.strokeModel.setGeometry(t)}_setWireframeGeometry(e){let t=(0,uo.f)(e,{attributes:["POSITION","NORMAL"]}),i=this.state.wireframeModel;i.setGeometry(t),i.setTopology("line-list")}draw({uniforms:e}){let{lineWidthUnits:t,lineWidthScale:i,lineWidthMinPixels:n,lineWidthMaxPixels:r,radiusUnits:s,elevationScale:o,extruded:a,filled:l,stroked:c,wireframe:d,offset:h,coverage:u,radius:p,angle:f}=this.props,g=this.state.fillModel,m=this.state.strokeModel,v=this.state.wireframeModel,{edgeDistance:_}=this.state,y={radius:p,angle:f/180*Math.PI,offset:h,extruded:a,stroked:c,coverage:u,elevationScale:o,edgeDistance:_,radiusUnits:iA[s],widthUnits:iA[t],widthScale:i,widthMinPixels:n,widthMaxPixels:r};a&&d&&(v.shaderInputs.setProps({column:{...y,isStroke:!0}}),v.draw(this.context.renderPass)),l&&(g.shaderInputs.setProps({column:{...y,isStroke:!1}}),g.draw(this.context.renderPass)),!a&&c&&(m.shaderInputs.setProps({column:{...y,isStroke:!0}}),m.draw(this.context.renderPass))}}function ux(e,t){for(let i of(t=void 0===t?e[0][0]:t,e)){let e=i[0]-t;e>180?i[0]-=360:e<-180&&(i[0]+=360)}}function ub(e,t,i){let n=e(t,i),[r,s]=(0,ep.S)(n);return[s,r]}function uw(e,t=1){let i=(0,ep.y)(e,!0);return 1!==t?!function(e,t,i){let[n,r]=(0,ep.S)(e),s=t.length;ux(t,r);let o=t[0]===t[s-1]?s-1:s;for(let e=0;e<o;e++)t[e][0]=i4(r,t[e][0],i),t[e][1]=i4(n,t[e][1],i)}(e,i,t):ux(i),i}uy.layerName="ColumnLayer",uy.defaultProps=u_;let uP={...us.defaultProps,highPrecision:"auto",coverage:{type:"number",min:0,max:1,value:1},centerHexagon:null,getHexagon:{type:"accessor",value:e=>e.hexagon},extruded:!0};class uC extends dO{initializeState(){uC._checkH3Lib(),this.state={edgeLengthKM:0,resolution:-1}}shouldUpdateState({changeFlags:e}){return this._shouldUseHighPrecision()?e.propsOrDataChanged:e.somethingChanged}updateState({props:e,changeFlags:t}){if(!0!==e.highPrecision&&(t.dataChanged||t.updateTriggersChanged&&t.updateTriggersChanged.getHexagon)){let e=this._calculateH3DataProps();this.setState(e)}this._updateVertices(this.context.viewport)}_calculateH3DataProps(){let e=-1,t=!1,i=!1,{iterable:n,objectInfo:r}=l7(this.props.data);for(let s of n){r.index++;let n=this.props.getHexagon(s,r),o=(0,ep.u)(n);if(e<0){if(e=o,!this.props.highPrecision)break}else if(e!==o){i=!0;break}if((0,ep.V)(n)){t=!0;break}}return{resolution:e,edgeLengthKM:e>=0?(0,ep.j)(e,"km"):0,hasMultipleRes:i,hasPentagon:t}}_shouldUseHighPrecision(){if("auto"===this.props.highPrecision){let{resolution:e,hasPentagon:t,hasMultipleRes:i}=this.state,{viewport:n}=this.context;return!!n?.resolution||i||t||e>=0&&e<=5}return this.props.highPrecision}_updateVertices(e){if(this._shouldUseHighPrecision())return;let{resolution:t,edgeLengthKM:i,centerHex:n}=this.state;if(t<0)return;let r=this.props.centerHexagon||(0,ep.E)(e.latitude,e.longitude,t);if(n===r)return;if(n)try{if((0,ep.a)(n,r)*i<10)return}catch{}let{unitsPerMeter:s}=e.distanceScales,o=uw(r),[a,l]=(0,ep.S)(r),[c,d]=e.projectFlat([l,a]);o=o.map(t=>{let i=e.projectFlat(t);return[(i[0]-c)/s[0],(i[1]-d)/s[1]]}),this.setState({centerHex:r,vertices:o})}renderLayers(){return this._shouldUseHighPrecision()?this._renderPolygonLayer():this._renderColumnLayer()}_getForwardProps(){let{elevationScale:e,material:t,coverage:i,extruded:n,wireframe:r,stroked:s,filled:o,lineWidthUnits:a,lineWidthScale:l,lineWidthMinPixels:c,lineWidthMaxPixels:d,getFillColor:h,getElevation:u,getLineColor:p,getLineWidth:f,transitions:g,updateTriggers:m}=this.props;return{elevationScale:e,extruded:n,coverage:i,wireframe:r,stroked:s,filled:o,lineWidthUnits:a,lineWidthScale:l,lineWidthMinPixels:c,lineWidthMaxPixels:d,material:t,getElevation:u,getFillColor:h,getLineColor:p,getLineWidth:f,transitions:g,updateTriggers:{getFillColor:m.getFillColor,getElevation:m.getElevation,getLineColor:m.getLineColor,getLineWidth:m.getLineWidth}}}_renderPolygonLayer(){var e;let{data:t,getHexagon:i,updateTriggers:n,coverage:r}=this.props,s=this.getSubLayerClass("hexagon-cell-hifi",us),o=this._getForwardProps();return o.updateTriggers.getPolygon=(e=n.getHexagon,null==e?r:"object"==typeof e?{...e,coverage:r}:{getHexagon:e,coverage:r}),new s(o,this.getSubLayerProps({id:"hexagon-cell-hifi",updateTriggers:o.updateTriggers}),{data:t,_normalize:!1,_windingOrder:"CCW",positionFormat:"XY",getPolygon:(e,t)=>{var n=uw(i(e,t),r);let s=new Float64Array(2*n.length),o=0;for(let e of n)s[o++]=e[0],s[o++]=e[1];return s}})}_renderColumnLayer(){let{data:e,getHexagon:t,updateTriggers:i}=this.props,n=this.getSubLayerClass("hexagon-cell",uy),r=this._getForwardProps();return r.updateTriggers.getPosition=i.getHexagon,new n(r,this.getSubLayerProps({id:"hexagon-cell",flatShading:!0,updateTriggers:r.updateTriggers}),{data:e,diskResolution:6,radius:1,vertices:this.state.vertices,getPosition:ub.bind(null,t)})}}uC.defaultProps=uP,uC.layerName="H3HexagonLayer",uC._checkH3Lib=()=>{};class uS{static get componentName(){return Object.prototype.hasOwnProperty.call(this,"extensionName")?this.extensionName:""}constructor(e){e&&(this.opts=e)}equals(e){return this===e||this.constructor===e.constructor&&s3(this.opts,e.opts,1)}getShaders(e){return null}getSubLayerProps(e){let{defaultProps:t}=e.constructor,i={updateTriggers:{}};for(let e in t)if(e in this.props){let n=t[e],r=this.props[e];i[e]=r,n&&"accessor"===n.type&&(i.updateTriggers[e]=this.props.updateTriggers[e],"function"==typeof r&&(i[e]=this.getSubLayerAccessor(r)))}return i}initializeState(e,t){}updateState(e,t){}onNeedsRedraw(e){}getNeedsPickingBuffer(e){return!1}draw(e,t){}finalizeState(e,t){}}uS.defaultProps={},uS.extensionName="LayerExtension";let uE=uS;var uM=nT,a9=nT,uL=nT,uk=nT,tz=tz;let uA={inject:{"vs:#main-end":`
#ifdef PATH_STYLE_OFFSET
float offsetWidth = abs(instanceOffsets * 2.0) + 1.0;
float offsetDir = sign(instanceOffsets);
vPathPosition.x = (vPathPosition.x + offsetDir) * offsetWidth - offsetDir;
vPathPosition.y *= offsetWidth;
vPathLength *= offsetWidth;
#ifdef DASH_ENABLED
vPathBounds *= offsetWidth;
#endif
#endif
#ifdef DASH_ENABLED
float strokeHalfWidth = width.x;
#ifdef PATH_STYLE_OFFSET
strokeHalfWidth /= offsetWidth;
#endif
float dashWidthPixels = path.billboard
? strokeHalfWidth * project.focalDistance
: strokeHalfWidth * project.scale;
float strokeHalfWidthPixels = path.billboard
? strokeHalfWidth
: strokeHalfWidth * project.scale;
float dashUnitPixels = strokeHalfWidthPixels;
if (pathStyle.dashUnits == 1) {
dashUnitPixels = 1.0;
} else if (pathStyle.dashUnits == 2) {
dashUnitPixels = project_size_to_pixel(1.0);
} else if (pathStyle.dashUnits == 3) {
dashUnitPixels = project.scale;
}
vDashArray = instanceDashArrays * (dashUnitPixels / dashWidthPixels);
#ifdef HIGH_PRECISION_DASH
vec2 dashOffsetAndLength = (instanceDashOffsets * project.scale) / dashWidthPixels;
vDashPathLength = dashOffsetAndLength.y;
float dashUnitLength = vDashArray.x + vDashArray.y;
float dashPeriod = pathStyle.dashAlignMode == 0.0
? dashUnitLength
: vDashPathLength / max(round(vDashPathLength / max(dashUnitLength, 0.0001)), 1.0);
vDashOffset = dashPeriod > 0.0 ? mod(dashOffsetAndLength.x, dashPeriod) : 0.0;
#else
vDashOffset = 0.0;
vDashPathLength = 0.0;
#endif
#endif
`,"fs:#main-end":`
#ifdef DASH_ENABLED
#ifdef ANTIALIASING
if (inRoundedDashGap) {
float pathCoverage = smoothedge(0.0, edgePixels);
float resolvedCapMultiplier =
min(pathCoverage, roundedDashResolvedCoverage) / max(pathCoverage, 1e-6);
dashCoverage = mix(
resolvedCapMultiplier,
roundedDashDutyCycle,
roundedDashSubPixelBlend
);
}
#endif
if (shouldDiscardDash) {
discard;
}
fragColor.a *= dashCoverage;
#endif
#ifdef PATH_STYLE_OFFSET
#ifndef ANTIALIASING
if (abs(vPathPosition.x) > 1.0) {
discard;
}
#endif
#endif
`}},uj={inject:{"vs:#decl":`
in vec2 instanceDashArrays;
#ifdef HIGH_PRECISION_DASH
in vec2 instanceDashOffsets;
#endif
out vec2 vDashArray;
out float vDashOffset;
out float vDashPathLength;
layout(std140) uniform pathStyleUniforms {
float dashAlignMode;
bool dashGapPickable;
highp int dashUnits;
} pathStyle;
`,"fs:#decl":`
layout(std140) uniform pathStyleUniforms {
float dashAlignMode;
bool dashGapPickable;
highp int dashUnits;
} pathStyle;
in vec2 vDashArray;
in float vDashOffset;
in float vDashPathLength;
float dashPatternIntegral(float position, float solidLength, float unitLength) {
return floor(position / unitLength) * solidLength +
min(mod(position, unitLength), solidLength);
}
float dashPatternCoverage(
float position,
float solidLength,
float unitLength,
float filterWidth
) {
float halfFilter = 0.5 * filterWidth;
float reducedPosition = mod(position, unitLength);
return (dashPatternIntegral(reducedPosition + halfFilter, solidLength, unitLength) -
dashPatternIntegral(reducedPosition - halfFilter, solidLength, unitLength)) / filterWidth;
}
`,"fs:#main-start":`
float dashCoverage = 1.0;
bool shouldDiscardDash = false;
bool inRoundedDashGap = false;
float roundedDashResolvedCoverage = 1.0;
float roundedDashSubPixelBlend = 0.0;
float roundedDashDutyCycle = 1.0;
float solidLength = vDashArray.x;
float gapLength = vDashArray.y;
float unitLength = solidLength + gapLength;
if (unitLength > 0.0 && gapLength > 0.0) {
float offset;
if (pathStyle.dashAlignMode == 0.0) {
offset = vDashOffset;
} else {
#ifdef HIGH_PRECISION_DASH
unitLength = vDashPathLength / max(round(vDashPathLength / unitLength), 1.0);
#else
unitLength = vPathLength / max(round(vPathLength / unitLength), 1.0);
#endif
solidLength = min(solidLength, unitLength);
offset = solidLength / 2.0;
#ifdef HIGH_PRECISION_DASH
offset += vDashOffset;
#endif
}
float alongPath = vPathPosition.y + offset;
float unitOffset = mod(alongPath, unitLength);
float filterWidth = max(fwidth(alongPath), 0.0001);
if (bool(picking.isActive)) {
bool inGap = unitOffset > solidLength;
if (inGap && path.capType > 0.5) {
inGap = length(vec2(
min(unitOffset - solidLength, unitLength - unitOffset),
vPathPosition.x
)) > 1.0;
}
if (inGap && !pathStyle.dashGapPickable) {
shouldDiscardDash = true;
}
} else if (path.capType <= 0.5) {
dashCoverage = dashPatternCoverage(alongPath, solidLength, unitLength, filterWidth);
} else {
float distanceAlongGap = min(unitOffset - solidLength, unitLength - unitOffset);
float distanceToEnd = length(vec2(max(distanceAlongGap, 0.0), vPathPosition.x));
float capEdgePixels = (1.0 - distanceToEnd) / max(fwidth(distanceToEnd), 1e-6);
if (distanceAlongGap > 0.0) {
inRoundedDashGap = true;
roundedDashResolvedCoverage = smoothedge(0.0, capEdgePixels);
dashCoverage = roundedDashResolvedCoverage;
}
float subPixelBlend = smoothstep(unitLength, 2.0 * unitLength, filterWidth);
roundedDashSubPixelBlend = subPixelBlend;
float boundedSolidLength = min(solidLength, unitLength);
float effectiveGap = max(unitLength - boundedSolidLength, 0.0);
float capSpan = 2.0 * sqrt(max(1.0 - vPathPosition.x * vPathPosition.x, 0.0));
float roundedDutyCycle = clamp(
(boundedSolidLength + min(effectiveGap, capSpan)) / unitLength,
0.0,
1.0
);
roundedDashDutyCycle = roundedDutyCycle;
dashCoverage = mix(dashCoverage, roundedDutyCycle, subPixelBlend);
}
dashCoverage = clamp(dashCoverage, 0.0, 1.0);
shouldDiscardDash = shouldDiscardDash || dashCoverage <= 0.0;
}
`}},uT={inject:{"vs:#decl":`
in vec2 instanceDashArrays;
out vec2 vDashArray;
`,"vs:#main-end":`
vDashArray = instanceDashArrays;
`,"fs:#decl":`
layout(std140) uniform pathStyleUniforms {
bool dashGapPickable;
} pathStyle;
in vec2 vDashArray;
#define PI 3.141592653589793
`,"fs:#main-start":`
bool inDashGap = false;
float dashUnitLength = vDashArray.x + vDashArray.y;
if (dashUnitLength > 0.0 && scatterplot.stroked > 0.5) {
float _distToCenter = length(unitPosition) * outerRadiusPixels;
float innerRadius = innerUnitRadius * outerRadiusPixels;
if (_distToCenter >= innerRadius) {
float strokeWidth = (1.0 - innerUnitRadius) * outerRadiusPixels;
float midStrokeRadius = (innerUnitRadius + 1.0) * 0.5 * outerRadiusPixels;
float angle = atan(unitPosition.y, unitPosition.x) + PI;
float circumference = 2.0 * PI * midStrokeRadius;
float posAlongStroke = (angle / (2.0 * PI)) * circumference / strokeWidth;
float unitOffset = mod(posAlongStroke, dashUnitLength);
if (unitOffset > vDashArray.x) {
if (scatterplot.filled > 0.5) {
inDashGap = true;
} else {
if (!(pathStyle.dashGapPickable && bool(picking.isActive))) {
discard;
}
}
}
}
}
`,"fs:#main-end":`
if (inDashGap) {
float alphaFactor = fragColor.a / max(vLineColor.a, 0.001);
fragColor = vec4(vFillColor.rgb, vFillColor.a * alphaFactor);
fragColor = picking_filterPickingColor(fragColor);
fragColor = picking_filterHighlightColor(fragColor);
}
`}},uO={inject:{"vs:#decl":`
in vec2 instanceDashArrays;
out vec2 vDashArray;
`,"vs:#main-end":`
vDashArray = instanceDashArrays;
`,"fs:#decl":`
layout(std140) uniform pathStyleUniforms {
bool dashGapPickable;
} pathStyle;
in vec2 vDashArray;
#define PI 3.141592653589793
float getPerimeterPosition(vec2 fragUV, vec2 dims, vec4 radii, float lineWidth) {
float width = dims.x;
float height = dims.y;
float maxRadius = min(width, height) * 0.5;
float rBL = min(radii.w, maxRadius);
float rTL = min(radii.z, maxRadius);
float rTR = min(radii.x, maxRadius);
float rBR = min(radii.y, maxRadius);
vec2 p = fragUV * dims;
float leftLen = height - rBL - rTL;
float topLen = width - rTL - rTR;
float rightLen = height - rTR - rBR;
float bottomLen = width - rBR - rBL;
float arcBL = PI * 0.5 * rBL;
float arcTL = PI * 0.5 * rTL;
float arcTR = PI * 0.5 * rTR;
float arcBR = PI * 0.5 * rBR;
float pos = 0.0;
float distLeft = p.x;
float distRight = width - p.x;
float distBottom = p.y;
float distTop = height - p.y;
float minDist = min(min(distLeft, distRight), min(distBottom, distTop));
if (p.x < rBL && p.y < rBL) {
vec2 c = vec2(rBL, rBL);
vec2 d = p - c;
float angle = atan(-d.x, -d.y);
pos = angle / (PI * 0.5) * arcBL;
} else if (p.x < rTL && p.y > height - rTL) {
vec2 c = vec2(rTL, height - rTL);
vec2 d = p - c;
float angle = atan(d.y, -d.x);
pos = arcBL + leftLen + angle / (PI * 0.5) * arcTL;
} else if (p.x > width - rTR && p.y > height - rTR) {
vec2 c = vec2(width - rTR, height - rTR);
vec2 d = p - c;
float angle = atan(d.x, d.y);
pos = arcBL + leftLen + arcTL + topLen + angle / (PI * 0.5) * arcTR;
} else if (p.x > width - rBR && p.y < rBR) {
vec2 c = vec2(width - rBR, rBR);
vec2 d = p - c;
float angle = atan(-d.y, d.x);
pos = arcBL + leftLen + arcTL + topLen + arcTR + rightLen + angle / (PI * 0.5) * arcBR;
} else if (minDist == distLeft) {
pos = arcBL + clamp(p.y - rBL, 0.0, leftLen);
} else if (minDist == distTop) {
pos = arcBL + leftLen + arcTL + clamp(p.x - rTL, 0.0, topLen);
} else if (minDist == distRight) {
pos = arcBL + leftLen + arcTL + topLen + arcTR + clamp(height - rTR - p.y, 0.0, rightLen);
} else {
pos = arcBL + leftLen + arcTL + topLen + arcTR + rightLen + arcBR + clamp(width - rBR - p.x, 0.0, bottomLen);
}
return pos / lineWidth;
}
float getRectPerimeterPosition(vec2 fragUV, vec2 dims, float lineWidth) {
float width = dims.x;
float height = dims.y;
float distLeft = fragUV.x * width;
float distRight = (1.0 - fragUV.x) * width;
float distBottom = fragUV.y * height;
float distTop = (1.0 - fragUV.y) * height;
float minDist = min(min(distLeft, distRight), min(distBottom, distTop));
float pos = 0.0;
if (minDist == distLeft) {
pos = fragUV.y * height;
} else if (minDist == distTop) {
pos = height + fragUV.x * width;
} else if (minDist == distRight) {
pos = height + width + (1.0 - fragUV.y) * height;
} else {
pos = 2.0 * height + width + (1.0 - fragUV.x) * width;
}
return pos / lineWidth;
}
`,"fs:#main-start":`
bool inDashGap = false;
float dashUnitLength = vDashArray.x + vDashArray.y;
if (dashUnitLength > 0.0 && textBackground.stroked) {
float distToEdge;
bool hasRoundedCorners = textBackground.borderRadius != vec4(0.0);
if (hasRoundedCorners) {
distToEdge = round_rect(uv, dimensions, textBackground.borderRadius);
} else {
distToEdge = rect(uv, dimensions);
}
if (distToEdge <= vLineWidth && distToEdge >= 0.0) {
float posAlongStroke;
if (hasRoundedCorners) {
posAlongStroke = getPerimeterPosition(uv, dimensions, textBackground.borderRadius, vLineWidth);
} else {
posAlongStroke = getRectPerimeterPosition(uv, dimensions, vLineWidth);
}
float unitOffset = mod(posAlongStroke, dashUnitLength);
if (unitOffset > vDashArray.x) {
if (vFillColor.a > 0.0) {
inDashGap = true;
} else {
if (!(pathStyle.dashGapPickable && bool(picking.isActive))) {
discard;
}
}
}
}
}
`,"fs:#main-end":`
if (inDashGap) {
float alphaFactor = fragColor.a / max(vLineColor.a, 0.001);
fragColor = vec4(vFillColor.rgb, vFillColor.a * alphaFactor);
fragColor = picking_filterPickingColor(fragColor);
fragColor = picking_filterHighlightColor(fragColor);
}
`}},uI={inject:{"vs:#decl":`
in float instanceOffsets;
`,"vs:DECKGL_FILTER_SIZE":`
float offsetWidth = abs(instanceOffsets * 2.0) + 1.0;
size *= offsetWidth;
`}},uR={widths:0,pixels:1,meters:2,common:3},uz=["instanceDashArrays","instanceDashOffsets","instanceOffsets"];function uN(e,t,i){let n=e.context.viewport;if(!(n instanceof oc)||n.zoom<12)return e.projectPosition(t,{autoOffset:!1});let r=tz.transformMat4([],[t[0],t[1],t[2]||0,1],i.modelMatrix),s="default"===e.props.coordinateSystem?"lnglat":e.props.coordinateSystem;if("lnglat"===s){if(Math.abs(r[1]-i.coordinateOrigin[1])>.25){let e=r[0];i.wrapLongitude&&(e=((e+180)%360+360)%360-180);let t=n.projectPosition([e,r[1],0]);return[t[0]-i.commonOrigin[0],t[1]-i.commonOrigin[1],r[2]*i.commonUnitsPerMeter[2]]}a9.sub(r,r,i.coordinateOrigin)}else"cartesian"===s&&a9.sub(r,r,i.coordinateOrigin);let o=r[1],a=uL.scaleAndAdd([],i.commonUnitsPerWorldUnit,i.commonUnitsPerWorldUnit2,o);return uk.multiply([],r,a)}class uD extends uE{constructor({dash:e=!1,offset:t=!1,dashMode:i,highPrecisionDash:n=!1}={}){let r=i??(n?"path":"segment");super({dash:e||n||void 0!==i,offset:t,dashMode:r,highPrecisionDash:"path"===r})}getLayerType(e){if("pathTesselator"in e.state)return"path";let t=e.constructor.layerName;return"ScatterplotLayer"===t?"scatterplot":"TextBackgroundLayer"===t?"textBackground":null}synchronizeAttributes(e){let t=e.getAttributeManager(),i=this.getLayerType(e);if(!t||!i)return!1;let n=t.getAttributes(),r=new Set;this.opts.dash&&r.add("instanceDashArrays"),"path"===i&&this.opts.dash&&"path"===this.opts.dashMode&&r.add("instanceDashOffsets"),"path"===i&&this.opts.offset&&r.add("instanceOffsets");let s=!1;for(let e of uz)n[e]&&!r.has(e)&&(t.remove([e]),s=!0);return r.has("instanceDashArrays")&&!n.instanceDashArrays&&(t.addInstanced({instanceDashArrays:{size:2,accessor:"getDashArray"}}),s=!0),r.has("instanceDashOffsets")&&!n.instanceDashOffsets&&(t.addInstanced({instanceDashOffsets:{size:2,accessor:["getPath"],update:this.calculateDashMetrics}}),s=!0),r.has("instanceOffsets")&&!n.instanceOffsets&&(t.addInstanced({instanceOffsets:{size:1,accessor:"getOffset"}}),s=!0),s}isEnabled(e){return null!==this.getLayerType(e)}getShaders(e){let t=e.getLayerType(this);if(!t)return null;if("scatterplot"===t||"textBackground"===t)return e.opts.dash?{modules:[{name:"pathStyle",inject:"scatterplot"===t?uT.inject:uO.inject,uniformTypes:{dashGapPickable:"i32"}}]}:null;let i={};(e.opts.dash||e.opts.offset)&&(i=c4(i,uA));let n={};e.opts.dash&&(i=c4(i,uj),n.DASH_ENABLED=!0,"path"===e.opts.dashMode&&(n.HIGH_PRECISION_DASH=!0)),e.opts.offset&&(i=c4(i,uI),n.PATH_STYLE_OFFSET=!0);let{inject:r}=i,s={name:"pathStyle",inject:r};return e.opts.dash&&(s.uniformTypes={dashAlignMode:"f32",dashGapPickable:"i32",dashUnits:"i32"}),{modules:[s],defines:n}}initializeState(e,t){t.synchronizeAttributes(this)}updateState(e,t){if(t.isEnabled(this)){if(e.changeFlags.extensionsChanged){let e=t.synchronizeAttributes(this),i=this.getAttributeManager();if(i&&e)for(let e of(i.invalidateAll(),this.getModels()))e.setBufferLayout(i.getBufferLayouts(e))}if(t.opts.dash){let i=t.getLayerType(this);if("path"===i&&"path"===t.opts.dashMode&&function({props:e,oldProps:t}){return!s3(e.modelMatrix,t.modelMatrix,2)||e.coordinateSystem!==t.coordinateSystem||!s3(e.coordinateOrigin,t.coordinateOrigin,1)}(e)&&this.getAttributeManager()?.invalidate("instanceDashOffsets"),"scatterplot"===i||"textBackground"===i){let e={dashGapPickable:!!this.props.dashGapPickable};this.setShaderModuleProps({pathStyle:e})}else{let e={dashAlignMode:+!!this.props.dashJustified,dashGapPickable:!!this.props.dashGapPickable,dashUnits:uR[this.props.dashUnits??"widths"]};this.setShaderModuleProps({pathStyle:e})}}}}calculateDashMetrics(e,{startRow:t,endRow:i}){let n=this.state.pathTesselator,r=n?.vertexStarts,s=n?.instanceCount,o=n?.get("positions");if(!r||void 0===s||"function"!=typeof n?.getPathSegmentIndices)throw Error("PathStyleExtension requires PathLayer tessellation data for path dashes.");let a=this.props.data?.attributes?.getPath,l=ArrayBuffer.isView(a)?a:a?.value,c=ArrayBuffer.isView(l),d=o&&(!a||n.normalize||n.opts?.isWebGPU);if(a&&!c||!d&&!c)throw Error("PathStyleExtension cannot calculate whole-path dash metrics from GPU-only getPath data; supply data.attributes.instanceDashOffsets.");let h=e.value,u=e.size,p=Math.max(0,t),f=Math.min(i,r.length-1),g=3,m=3,v=0;if(!d){let e=l.BYTES_PER_ELEMENT;g=a?.size||("XY"===this.props.positionFormat?2:3),m=a?.stride?a.stride/e:g,v=a?.offset?a.offset/e:0}let _=[,,,],y=iQ.getUniforms({viewport:this.context.viewport,modelMatrix:this.props.modelMatrix,coordinateSystem:this.props.coordinateSystem,coordinateOrigin:this.props.coordinateOrigin,autoWrapLongitude:this.wrapLongitude}),x=e=>{if(d)_[0]=o[3*e],_[1]=o[3*e+1],_[2]=o[3*e+2];else{let t=v+e*m;_[0]=l[t],_[1]=l[t+1],_[2]=3===g?l[t+2]:0}return _};e.startIndices=r;for(let e=p;e<f;e++){let t=r[e],i=Math.min(r[e+1]??s,s);h.fill(0,t*u,i*u);let o=n.getPathSegmentIndices(e),a=0,l=-2,c=null;for(let e of o){h[e*u]=a;let t=e===l+1&&c?c:uN(this,x(e),y),i=uN(this,x(e+1),y);a+=uM.dist(t,i),l=e,c=i}if(u>1)for(let e=t;e<i;e++)h[e*u+1]=a}}getDashOffsets(e){let t,i,n=[0],r="XY"===this.props.positionFormat?2:3,s=Array.isArray(e[0]),o=s?e.length:e.length/r;for(let a=0;a<o-1;a++)t=s?e[a]:e.slice(a*r,a*r+r),t=this.projectPosition(t,{autoOffset:!1}),a>0&&(n[a]=n[a-1]+uM.dist(i,t)),i=t;return n[o-1]=0,n}}uD.defaultProps={getDashArray:{type:"accessor",value:[0,0]},getOffset:{type:"accessor",value:0},dashJustified:!1,dashGapPickable:!1,dashUnits:"widths"},uD.extensionName="PathStyleExtension";let uB=new uD({dash:!0}),uF={beforeId:lY},uU=(e,t)=>[e[0],e[1],e[2],Math.round(t)];function uV(e,t,i,n,r){let s=[];for(let e of t)if(i.acc[e]>250&&i.acc[e]<=5e3&&(!r||!(i.lng[e]<r[0])&&!(i.lng[e]>r[2])&&!(i.lat[e]<r[1])&&!(i.lat[e]>r[3]))&&(s.push(e),s.length>=80))break;return new dj({id:e,data:s,getPosition:e=>[i.lng[e],i.lat[e]],getRadius:e=>i.acc[e],radiusUnits:"meters",radiusMaxPixels:240,filled:!1,getFillColor:e=>uU(eL.A[i.taxa[i.t[e]]?.group??"other"],10*n),getLineColor:e=>uU(eL.A[i.taxa[i.t[e]]?.group??"other"],70*n),lineWidthUnits:"pixels",getLineWidth:1,stroked:!0,pickable:!1,...uF,updateTriggers:{getFillColor:[n],getLineColor:[n]}})}function uW(e,t,i,n=!1,r=!0){let s=n?eL.A.toxic:[125,108,163];return new us({id:e,data:t.map(e=>({...e,ring:function(e,t,i,n=72){let r=[],s=i/111320,o=s/Math.cos(t*Math.PI/180);for(let i=0;i<=n;i++){let a=i/n*2*Math.PI;r.push([e+o*Math.cos(a),t+s*Math.sin(a)])}return r}(e.lng,e.lat,e.radius)})),getPolygon:e=>e.ring,filled:r,getFillColor:uU(s,6*i),stroked:!0,getLineColor:uU(s,120*i),lineWidthUnits:"pixels",getLineWidth:1.2,extensions:[uB],getDashArray:[6,4],dashJustified:!0,pickable:!0,autoHighlight:!0,highlightColor:[255,245,220,24],...uF,updateTriggers:{getFillColor:[i,n],getLineColor:[i,n]}})}let uG=!1,u$={p7:[0,80],p14:[0,140],p30:[0,260],soil:[.08,.45]};function uH({onError:e}){var t,i;let{locale:n,t:r,fmtDate:s}=(0,U.W)(),o=(0,P.useRef)(null),a=(0,P.useRef)(null),l=(0,P.useRef)(null),c=(0,P.useRef)(null),[d,h]=(0,P.useState)(!1),[u,p]=(0,P.useState)(null),[f,g]=(0,P.useState)(null),[m,v]=(0,P.useState)("ui-monospace, monospace"),_=(0,W.m)(),y=eb(),{tbl:x,views:w}=y,C=V.REGION_BY_ID[_.region];(0,P.useEffect)(()=>{if(!o.current||a.current)return;!function(){if(uG)return;let e=new l$.f({metadata:!0});eG.default.addProtocol("pmtiles",e.tile),uG=!0}();let e=W.m.getState().view,t=V.REGION_BY_ID[W.m.getState().region],i=new eG.default.Map({container:o.current,style:(0,lH.s)(),center:e?[e.lng,e.lat]:t.center,zoom:e?e.zoom:t.zoom,bearing:e?.bearing??0,pitch:e?.pitch??0,maxPitch:75,attributionControl:{compact:!0},hash:!1,fadeDuration:150});i.addControl(new eG.default.NavigationControl({visualizePitch:!0}),"top-right");let n=new eG.default.GeolocateControl({positionOptions:{enableHighAccuracy:!0,timeout:15e3},trackUserLocation:!0,showAccuracyCircle:!0,showUserLocation:!0});i.addControl(n,"top-right"),c.current=n,i.addControl(new eG.default.ScaleControl({unit:"metric",maxWidth:110}),"bottom-right");let r=new lG({interleaved:!0,layers:[]});i.addControl(r),l.current=r,a.current=i,(0,Y.v)(i);let s=()=>{let e=i.getBounds(),t=(e.getEast()-e.getWest())*.15,n=(e.getNorth()-e.getSouth())*.15;p({bbox:[e.getWest()-t,e.getSouth()-n,e.getEast()+t,e.getNorth()+n],zoom:i.getZoom()});let r=i.getCenter();W.m.getState().setView({lng:r.lng,lat:r.lat,zoom:i.getZoom(),bearing:i.getBearing(),pitch:i.getPitch()})};(0,Y.d)(i),i.on("load",()=>{h(!0),s(),window.innerWidth<1024&&o.current?.querySelector(".maplibregl-ctrl-attrib")?.classList.remove("maplibregl-compact-show")}),i.on("moveend",s),i.on("error",e=>{let t=e.error?.message??"";/404|Failed to fetch|AbortError/.test(t)||console.warn("[map]",t)});let d=getComputedStyle(document.body).getPropertyValue("--font-plex-mono").trim();return d&&v(`${d}, ui-monospace, monospace`),()=>{(0,Y.v)(null),i.remove(),a.current=null,l.current=null}},[]),(0,P.useEffect)(()=>{let t=!0,i="u">typeof navigator&&!1===navigator.onLine&&"topo"!==_.basemap?"topo":_.basemap;return(0,lH.H)(i).then(n=>{t&&(i!==_.basemap&&e?.(r("common.offline")+" · "+r("basemap.topo")),g({id:i,style:n}),W.m.setState({basemapEffective:i}))}).catch(()=>{t&&(e?.(r("common.offline")+" · "+r("basemap.topo")),(0,lH.H)("topo").then(e=>{t&&(g({id:"topo",style:e}),W.m.setState({basemapEffective:"topo"}))}).catch(()=>{t&&(g({id:"offline",style:(0,lH.s)()}),W.m.setState({basemapEffective:"offline"}))}))}),()=>{t=!1}},[_.basemap]);let S=_.selection,E=(0,P.useMemo)(()=>(function(e){let t={},i=[],n=[],r=[],s=e.layers,o=e.region,a=e.dark?"#efe6cc":"#2b2f25",l=e.dark?"rgba(12,26,18,0.9)":"rgba(253,251,245,0.9)";s.dem_hillshade.on&&(t["ns-dem-hs"]={type:"raster-dem",tiles:[lH.k],encoding:"terrarium",tileSize:256,maxzoom:15,attribution:lH.x},i.push({id:"ns-dem-hillshade",type:"hillshade",source:"ns-dem-hs",paint:{"hillshade-exaggeration":Math.min(1,s.dem_hillshade.opacity),"hillshade-shadow-color":"rgba(20,24,16,0.9)","hillshade-highlight-color":"rgba(255,250,235,0.6)","hillshade-accent-color":"rgba(30,34,24,0.6)"}})),e.terrain3d&&(t["ns-dem"]={type:"raster-dem",tiles:[lH.k],encoding:"terrarium",tileSize:256,maxzoom:14,attribution:lH.x});let c=e.avail.terrainMeta;if(c&&Array.isArray(c.bounds)&&e.avail.terrainPng[e.terrainMode]){let[n,r,a,l]=c.bounds;t["ns-terrain"]={type:"image",url:(0,lq.S)(V.paths.terrainPng(o,e.terrainMode)),coordinates:[[n,l],[a,l],[a,r],[n,r]]},i.push({id:"ns-terrain-raster",type:"raster",source:"ns-terrain",layout:lK(s.terrain.on),paint:{"raster-opacity":s.terrain.opacity,"raster-resampling":"linear","raster-fade-duration":0}})}if(e.avail.veg){t["ns-veg"]={type:"vector",url:`pmtiles://${e.origin}${(0,lq.S)(V.paths.vegetation(o))}`};let n=G.v.filter(t=>e.vegGroups.includes(eL.x[t])),r=["match",["get","veg_class"],...G.v.flatMap(e=>[e,eL.k[e]]),eL.k.other],a=["in",["get","veg_class"],["literal",n.length?n:["__none__"]]];i.push({id:"ns-veg-fill",type:"fill",source:"ns-veg","source-layer":"veg",layout:lK(s.veg.on),filter:a,paint:{"fill-color":r,"fill-opacity":["case",["==",["get","confidence"],"modeled"],.6*s.veg.opacity,s.veg.opacity],"fill-antialias":!0}},{id:"ns-veg-line",type:"line",source:"ns-veg","source-layer":"veg",layout:lK(s.veg.on),filter:a,minzoom:12,paint:{"line-color":r,"line-width":.6,"line-opacity":Math.min(1,s.veg.opacity+.2)}})}if(e.avail.boundaries){t["ns-boundaries"]={type:"geojson",data:(0,lq.S)(V.paths.boundaries(o)),promoteId:"unit_id"};let c=["match",["coalesce",["get","status"],"unknown"],...G.X.flatMap(e=>[e,eL.d[e]]),eL.d.unknown];i.push({id:"ns-boundaries-fill",type:"fill",source:"ns-boundaries",layout:lK(s.boundaries.on),paint:{"fill-color":c,"fill-opacity":Math.min(.08,.12*s.boundaries.opacity)}}),n.push({id:"ns-boundaries-line",type:"line",source:"ns-boundaries",filter:["!=",["coalesce",["get","status"],"unknown"],"unknown"],layout:{...lK(s.boundaries.on),"line-join":"round"},paint:{"line-color":c,"line-width":["interpolate",["linear"],["zoom"],9,1,14,2.2],"line-opacity":Math.min(1,s.boundaries.opacity+.35)}},{id:"ns-boundaries-line-unknown",type:"line",source:"ns-boundaries",filter:["==",["coalesce",["get","status"],"unknown"],"unknown"],layout:{...lK(s.boundaries.on),"line-join":"round"},paint:{"line-color":eL.d.unknown,"line-width":["interpolate",["linear"],["zoom"],9,.8,14,1.6],"line-opacity":Math.min(1,s.boundaries.opacity+.1),"line-dasharray":[3,2]}},{id:"ns-boundaries-selected",type:"line",source:"ns-boundaries",layout:lK(s.boundaries.on&&!!e.selectedUnitId),filter:["==",["get","unit_id"],e.selectedUnitId??"__none__"],paint:{"line-color":"#f6dfa6","line-width":3,"line-dasharray":[2,1]}}),r.push({id:"ns-boundaries-label",type:"symbol",source:"ns-boundaries",minzoom:12,layout:{...lK(s.boundaries.on),"text-field":["get","name"],"text-font":lH.g,"text-size":11.5,"symbol-sort-key":["coalesce",["get","priority"],5],"text-max-width":9,"symbol-placement":"point","text-padding":24},paint:{"text-color":a,"text-halo-color":l,"text-halo-width":1.4,"text-opacity":.85}})}if(n.push({id:lY,type:"background",layout:{visibility:"none"},paint:{}}),e.avail.contours){t["ns-contours"]={type:"vector",url:`pmtiles://${e.origin}${(0,lq.S)(V.paths.contours(o))}`};let i=e.dark?"#d9c79a":"#8a5d36";n.push({id:"ns-contours-line",type:"line",source:"ns-contours","source-layer":"contours",layout:{...lK(s.contours.on),"line-join":"round"},paint:{"line-color":i,"line-width":["case",["to-boolean",["get","major"]],1.1,.5],"line-opacity":["case",["to-boolean",["get","major"]],s.contours.opacity,.6*s.contours.opacity]}});let a="zh"===e.locale?"ele_m":"ele_ft";r.push({id:"ns-contours-label",type:"symbol",source:"ns-contours","source-layer":"contours",filter:["to-boolean",["get","major"]],minzoom:12,layout:{...lK(s.contours.on),"symbol-placement":"line","text-field":["concat",["to-string",["round",["to-number",["get",a]]]],"zh"===e.locale?" m":" ft"],"text-font":lH.b,"text-size":9.5,"symbol-spacing":320},paint:{"text-color":i,"text-halo-color":l,"text-halo-width":1.2,"text-opacity":s.contours.opacity}})}if(e.avail.trails){t["ns-trails"]={type:"geojson",data:(0,lq.S)(V.paths.trails(o)),promoteId:"id"};let i=["case",["==",["get","foot_allowed"],!1],.35*s.trails.opacity,s.trails.opacity],c=e=>["interpolate",["linear"],["zoom"],10,.55*e,14,e,17,1.9*e];n.push({id:"ns-trails-casing",type:"line",source:"ns-trails",filter:["in",["get","kind"],["literal",["fire_road","forest_road"]]],layout:{...lK(s.trails.on),"line-join":"round","line-cap":"round"},paint:{"line-color":e.dark?"#0c1a12":"#3a2a18","line-width":c(4.2),"line-opacity":.55*s.trails.opacity}},{id:"ns-trails-road",type:"line",source:"ns-trails",filter:["any",["in",["get","kind"],["literal",["fire_road","forest_road"]]],["all",["==",["get","kind"],"paved_road"],[">=",["zoom"],14]]],layout:{...lK(s.trails.on),"line-join":"round","line-cap":"round"},paint:{"line-color":["match",["get","kind"],...["fire_road","forest_road","paved_road"].flatMap(e=>[e,eL.t[e].color]),"#e9dfc4"],"line-width":c(2.3),"line-opacity":i}},{id:"ns-trails-path",type:"line",source:"ns-trails",filter:["any",["==",["get","kind"],"trail"],["all",["==",["get","kind"],"footway"],[">=",["zoom"],14]]],layout:{...lK(s.trails.on),"line-join":"round"},paint:{"line-color":e.dark?"#f4e7c5":"#6b3f1d","line-width":c(1.6),"line-dasharray":[2.2,1.2],"line-opacity":i}},{id:"ns-trails-selected",type:"line",source:"ns-trails",filter:["==",["get","id"],e.selectedTrailId??"__none__"],layout:{...lK(s.trails.on&&!!e.selectedTrailId),"line-join":"round","line-cap":"round"},paint:{"line-color":"#ecba4c","line-width":c(5),"line-opacity":.85,"line-blur":.5}});let d=e.avail.trailLabels?"ns-trail-labels":"ns-trails";e.avail.trailLabels&&(t["ns-trail-labels"]={type:"geojson",data:(0,lq.S)(V.paths.trailLabels(o))}),r.push({id:"ns-trails-label",type:"symbol",source:d,minzoom:11,filter:["all",["to-boolean",["coalesce",["get","name"],""]],["case",["has","lod"],["==",["get","lod"],["step",["zoom"],"lo",13,"mid",15,"hi"]],!0]],layout:{...lK(s.trails.on),"symbol-placement":"line","symbol-sort-key":["match",["coalesce",["get","cls"],["get","kind"]],"foot",0,"trail",0,"footway",1,"path",1,2],"text-field":["get","name"],"text-font":lH.b,"text-size":["interpolate",["linear"],["zoom"],11,9.5,13,10.5,15,12.5,17,14],"symbol-spacing":["interpolate",["linear"],["zoom"],11,420,14,280],"text-max-angle":45,"text-padding":3,"text-letter-spacing":.03},paint:{"text-color":a,"text-halo-color":l,"text-halo-width":1.6,"text-opacity":s.trails.opacity}})}return r.push({id:"ns-anchor-top",type:"background",layout:{visibility:"none"},paint:{}}),{sources:t,below:i,above:n,labels:r,terrain:e.terrain3d?{source:"ns-dem",exaggeration:e.exaggeration}:void 0}})({region:_.region,origin:window.location.origin,layers:_.layers,avail:y.avail,vegGroups:_.vegGroups,terrainMode:_.terrainMode,terrain3d:_.terrain3d,exaggeration:1.4,dark:!f||(lH.Q[f.id]?.dark??!0),locale:n,selectedTrailId:S?.kind==="trail"?String(S.props.id??""):null,selectedUnitId:S?.kind==="boundary"?String(S.props.unit_id??""):null}),[_.region,_.layers,y.avail,_.vegGroups,_.terrainMode,_.terrain3d,f,n,S]);(0,P.useEffect)(()=>{var e;let t,i,n,r,s,o=a.current;if(!o||!f)return;let l=(e=f.style,n=(i=(t=e.layers.filter(e=>!e.id.startsWith("ns-"))).findIndex(e=>"symbol"===e.type))<0?t.length:i,r=[...t.slice(0,n),...E.below,...E.above,...t.slice(n),...E.labels],s={...e,sources:{...e.sources,...E.sources},layers:r},E.terrain?s.terrain=E.terrain:delete s.terrain,s);try{o.setStyle(l,{diff:!0})}catch(e){console.warn("[map] style apply failed",e)}},[f,E]),(0,P.useEffect)(()=>{let e=a.current;e&&d&&(_.terrain3d&&20>e.getPitch()&&e.easeTo({pitch:58,duration:900}),!_.terrain3d&&e.getPitch()>0&&e.easeTo({pitch:0,duration:700}))},[_.terrain3d,d]),(0,P.useEffect)(()=>{let e=a.current,t=_.command;e&&t&&("flyTo"===t.type&&e.flyTo({center:t.center??C.center,zoom:t.zoom??C.zoom,speed:1.4,curve:1.5,essential:!0}),"fitBounds"===t.type&&t.bounds&&e.fitBounds([[t.bounds[0],t.bounds[1]],[t.bounds[2],t.bounds[3]]],{padding:60,duration:900}),"locate"===t.type&&c.current?.trigger())},[_.command]),(0,P.useEffect)(()=>{_.layers.gps.on&&d&&c.current?.trigger()},[_.layers.gps.on,d]);let M=(t=w?.historicalPrecise??null,(0,P.useMemo)(()=>x&&t?function(e,t){let i=new el({radius:56,maxZoom:13,minPoints:3,map:t=>({g:{[e.taxa[e.t[t.i]]?.group??"other"]:1}}),reduce:(e,t)=>{for(let[i,n]of(e.g={...e.g??{}},Object.entries(t.g??{})))e.g[i]=(e.g[i]??0)+(n??0)}}),n=Array(t.length);for(let i=0;i<t.length;i++){let r=t[i];n[i]={type:"Feature",geometry:{type:"Point",coordinates:[e.lng[r],e.lat[r]]},properties:{i:r}}}return i.load(n),i}(x,t):null,[x,t])),L=u?Math.floor(u.zoom):0,k=u?.bbox.map(e=>e.toFixed(3)).join(","),A=(0,P.useMemo)(()=>M&&u?M.getClusters(u.bbox,L):[],[M,k,L]),j=(0,P.useMemo)(()=>x&&w?{hist:em(x,Uint32Array.from([...w.historicalObscured,...w.historicalPrecise.filter(e=>x.acc[e]>5e3)])),recent:em(x,Uint32Array.from([...w.recentObscured,...w.recentPrecise.filter(e=>x.acc[e]>5e3)]))}:null,[x,w]),T=(i=u?.zoom??11)<9.5?6:i<11.5?7:i<13.5?8:9,O=(0,P.useMemo)(()=>{if(!x||!w||!_.layers.obs_density.on)return null;let e=Uint32Array.from([...w.historicalPrecise,...w.recentPrecise]),t=new Map;for(let i of e){let e=(0,ep.E)(x.lat[i],x.lng[i],T);t.set(e,(t.get(e)??0)+1)}let i=0;return{cells:Array.from(t,([e,t])=>(t>i&&(i=t),{h3:e,n:t})),max:i}},[x,w,_.layers.obs_density.on,T]),I=e_(y.weatherState),R=(0,P.useMemo)(()=>{if(!I||!_.layers.weather.on)return null;let e=(I.points??[]).map(e=>{let t=(0,eT.e)(I,e.id,_.weatherMetric),i=null==t.value?"— mm":"soil"===_.weatherMetric?`${t.value.toFixed(2)} m\xb3/m\xb3`:`${Math.round(t.value)} mm`;return{id:e.id,lng:e.lng,lat:e.lat,v:t.value,label:i}}),[t,i,n,r]=C.bbox,s=(0,ep.$)([[[i,t],[i,n],[r,n],[r,t],[i,t]]],7).map(t=>{let[i,n]=(0,ep.S)(t),r=(0,eO.m)(e,n,i);return null==r?null:{h3:t,v:r}}).filter(e=>!!e);return{pts:e,surface:s}},[I,_.layers.weather.on,_.weatherMetric,C]),z=y.habitatState.cells,N=e_(y.treesState),D=(0,P.useMemo)(()=>{if(!N)return null;let e=[];for(let t=0;t<N.length;t++)!N.obscured[t]&&Number.isFinite(N.lng[t])&&e.push(t);return Uint32Array.from(e)},[N]),B=(0,P.useMemo)(()=>y.journal.items.map(e=>({id:e.id,lng:e.lng,lat:e.lat})),[y.journal.items]),F=(0,P.useMemo)(()=>y.routes.items.map(e=>({id:e.id,path:e.coords.map(e=>[e[0],e[1]])})),[y.routes.items]),$=S?.kind==="observation"&&!!x&&1===x.obscured[x.byId.get(S.id)??-1],H=S&&!$&&("observation"===S.kind||"tree"===S.kind||"journal"===S.kind)?S.lngLat:null,q=u?.zoom??C.zoom,Z=q>=W.b,X=_.species.length>0,K=S?.kind==="hex"?S.h3:null,J=_.layers,Q=(0,P.useMemo)(()=>{var e,t,i,n,r,s,o,a,l,c,d,h,p,f,g,v,y,b;let P,C,S,E,M,k,T=[];if(J.habitat.on&&z&&T.push(...(e=_.habitatScore,t=J.habitat.opacity,P=eL.n[e],C=t=>t[e]??0,S=z.filter(e=>C(e)>=.15),E=e=>(C(e)-.15)/.85,[new uC({id:"habitat",data:S,getHexagon:e=>e.h3,getFillColor:e=>uU((0,eL.y)(E(e),P),(60+170*E(e))*t),stroked:M=L>=13,getLineColor:e=>uU((0,eL.y)(Math.min(1,E(e)+.25),P),200*t),lineWidthUnits:"pixels",getLineWidth:1,extensions:M?[uB]:[],getDashArray:[1.5,2.5],extruded:!1,pickable:!0,autoHighlight:!0,highlightColor:[255,250,230,90],...uF,updateTriggers:{getFillColor:[e,t],getLineColor:[e,t]}}),...K?[new uC({id:"habitat-selected",data:[K],getHexagon:e=>e,filled:!1,stroked:!0,getLineColor:[255,244,210,255],lineWidthUnits:"pixels",getLineWidth:2.5})]:[]])),J.weather.on&&R){let e,t=u$[_.weatherMetric];T.push(...(i=R.surface,n=R.pts,r=J.weather.opacity,s=_.weatherMetric,e=e=>t[1]>t[0]?(e-t[0])/(t[1]-t[0]):.5,[new uC({id:"weather-surface",data:i,getHexagon:e=>e.h3,getFillColor:t=>uU((0,eL.y)(e(t.v),eL.Y),(40+90*Math.min(1,Math.max(0,e(t.v))))*r),stroked:!1,extruded:!1,pickable:!1,...uF,updateTriggers:{getFillColor:[s,r]}}),new hv({id:"weather-points",data:n,getPosition:e=>[e.lng,e.lat],getText:e=>e.label,getSize:11.5,fontFamily:m,fontWeight:600,getColor:[16,44,70,255],background:!0,getBackgroundColor:t=>null==t.v?[220,220,214,235]:[...(0,eL.y)(Math.min(.45,.45*e(t.v)),eL.Y),240],getBorderColor:[46,112,150,255],getBorderWidth:1,backgroundPadding:[5,2,5,2],getTextAnchor:"middle",getAlignmentBaseline:"center",characterSet:"auto",pickable:!0,opacity:Math.max(.5,r),updateTriggers:{getText:[s],getBackgroundColor:[s]}})]))}if((J.obs_density.on&&O&&T.push((o=O.cells,a=O.max,l=J.obs_density.opacity,k=e=>Math.log1p(e)/Math.log1p(Math.max(1,a)),new uC({id:"obs-density",data:o,getHexagon:e=>e.h3,getFillColor:e=>uU((0,eL.y)(k(e.n),eL.o),(90+130*k(e.n))*l),getLineColor:[255,250,235,70*l],lineWidthUnits:"pixels",getLineWidth:.6,stroked:!0,extruded:!1,pickable:!0,highPrecision:"auto",...uF,updateTriggers:{getFillColor:[a,l],getLineColor:[l]}}))),J.trees_observed.on&&N&&D&&T.push((c=J.trees_observed.opacity,new dj({id:"trees-observed",data:Array.from(D),getPosition:e=>[N.lng[e],N.lat[e]],getRadius:4,radiusUnits:"pixels",radiusMinPixels:3,getFillColor:[22,52,34,200*c],getLineColor:[158,205,120,255*c],lineWidthUnits:"pixels",getLineWidth:1.6,stroked:!0,pickable:!0,...uF,updateTriggers:{getFillColor:[c],getLineColor:[c]}}))),x&&w)&&(J.obs_historical.on&&(j&&T.push(uW("obs-hist-obscured",j.hist,J.obs_historical.opacity,!1,q<11)),q>=12.5&&T.push(uV("obs-hist-halos",w.historicalPrecise,x,J.obs_historical.opacity,u?.bbox)),T.push(...function(e){let{id:t,features:i,tbl:n,opacity:r,variant:s}=e,o=i.filter(e=>e.properties.cluster),a=i.filter(e=>!e.properties.cluster),l="toxic"===s;return[new dj({id:`${t}-clusters`,data:o,getPosition:e=>e.geometry.coordinates,getRadius:e=>8+1.3*Math.sqrt(e.properties.point_count??1),radiusUnits:"pixels",radiusMaxPixels:30,getFillColor:e=>uU(eL.A[l?"toxic":function(e){let t="other",i=-1;for(let[n,r]of Object.entries(e??{}))(r??0)>i&&(i=r??0,t=n);return t}(e.properties.g)],215*r),getLineColor:l?[255,235,230,230*r]:[253,248,232,230*r],lineWidthUnits:"pixels",getLineWidth:l?2:1.5,stroked:!0,pickable:!0,updateTriggers:{getFillColor:[r],getLineColor:[r]}}),...l?[new dj({id:`${t}-warn`,data:a,getPosition:e=>e.geometry.coordinates,getRadius:9,radiusUnits:"pixels",filled:!1,stroked:!0,getLineColor:[216,53,42,150*r],lineWidthUnits:"pixels",getLineWidth:2,updateTriggers:{getLineColor:[r]}})]:[],new dj({id:`${t}-points`,data:a,getPosition:e=>e.geometry.coordinates,getRadius:l?5:5.5,radiusUnits:"pixels",getFillColor:e=>{let t;return uU(eL.A[l?"toxic":(t=e.properties.i,n.taxa[n.t[t]]?.group??"other")],255*r)},getLineColor:l?[255,255,255,255*r]:[253,248,232,240*r],lineWidthUnits:"pixels",getLineWidth:1.4,stroked:!0,pickable:!0,updateTriggers:{getFillColor:[r],getLineColor:[r]}}),new hv({id:`${t}-cluster-count`,data:o,getPosition:e=>e.geometry.coordinates,getText:e=>{let t=e.properties.point_count??0;return t>=1e3?`${(t/1e3).toFixed(1)}k`:String(t)},getSize:11,fontFamily:e.fontFamily,fontWeight:600,getColor:[20,22,16,255*r],getTextAnchor:"middle",getAlignmentBaseline:"center",characterSet:"0123456789.k",updateTriggers:{getColor:[r]}})]}({id:"obs-hist",features:A,tbl:x,opacity:J.obs_historical.opacity,fontFamily:m,variant:"normal"}))),J.toxic.on&&Z&&T.push((d=function(e,t,i,n,r={}){let s=r.cellPx??28,o=r.max??120,a=360/(256*2**n)*s,l=new Set,c=[],d=0;for(let n=0;n<t.length;n++){let r=t[n],s=e.lng[r],h=e.lat[r];if(i&&(s<i[0]||s>i[2]||h<i[1]||h>i[3])||(d++,c.length>=o))continue;let u=`${Math.floor(s/a)}:${Math.floor(h/(a*Math.cos(h*Math.PI/180)))}`;l.has(u)||(l.add(u),c.push(r))}return{kept:Uint32Array.from(c),inView:d}}(x,w.toxicPrecise,u?.bbox??null,q).kept,h=J.toxic.opacity,p=X?"low":"normal",new dj({id:"obs-toxic-points",data:Array.from(d),getPosition:e=>[x.lng[e],x.lat[e]],getRadius:"low"===p?3:4.5,radiusUnits:"pixels",filled:"low"!==p,getFillColor:[216,53,42,30*h],stroked:!0,getLineColor:[216,53,42,("low"===p?130:230)*h],lineWidthUnits:"pixels",getLineWidth:"low"===p?1.2:1.5,pickable:!0,updateTriggers:{getFillColor:[h],getLineColor:[h,p]}}))),J.obs_recent.on)){let e,t;j&&T.push(uW("obs-recent-obscured",j.recent,J.obs_recent.opacity,!1,q<11)),q>=12.5&&T.push(uV("obs-recent-halos",w.recentPrecise,x,J.obs_recent.opacity,u?.bbox)),T.push(...(f="obs-recent",g=w.recentPrecise,v=J.obs_recent.opacity,e=e=>x.taxa[x.t[e]]?.group??"other",t=e=>[x.lng[e],x.lat[e]],[new dj({id:`${f}-halo`,data:Array.from(g),getPosition:t,getRadius:13,radiusUnits:"pixels",getFillColor:t=>uU(eL.A[e(t)],60*v),getLineColor:t=>uU(eL.A[e(t)],200*v),lineWidthUnits:"pixels",getLineWidth:1.2,stroked:!0,updateTriggers:{getFillColor:[v],getLineColor:[v]}}),new dj({id:`${f}-points`,data:Array.from(g),getPosition:t,getRadius:6.5,radiusUnits:"pixels",getFillColor:t=>uU(eL.A[e(t)],255*v),getLineColor:[255,255,255,255*v],lineWidthUnits:"pixels",getLineWidth:1.8,stroked:!0,pickable:!0,updateTriggers:{getFillColor:[v],getLineColor:[v]}})]))}return(J.saved_routes.on&&F.length&&T.push(new hV({id:"routes-casing",data:F,getPath:e=>e.path,getColor:[20,22,16,140*(y=J.saved_routes.opacity)],getWidth:7,widthUnits:"pixels",capRounded:!0,jointRounded:!0}),new hV({id:"routes",data:F,getPath:e=>e.path,getColor:[236,186,76,255*y],getWidth:3.5,widthUnits:"pixels",capRounded:!0,jointRounded:!0,pickable:!0,extensions:[uB],getDashArray:[4,1.5],dashJustified:!0})),J.journal.on&&B.length&&T.push(new dj({id:"journal-ring",data:B,getPosition:e=>[e.lng,e.lat],getRadius:10,radiusUnits:"pixels",filled:!1,stroked:!0,getLineColor:[236,186,76,255*(b=J.journal.opacity)],lineWidthUnits:"pixels",getLineWidth:2}),new dj({id:"journal",data:B,getPosition:e=>[e.lng,e.lat],getRadius:5,radiusUnits:"pixels",getFillColor:[253,248,232,255*b],getLineColor:[100,65,38,255*b],lineWidthUnits:"pixels",getLineWidth:2,stroked:!0,pickable:!0})),T.push(...H?[new dj({id:"selection-ring",data:[H],getPosition:e=>e,getRadius:15,radiusUnits:"pixels",filled:!1,stroked:!0,getLineColor:[255,244,210,255],lineWidthUnits:"pixels",getLineWidth:2.5})]:[]),_.terrain3d)?T.map(e=>e.clone({parameters:{...e.props.parameters??{},depthCompare:"always",depthWriteEnabled:!1}})):T},[J,z,_.habitatScore,K,L,k,R,_.weatherMetric,m,O,N,D,x,w,A,Z,X,q,F,B,H,j,_.terrain3d]);(0,P.useEffect)(()=>{l.current?.setProps({layers:Q})},[Q]);let ee="composite"===y.habitatMode?W.q:y.habitatTargets[0]??"",et=(0,P.useRef)({tbl:x,trees:N,locale:n,t:r,fmtDate:s,histIndex:M,toxicIndex:null,habitatSel:ee});return et.current={tbl:x,trees:N,locale:n,t:r,fmtDate:s,histIndex:M,toxicIndex:null,habitatSel:ee},(0,P.useEffect)(()=>{let e=l.current;e&&e.setProps({getCursor:({isHovering:e,isDragging:t})=>t?"grabbing":e?"pointer":"grab",getTooltip:e=>(function(e,t){if(!e.picked||!e.layer)return null;let i=e.layer.id,n={background:"rgba(253,251,245,0.96)",color:"#1b1d17",fontSize:"12px",padding:"6px 9px",borderRadius:"8px",boxShadow:"0 6px 18px -8px rgba(12,26,18,.5)",maxWidth:"260px",lineHeight:"1.35"},r=e=>e.replace(/[&<>"]/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[e]);if(/cluster/.test(i)){let i=e.object.properties.point_count??0;return{html:`<b>${i}</b> ${r(uq(t.t,i))}`,style:n}}if(/obscured/.test(i)){let i=e.object;return{html:`<div style="color:#6a5a8c;font-weight:600">${r(t.t("detail.obscured"))}</div><b>${i.n}</b> ${r(uq(t.t,i.n))} \xb7 ${r(t.t("map.obscuredWithin",{km:Math.round(i.radius/1e3)}))}`,style:n}}let s="trees-observed"===i?t.trees:t.tbl;if(/-points$|^trees-observed$/.test(i)&&s){let i="number"==typeof e.object?e.object:e.object.properties.i;if(null==i)return null;let o=(0,ef.g)(s,i),a=o.obscured?`<div style="color:#7d6ca3">${r(t.t("detail.obscured"))}</div>`:"";return{html:`<div style="font-style:italic;font-weight:600">${r(o.taxon.name)}</div>${o.taxon.common?`<div>${r(o.taxon.common)}</div>`:""}<div style="color:#62665a">${r(t.fmtDate(o.date))}</div>${a}`,style:n}}if("habitat"===i){let i=e.object,s=e=>null==e?"—":e.toFixed(2);return{html:`<div style="color:#6a5a8c;font-size:11px;letter-spacing:.1em;text-transform:uppercase">${r(t.t("common.modeled"))}</div>${i.sp?`<div style="font-style:italic">${r(i.sp.replace(/-/g," "))}</div>`:""}${r(t.t("scores.suit"))} <b>${s(i.suit)}</b><br/>${r(t.t("scores.fruit"))} <b>${s(i.fruit)}</b>`,style:n}}if("obs-density"===i){let i=e.object;return{html:`<b>${i.n}</b> ${r(uq(t.t,i.n))}`,style:n}}if("weather-points"===i){let t=e.object;return{html:`<b>${r(t.label)}</b>`,style:n}}return"journal"===i?{html:r(t.t("detail.journalEntry")),style:n}:null})(e,et.current)})},[]),(0,P.useEffect)(()=>{let e=a.current;if(!e)return;let t=t=>{let i=l.current,{tbl:n,trees:r,histIndex:s}=et.current,o=W.m.getState(),a=i?.pickMultipleObjects({x:t.point.x,y:t.point.y,radius:6,depth:6})??[],c=e=>/cluster/.test(e)?0:/-points$|^journal$|^trees-observed$|^weather-points$|^routes$/.test(e)?1:/obscured/.test(e)?4:/habitat|density/.test(e)?3:5,d=a.filter(e=>e.layer).sort((e,t)=>c(e.layer.id)-c(t.layer.id))[0],h=[...lZ,...lX].filter(t=>e.getLayer(t)),u=h.length?e.queryRenderedFeatures(t.point,{layers:h}):[],p=u.find(e=>lZ.includes(e.layer.id)),f=u.find(e=>lX.includes(e.layer.id)),g=[t.lngLat.lng,t.lngLat.lat];if(d&&1>=c(d.layer.id)){let t=d.layer.id,i=d.object;if(/cluster/.test(t)){let t=i.properties.cluster_id,n=s?Math.min(s.getClusterExpansionZoom(t),16):e.getZoom()+2;e.easeTo({center:i.geometry.coordinates,zoom:n+.2,duration:600});return}if(t.endsWith("-points")&&n){let e="number"==typeof i?i:i.properties.i;o.select({kind:"observation",id:n.id[e],lngLat:[n.lng[e],n.lat[e]]});return}if("trees-observed"===t&&r&&"number"==typeof i)return void o.select({kind:"tree",id:r.id[i],lngLat:[r.lng[i],r.lat[i]]});if("journal"===t)return void o.select({kind:"journal",id:i.id,lngLat:[i.lng,i.lat]});if("weather-points"===t)return void o.select({kind:"weather",pointId:i.id,lngLat:g});if("routes"===t)return void o.select({kind:"route",id:i.id,lngLat:g})}if(p)return void o.select({kind:"trail",props:{...p.properties},lngLat:g});if(d&&/^habitat$/.test(d.layer.id))return void o.select({kind:"hex",h3:d.object.h3,species:et.current.habitatSel,lngLat:g});if(d&&/obscured/.test(d.layer.id)&&n){let e=d.object.i;o.select({kind:"observation",id:n.id[e],lngLat:[n.lng[e],n.lat[e]]});return}f?o.select({kind:"boundary",props:{...f.properties},lngLat:g}):o.select(null)};return e.on("click",t),()=>{e.off("click",t)}},[]),(0,b.jsx)("div",{className:"absolute inset-0",children:(0,b.jsx)("div",{ref:o,className:"h-full w-full","aria-label":"Map",role:"region"})})}function uq(e,t){return e(1===t?"map.recordOne":"common.records")}var uY=e.i(89294),uZ=e.i(24687);function uX({layout:e="list"}){let{locale:t}=(0,U.W)(),i=(0,W.m)(e=>e.region),n=(0,W.m)(e=>e.setRegion);return"chips"===e?(0,b.jsx)("div",{role:"radiogroup","aria-label":"zh"===t?"区域":"Region",className:"flex gap-1.5 overflow-x-auto pr-6 pb-1 scroll-quiet",style:{maskImage:"linear-gradient(to right, #000 85%, transparent)",WebkitMaskImage:"linear-gradient(to right, #000 85%, transparent)"},children:V.REGIONS.map(e=>(0,b.jsx)("button",{role:"radio","aria-checked":e.id===i,onClick:()=>n(e.id),className:(0,X.P)("min-h-11 shrink-0 rounded-full px-3.5 text-[13px] font-medium ring-1 ring-inset",e.id===i?"bg-forest-700 text-ivory-50 ring-forest-700":"bg-ivory-50 text-ink-700 ring-ivory-300"),children:e.name[t].split("·")[0].trim()},e.id))}):(0,b.jsx)("ul",{className:"grid grid-cols-2 gap-1.5",role:"radiogroup",children:V.REGIONS.map(e=>{let r=e.id===i;return(0,b.jsx)("li",{children:(0,b.jsxs)("button",{role:"radio","aria-checked":r,onClick:()=>n(e.id),className:(0,X.P)("group relative w-full overflow-hidden rounded-lg px-2.5 py-2 text-left ring-1 ring-inset transition",r?"topo-dark text-ivory-50 ring-forest-700":"bg-ivory-50 text-ink-900 ring-ivory-300 hover:ring-forest-500/60"),children:[r&&(0,b.jsx)("span",{className:"absolute inset-0 bg-forest-900/70","aria-hidden":!0}),(0,b.jsx)("span",{className:"relative block text-[13px] font-semibold leading-tight",style:{fontFamily:"var(--font-display)"},children:e.name[t].split("·")[0].trim()}),(0,b.jsx)("span",{className:(0,X.P)("relative mt-0.5 block truncate text-[11.5px]",r?"text-chanterelle-200/90":"text-ink-500"),children:"zh"===t?e.name.en.split("·")[0].trim():e.name.zh.split("·")[0].trim()})]})},e.id)})})}function uK(){let{locale:e}=(0,U.W)(),{speciesState:t,tbl:i}=eb(),n=e_(t);return(0,P.useMemo)(()=>{let t=new Map;if(i)for(let e=0;e<i.length;e++){let n=i.taxa[i.t[e]];n&&t.set((0,ef.h)(n),(t.get((0,ef.h)(n))??0)+1)}if(n&&n.list.length)return{source:"catalogue",options:n.list.map(i=>({slug:i.slug,sci:i.scientific_name,common:("zh"===e?i.names.zh[0]:i.names.en[0])??i.names.en[0]??"",group:i.group,count:t.get(i.slug)??0,edibility:i.edibility,priority:i.priority}))};if(i){let e=new Map;for(let n of i.taxa){let i=(0,ef.h)(n);"other"===n.group||e.has(i)||e.set(i,{slug:i,sci:n.name,common:n.common??"",group:n.group,count:t.get(i)??0})}return{source:"observations",options:[...e.values()]}}return{source:"none",options:[]}},[n,i,e])}function uJ({dense:e=!1}){let{t}=(0,U.W)(),i=(0,W.m)(e=>e.species),n=(0,W.m)(e=>e.toggleSpecies),r=(0,W.m)(e=>e.setSpecies),{options:s,source:o}=uK(),a=(0,W.m)(e=>e.search),l=(0,W.m)(e=>e.setSearch),c=a.trim().toLowerCase(),d=c?s.filter(e=>e.sci.toLowerCase().includes(c)||e.common.toLowerCase().includes(c)):s,h=G.T.map(e=>({g:e,items:d.filter(t=>t.group===e).sort((e,t)=>t.count-e.count||e.sci.localeCompare(t.sci))})).filter(e=>e.items.length);return"none"===o?(0,b.jsx)(X.M,{compact:!0,label:t("common.unavailable")}):(0,b.jsxs)("div",{children:[(0,b.jsxs)("div",{className:"mb-2 flex items-center gap-2",children:[(0,b.jsxs)("label",{className:"relative flex-1",children:[(0,b.jsx)(uZ.f,{size:13,className:"pointer-events-none absolute top-1/2 left-2 -translate-y-1/2 text-ink-400","aria-hidden":!0}),(0,b.jsx)("input",{value:a,onChange:e=>l(e.target.value),placeholder:t("filters.search"),className:"w-full rounded-md bg-ivory-50 py-1.5 pr-2 pl-7 text-[12.5px] ring-1 ring-inset ring-ivory-300 placeholder:text-ink-400 focus:ring-forest-500 focus:outline-none"})]}),a&&(0,b.jsx)("button",{onClick:()=>l(""),"aria-label":t("common.clear"),className:"rounded-md p-1 text-ink-500 hover:bg-ivory-200",children:(0,b.jsx)(F.X,{size:12})}),i.length>0&&(0,b.jsxs)("button",{onClick:()=>r([]),className:"inline-flex items-center gap-1 rounded-md px-1.5 py-1 text-[11.5px] font-medium text-ink-500 hover:bg-ivory-200 hover:text-ink-900",children:[(0,b.jsx)(F.X,{size:11})," ",t("filters.selected",{n:i.length})]})]}),!i.length&&(0,b.jsx)("p",{className:"mb-2 text-[11.5px] text-ink-400",children:t("filters.speciesHint")}),(0,b.jsx)("div",{className:(0,X.P)("space-y-2.5",!e&&"max-h-[34vh] overflow-y-auto pr-1 scroll-quiet"),children:h.map(({g:e,items:r})=>(0,b.jsxs)("div",{children:[(0,b.jsxs)("div",{className:(0,X.P)("mb-1 flex items-center gap-1.5 text-[11.5px] font-semibold tracking-[0.1em] uppercase","toxic"===e?"text-toxic-600":"text-ink-500"),children:[(0,b.jsx)("span",{className:"h-2 w-2 rounded-full",style:{background:eL.P[e]},"aria-hidden":!0}),t(`groups.${e}`),"toxic"===e&&(0,b.jsx)(B.f,{size:10,"aria-hidden":!0})]}),(0,b.jsx)("ul",{className:"space-y-px",children:r.map(e=>{let t=i.includes(e.slug);return(0,b.jsx)("li",{children:(0,b.jsxs)("button",{onClick:()=>n(e.slug),"aria-pressed":t,className:(0,X.P)("flex w-full items-center gap-2 rounded-md px-1.5 py-1 text-left transition-colors",t?"bg-forest-700/10 ring-1 ring-inset ring-forest-600/30":"hover:bg-ivory-200/70"),children:[(0,b.jsx)("span",{className:(0,X.P)("flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[4px] ring-1 ring-inset",t?"bg-forest-700 ring-forest-700":"bg-ivory-50 ring-ivory-400"),"aria-hidden":!0,children:t&&(0,b.jsx)(uY.f,{size:10,className:"text-ivory-50",strokeWidth:3})}),(0,b.jsxs)("span",{className:"min-w-0 flex-1 leading-tight",children:[(0,b.jsx)(X.u,{name:e.sci,className:"block truncate text-[12.5px] text-ink-900"}),e.common&&(0,b.jsx)("span",{className:"block truncate text-[11.5px] text-ink-500",children:e.common})]}),(0,b.jsx)("span",{className:"num shrink-0 text-[11.5px] text-ink-400",children:e.count||""})]})},e.slug)})})]},e))})]})}function uQ({variant:e="float"}){let t=(0,W.m)(e=>e.species),i=(0,W.m)(e=>e.toggleSpecies),{options:n}=uK(),r={chanterelle:0,bolete:1,other_edible:2},s=n.filter(e=>t.includes(e.slug)||e.group in r&&"toxic"!==e.edibility&&"potentially_lethal"!==e.edibility).sort((e,i)=>Number(t.includes(i.slug))-Number(t.includes(e.slug))||(e.priority??3)-(i.priority??3)||(r[e.group]??9)-(r[i.group]??9)||i.count-e.count).slice(0,"sheet"===e?10:14);return s.length?"sheet"===e?(0,b.jsx)("div",{className:"flex flex-wrap gap-1.5",children:s.map(e=>{let n=t.includes(e.slug);return(0,b.jsxs)("button",{onClick:()=>i(e.slug),"aria-pressed":n,className:(0,X.P)("flex min-h-10 items-center gap-1.5 rounded-full px-3 text-[12.5px] ring-1 ring-inset",n?"bg-forest-700 text-ivory-50 ring-forest-700":"bg-ivory-50 text-ink-900 ring-ivory-300"),children:[(0,b.jsx)("span",{className:"h-2 w-2 shrink-0 rounded-full",style:{background:eL.P[e.group]},"aria-hidden":!0}),(0,b.jsx)("span",{className:"whitespace-nowrap",children:e.common||e.sci})]},e.slug)})}):(0,b.jsx)("div",{className:"flex gap-1.5 overflow-x-auto px-3 pb-1 scroll-quiet [scrollbar-width:none]",style:{maskImage:"linear-gradient(to right, #000 88%, transparent)",WebkitMaskImage:"linear-gradient(to right, #000 88%, transparent)"},children:s.map(e=>{let n=t.includes(e.slug);return(0,b.jsxs)("button",{onClick:()=>i(e.slug),"aria-pressed":n,className:(0,X.P)("pointer-events-auto flex min-h-11 shrink-0 items-center gap-1.5 rounded-full px-3 text-[12.5px] shadow-[var(--shadow-float)] ring-1 ring-inset",n?"bg-forest-800 text-ivory-50 ring-forest-600":"bg-ivory-50/95 text-ink-900 ring-ivory-300 backdrop-blur"),children:[(0,b.jsx)("span",{className:"h-2 w-2 rounded-full",style:{background:eL.P[e.group]},"aria-hidden":!0}),(0,b.jsx)(X.u,{name:e.sci,className:"whitespace-nowrap"})]},e.slug)})}):null}function u0(){let{t:e}=(0,U.W)(),t=(0,W.m)(e=>e.dateFrom),i=(0,W.m)(e=>e.dateTo),n=(0,W.m)(e=>e.setDateRange),r=new Date,s=e=>e.toISOString().slice(0,10),o=(0,W.g)(r),a=new Date(Date.UTC(r.getUTCMonth()>=7?r.getUTCFullYear():r.getUTCFullYear()-1,8,1)),l=[{key:"filters.allTime",from:null,to:null},{key:"filters.last30",from:o.from,to:o.to},{key:"filters.thisSeason",from:s(a),to:null},{key:"filters.last5y",from:s(new Date(Date.UTC(r.getUTCFullYear()-5,r.getUTCMonth(),r.getUTCDate()))),to:null}];return(0,b.jsxs)("div",{children:[(0,b.jsx)("div",{className:"mb-2 flex flex-wrap gap-1",children:l.map(r=>{let s=r.from===t&&r.to===i;return(0,b.jsx)("button",{onClick:()=>n(r.from,r.to),className:(0,X.P)("rounded-full px-2.5 py-1 text-[11.5px] font-medium ring-1 ring-inset",s?"bg-forest-700 text-ivory-50 ring-forest-700":"bg-ivory-50 text-ink-700 ring-ivory-300 hover:ring-forest-500/50"),children:e(r.key)},r.key)})}),(0,b.jsx)("div",{className:"grid grid-cols-2 gap-2",children:["from","to"].map(o=>(0,b.jsxs)("label",{className:"block",children:[(0,b.jsx)("span",{className:"mb-0.5 block text-[11.5px] text-ink-500",children:e(`common.${o}`)}),(0,b.jsx)("input",{type:"date",value:("from"===o?t:i)??"",max:s(r),onChange:e=>"from"===o?n(e.target.value||null,i):n(t,e.target.value||null),className:"num w-full rounded-md bg-ivory-50 px-2 py-1 text-[12px] ring-1 ring-inset ring-ivory-300 focus:ring-forest-500 focus:outline-none"})]},o))})]})}let u1={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};u1.node;let u2=(0,C.f)(u1),u3=["habitat","weather"],u4=["obs_historical","obs_recent","obs_density","toxic","trees_observed","journal"];function u6(){let e,t,i,n,r,s,{t:o}=(0,U.W)(),a=(e=eb(),t=(0,W.m)(e=>e.layers),i=(e,t,i=!1)=>i?{state:"ready"}:"ready"===e.status?{state:"ready",count:t}:"missing"===e.status?{state:"missing"}:"error"===e.status?{state:"error"}:{state:"loading"},n=e=>null==e?{state:"loading"}:e?{state:"ready"}:{state:"missing"},r=e.views,{obs_historical:i(s=e.obsState,r?r.historicalPrecise.length+r.historicalObscured.length:void 0),obs_recent:i(s,r?r.recentPrecise.length+r.recentObscured.length:void 0),obs_density:i(s,r?r.historicalPrecise.length+r.recentPrecise.length:void 0),toxic:i(s,r?r.toxicPrecise.length+r.toxicObscured.length:void 0),trees_observed:i(e.treesState,e_(e.treesState)?.length,!t.trees_observed.on),habitat:t.habitat.on?"none"===e.habitatMode?{state:"model",note:"none"}:"missing"===e.habitatState.status?{state:"model"}:"loading"===e.habitatState.status?{state:"loading"}:{state:"ready",count:e.habitatState.cells?.length}:{state:"ready"},weather:i(e.weatherState,e_(e.weatherState)?.points.length,!t.weather.on),veg:n(e.probes.veg),contours:n(e.probes.contours),terrain:t.terrain.on?"missing"===e.terrainMetaState.status?{state:"missing"}:"ready"===e.terrainMetaState.status?n(e.probes.terrainPng):{state:"loading"}:{state:"ready"},dem_hillshade:{state:"ready"},trails:n(e.probes.trails),boundaries:n(e.probes.boundaries),gps:{state:"ready"},journal:"unavailable"===e.journal.status?{state:"error"}:{state:"loading"===e.journal.status?"loading":"ready",count:e.journal.items.length},saved_routes:"unavailable"===e.routes.status?{state:"error"}:{state:"loading"===e.routes.status?"loading":"ready",count:e.routes.items.length}});return(0,b.jsx)("div",{className:"space-y-3",children:W.r.map(e=>(0,b.jsxs)("div",{children:[(0,b.jsxs)("div",{className:"mb-1 flex items-center gap-2",children:[(0,b.jsx)("span",{className:"eyebrow",children:o(`layers.group${e.id[0].toUpperCase()}${e.id.slice(1)}`)}),(0,b.jsx)("span",{className:"h-px flex-1 bg-ivory-300","aria-hidden":!0})]}),(0,b.jsx)("ul",{className:"space-y-px",children:e.layers.map(e=>(0,b.jsx)(u5,{id:e,avail:a[e]},e))})]},e.id))})}function u5({id:e,avail:t}){let{t:i,fmtNum:n}=(0,U.W)(),r=(0,W.m)(t=>t.layers[e]),s=(0,W.m)(e=>e.toggleLayer),o=(0,W.m)(e=>e.setOpacity),[a,l]=(0,P.useState)(!1),c="missing"===t.state||"error"===t.state;return(0,b.jsxs)("li",{className:(0,X.P)("rounded-lg transition-colors",r.on&&!c?"bg-ivory-50 ring-1 ring-inset ring-ivory-300":""),children:[(0,b.jsxs)("div",{className:"flex items-center gap-2 px-2 py-1.5",children:[(0,b.jsx)(X.z,{checked:r.on,onChange:t=>s(e,t),label:i(`layers.${e}`)}),(0,b.jsxs)("button",{onClick:()=>l(!a),className:"flex min-w-0 flex-1 items-center gap-1.5 text-left","aria-expanded":a,children:[(0,b.jsx)(u8,{id:e}),(0,b.jsxs)("span",{className:(0,X.P)("min-w-0 text-[12.5px] leading-tight font-medium",c?"text-ink-400":"text-ink-900"),children:[i(`layers.${e}`),u3.includes(e)&&(0,b.jsx)(X.K,{className:"ml-1 inline-flex scale-90 align-middle"})]})]}),(0,b.jsx)("span",{className:"num shrink-0 text-[11.5px] text-ink-400",children:"loading"===t.state&&r.on?(0,b.jsx)(X.E,{}):"missing"===t.state||"model"===t.state?"—":null!=t.count?n(t.count):""}),(0,b.jsx)("button",{onClick:()=>l(!a),"aria-label":i("common.legend"),className:"rounded p-0.5 text-ink-400 hover:text-ink-900",children:(0,b.jsx)(u2,{size:13,className:(0,X.P)("transition-transform",a&&"rotate-90")})})]}),(a||r.on&&"model"===t.state)&&(0,b.jsxs)("div",{className:"space-y-2 px-2 pt-0.5 pb-2.5 pl-[46px]",children:[c&&(0,b.jsx)(X.M,{compact:!0}),"model"===t.state&&"none"!==t.note&&(0,b.jsx)(X.M,{tone:"model",compact:!0}),!c&&"gps"!==e&&(0,b.jsxs)("label",{className:"flex items-center gap-2",children:[(0,b.jsx)("span",{className:"w-14 shrink-0 text-[11.5px] text-ink-500",children:i("common.opacity")}),(0,b.jsx)(X.k,{value:r.opacity,onChange:t=>o(e,t),label:`${i(`layers.${e}`)} ${i("common.opacity")}`})]}),(0,b.jsx)(u9,{id:e})]})]})}function u8({id:e}){if(u4.includes(e)&&"obs_density"!==e)return(0,b.jsx)("span",{className:"h-2.5 w-2.5 shrink-0 rounded-full ring-[1.5px] ring-ivory-50",style:{background:"toxic"===e?eL.P.toxic:"trees_observed"===e?"#163422":"journal"===e?"#fdf8e8":eL.P.chanterelle,boxShadow:"trees_observed"===e?"inset 0 0 0 1.5px #9ecd78":"journal"===e?"inset 0 0 0 2px #644126":void 0},"aria-hidden":!0});if("habitat"===e||"weather"===e||"obs_density"===e)return(0,b.jsx)("svg",{width:"11",height:"11",viewBox:"0 0 10 10",className:"shrink-0","aria-hidden":!0,children:(0,b.jsx)("path",{d:"M5 .5 9.3 3v4.5L5 9.5.7 7.5V3z",fill:"obs_density"===e?"#d68c2a":"weather"===e?"#60a4b0":"#41ab5d",stroke:"obs_density"===e?"#a26a0c":"weather"===e?"#2e7096":"#006837",strokeWidth:".9",strokeDasharray:"obs_density"===e?void 0:"1 1"})});let t={veg:"#4f7f3a",contours:"#8a5d36",terrain:"#7d7559",dem_hillshade:"#62665a",trails:"#c98a49",boundaries:eL.d.observation_only,gps:"#2f7fd1",saved_routes:"#ecba4c"};return(0,b.jsx)("span",{className:"h-2.5 w-2.5 shrink-0 rounded-[3px]",style:{background:t[e]??"#999"},"aria-hidden":!0})}let u7="text-[11.5px] leading-snug text-ink-500";function u9({id:e}){let{t,fmtDate:i,locale:n}=(0,U.W)(),r=eb(),s=(0,W.m)(),o=r.tbl;switch(e){case"obs_historical":return(0,b.jsxs)("div",{className:"space-y-1.5",children:[(0,b.jsx)("div",{className:"grid grid-cols-2 gap-x-2 gap-y-0.5",children:["chanterelle","bolete","other_edible","interesting","other"].map(e=>(0,b.jsxs)("span",{className:"flex items-center gap-1.5 text-[11.5px] text-ink-700",children:[(0,b.jsx)("span",{className:"h-2 w-2 rounded-full ring-1 ring-ivory-50",style:{background:eL.P[e]}}),t(`groups.${e}`)]},e))}),(0,b.jsx)("p",{className:u7,children:t("layers.historicalNote",{date:i(r.views?.recent.from)})}),(0,b.jsxs)("p",{className:u7,children:[(0,b.jsx)("span",{className:"mr-1 inline-block h-2.5 w-2.5 rounded-full border border-dashed border-modeled-500 bg-modeled-100/40 align-middle"}),t("layers.obscuredNote")]}),(0,b.jsx)("p",{className:u7,children:t("map.uncertaintyNote")}),(0,b.jsx)(X.G,{})]});case"obs_recent":{let e=r.views?.recent;return(0,b.jsxs)("div",{className:"space-y-1",children:[e&&(0,b.jsx)("p",{className:"text-[11.5px] font-medium text-ink-900",children:t("layers.recentWindow",{from:i(e.from),to:i(e.to)})}),(0,b.jsx)("p",{className:u7,children:t("layers.recentNote",{retrieved:o?i(o.generated_at):"—"})}),(0,b.jsx)(X.G,{})]})}case"obs_density":return(0,b.jsxs)("div",{className:"space-y-1",children:[(0,b.jsx)(ek,{ramp:eL.o,lo:"1",hi:"zh"===n?"多":"many",unit:t("common.records")}),(0,b.jsx)("p",{className:u7,children:t("layers.densityNote")})]});case"toxic":return(0,b.jsxs)("div",{className:"space-y-1",children:[(0,b.jsxs)("p",{className:u7,children:[(0,b.jsx)("span",{className:"mr-1 inline-block h-2.5 w-2.5 rounded-full border-[1.5px] border-toxic-600 bg-toxic-600/10 align-middle"}),t("layers.toxicNote")]}),(0,b.jsx)("p",{className:u7,children:t("map.toxicZoomCue",{z:W.b})})]});case"trees_observed":return(0,b.jsx)("p",{className:u7,children:t("layers.treesNote")});case"habitat":return(0,b.jsx)(pe,{});case"weather":{let e=e_(r.weatherState);return(0,b.jsxs)("div",{className:"space-y-1.5",children:[(0,b.jsx)(X.L,{label:t("layers.weatherMetric"),value:s.weatherMetric,onChange:s.setWeatherMetric,options:W.y.map(e=>({value:e,label:"soil"===e?"zh"===n?"土壤":"Soil":e.toUpperCase().replace("P","")+("zh"===n?"日":"d")}))}),(0,b.jsx)("div",{className:"text-[11.5px] font-medium text-ink-700",children:t(`weather.${s.weatherMetric}`)}),(0,b.jsx)(ek,{ramp:eL.Y,lo:"soil"===s.weatherMetric?"0.08":"0",hi:"soil"===s.weatherMetric?"0.45":`${ej[s.weatherMetric]}+`,unit:"soil"===s.weatherMetric?"m³/m³":"mm"}),(0,b.jsx)(eA,{w:e}),e&&(0,b.jsx)("p",{className:u7,children:t("layers.weatherNote",{source:(0,eT.f)(e),updated:i(e.updated_at,{month:"short",day:"numeric",hour:"numeric",minute:"2-digit"})})})]})}case"veg":return(0,b.jsxs)("div",{className:"space-y-1",children:[(0,b.jsx)("div",{className:"text-[11.5px] text-ink-500",children:t("layers.vegGroups")}),W.B.map(e=>(0,b.jsxs)("label",{className:"flex cursor-pointer items-center gap-2 text-[11.5px] text-ink-800",children:[(0,b.jsx)("input",{type:"checkbox",checked:s.vegGroups.includes(e),onChange:()=>s.toggleVegGroup(e),className:"accent-forest-700"}),(0,b.jsx)("span",{className:"h-2.5 w-3.5 rounded-[2px]",style:{background:eL.g[e]}}),t(`veg.${e}`)]},e))]});case"contours":return(0,b.jsx)("p",{className:u7,children:"zh"===n?"主曲线加粗并标注海拔（米）。":"Index contours bold and labeled (feet)."});case"terrain":{let e=e_(r.terrainMetaState),i=e?.legend?.[s.terrainMode];return(0,b.jsxs)("div",{className:"space-y-1.5",children:[(0,b.jsx)(X.L,{label:t("layers.terrainMode"),value:s.terrainMode,onChange:s.setTerrainMode,options:W.l.map(e=>({value:e,label:t(`terrain.${e}`)}))}),i&&(0,b.jsx)("dl",{className:"text-[11.5px] text-ink-500",children:Object.entries(i).slice(0,6).map(([e,t])=>(0,b.jsxs)("div",{className:"flex justify-between gap-2",children:[(0,b.jsx)("dt",{children:e}),(0,b.jsx)("dd",{className:"num truncate",children:"object"==typeof t?JSON.stringify(t):String(t)})]},e))}),(0,b.jsx)("p",{className:u7,children:"USGS 3DEP"})]})}case"dem_hillshade":return(0,b.jsx)("p",{className:u7,children:"Mapzen Terrain Tiles (Terrarium) · USGS 3DEP"});case"trails":return(0,b.jsxs)("div",{className:"space-y-0.5",children:[Object.keys(eL.t).map(e=>(0,b.jsxs)("div",{className:"flex items-center gap-2 text-[11.5px] text-ink-700",children:[(0,b.jsx)("svg",{width:"22",height:"6","aria-hidden":!0,className:"rounded-sm bg-forest-900 px-0.5",children:(0,b.jsx)("line",{x1:"1",y1:"3",x2:"21",y2:"3",stroke:"trail"===e||"footway"===e?"#f4e7c5":eL.t[e].color,strokeWidth:eL.t[e].width,strokeDasharray:"trail"===e||"footway"===e?"3 2":void 0})}),t(`trail.kinds.${e}`)]},e)),(0,b.jsx)("p",{className:u7,children:"zh"===n?"淡色：不允许步行或私有。":"Faded: no foot access / private."})]});case"boundaries":return(0,b.jsxs)("div",{className:"space-y-0.5",children:[G.X.map(e=>(0,b.jsxs)("div",{className:"flex items-center gap-2 text-[11.5px] text-ink-700",children:[(0,b.jsx)("span",{className:"h-2.5 w-3.5 rounded-[2px] border-2 bg-transparent",style:{borderColor:eL.d[e],borderStyle:"unknown"===e?"dashed":"solid"}}),t(`access.${e}`)]},e)),(0,b.jsx)("p",{className:u7,children:t("access.absenceNote")})]});case"gps":return(0,b.jsxs)("button",{onClick:()=>s.command_({type:"locate"}),className:"inline-flex items-center gap-1.5 rounded-md bg-forest-700 px-2.5 py-1 text-[11.5px] font-medium text-ivory-50 hover:bg-forest-600",children:[(0,b.jsx)(O,{size:12})," ",t("mobile.locate")]});case"journal":return(0,b.jsxs)("p",{className:u7,children:[r.journal.items.length?null:t("layers.nothingLocal")," ",(0,b.jsxs)(eP.default,{className:"font-medium text-forest-700 underline underline-offset-2",href:"/journal/",children:[t("nav.journal")," →"]})]});case"saved_routes":return(0,b.jsxs)("p",{className:u7,children:[r.routes.items.length?null:t("layers.nothingLocal")," ",(0,b.jsxs)(eP.default,{className:"font-medium text-forest-700 underline underline-offset-2",href:"/routes/",children:[t("nav.routes")," →"]})]})}}function pe(){let{t:e,locale:t}=(0,U.W)(),i=eb(),n=(0,W.m)(e=>e.habitatSpecies),r=(0,W.m)(e=>e.species),s=(0,W.m)(e=>e.habitatScore),o=(0,W.m)(e=>e.setHabitat),{options:a}=uK(),l="composite"===i.habitatMode?W.q:i.habitatTargets[0]??"",c=i.habitatState.parts.filter(e=>"missing"===e.state.status).map(e=>a.find(t=>t.slug===e.slug)?.sci??e.slug),d=i.habitatState.parts.find(e=>"ready"===e.state.status),h=d&&"ready"===d.state.status?d.state.data.file:null;return(0,b.jsxs)("div",{className:"space-y-1.5",children:[(0,b.jsxs)("label",{className:"block",children:[(0,b.jsx)("span",{className:"mb-0.5 block text-[11.5px] text-ink-500",children:e("layers.habitatSpecies")}),(0,b.jsxs)("select",{value:l,onChange:e=>o(e.target.value||null),className:"w-full rounded-md bg-ivory-50 px-1.5 py-1.5 text-[12.5px] ring-1 ring-inset ring-ivory-300 focus:outline-none",children:[(0,b.jsx)("option",{value:"",children:"—"}),r.length>1&&(0,b.jsx)("option",{value:W.q,children:e("map.habitatComposite")}),a.filter(e=>"toxic"!==e.group).map(e=>(0,b.jsx)("option",{value:e.slug,children:e.sci},e.slug))]})]}),"none"===i.habitatMode&&(0,b.jsx)("p",{className:"rounded-md bg-ivory-200/70 px-2 py-1.5 text-[11.5px] leading-snug text-ink-700",children:e("map.habitatNone")}),"composite"===i.habitatMode&&(0,b.jsx)("p",{className:u7,children:e("map.habitatCompositeNote",{n:i.habitatTargets.length})}),c.length>0&&"missing"!==i.habitatState.status&&(0,b.jsx)("p",{className:u7,children:e("map.habitatMissingSome",{list:c.join(", ")})}),(0,b.jsx)(X.L,{label:e("layers.habitatScore"),value:s,onChange:e=>o(n,e),options:G.m.map(t=>({value:t,label:e(`scores.${t}`).split(" ")[0]}))}),(0,b.jsx)(ek,{ramp:eL.n[s],lo:"0.15",hi:"1.00",unit:e("map.relativeIndex")}),(0,b.jsxs)("p",{className:u7,children:[e("map.hiddenBelow",{v:"0.15"})," · ",e("layers.habitatNote")]}),(0,b.jsxs)("p",{className:u7,children:[(0,b.jsx)(X.K,{className:"mr-1 inline-flex scale-90 align-middle"}),e("map.modeledMarker")]}),h&&(0,b.jsxs)("p",{className:u7,children:[e("scores.model"),": ",(0,b.jsx)("span",{className:"num",children:h.model}),h.weather_as_of?` \xb7 ${"zh"===t?"天气截至":"weather as of"} ${h.weather_as_of}`:""]})]})}let pt={name:"mountain",size:24,node:[["path",{d:"m8 3 4 8 5-5 5 15H2L8 3z",key:"otkl63"}]]};pt.node;let pi=(0,C.f)(pt);function pn({compact:e=!1}){let{t}=(0,U.W)(),i=(0,W.m)(e=>e.basemap),n=(0,W.m)(e=>e.setBasemap),r=(0,W.m)(e=>e.terrain3d),s=(0,W.m)(e=>e.setTerrain3d),o=(0,W.m)(e=>e.basemapEffective),[a,l]=(0,P.useState)(!1),c=null!=o&&o!==i,d=c?"offline"===o?null:o:i,h=lH.Q[d??"topo"],u=c?`${"offline"===o?t("common.offline"):t(`basemap.${o}`)} ${t("map.basemapOfflineLabel")}`:t(`basemap.${i}`);return(0,b.jsxs)("div",{className:"pointer-events-auto flex items-end gap-2",children:[(0,b.jsxs)("div",{className:"relative",children:[(0,b.jsxs)("button",{onClick:()=>l(!a),"aria-expanded":a,"aria-label":t("basemap.title"),className:"group flex items-center gap-2 rounded-xl bg-ivory-50/95 p-1 pr-3 shadow-[var(--shadow-float)] ring-1 ring-ivory-300 backdrop-blur hover:ring-forest-500/50",children:[(0,b.jsx)("span",{className:"h-9 w-9 rounded-lg ring-1 ring-black/10",style:{background:h.swatch},"aria-hidden":!0}),!e&&(0,b.jsxs)("span",{className:"text-left leading-tight",children:[(0,b.jsx)("span",{className:"eyebrow block !text-[11.5px]",children:t("basemap.title")}),(0,b.jsx)("span",{className:"text-[12.5px] font-semibold text-ink-900",children:u})]}),e&&(0,b.jsx)(k,{size:15,className:"text-ink-700"})]}),a&&(0,b.jsxs)("div",{className:"absolute bottom-full left-0 mb-2 w-[264px] rounded-xl bg-ivory-50 p-2 shadow-[var(--shadow-float)] ring-1 ring-ivory-300",children:[c&&(0,b.jsx)("p",{className:"mb-2 rounded-md bg-chanterelle-100 px-2 py-1.5 text-[11.5px] leading-snug text-chanterelle-700",children:t("map.basemapOfflineNote")}),(0,b.jsx)("div",{className:"grid grid-cols-3 gap-1.5",children:W.I.map(e=>(0,b.jsxs)("button",{onClick:()=>{n(e),l(!1)},className:(0,X.P)("rounded-lg p-1 text-center ring-1 ring-inset transition",i===e?"bg-forest-700/10 ring-forest-600":"ring-transparent hover:ring-ivory-400"),"aria-pressed":i===e,children:[(0,b.jsx)("span",{className:"block h-11 rounded-md ring-1 ring-black/10",style:{background:lH.Q[e].swatch}}),(0,b.jsx)("span",{className:"mt-1 block truncate text-[11.5px] font-medium text-ink-800",children:t(`basemap.${e}`)})]},e))})]})]}),(0,b.jsxs)("button",{onClick:()=>s(!r),"aria-pressed":r,title:t("basemap.terrain3d"),className:(0,X.P)("flex h-11 items-center gap-1.5 rounded-xl px-3 text-[12px] font-semibold shadow-[var(--shadow-float)] ring-1 backdrop-blur",r?"bg-forest-800 text-chanterelle-200 ring-forest-600":"bg-ivory-50/95 text-ink-800 ring-ivory-300 hover:ring-forest-500/50"),children:[(0,b.jsx)(pi,{size:15,"aria-hidden":!0}),"3D"]})]})}function pr(){let{t:e}=(0,U.W)(),t=(0,W.m)(e=>e.basemap),i=(0,W.m)(e=>e.setBasemap),n=(0,W.m)(e=>e.terrain3d),r=(0,W.m)(e=>e.setTerrain3d),s=(0,W.m)(e=>e.basemapEffective);return(0,b.jsxs)("div",{children:[null!=s&&s!==t&&(0,b.jsx)("p",{className:"mb-2 rounded-md bg-chanterelle-100 px-2 py-1.5 text-[11.5px] leading-snug text-chanterelle-700",children:e("map.basemapOfflineNote")}),(0,b.jsxs)("div",{className:"flex gap-2 overflow-x-auto pb-1 scroll-quiet",children:[W.I.map(n=>(0,b.jsxs)("button",{onClick:()=>i(n),"aria-pressed":t===n,className:(0,X.P)("w-[76px] shrink-0 rounded-xl p-1 text-center ring-1 ring-inset",t===n?"bg-forest-700/10 ring-2 ring-forest-600":"ring-ivory-300"),children:[(0,b.jsx)("span",{className:"block h-12 rounded-lg ring-1 ring-black/10",style:{background:lH.Q[n].swatch}}),(0,b.jsx)("span",{className:"mt-1 block truncate text-[11.5px] font-medium text-ink-800",children:e(`basemap.${n}`)})]},n)),(0,b.jsxs)("button",{onClick:()=>r(!n),"aria-pressed":n,className:(0,X.P)("w-[76px] shrink-0 rounded-xl p-1 text-center ring-1 ring-inset",n?"bg-forest-700/10 ring-2 ring-forest-600":"ring-ivory-300"),children:[(0,b.jsx)("span",{className:(0,X.P)("flex h-12 items-center justify-center rounded-lg",n?"bg-forest-800 text-chanterelle-200":"bg-ivory-200 text-ink-700"),children:(0,b.jsx)(pi,{size:20,"aria-hidden":!0})}),(0,b.jsx)("span",{className:"mt-1 block truncate text-[11.5px] font-medium text-ink-800",children:e("mobile.terrain3d")})]})]})]})}var ps=e.i(15347);let po={name:"chevron-up",size:24,node:[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]};po.node;let pa=(0,C.f)(po),pl=(e,t)=>`${e}-${String(t+1).padStart(2,"0")}`;function pc({tbl:e,idx:t,height:i=92}){let{t:n,locale:r}=(0,U.W)(),s=(0,W.m)(e=>e.dateFrom),o=(0,W.m)(e=>e.dateTo),a=(0,W.m)(e=>e.setDateRange),[l,c]=function(){let e=(0,P.useRef)(null),[t,i]=(0,P.useState)(600);return(0,P.useEffect)(()=>{if(!e.current)return;let t=new ResizeObserver(([e])=>i(Math.max(200,e.contentRect.width)));return t.observe(e.current),()=>t.disconnect()},[]),[e,t]}(),d=(0,P.useMemo)(()=>(0,ef.t)(e,t),[e,t]),h=(0,P.useMemo)(()=>{if(!d.byMonth.size)return[];let e=[...d.byMonth.keys()].sort(),t=s&&s<"2000-01"?s.slice(0,7):"2000-01",[i,n]=(e[0]<t?t:e[0]).split("-").map(Number),r=new Date,o=r.getUTCFullYear(),a=r.getUTCMonth()+1,l=[];for(let e=i,t=n;e<o||e===o&&t<=a;12===t?(e++,t=1):t++){let i=pl(e,t-1);l.push({key:i,y:e,m:t-1,n:d.byMonth.get(i)??0})}return l},[d,s]),u=(0,P.useMemo)(()=>{if(!h.length)return 0;let e=0;for(let[t,i]of d.byMonth)t<h[0].key&&(e+=i);return e},[d,h]),[p,f]=(0,P.useState)(null);if(!h.length)return(0,b.jsx)("div",{ref:l,className:"flex h-[92px] items-center justify-center text-xs text-ink-400",children:n("timeline.empty")});let g=(c-28-4)/h.length,m=Math.max(...h.map(e=>e.n),1),v=s?.slice(0,7),_=o?.slice(0,7),y=p?Math.min(p.a,p.b):-1,x=p?Math.max(p.a,p.b):-1,w=(e,t)=>{let i=t.getBoundingClientRect();return Math.max(0,Math.min(h.length-1,Math.floor((e-i.left-28)/g)))},C=h.filter(e=>0===e.m),S=Math.ceil(C.length/Math.max(1,Math.floor(c/46)));return(0,b.jsxs)("div",{ref:l,className:"relative w-full select-none",children:[(0,b.jsxs)("svg",{width:c,height:i,role:"img","aria-label":n("timeline.observedByMonth"),className:"cursor-crosshair touch-none",onPointerDown:e=>{e.target.setPointerCapture?.(e.pointerId);let t=w(e.clientX,e.currentTarget);f({a:t,b:t})},onPointerMove:e=>p&&f({...p,b:w(e.clientX,e.currentTarget)}),onPointerUp:()=>{if(!p)return;let e=h[Math.min(p.a,p.b)],t=h[Math.max(p.a,p.b)],i=new Date(Date.UTC(t.y,t.m+1,0)).toISOString().slice(0,10);a(`${e.key}-01`,i),f(null)},onDoubleClick:()=>a(null,null),children:[(0,b.jsx)("line",{x1:28,x2:c-4,y1:i-16,y2:i-16,stroke:"#cfc2a2"}),(0,b.jsx)("text",{x:24,y:14,textAnchor:"end",className:"num",fontSize:"11",fill:"#808476",children:m}),h.map((e,t)=>{let n,r=(i-16-6)*Math.sqrt(e.n/m),s=p?t>=y&&t<=x:(n=e.key,(!v||n>=v)&&(!_||n<=_)),o=e.m>=9||e.m<=1;return(0,b.jsx)("rect",{x:28+t*g+.5*(g>3),y:i-16-r,width:Math.max(.6,g-(g>3)),height:r,rx:+(g>4),fill:s?o?"#c48414":"#5b783a":"#d9cfb6",opacity:+!!e.n,children:(0,b.jsx)("title",{children:`${e.key}: ${e.n}`})},e.key)}),C.map((e,t)=>t%S==0?(0,b.jsxs)("g",{children:[(0,b.jsx)("line",{x1:28+h.indexOf(e)*g,x2:28+h.indexOf(e)*g,y1:i-16,y2:i-16+3,stroke:"#a3a698"}),(0,b.jsx)("text",{x:28+h.indexOf(e)*g+2,y:i-3,fontSize:"11",className:"num",fill:"#62665a",children:e.y})]},e.key):null),p&&(0,b.jsx)("rect",{x:28+y*g,y:6,width:(x-y+1)*g,height:i-16-6,fill:"#ecba4c",opacity:.16,stroke:"#c48414",strokeDasharray:"3 2"})]}),u>0&&(0,b.jsxs)("div",{className:"num pointer-events-none absolute top-0 left-8 text-[11.5px] text-ink-400",children:["+",u," ","zh"===r?`条 ${h[0].y} 年前记录`:`records before ${h[0].y}`]}),(0,b.jsxs)("div",{className:"pointer-events-none absolute top-0 right-1 text-[11.5px] text-ink-400",children:[n("timeline.brushHint"),"zh"===r?"（双击清除）":" · double-click to clear"]})]})}function pd({calendar:e,literature:t,height:i=92}){let{t:n,locale:r}=(0,U.W)(),s=Math.max(...e,1),o="JFMAMJJASOND".split(""),a=["1","2","3","4","5","6","7","8","9","10","11","12"],l=t&&12===t.length?t:null,c=new Date().getUTCMonth();return(0,b.jsxs)("svg",{width:"100%",viewBox:`0 0 240 ${i}`,role:"img","aria-label":n("timeline.seasonality"),preserveAspectRatio:"none",style:{height:i},children:[e.map((e,t)=>{let n=(i-16-8)*e/s;return(0,b.jsxs)("g",{children:[(0,b.jsx)("rect",{x:6+19*t+1.5,y:i-16-n,width:16,height:n,rx:1.5,fill:t===c?"#c48414":"#8c5d36",opacity:t===c?1:.75,children:(0,b.jsx)("title",{children:`${t+1}: ${e}`})}),(0,b.jsx)("text",{x:6+19*t+9.5,y:i-4,textAnchor:"middle",fontSize:"11",fill:t===c?"#a26a0c":"#808476",fontWeight:t===c?700:400,children:"zh"===r?a[t]:o[t]})]},t)}),l&&(0,b.jsx)("polyline",{points:l.map((e,t)=>`${6+19*t+9.5},${i-16-(i-16-8)*Math.max(0,Math.min(1,e))}`).join(" "),fill:"none",stroke:"#21432f",strokeWidth:"1.6",strokeDasharray:"3 2",strokeLinejoin:"round"})]})}function ph(){let{t:e,fmtNum:t,fmtDate:i}=(0,U.W)(),n=(0,W.m)(e=>e.bottomOpen),r=(0,W.m)(e=>e.setBottomOpen),s=(0,W.m)(e=>e.species),o=(0,W.m)(e=>e.dateFrom),a=(0,W.m)(e=>e.dateTo),{tbl:l,views:c,obsState:d,speciesState:h}=eb(),u=e_(h),p=1===s.length?u?.bySlug.get(s[0]):null,f=(0,P.useMemo)(()=>l&&c?(0,ef.t)(l,c.main).calendar:null,[l,c]),g=c?c.main.length:0;return(0,b.jsxs)("div",{className:(0,X.P)("paper pointer-events-auto rounded-t-2xl ring-1 ring-ivory-300 transition-[height]",n?"h-[164px]":"h-10"),children:[(0,b.jsxs)("div",{className:"flex h-10 items-center gap-3 px-4",children:[(0,b.jsxs)("button",{onClick:()=>r(!n),className:"flex items-center gap-2","aria-expanded":n,children:[n?(0,b.jsx)(ps.f,{size:14}):(0,b.jsx)(pa,{size:14}),(0,b.jsx)("span",{className:"font-display text-[14px] font-medium text-forest-900",children:e("timeline.title")})]}),(0,b.jsx)(X.G,{}),(0,b.jsxs)("span",{className:"num text-[11.5px] text-ink-500",children:[t(g)," ",e("common.records"),(o||a)&&` \xb7 ${o?i(o):"…"} – ${a?i(a):"…"}`]}),(o||a)&&(0,b.jsx)("button",{onClick:()=>W.m.getState().setDateRange(null,null),className:"text-[11.5px] font-medium text-forest-700 underline underline-offset-2",children:e("common.clear")}),(0,b.jsx)("span",{className:"ml-auto hidden text-[11.5px] text-ink-400 md:inline",children:p&&(0,b.jsx)(X.u,{name:p.scientific_name})})]}),n&&(0,b.jsxs)("div",{className:"grid h-[124px] grid-cols-[1fr_250px] gap-4 px-4 pb-3",children:[(0,b.jsx)("div",{className:"min-w-0",children:"ready"===d.status&&l&&c?(0,b.jsx)(pc,{tbl:l,idx:c.allDates,height:112}):"loading"===d.status?(0,b.jsx)("div",{className:"h-full animate-pulse rounded-md bg-ivory-200"}):(0,b.jsx)(X.M,{compact:!0})}),(0,b.jsxs)("div",{className:"border-l border-ivory-300 pl-4",children:[(0,b.jsxs)("div",{className:"flex items-baseline justify-between",children:[(0,b.jsx)("span",{className:"eyebrow",children:e("timeline.seasonality")}),p?.season?.months&&(0,b.jsxs)("span",{className:"flex items-center gap-1 text-[11.5px] text-ink-500",children:[(0,b.jsx)("svg",{width:"14",height:"4",children:(0,b.jsx)("line",{x1:"0",y1:"2",x2:"14",y2:"2",stroke:"#21432f",strokeWidth:"1.6",strokeDasharray:"3 2"})}),e("timeline.literature")]})]}),f?(0,b.jsx)(pd,{calendar:f,literature:p?.season?.months,height:96}):(0,b.jsx)("div",{className:"h-[96px]"})]})]})]})}let pu={name:"eye",size:24,node:[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]};pu.node;let pp=(0,C.f)(pu);function pf({className:e}){let{t,pick:i,locale:n}=(0,U.W)(),r=(0,W.m)(e=>e.region),s=(0,W.m)(e=>e.view),o=V.REGION_BY_ID[r],[a,l]=s?[s.lng,s.lat]:o.center,c=(0,eI.t)(r,a,l);if("ready"!==c.status)return null;let d=null;return("observation_only"===c.access?d=t("map.obsOnlyUnit",{unit:c.unit?i(c.unit.name):c.feature?.properties.name??""}):"observation_only"!==o.default_mode||"unknown"!==c.access&&c.feature||(d=t("map.obsOnlyRegion")),d)?(0,b.jsxs)("div",{role:"status",className:(0,X.P)("pointer-events-auto inline-flex max-w-full items-start gap-1.5 rounded-2xl px-3 py-1.5 text-[12px] leading-snug font-semibold shadow-[var(--shadow-float)] ring-1",e),style:{background:"#1d2747ee",color:"#e4e9ff",borderColor:eL.d.observation_only},children:[(0,b.jsx)(pp,{size:13,className:"mt-0.5 shrink-0",style:{color:eL.d.observation_only},"aria-hidden":!0}),(0,b.jsxs)("span",{children:[d," ",(0,b.jsxs)("span",{className:"font-normal whitespace-nowrap opacity-75",children:["· ","zh"===n?"Observation only":"仅限观察"]})]})]}):null}function pg({className:e}){let{t}=(0,U.W)(),i=(0,W.m)(e=>e.layers.toxic.on),n=(0,W.m)(e=>e.view),{tbl:r,views:s}=eb(),o=(0,P.useMemo)(()=>{let e=(0,Y.X)();if(!r||!s||!e||!n)return 0;let t=e.getBounds(),i=0;for(let e of s.toxicPrecise)t.contains([r.lng[e],r.lat[e]])&&i++;return i},[r,s,n]);if(!i||!o||!n)return null;let a=n.zoom<W.b;return(0,b.jsxs)("div",{className:(0,X.P)("pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-ivory-50/95 px-3 py-1.5 text-[12px] font-medium text-toxic-700 shadow-[var(--shadow-float)] ring-1 ring-toxic-500/40",e),role:"status",children:[(0,b.jsx)("span",{className:"inline-block h-2.5 w-2.5 rounded-full border-[1.5px] border-toxic-600","aria-hidden":!0}),a?t("map.toxicZoomCue",{z:W.b}):o>120?t("map.lookalikesSampled",{n:o,k:120}):t("map.lookalikesNearby",{n:o}),a&&(0,b.jsx)("button",{"aria-label":t("map.toxicZoomCue",{z:W.b}),className:"-my-1.5 -mr-2 ml-1 flex h-11 min-w-11 items-center justify-center rounded-full bg-toxic-600 px-3 text-[15px] font-semibold text-ivory-50",onClick:()=>{let e=(0,Y.X)();e&&e.easeTo({zoom:W.b+.2,duration:600})},children:"+"})]})}function pm({swatch:e,label:t}){return(0,b.jsxs)("div",{className:"flex items-center gap-2 text-[12px] leading-tight text-ink-800",children:[(0,b.jsx)("span",{className:"flex w-5 shrink-0 justify-center",children:e}),(0,b.jsx)("span",{className:"min-w-0",children:t})]})}function pv({children:e,modeled:t}){return(0,b.jsxs)("div",{className:"mb-1 flex items-center gap-1.5",children:[(0,b.jsx)("span",{className:"text-[11.5px] font-semibold tracking-[0.06em] text-ink-600 uppercase",children:e}),t&&(0,b.jsx)(X.K,{className:"scale-90"})]})}function p_({defaultOpen:e=!0,className:t,onClose:i}){let{t:n,locale:r}=(0,U.W)(),[s,o]=(0,P.useState)(e),a=(0,W.m)(),l=eb(),c=a.layers,d=(0,P.useMemo)(()=>{let e=new Set;if(l.tbl&&l.views)for(let t of l.views.main)e.add(l.tbl.taxa[l.tbl.t[t]]?.group??"other");return["chanterelle","bolete","other_edible","interesting","other"].filter(t=>e.has(t))},[l.tbl,l.views]),h=c.obs_historical.on||c.obs_recent.on,u=e_(l.weatherState),p=[];return((h||c.toxic.on)&&p.push((0,b.jsxs)("div",{children:[(0,b.jsx)(pv,{children:n("layers.groupObserved")}),(0,b.jsxs)("div",{className:"space-y-1",children:[h&&d.map(e=>(0,b.jsx)(pm,{swatch:((e,t="#fdf8e8")=>(0,b.jsx)("span",{className:"inline-block h-2.5 w-2.5 rounded-full",style:{background:e,boxShadow:`0 0 0 1.5px ${t}`}}))(eL.P[e]),label:n(`groups.${e}`)},e)),c.obs_recent.on&&(0,b.jsx)(pm,{swatch:(0,b.jsx)("span",{className:"inline-block h-3.5 w-3.5 rounded-full border border-chanterelle-600 bg-chanterelle-400/30"}),label:n("layers.obs_recent")}),h&&(0,b.jsx)(pm,{swatch:(0,b.jsx)("span",{className:"inline-block h-3.5 w-3.5 rounded-full border border-dashed border-modeled-500 bg-modeled-100/40"}),label:n("detail.obscured")}),c.toxic.on&&(0,b.jsx)(pm,{swatch:(0,b.jsx)("span",{className:"inline-block h-2.5 w-2.5 rounded-full border-[1.5px] border-toxic-600"}),label:(0,b.jsxs)(b.Fragment,{children:[n("groups.toxic")," ",(0,b.jsxs)("span",{className:"text-ink-500",children:["(z ≥ ",W.b,")"]})]})})]})]},"obs")),c.obs_density.on&&p.push((0,b.jsxs)("div",{children:[(0,b.jsx)(pv,{children:n("layers.obs_density")}),(0,b.jsx)(ek,{ramp:eL.o,lo:"1",hi:"zh"===r?"多":"many",unit:n("common.records")})]},"density")),c.habitat.on&&p.push((0,b.jsxs)("div",{children:[(0,b.jsx)(pv,{modeled:!0,children:n(`scores.${a.habitatScore}`)}),"none"===l.habitatMode?(0,b.jsx)("p",{className:"text-[11.5px] leading-snug text-ink-600",children:n("map.habitatNone")}):"missing"===l.habitatState.status?(0,b.jsx)("p",{className:"text-[11.5px] leading-snug text-ink-600",children:n("common.modelPending")}):(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(ek,{ramp:eL.n[a.habitatScore],lo:"0.15",hi:"1.00",unit:n("map.relativeIndex")}),"composite"===l.habitatMode&&(0,b.jsx)("p",{className:"mt-0.5 text-[11.5px] text-ink-500",children:n("map.habitatComposite")})]})]},"habitat")),c.weather.on&&p.push((0,b.jsxs)("div",{children:[(0,b.jsx)(pv,{modeled:!0,children:n(`weather.${a.weatherMetric}`)}),(0,b.jsx)(ek,{ramp:eL.Y,lo:"soil"===a.weatherMetric?"0.08":"0",hi:"soil"===a.weatherMetric?"0.45":`${ej[a.weatherMetric]}+`,unit:"soil"===a.weatherMetric?"m³/m³":"mm"}),(0,b.jsx)(eA,{w:u})]},"weather")),c.veg.on&&l.avail.veg&&p.push((0,b.jsxs)("div",{children:[(0,b.jsx)(pv,{children:n("layers.veg")}),(0,b.jsx)("div",{className:"space-y-1",children:a.vegGroups.map(e=>(0,b.jsx)(pm,{swatch:(0,b.jsx)("span",{className:"inline-block h-2.5 w-4 rounded-[2px]",style:{background:eL.g[e]}}),label:n(`veg.${e}`)},e))})]},"veg")),c.boundaries.on&&l.avail.boundaries&&p.push((0,b.jsxs)("div",{children:[(0,b.jsx)(pv,{children:n("layers.boundaries")}),(0,b.jsx)("div",{className:"space-y-1",children:G.X.map(e=>(0,b.jsx)(pm,{swatch:(0,b.jsx)("span",{className:"inline-block h-2.5 w-4 rounded-[2px] border-2",style:{borderColor:eL.d[e],borderStyle:"unknown"===e?"dashed":"solid"}}),label:n(`access.${e}`)},e))})]},"boundaries")),c.trails.on&&l.avail.trails&&p.push((0,b.jsxs)("div",{children:[(0,b.jsx)(pv,{children:n("layers.trails")}),(0,b.jsx)("div",{className:"space-y-1",children:["trail","fire_road","forest_road"].map(e=>(0,b.jsx)(pm,{swatch:(0,b.jsx)("svg",{width:"20",height:"8",className:"rounded-sm bg-forest-900","aria-hidden":!0,children:(0,b.jsx)("line",{x1:"2",y1:"4",x2:"18",y2:"4",stroke:"trail"===e?"#f4e7c5":eL.t[e].color,strokeWidth:eL.t[e].width+.4,strokeDasharray:"trail"===e?"3 2":void 0})}),label:n(`trail.kinds.${e}`)},e))})]},"trails")),c.contours.on&&l.avail.contours&&p.push((0,b.jsxs)("div",{children:[(0,b.jsx)(pv,{children:n("layers.contours")}),(0,b.jsx)(pm,{swatch:(0,b.jsx)("span",{className:"inline-block h-0.5 w-4 bg-porcini-500"}),label:"zh"===r?"海拔（米）":"Elevation (ft)"})]},"contours")),p.length||i)?i?(0,b.jsxs)("div",{className:(0,X.P)("pointer-events-auto overflow-hidden rounded-xl bg-ivory-50/97 shadow-[var(--shadow-float)] ring-1 ring-ivory-300 backdrop-blur",t),role:"dialog","aria-label":n("map.legend"),children:[(0,b.jsxs)("div",{className:"flex min-h-11 items-center gap-2 pl-3",children:[(0,b.jsx)(j,{size:14,className:"text-forest-700","aria-hidden":!0}),(0,b.jsx)("span",{className:"flex-1 text-[12.5px] font-semibold text-forest-900",children:n("map.legend")}),(0,b.jsx)("button",{onClick:i,"aria-label":n("common.close"),className:"flex h-11 w-11 items-center justify-center text-ink-600",children:(0,b.jsx)(F.X,{size:16})})]}),(0,b.jsx)("div",{className:"max-h-[48vh] space-y-3 overflow-y-auto border-t border-ivory-300 px-3 pt-2 pb-3 scroll-quiet",children:p.length?p:(0,b.jsx)("p",{className:"text-[12px] text-ink-500",children:n("common.none")})})]}):(0,b.jsxs)("div",{className:(0,X.P)("pointer-events-auto w-[230px] overflow-hidden rounded-xl bg-ivory-50/95 shadow-[var(--shadow-float)] ring-1 ring-ivory-300 backdrop-blur",t),children:[(0,b.jsxs)("button",{onClick:()=>o(!s),"aria-expanded":s,className:"flex min-h-11 w-full items-center gap-2 px-3 text-left",children:[(0,b.jsx)(j,{size:14,className:"text-forest-700","aria-hidden":!0}),(0,b.jsx)("span",{className:"flex-1 text-[12.5px] font-semibold text-forest-900",children:n("map.legend")}),s?(0,b.jsx)(pa,{size:14}):(0,b.jsx)(ps.f,{size:14})]}),s&&(0,b.jsx)("div",{className:"max-h-[46vh] space-y-3 overflow-y-auto border-t border-ivory-300 px-3 pt-2 pb-3 scroll-quiet",children:p})]}):null}function py(){let e=function(){let e="(min-width: 1024px)",[t,i]=(0,P.useState)(()=>window.matchMedia(e).matches);return(0,P.useEffect)(()=>{let t=window.matchMedia(e),n=()=>i(t.matches);return t.addEventListener("change",n),()=>t.removeEventListener("change",n)},[]),t}(),[t,i]=(0,P.useState)(null);return(0,P.useEffect)(()=>{if(!t)return;let e=setTimeout(()=>i(null),5e3);return()=>clearTimeout(e)},[t]),(0,b.jsxs)("div",{className:"absolute inset-0 flex",children:[e&&(0,b.jsx)(pb,{}),(0,b.jsxs)("div",{className:"relative min-w-0 flex-1 bg-forest-950",children:[(0,b.jsx)(uH,{onError:i}),(0,b.jsx)(pw,{}),t&&(0,b.jsx)("div",{className:"pointer-events-none absolute top-14 left-1/2 z-20 -translate-x-1/2 rounded-full bg-forest-950/85 px-3 py-1.5 text-[12px] text-ivory-100 shadow",children:t}),e?(0,b.jsx)(pP,{}):(0,b.jsx)(pS,{})]})]})}function px({title:e,icon:t,children:i,right:n}){return(0,b.jsxs)("section",{className:"border-b border-ivory-300/80 px-4 py-3.5",children:[(0,b.jsxs)("div",{className:"mb-2 flex items-center gap-1.5",children:[t,(0,b.jsx)("h2",{className:"font-display text-[15px] font-medium tracking-tight text-forest-900",children:e}),(0,b.jsx)("span",{className:"ml-auto",children:n})]}),i]})}function pb(){let{t:e,locale:t}=(0,U.W)(),i=(0,W.m)(e=>e.region),n=V.REGION_BY_ID[i];return(0,b.jsxs)("aside",{className:"topo-veil relative z-10 flex w-[328px] shrink-0 flex-col border-r border-ivory-300 bg-ivory-100","aria-label":e("filters.title"),children:[(0,b.jsxs)("div",{className:"min-h-0 flex-1 overflow-y-auto scroll-quiet",children:[(0,b.jsxs)(px,{title:e("region.label"),icon:(0,b.jsx)(R,{size:14,className:"text-forest-600"}),children:[(0,b.jsx)(uX,{}),(0,b.jsxs)("p",{className:"mt-2 text-[11.5px] leading-snug text-ink-500",children:[n.focus_units.slice(0,4).join(" · "),n.focus_units.length>4?" …":""]}),"observation_only"===n.default_mode&&(0,b.jsx)("p",{className:"mt-1.5 rounded-md bg-ivory-200/80 px-2 py-1 text-[11.5px] text-ink-700",children:"zh"===t?"该区域默认：仅限观察。":"Default for this region: observation only."})]}),(0,b.jsx)(px,{title:e("filters.species"),icon:(0,b.jsx)(D,{size:14,className:"text-forest-600"}),children:(0,b.jsx)(uJ,{})}),(0,b.jsx)(px,{title:e("filters.dateRange"),icon:(0,b.jsx)(E,{size:14,className:"text-forest-600"}),children:(0,b.jsx)(u0,{})}),(0,b.jsx)(px,{title:e("layers.title"),icon:(0,b.jsx)(k,{size:14,className:"text-forest-600"}),children:(0,b.jsx)(u6,{})})]}),(0,b.jsxs)("div",{className:"border-t border-ivory-300 bg-ivory-200/60 px-4 py-2 text-[11.5px] leading-snug text-ink-600",children:[(0,b.jsx)(B.f,{size:10,className:"mr-1 inline -translate-y-px text-toxic-600"}),e("app.poison")]})]})}function pw(){let{t:e}=(0,U.W)(),{obsState:t,tbl:i}=eb();return"missing"===t.status||"error"===t.status?(0,b.jsx)("div",{className:"pointer-events-none absolute top-3 left-1/2 z-10 w-[min(420px,90%)] -translate-x-1/2",children:(0,b.jsx)("div",{className:"pointer-events-auto shadow-[var(--shadow-float)]",children:(0,b.jsx)(X.M,{label:`${e("layers.obs_historical")} — ${e("common.unavailable")}`,hint:e("common.unavailableHint"),tone:"error"===t.status?"error":"missing"})})}):i?.note?(0,b.jsx)("div",{className:"pointer-events-none absolute top-3 left-1/2 z-10 -translate-x-1/2 rounded-full bg-ivory-50/95 px-3 py-1 text-[11.5px] text-ink-700 shadow",children:i.note}):null}function pP(){let e=(0,W.m)(e=>e.selection);return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)("div",{className:"pointer-events-none absolute top-3 left-3 z-10 flex max-w-[calc(100%-440px)] flex-col items-start gap-2",children:[(0,b.jsx)(Z.SafetyNote,{variant:"chip"}),(0,b.jsx)(pf,{}),(0,b.jsx)(pg,{}),(0,b.jsx)(p_,{})]}),(0,b.jsx)("div",{className:(0,X.P)("pointer-events-none absolute top-3 right-14 z-10 flex flex-col","bottom-[176px]"),children:e&&(0,b.jsx)(eW,{})}),(0,b.jsx)("div",{className:"pointer-events-none absolute right-3 bottom-[176px] left-3 z-10 flex items-end justify-between",children:(0,b.jsx)(pn,{})}),(0,b.jsx)("div",{className:"pointer-events-none absolute inset-x-3 bottom-0 z-10",children:(0,b.jsx)(ph,{})})]})}function pC({className:e}){let{t}=(0,U.W)(),i=(0,w.useRouter)(),n=(0,W.m)(e=>e.region),[r,s]=(0,P.useState)(!1),o=(e,t,r)=>{let s=new URLSearchParams({lat:e.toFixed(6),lng:t.toFixed(6),region:n});null!=r&&s.set("acc",String(Math.round(r))),i.push(`/journal/new/?${s}`)};return(0,b.jsxs)("button",{onClick:()=>{let e=(0,Y.X)()?.getCenter();if(!("geolocation"in navigator))return e?o(e.lat,e.lng):i.push("/journal/new/");s(!0),navigator.geolocation.getCurrentPosition(e=>o(e.coords.latitude,e.coords.longitude,e.coords.accuracy),()=>e?o(e.lat,e.lng):i.push("/journal/new/"),{enableHighAccuracy:!0,timeout:6e3,maximumAge:3e4})},"aria-label":t("mobile.record"),className:(0,X.P)("pointer-events-auto flex h-14 items-center gap-2 rounded-full bg-chanterelle-500 pr-5 pl-4 text-[14px] font-semibold text-forest-950 shadow-[var(--shadow-float)] ring-1 ring-chanterelle-700/40 active:scale-[0.98]",e),children:[(0,b.jsx)(z.f,{size:20,strokeWidth:2.5,className:r?"animate-pulse":""}),t("mobile.record")]})}function pS(){let{t:e,locale:t}=(0,U.W)(),i=(0,W.m)(e=>e.selection),n=(0,W.m)(e=>e.select),r=(0,W.m)(e=>e.command_),[s,o]=(0,P.useState)(null),[a,l]=(0,P.useState)(!1);(0,P.useEffect)(()=>{i?o("details"):o(e=>"details"===e?null:e)},[i]);let c=null!==s,d=e=>{l(!1),o(s===e?null:e)},h=e("filters"===s?"mobile.filters":"layers"===s?"mobile.layers":"mobile.details"),u=e=>(0,X.P)("pointer-events-auto flex h-12 w-12 flex-col items-center justify-center gap-0.5 rounded-2xl text-[10px] font-semibold shadow-[var(--shadow-float)] ring-1 active:scale-95",e?"bg-forest-800 text-chanterelle-200 ring-forest-600":"bg-ivory-50/95 text-ink-800 ring-ivory-300 backdrop-blur");return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsxs)("div",{className:"pointer-events-none absolute inset-x-0 top-0 z-10 flex items-start gap-2 p-2.5",children:[(0,b.jsxs)("div",{className:"flex min-w-0 flex-1 flex-col items-start gap-2",children:[(0,b.jsx)(pE,{active:"filters"===s,onClick:()=>d("filters")}),!c&&(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(pf,{className:"max-w-full text-[12px]"}),(0,b.jsx)(pg,{})]})]}),(0,b.jsxs)("div",{className:"flex shrink-0 flex-col items-end gap-2",children:[(0,b.jsxs)("button",{onClick:()=>d("layers"),"aria-expanded":"layers"===s,className:u("layers"===s),children:[(0,b.jsx)(k,{size:18,"aria-hidden":!0}),e("mobile.layers")]}),!c&&(0,b.jsxs)("button",{onClick:()=>l(!a),"aria-expanded":a,className:u(a),children:[(0,b.jsx)(j,{size:18,"aria-hidden":!0}),e("mobile.legend")]}),!c&&(0,b.jsx)(pM,{className:u(!1)})]})]}),a&&!c&&(0,b.jsx)("div",{className:"pointer-events-none absolute top-[128px] right-2.5 z-20",children:(0,b.jsx)(p_,{onClose:()=>l(!1),className:"w-[min(270px,calc(100vw-20px))]"})}),!c&&(0,b.jsxs)("div",{className:"pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col gap-2 px-2.5 pb-3",children:[(0,b.jsxs)("div",{className:"flex items-end justify-between gap-2",children:[(0,b.jsx)(pC,{className:"!h-12 !pr-4 !pl-3 !text-[14px]"}),(0,b.jsx)("button",{onClick:()=>r({type:"locate"}),"aria-label":e("mobile.locate"),className:"pointer-events-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-ivory-50 text-[#2f7fd1] shadow-[var(--shadow-float)] ring-1 ring-ivory-300 active:scale-95",children:(0,b.jsx)(O,{size:21})})]}),(0,b.jsx)("div",{className:"flex",children:(0,b.jsx)(Z.SafetyNote,{variant:"chip"})})]}),c&&(0,b.jsxs)("div",{className:"paper absolute inset-x-0 bottom-0 z-20 flex h-[min(64%,560px)] flex-col rounded-t-3xl shadow-[0_-8px_24px_rgba(0,0,0,0.25)] ring-1 ring-ivory-300",children:[(0,b.jsxs)("div",{className:"flex shrink-0 items-center gap-2 py-1.5 pr-2 pl-4",children:[(0,b.jsx)("h2",{className:"flex-1 font-display text-[17px] font-medium text-forest-900",children:h}),(0,b.jsx)("button",{onClick:()=>{"details"===s&&n(null),o(null)},"aria-label":e("common.close"),className:"flex h-11 w-11 items-center justify-center rounded-full bg-ivory-200 text-ink-700",children:(0,b.jsx)(F.X,{size:18})})]}),(0,b.jsxs)("div",{className:"min-h-0 flex-1 overflow-y-auto border-t border-ivory-300 scroll-quiet",children:["filters"===s&&(0,b.jsxs)("div",{className:"space-y-5 px-4 pt-3 pb-6",children:[(0,b.jsx)(pf,{className:"!shadow-none"}),(0,b.jsxs)("div",{children:[(0,b.jsx)("div",{className:"eyebrow mb-1.5",children:e("region.label")}),(0,b.jsx)(uX,{layout:"chips"})]}),(0,b.jsxs)("div",{children:[(0,b.jsx)("div",{className:"eyebrow mb-1.5",children:"zh"===t?"常见目标 · 点选即可":"Popular targets · tap to pick"}),(0,b.jsx)(uQ,{variant:"sheet"})]}),(0,b.jsxs)("div",{children:[(0,b.jsx)("div",{className:"eyebrow mb-1.5",children:e("filters.species")}),(0,b.jsx)(uJ,{dense:!0})]}),(0,b.jsxs)("div",{children:[(0,b.jsx)("div",{className:"eyebrow mb-1.5",children:e("filters.dateRange")}),(0,b.jsx)(u0,{})]})]}),"layers"===s&&(0,b.jsxs)("div",{className:"space-y-4 px-3 pt-3 pb-6",children:[(0,b.jsxs)("div",{children:[(0,b.jsx)("div",{className:"eyebrow mb-1.5 px-1",children:e("mobile.basemap")}),(0,b.jsx)(pr,{})]}),(0,b.jsx)(u6,{})]}),"details"===s&&(0,b.jsx)(eV,{})]})]})]})}function pE({active:e,onClick:t}){let{t:i,locale:n}=(0,U.W)(),r=(0,W.m)(e=>e.region),s=(0,W.m)(e=>e.species),o=(0,W.m)(e=>null!=e.dateFrom||null!=e.dateTo),{options:a}=uK(),l=1===s.length?a.find(e=>e.slug===s[0]):null,c=0===s.length?i("mobile.allSpecies"):l?l.common||l.sci:i("mobile.nTargets",{n:s.length});return(0,b.jsxs)("button",{onClick:t,"aria-expanded":e,className:(0,X.P)("pointer-events-auto flex min-h-12 max-w-full items-center gap-2 rounded-2xl py-1.5 pr-3 pl-3 text-left shadow-[var(--shadow-float)] ring-1 active:scale-[0.99]",e?"bg-forest-800 text-ivory-50 ring-forest-600":"bg-ivory-50/97 text-ink-900 ring-ivory-300 backdrop-blur"),children:[(0,b.jsx)(R,{size:17,className:(0,X.P)("shrink-0",e?"text-chanterelle-200":"text-forest-700"),"aria-hidden":!0}),(0,b.jsxs)("span",{className:"min-w-0 leading-tight",children:[(0,b.jsx)("span",{className:"block truncate text-[14px] font-semibold",children:V.REGION_BY_ID[r].name[n].split("·")[0].trim()}),(0,b.jsxs)("span",{className:(0,X.P)("block truncate text-[12px]",e?"text-ivory-200":"text-ink-500"),children:[c,o&&` \xb7 ${i("mobile.dateSet")}`]})]}),(0,b.jsx)(D,{size:16,className:(0,X.P)("ml-1 shrink-0",e?"text-chanterelle-200":"text-ink-600"),"aria-hidden":!0})]})}function pM({className:e}){let{locale:t}=(0,U.W)(),i=(0,W.m)(e=>e.view?.bearing??0),n=(0,W.m)(e=>e.view?.pitch??0);return 1>Math.abs(i)&&n<1?null:(0,b.jsx)("button",{onClick:()=>(0,Y.X)()?.easeTo({bearing:0,pitch:0,duration:500}),"aria-label":"zh"===t?"重置方向（北朝上）":"Reset north",className:e,children:(0,b.jsx)(M.f,{size:20,style:{transform:`rotate(${-i-45}deg)`},"aria-hidden":!0})})}e.s(["RecordFab",0,pC,"default",0,function(){return((0,P.useEffect)(()=>{let e=function(e){let t={},i=e.get("r");(0,V.isRegionId)(i)&&(t.region=i);let n=e.get("sp");n&&(t.species=n.split(",").filter(e=>/^[a-z0-9-]+$/.test(e)));let r=e.get("from"),s=e.get("to");r&&$.test(r)&&(t.dateFrom=r),s&&$.test(s)&&(t.dateTo=s);let o=e.get("q");o&&(t.search=o.slice(0,80));let a=e.get("l");if(null!==a){let i=new Set(a.split(",")),n={...W.R};for(let e of W.o)n[e]={...n[e],on:i.has(e)};let r=e.get("op");if(r)for(let e of r.split(",")){let[t,i]=e.split(":"),r=Number(i);W.o.includes(t)&&r>=0&&r<=1&&(n[t]={...n[t],opacity:r})}t.layers=n}let l=e.get("bm");l&&W.I.includes(l)&&(t.basemap=l),"1"===e.get("t3d")&&(t.terrain3d=!0);let c=e.get("hs");c&&/^[a-z0-9-]+$/.test(c)&&(t.habitatSpecies=c);let d=e.get("hsc");d&&G.m.includes(d)&&(t.habitatScore=d);let h=e.get("wm");h&&W.y.includes(h)&&(t.weatherMetric=h);let u=e.get("tm");u&&W.l.includes(u)&&(t.terrainMode=u);let p=e.get("vg");p&&(t.vegGroups="-"===p?[]:p.split(",").filter(e=>W.B.includes(e)));let f=e.get("v");if(f){let[e,i,n,r=0,s=0]=f.split(",").map(Number);[e,i,n].every(Number.isFinite)&&90>=Math.abs(i)&&180>=Math.abs(e)&&(t.view={lng:e,lat:i,zoom:n,bearing:r||0,pitch:s||0})}return t}(new URLSearchParams(window.location.search));if(!e.region){let t=function(){try{return localStorage.getItem(q)}catch{return null}}();(0,V.isRegionId)(t)&&(e.region=t)}W.m.setState({...e,ready:!0});let t=null,i=W.m.subscribe((e,i)=>{if(e.region!==i.region||e.species!==i.species||e.dateFrom!==i.dateFrom||e.dateTo!==i.dateTo||e.search!==i.search||e.layers!==i.layers||e.basemap!==i.basemap||e.terrain3d!==i.terrain3d||e.habitatSpecies!==i.habitatSpecies||e.habitatScore!==i.habitatScore||e.weatherMetric!==i.weatherMetric||e.terrainMode!==i.terrainMode||e.vegGroups!==i.vegGroups||e.view!==i.view){if(e.region!==i.region)try{localStorage.setItem(q,e.region)}catch{}t&&clearTimeout(t),t=setTimeout(()=>{let e=(function(e){let t=new URLSearchParams;t.set("r",e.region),e.species.length&&t.set("sp",e.species.join(",")),e.dateFrom&&t.set("from",e.dateFrom),e.dateTo&&t.set("to",e.dateTo),e.search&&t.set("q",e.search);let i=W.o.filter(t=>e.layers[t]?.on);t.set("l",i.join(","));let n=W.o.filter(t=>e.layers[t]&&Math.abs(e.layers[t].opacity-W.R[t].opacity)>.005).map(t=>`${t}:${H(e.layers[t].opacity,2)}`);if(n.length&&t.set("op",n.join(",")),t.set("bm",e.basemap),e.terrain3d&&t.set("t3d","1"),e.habitatSpecies&&t.set("hs",e.habitatSpecies),"suit"!==e.habitatScore&&t.set("hsc",e.habitatScore),"p14"!==e.weatherMetric&&t.set("wm",e.weatherMetric),"hillshade"!==e.terrainMode&&t.set("tm",e.terrainMode),e.vegGroups.length!==W.B.length&&t.set("vg",e.vegGroups.join(",")||"-"),e.view){let i=e.view,n=[H(i.lng,5),H(i.lat,5),H(i.zoom,2)];(Math.abs(i.bearing)>.5||i.pitch>.5)&&n.push(H(i.bearing,1),H(i.pitch,1)),t.set("v",n.join(","))}return t})(W.m.getState()).toString(),t=`${window.location.pathname}?${e}${window.location.hash}`;window.history.replaceState(window.history.state,"",t)},350)}});return()=>{i(),t&&clearTimeout(t)}},[]),(0,W.m)(e=>e.ready))?(0,b.jsx)(ex,{children:(0,b.jsx)(py,{})}):(0,b.jsx)("div",{className:"topo-dark absolute inset-0"})}],10207)},2571,function(e){e.n(e.i(10207))}]);