/* 3D 동네: 지도(MapLibre) 카메라에 맞춰 주변 건물과 개발 건물을 그린다 */
import * as T from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js';
const LOOK={
 light:{ctx:'#e3e9f3',ip:'#f4f6fa',hemi:['#f6f9ff','#8593ae',1.95],sun:['#ffffff',2.2],shade:.42,ground:.3,win:'#d2dfee',ghost:'#ffffff',lift:.16,glow:0,pearl:'#fffaf0',halo:.95,night:0},
 dark:{ctx:'#39455a',ip:'#7d8aa3',hemi:['#9db3d6','#0c1119',1.7],sun:['#c3d4f2',1.35],shade:.6,ground:.42,win:'#9fb4d0',ghost:'#4a566b',lift:.1,glow:.34,pearl:'#ffefd4',halo:.55,night:1}};
const read=(a,i)=>{const h=a[i]/2,n=a[i+1],r=[];let x=a[i+2],y=a[i+3];r.push([x/4,y/4]);i+=4;for(let k=1;k<n;k++,i+=2){x+=a[i];y+=a[i+1];r.push([x/4,y/4])}return [h,r,i]};
const every=(a,i=0)=>{const o=[];while(i<a.length){const[h,r,j]=read(a,i);o.push([h,r]);i=j}return o};
function solid(list,low,y0=0){let v=0,t=0;const caps=list.map(([h,r])=>{const f=T.ShapeUtils.triangulateShape(r.map(p=>new T.Vector2(p[0],p[1])),[]);v+=r.length*5;t+=r.length*2+f.length;return f});
 const P=new Float32Array(v*3),N=new Int8Array(v*4),C=new Uint8Array(v*4),U=new Float32Array(v*2),I=new Uint32Array(t*3);let p=0,q=0;
 const put=(x,y,z,nx,ny,nz,c,u,w)=>{P[p*3]=x;P[p*3+1]=y;P[p*3+2]=z;N[p*4]=nx*127;N[p*4+1]=ny*127;N[p*4+2]=nz*127;C[p*4]=C[p*4+1]=C[p*4+2]=c;C[p*4+3]=255;U[p*2]=u;U[p*2+1]=w;return p++};
 list.forEach(([h,r,lo=y0],k)=>{const n=r.length,j=238+Math.abs(Math.round(r[0][0]*7+r[0][1]*13))%17;let run=0;
  for(let i=0;i<n;i++){const a=r[i],b=r[(i+1)%n],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,nx=dy/l,nz=dx/l,u0=run/8,u1=(run+l)/8;run+=l;
   const A=put(a[0],lo,-a[1],nx,0,nz,j*low,u0,0),B=put(b[0],lo,-b[1],nx,0,nz,j*low,u1,0),D=put(b[0],h,-b[1],nx,0,nz,j,u1,h/3.1),E=put(a[0],h,-a[1],nx,0,nz,j,u0,h/3.1);I.set([A,B,D,A,D,E],q);q+=6}
  const s=p;r.forEach(a=>put(a[0],h,-a[1],0,1,0,255,.02,.02));for(const f of caps[k]){I[q++]=s+f[0];I[q++]=s+f[1];I[q++]=s+f[2]}});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,4,true));g.setAttribute('color',new T.BufferAttribute(C,4,true));g.setAttribute('uv',new T.BufferAttribute(U,2));g.setIndex(new T.BufferAttribute(I,1));return g}

/* 사가정 센트럴 아이파크의 벽: 시공사가 공개한 단지 사진과 입주민 사진을 보고 새로 그린 무늬. 사진은 쓰지 않는다.
   한 장에 벽 여덟 종류를 나란히 그린다. 투명도 자리에는 창 위치를 넣어 밤에 불을 켠다 */
const WALL={sea:[0,512],seb:[520,512],swa:[1040,352],swb:[1400,352],gab:[1760,192],back:[1960,224],pl:[2192,160],core:[2360,64]},AW=2432,AH=1024;
function walls(){const mk=()=>{const c=document.createElement('canvas');c.width=AW;c.height=AH;return c.getContext('2d',{willReadFrequently:true})},g=mk(),m=mk(),F=AH/30;
 const C={w:'#f8f7f3',c:'#eeebe4',g:'#bcbec4',d:'#8b8e97',t:'#b3aca8',b:'#b2b4ba',y:'#ffcc12',p:'#bccbd8',q:'#a3b2c0',l:'#d9d7d2'};m.fillStyle='#000';m.fillRect(0,0,AW,AH);
 let X=0,W=0;const box=(a,b,c,y0=0,y1=1)=>{g.fillStyle=C[c];g.fillRect(X+a*W,AH*(1-y1),(b-a)*W,AH*(y1-y0))};
 /* 창: a~b 사이에 n칸, 칸 안의 창 너비 f, 층 안의 창 높이 v */
 const win=(a,b,n,f,v,c='p',lo=0)=>{const s=(b-a)*W/n;for(let i=lo;i<30;i++)for(let k=0;k<n;k++){const x=X+a*W+s*(k+.5-f/2),y=AH-(i+.5+v/2)*F;g.fillStyle=C[c];g.fillRect(x,y,s*f,F*v);m.fillStyle='#fff';m.fillRect(x,y,s*f,F*v)}};
 const line=(a,b,at=[8,15,22])=>{for(const i of at){g.fillStyle=C.w;g.fillRect(X+a*W,AH-(i+.14)*F,(b-a)*W,F*.36)}};
 const base=(a=0,b=1)=>{g.globalAlpha=.82;box(a,b,'b',0,.085);g.globalAlpha=1};
 const use=(k,f)=>{[X,W]=WALL[k];g.save();g.beginPath();g.rect(X-3,0,W+6,AH);g.clip();f();g.restore();g.drawImage(g.canvas,X,0,1,AH,X-4,0,4,AH);g.drawImage(g.canvas,X+W-1,0,1,AH,X+W,0,4,AH)};
 const glass=(a,b,n)=>{box(a,b,'g');win(a,b,n,.8,.62);line(a,b)};
 /* 남동쪽 긴 앞면 1: 노란 줄 두 개 */
 use('sea',()=>{box(0,1,'w');win(.02,.09,2,.4,.5);box(.10,.175,'y');win(.10,.175,2,.42,.42);glass(.2,.33,4);box(.35,.40,'g');win(.35,.40,1,.5,.5);glass(.42,.55,4);win(.57,.67,3,.45,.5);box(.69,.775,'y');win(.69,.775,2,.42,.42);glass(.80,.90,3);box(.93,1,'g');win(.94,.99,1,.5,.5);base()});
 /* 남동쪽 긴 앞면 2: 창 두 칸 너비의 노란 면 */
 use('seb',()=>{box(0,1,'w');win(.02,.12,2,.55,.55);box(.13,.18,'g');win(.13,.18,1,.55,.45);glass(.2,.33,4);win(.35,.40,1,.6,.55);box(.42,.47,'g');win(.42,.47,1,.55,.45);glass(.49,.62,4);box(.665,.81,'y');win(.67,.805,2,.5,.45);win(.83,.92,2,.6,.55);box(.94,1,'g');win(.94,1,1,.5,.5);base()});
 /* 남서쪽 면 1: 0이 남쪽 모서리, 1이 북서쪽 끝 */
 use('swa',()=>{box(0,1,'w');win(.13,.30,3,.42,.46);box(.315,.405,'y');win(.315,.405,1,.42,.42);box(.405,.475,'d');win(.41,.47,1,.55,.5,'q');box(.475,.62,'g');win(.48,.62,2,.55,.45);glass(.655,.90,4);box(.76,.79,'d');box(.925,1,'l');win(.93,1,1,.62,.7,'w');base()});
 /* 남서쪽 면 2: 유리 사이의 가는 노란 줄 */
 use('swb',()=>{box(0,1,'w');win(.10,.155,1,.62,.8,'q');win(.2,.255,1,.62,.8,'q');box(.30,.45,'d');win(.31,.44,2,.55,.5,'q');box(.45,.6,'g');win(.46,.6,2,.5,.45);glass(.635,.885,4);box(.785,.835,'y');box(.915,1,'l');win(.92,1,1,.62,.7,'w');base()});
 /* 창 없는 옆벽: 회색과 밝은 벽 사이를 넓은 노란 띠가 한 번 꺾이며 내려온다. 0이 밝은 쪽 모서리 */
 use('gab',()=>{const poly=(c,q)=>{g.fillStyle=C[c];g.beginPath();q.forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](X+x*W,AH*(1-y)));g.fill()};box(0,1,'t');poly('c',[[0,0],[0,1],[.3,1],[.2,.55],[.5,0]]);poly('y',[[.15,1],[.52,1],[.40,.56],[.57,0],[.43,0],[.06,.55]])});
 /* 안쪽 면: 창 네 칸 너비의 노란 면 */
 use('back',()=>{box(0,1,'w');glass(0,.16,2);win(.18,.32,2,.42,.42);box(.34,.80,'y');win(.35,.79,4,.42,.42);win(.82,.98,2,.42,.42);base()});
 use('pl',()=>{box(0,1,'c');win(.04,.96,4,.42,.42);base()});
 use('core',()=>{box(0,1,'t');win(.3,.7,1,.6,.3,'q')});
 const a=g.getImageData(0,0,AW,AH),b=m.getImageData(0,0,AW,AH).data;for(let i=0;i<b.length;i+=4)a.data[i+3]=b[i];
 const t=new T.DataTexture(new Uint8Array(a.data.buffer),AW,AH);t.colorSpace=T.SRGBColorSpace;t.generateMipmaps=true;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.anisotropy=8;t.needsUpdate=true;return t}
/* 동마다 다른 점: 1 남서쪽 면이 가는 노란 줄인 동, 2 북서쪽 날개가 네 층쯤 낮은 동 */
const TWR=[[101,-133,-79,0],[102,-54,-93,3],[103,15,-99,1],[104,85,-105,0],[105,82,-33,2],[106,-40,-33,1],[107,-108,-21,2],[108,-102,40,2],[109,-42,34,1],[110,19,30,1],[111,88,25,0]];
function crown(r,h){const n=r.length,mx=r.reduce((a,p)=>a+p[0],0)/n,my=r.reduce((a,p)=>a+p[1],0)/n,me=TWR.reduce((a,b)=>Math.hypot(b[1]-mx,b[2]-my)<Math.hypot(a[1]-mx,a[2]-my)?b:a),slim=me[3]&1,low=me[3]&2?h-12:h;
 let D=[1,0],best=0;r.forEach((a,i)=>{const b=r[(i+1)%n],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l>best){best=l;D=[(b[0]-a[0])/l,(b[1]-a[1])/l]}});
 /* s: 남쪽 모서리에서 북동쪽으로, t: 북서쪽으로 잰 거리 */
 const o0=Math.min(...r.map(p=>p[0]*D[0]+p[1]*D[1])),o1=Math.min(...r.map(p=>-p[0]*D[1]+p[1]*D[0])),st=p=>[p[0]*D[0]+p[1]*D[1]-o0,-p[0]*D[1]+p[1]*D[0]-o1],at=(s,t)=>{s+=o0;t+=o1;return [s*D[0]-t*D[1],s*D[1]+t*D[0]]};
 const Q=r.map(st),s1=Math.max(...Q.map(q=>q[0])),t1=Math.max(...Q.map(q=>q[1])),core=Q.filter(q=>q[0]>s1*.5&&q[1]>13.4),k0=Math.min(...core.map(q=>q[0])),k1=Math.max(...core.map(q=>q[0])),kt=Math.max(...core.map(q=>q[1]));
 const cross=t=>Q.flatMap((a,i)=>{const b=Q[(i+1)%n];return (a[1]>t)!==(b[1]>t)?[a[0]+(t-a[1])/(b[1]-a[1])*(b[0]-a[0])]:[]}).sort((a,b)=>a-b),in1=cross(15.2)[1]||12;
 const skin=(pts,top,lo)=>{const q=pts.map(st);return q.map((a,i)=>{const b=q[(i+1)%q.length],m=[(a[0]+b[0])/2,(a[1]+b[1])/2],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||1,c=dx/l,k=dy/l;let w='pl',f=p=>p[1]/t1,H=h;
   if(lo&&m[1]>12.6)w='core',f=p=>p[0]/s1;
   else if(c>.5&&m[1]<6)w=slim?'seb':'sea',f=p=>p[0]/s1;
   else if(c<-.5&&m[1]>t1-4&&m[0]<s1*.5){w=l>5?'gab':'pl';const e=Math.max(...q.filter(p=>p[1]>t1-4).map(p=>p[0]));f=p=>p[0]/e;H=low}
   else if(m[0]<5.6)w=slim?'swb':'swa',f=p=>p[1]/t1;
   else if(k>.5&&m[0]>s1-4&&l>4)w='gab',f=p=>p[1]/12;
   else if(m[0]>s1*.5&&m[1]>13)w='core',f=p=>(p[0]+p[1])/(s1+t1);
   else if(m[0]>in1-1&&m[0]<k0+1&&m[1]<15)w='back',f=p=>(p[0]-in1)/(k0-in1);
   else if(m[0]>k0)f=p=>(s1-p[0])/(s1-k0);
   const[x,z]=WALL[w],u=p=>(x+Math.min(1,Math.max(0,f(p)))*z)/AW;return {u:[u(a),u(b)],v:y=>Math.min(1,y/H)}})};
 const L=[[low,r,0]],S=[skin(r,low)],cap=['w'];
 if(low<h){/* 앞쪽 몸통만 네 층 더 올린다 */const T0=12.4,u=[];Q.forEach((a,i)=>{const b=Q[(i+1)%n];if(a[1]<=T0)u.push(a);if((a[1]>T0)!==(b[1]>T0)){const e=(T0-a[1])/(b[1]-a[1]);u.push([a[0]+(b[0]-a[0])*e,T0])}});const w=u.map(q=>at(...q));L.push([h,w,low]);S.push(skin(w,h,low));cap.push('w')}
 const rect=(a,b,c,d,y,lo,q)=>{L.push([y,[at(a,c),at(b,c),at(b,d),at(a,d)],lo]);S.push(null);cap.push(q)};
 rect(k0+.6,k1-.6,9.2,kt-.8,h+7,low-3,'t');rect(Math.max(4,in1-8),in1-1.2,11.4,16.2,h+4.2,low-3,'t');rect(8,s1-3,3,6.2,h+.7,h,'s');
 return {L,S,cap}}
function ipark(list){const L=[],S=[],K=[];for(const[h,r]of list){if(h>60){const c=crown(r,h);L.push(...c.L);S.push(...c.S);K.push(...c.cap)}else{L.push([h,r,0]);S.push(null);K.push('w')}}
 const g=solid(L,.7),B=new Float32Array(g.attributes.position.count*3);let p=0;
 L.forEach(([h,r,lo],k)=>{const q={w:0,t:1,s:2}[K[k]];r.forEach((_,i)=>{const f=S[k]&&S[k][i];(f?[[f.u[0],f.v(lo)],[f.u[1],f.v(lo)],[f.u[1],f.v(h)],[f.u[0],f.v(h)]]:[0,0,0,0].map(()=>[0,0])).forEach((e,j)=>B.set([e[0],e[1],f?-1:q],(p+j)*3));p+=4});r.forEach(()=>{B.set([0,0,q===1?0:q],p*3);p++})});
 g.setAttribute('band',new T.BufferAttribute(B,3));return g}

export function city(map,data,ctl){
 const O=maplibregl.MercatorCoordinate.fromLngLat({lng:data.o[0],lat:data.o[1]},0),S=O.meterInMercatorCoordinateUnits(),small=Math.min(innerWidth,innerHeight)<700;
 const L=new T.Matrix4().makeTranslation(O.x,O.y,O.z).scale(new T.Vector3(S,-S,S)).multiply(new T.Matrix4().makeRotationX(Math.PI/2));
 const cam=new T.Camera(),sc=new T.Scene(),root=new T.Group(),inv=new T.Matrix4();sc.add(root);let R,look=LOOK.light,k=0,plate=null,W=1,H=1;
 const hemi=new T.HemisphereLight(),sun=new T.DirectionalLight();sun.castShadow=true;sun.shadow.mapSize.setScalar(small?2048:4096);sun.shadow.bias=-.0008;sun.shadow.normalBias=1.2;sun.shadow.radius=2.5;sun.shadow.autoUpdate=false;sc.add(hemi,sun,sun.target);
 const floor=new T.Mesh(new T.PlaneGeometry(5200,5600),new T.ShadowMaterial({opacity:.3,depthWrite:false}));floor.rotation.x=-Math.PI/2;floor.receiveShadow=true;floor.renderOrder=-1;sc.add(floor);
 const wall=()=>new T.MeshLambertMaterial({vertexColors:true}),mc=wall(),mi=wall();
 /* 사가정 센트럴 아이파크: 진주빛 외벽 위로 빛 한 줄기가 천천히 지나가고, 단지 둘레가 은은하게 밝아진다. 밤에는 창에 불이 켜진다 */
 const U={uS:{value:-400},uA:{value:0},uN:{value:0},uC:{value:new T.Color('#fff')},uF:{value:walls()}};
 mi.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 band;varying vec3 vB;varying vec3 vP;varying vec2 vW;varying float vTop;').replace('#include <begin_vertex>','#include <begin_vertex>\nvB=band;vP=position;vW=uv;vTop=normal.y;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP;varying vec2 vW;varying float vTop;varying vec3 vB;uniform float uS,uA,uN;uniform vec3 uC;uniform sampler2D uF;').replace('#include <opaque_fragment>',`
   vec4 sk=vB.z<-.5?texture2D(uF,vec2(vB.x,1.-vB.y)):vec4(vB.z>1.5?vec3(.13,.17,.27):vB.z>.5?vec3(.44,.41,.395):vec3(1.),0.);
   float pane=sk.a,gold=smoothstep(.3,.62,sk.r-sk.b);
   float lum=dot(outgoingLight,vec3(.3,.59,.11));
   vec3 sun=sk.rgb*mix(1.04,clamp(lum*1.35,.68,1.12),mix(.62,.8,uN));
   outgoingLight=mix(outgoingLight*sk.rgb,sk.rgb*.86,.3*(1.-uN));
   float d=vP.x*.55-vP.z*.4+vP.y*.95,hue=.5+.5*sin(d*.021+1.),up=clamp(vP.y/88.,0.,1.);
   outgoingLight*=mix(mix(vec3(1.015,.99,.95),vec3(.94,.975,1.03),hue),vec3(1.),uN*.6);
   outgoingLight+=uC*sk.rgb*(mix(.13,.03,uN)+.1*up*up);
   outgoingLight=mix(outgoingLight,sun,gold);
   vec2 q=vec2(vW.x*2.2,vW.y);float sharp=1.-smoothstep(.3,.75,max(fwidth(q.x),fwidth(q.y)));float r=fract(sin(dot(floor(q)+floor(vP.xz*.04),vec2(12.9898,78.233)))*43758.5453),on=mix(.9,step(.42,r)*(.55+.6*r),sharp);
   outgoingLight+=uC*uN*pane*on*.62;
   float b=exp(-pow((d-uS)/30.,2.)),soft=exp(-pow((d-uS)/85.,2.));
   outgoingLight=mix(outgoingLight,uC*1.12,uA*(b*(.34+.5*pane)+soft*.16));
   #include <opaque_fragment>`)};
 const halo=(()=>{const r=ctl.home;if(!r)return null;const xs=r.map(q=>q[0]),ys=r.map(q=>q[1]),m=110,x0=Math.min(...xs)-m,x1=Math.max(...xs)+m,y0=Math.min(...ys)-m,y1=Math.max(...ys)+m,s=1.6,c=document.createElement('canvas');c.width=(x1-x0)*s;c.height=(y1-y0)*s;const g=c.getContext('2d');
  /* 단지 모양을 그대로 따라 번지는 빛 */
  const path=dx=>{g.beginPath();r.forEach((q,i)=>g[i?'lineTo':'moveTo']((q[0]-x0)*s+dx,(y1-q[1])*s));g.closePath()};g.shadowColor='#fff';g.shadowOffsetX=4000;for(const[bl,a]of[[150,.6],[80,.65],[28,.7]]){g.shadowBlur=bl;g.globalAlpha=a;path(-4000);g.fillStyle='#fff';g.fill()}
  g.shadowColor='transparent';g.globalCompositeOperation='destination-out';g.globalAlpha=.62;path(0);g.fill();g.globalCompositeOperation='source-over';g.globalAlpha=.9;path(0);g.lineWidth=2.4;g.strokeStyle='#fff';g.stroke();
  const t=new T.CanvasTexture(c),h=new T.Mesh(new T.PlaneGeometry(x1-x0,y1-y0),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,opacity:0}));h.rotation.x=-Math.PI/2;h.position.set((x0+x1)/2,.3,-(y0+y1)/2);h.renderOrder=-2;sc.add(h);return h})();
 const calm=matchMedia('(prefers-reduced-motion:reduce)');let run=0,next=0,timer=0;
 /* 빛은 3초 동안 지나가고 7초 쉰다. 쉬는 동안에는 화면을 다시 그리지 않아 배터리를 아낀다 */
 const near=()=>{const p=proj(0,40,0);return p[0]>-60&&p[0]<W+60&&p[1]>-60&&p[1]<H+60};
 function shine(){clearTimeout(timer);timer=setTimeout(()=>{if(!document.hidden&&!calm.matches&&k>.99&&near()&&!run){run=performance.now();map.triggerRepaint();next=10200}else next=2000;shine()},next)}
 for(const[a,m]of[[data.ctx,mc],[data.ip,mi]]){const x=new T.Mesh(m===mi?ipark(every(a)):solid(every(a),.7),m);x.castShadow=x.receiveShadow=true;x.frustumCulled=false;root.add(x)}
 /* 창문 무늬: (0,0) 근처는 흰색이라 지붕에는 무늬가 없다 */
 const cv=document.createElement('canvas');cv.width=cv.height=64;const tx=new T.CanvasTexture(cv);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=4;
 const panes=c=>{const g=cv.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,64,64);g.fillStyle=c;g.fillRect(8,12,22,38);g.fillRect(36,12,22,38);tx.needsUpdate=true};
 const pre=new T.MeshBasicMaterial({colorWrite:false,transparent:true}),B=[],top={};
 const all=[];for(const id in data.dev)for(const d of data.dev[id])all.push([id,d[0],every(d,1),0]);for(const id in data.air||{})for(const d of data.air[id])all.push([id,1,every(d,1),d[0]/10]);
 for(const[id,pod,ps,y0]of all){const g=solid(ps,.72,y0);g.computeBoundingBox();const b=g.boundingBox;
  const m=new T.MeshLambertMaterial({vertexColors:true,map:tx,transparent:true});const a=new T.Mesh(g,m),z=new T.Mesh(g,pre);a.receiveShadow=true;a.castShadow=true;z.visible=false;root.add(z,a);
  B.push({id,pod,a,z,m,b,c:b.getCenter(new T.Vector3()),op:1,to:1,hue:new T.Color('#fff'),r:[0,0,0,0]});if(!top[id]||b.max.y>top[id][1])top[id]=[(b.min.x+b.max.x)/2,b.max.y,(b.min.z+b.max.z)/2]}
 const v=new T.Vector3(),proj=(x,y,z)=>{v.set(x,y*k,z).applyMatrix4(cam.projectionMatrix);return [(v.x+1)/2*W,(1-v.y)/2*H,v.z]};
 const sync=()=>{cam.projectionMatrix.fromArray(map.transform.customLayerMatrix()).multiply(L);const c=map.getContainer();W=c.clientWidth;H=c.clientHeight};
 /* 화면에서 뒤 건물과 겹치는 동만 살짝 비치게 */
 let stamp=0;
 function overlap(force){const t=performance.now();if(!force&&t-stamp<140)return;stamp=t;if(k<.05)return;sync();
  for(const o of B){const q=o.b,X=[1e9,1e9,-1e9,-1e9];for(let i=0;i<8;i++){const p=proj(i&1?q.max.x:q.min.x,i&2?q.max.y:0,i&4?q.max.z:q.min.z);X[0]=Math.min(X[0],p[0]);X[1]=Math.min(X[1],p[1]);X[2]=Math.max(X[2],p[0]);X[3]=Math.max(X[3],p[1])}o.r=X;o.d=proj(o.c.x,0,o.c.z)[2]}
  B.sort((a,b)=>b.d-a.d);const pk=ctl.picked();
  B.forEach((o,i)=>{o.a.renderOrder=11+i*2;o.z.renderOrder=10+i*2;const s=ctl.state(o.id);let q=1;
   if(s==='off')q=.16;else if(pk&&pk!==o.id)q=.26;else if(!o.pod)for(let j=0;j<i;j++){const e=B[j];if(e.pod||e.to<.5)continue;const a=o.r,b=e.r;if(b[0]<a[2]-3&&b[2]>a[0]+3&&b[1]<a[3]&&b[3]>a[1]){q=.76;break}}
   o.to=q});map.triggerRepaint()}
 function tint(){for(const o of B){const c=new T.Color(ctl.color(o.id)),pk=ctl.picked(),off=ctl.state(o.id)==='off'||pk&&pk!==o.id;if(off)c.lerp(new T.Color(look.ghost),.75);if(o.pod)c.lerp(new T.Color('#fff'),look.glow?.05:.16);o.hue=c}
  overlap(true)}
 function theme(m){look=LOOK[m];hemi.color.set(look.hemi[0]);hemi.groundColor.set(look.hemi[1]);hemi.intensity=look.hemi[2];sun.color.set(look.sun[0]);sun.intensity=look.sun[1];mc.color.set(look.ctx);mi.color.set(look.ip);U.uN.value=look.night;U.uC.value.set(look.pearl);if(halo)halo.material.color.set(look.pearl);panes(look.win);tint()}
 function light(){const c=map.getCenter(),x=(c.lng-data.o[0])*88230,z=-(c.lat-data.o[1])*110950,e=Math.max(420,Math.min(2600,1500*2**(14.9-map.getZoom())*(Math.max(W,H)/844)));
  sun.target.position.set(x,0,z);sun.position.set(x-900,1500,z+700);Object.assign(sun.shadow.camera,{left:-e,right:e,top:e,bottom:-e,near:10,far:5200});sun.shadow.camera.updateProjectionMatrix();sun.shadow.needsUpdate=true}
 /* 고른 구역 앞 땅에 놓는 이름판 */
 function sign(p){if(plate){sc.remove(plate);plate.material.map.dispose();plate.material.dispose();plate.geometry.dispose();plate=null}if(!p){map.triggerRepaint();return}
  const c=document.createElement('canvas');c.width=1024;c.height=p.sub?380:270;const g=c.getContext('2d'),F='"Pretendard Variable",Pretendard,-apple-system,"Apple SD Gothic Neo",sans-serif';g.fillStyle=p.color;g.beginPath();g.roundRect?g.roundRect(8,8,1008,c.height-16,46):g.rect(8,8,1008,c.height-16);g.fill();g.lineWidth=10;g.strokeStyle='#fff';g.stroke();g.fillStyle=p.ink;g.textAlign='center';g.textBaseline='middle';
  let s=140;do{g.font=`800 ${s}px ${F}`;s-=6}while(g.measureText(p.name).width>900&&s>50);g.fillText(p.name,512,p.sub?152:138);if(p.sub){g.font=`600 70px ${F}`;g.fillText(p.sub,512,276,900)}
  const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const b=p.bearing*Math.PI/180,w=p.width,h=w*c.height/1024;let far=0;for(const q of p.ring){far=Math.max(far,-(q[0]-p.at[0])*Math.sin(b)-(q[1]-p.at[1])*Math.cos(b))}far+=h/2+14+(p.gap||0);
  plate=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:t,transparent:true,depthTest:false,depthWrite:false,opacity:0}));plate.rotation.set(-Math.PI/2,0,-b);plate.position.set(p.at[0]-Math.sin(b)*far,20,-(p.at[1]-Math.cos(b)*far));plate.renderOrder=5;sc.add(plate);map.triggerRepaint()}
 const layer={id:'city',type:'custom',renderingMode:'3d',
  onAdd(m,gl){R=new T.WebGLRenderer({canvas:m.getCanvas(),context:gl,antialias:true});R.autoClear=false;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.toneMapping=T.NoToneMapping},
  render(gl){const pi=map.getPitch(),n=Math.min(1,Math.max(0,(pi-3)/30));k=n*n*(3-2*n);if(k<.004)return;sync();root.scale.y=k;let busy=false;
   const full=k>.995;
   let lit=0;if(run){const t=(performance.now()-run)/3200;if(t>=1){run=0;U.uA.value=0}else{lit=Math.sin(Math.PI*t);U.uS.value=-260+t*560;U.uA.value=Math.min(1,lit*1.6);busy=true}}
   if(ctl.test!=null){lit=.8;U.uS.value=ctl.test;U.uA.value=1}
   if(halo)halo.material.opacity=k*look.halo*(1+.25*lit);sun.shadow.intensity=full?look.shade:0;floor.material.opacity=look.ground;floor.visible=full;
   for(const o of B){const e=o.to-o.op;if(Math.abs(e)>.01){o.op+=e*.22;busy=true}else o.op=o.to;o.m.opacity=o.op;o.z.visible=o.op<.985;const c=o.m.color;c.lerp(o.hue,.25);if(Math.abs(c.r-o.hue.r)+Math.abs(c.g-o.hue.g)+Math.abs(c.b-o.hue.b)>.01)busy=true;else c.copy(o.hue);if(look.glow){o.m.emissive.copy(c);o.m.emissiveIntensity=look.glow}else o.m.emissiveIntensity=0}
   if(plate){const m=plate.material,q=full?1:0;m.opacity+=(q-m.opacity)*.2;if(Math.abs(q-m.opacity)>.01)busy=true;plate.visible=m.opacity>.02}
   R.resetState();R.setViewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight);if(sun.shadow.needsUpdate&&!full)sun.shadow.needsUpdate=false,layer.late=true;else if(full&&layer.late){sun.shadow.needsUpdate=true;layer.late=false}
   R.render(sc,cam);R.resetState();if(busy)map.triggerRepaint()}};
 map.on('move',()=>overlap());map.on('moveend',()=>{sync();light();overlap(true)});sync();light();
 next=2600;shine();
 const ray=new T.Raycaster();
 return {layer,theme,tint,sign,up:()=>k,
  /* 넓은 땅에 작은 건물만 서는 곳은 건물 둘레를 돌려준다 */
  body(id,land){const b=new T.Box3();for(const o of B)if(o.id===id&&o.b.max.y>6&&!(o.pod&&o.b.min.y>1))b.union(o.b);if(b.isEmpty())return null;const w=b.max.x-b.min.x,h=b.max.z-b.min.z;return w*h<land*.4?[[b.min.x,-b.max.z],[b.max.x,-b.max.z],[b.max.x,-b.min.z],[b.min.x,-b.min.z]]:null},
  /* 이름표가 설 꼭대기의 화면 위치 */
  tip(id,at,h){if(k<.02)return null;sync();const t=id&&top[id];return t?proj(...t):h?proj(at[0],h,-at[1]):null},
  hit(x,y){if(k<.5)return null;sync();inv.copy(cam.projectionMatrix).invert();const a=new T.Vector3(x/W*2-1,1-y/H*2,-1).applyMatrix4(inv),b=new T.Vector3(x/W*2-1,1-y/H*2,1).applyMatrix4(inv);ray.ray.origin.copy(a);ray.ray.direction.copy(b.sub(a).normalize());root.updateMatrixWorld();
   const f=ray.intersectObjects(B.filter(o=>o.to>.2).map(o=>o.a),false)[0];return f?B.find(o=>o.a===f.object).id:null}}}
