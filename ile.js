// Battle Royale : bataille de peinture 5 contre 5 en 3D, à la première personne (Three.js, chargé au premier lancement)
{
const R=window.RVB,GOAL=25,SIZE=320,SEG=160,CELL=SIZE/SEG,EDGE=132,PAINT=['#e0232e','#1558e6'],clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),len=Math.hypot,TAU=Math.PI*2;
const wrap=a=>Math.atan2(Math.sin(a),Math.cos(a)),smooth=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
let royal=false,sol=false,cent=false;const foe=(a,b)=>sol?a!==b:a.t!==b.t; // en mode « dernier debout », tout le monde est adversaire
const LV={facile:{gap:1.6,err:.1,dmg:.55,sp:4.6},normal:{gap:1.05,err:.06,dmg:.8,sp:5.4},difficile:{gap:.7,err:.032,dmg:1,sp:6.2}};
const SENS={lent:.0014,normal:.0024,rapide:.004};
const lifeCol=v=>v>50?'#39c46b':v>25?'#ffb52e':'#ff3b4a';
let sd=11;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;

/* ---------- le terrain ---------- */
const raw=(x,z)=>{const d=len(x,z);const b=6+4*Math.sin(x*.028+1)*Math.cos(z*.031)+2.4*Math.sin(x*.06-z*.045+2)+.8*Math.sin(x*.13)*Math.cos(z*.11)+11*Math.exp(-((x-8)**2+(z+34)**2)/800)+7*Math.exp(-((x+30)**2+(z-62)**2)/500);return -4+(Math.max(b,1.4)+4)*smooth(146,114,d)};
const SITES=[[-92,0],[92,0],[0,20],[-45,-45],[48,-70],[52,48],[-60,50],[0,-88],[8,92],[-20,-8]].map(([x,z])=>({x,z,h:Math.max(2,raw(x,z))}));
const ground=(x,z)=>{let h=raw(x,z);for(const s of SITES){const w=smooth(17,9,len(x-s.x,z-s.z));if(w>0)h+=(s.h-h)*w}return h};
const N1=SEG+1,grid=new Float32Array(N1*N1);for(let j=0;j<N1;j++)for(let i=0;i<N1;i++)grid[j*N1+i]=ground(i*CELL-SIZE/2,j*CELL-SIZE/2);
const H=(x,z)=>{const u=clamp((x+SIZE/2)/CELL,0,SEG-.001),v=clamp((z+SIZE/2)/CELL,0,SEG-.001),i=u|0,j=v|0,a=u-i,b=v-j,k=j*N1+i;return(grid[k]*(1-a)+grid[k+1]*a)*(1-b)+(grid[k+N1]*(1-a)+grid[k+N1+1]*a)*b};
// maisons : murs, avec une porte devant et une derrière. Un mur = une boîte {x0,x1,y0,y1,z0,z1}
const boxes=[],houses=SITES.slice(2).map((s,n)=>{
  const w=9,d=7,t=.3,h=3.3,y=s.h,B=[],add=(x0,x1,z0,z1,y0=y-1,y1=y+h)=>{const b={x0:s.x+x0,x1:s.x+x1,z0:s.z+z0,z1:s.z+z1,y0,y1};B.push(b);boxes.push(b)};
  add(-w/2,-w/2+t,-d/2,d/2);add(w/2-t,w/2,-d/2,-1);add(w/2-t,w/2,1,d/2);for(const z of[-d/2,d/2-t]){add(-w/2,-1.2,z,z+t);add(1.2,w/2,z,z+t);add(-1.2,1.2,z,z+t,y+2.5)}
  add(w/2-t,w/2,-1,1,y-1,y+1);add(-w/2-.5,w/2+.5,-d/2-.5,d/2+.5,y+h,y+h+.35);
  return{...s,B,col:['#ff9f5a','#7fc8ff','#ffd66b','#ff8fc0','#9be08a','#c9a6ff','#ffe9c4','#8fe3d6'][n]}});
const free=(x,z,r)=>len(x,z)<118&&!SITES.some(s=>len(x-s.x,z-s.z)<9+r);
const trees=[],rocks=[],crates=[];
for(let q=0;q<4000&&trees.length<230;q++){const x=(rnd()-.5)*240,z=(rnd()-.5)*240;if(free(x,z,1)&&H(x,z)>1.6&&!trees.some(t=>len(t.x-x,t.z-z)<4.5))trees.push({x,z,y:H(x,z),s:.8+rnd()*.7,r:.5,kind:rnd()<.5?0:1})}
for(let q=0;q<2000&&rocks.length<46;q++){const x=(rnd()-.5)*240,z=(rnd()-.5)*240,r=.9+rnd()*1.5;if(free(x,z,r)&&!trees.some(t=>len(t.x-x,t.z-z)<r+2))rocks.push({x,z,y:H(x,z),r,a:rnd()*6})}
const crate=(x,z)=>{const y=H(x,z);crates.push({x,z,y,x0:x-.65,x1:x+.65,z0:z-.65,z1:z+.65,y0:y-.2,y1:y+1.25})};
for(const s of houses){crate(s.x-3.2,s.z-2.2);if(rnd()<.6)crate(s.x+2.6,s.z+2.2)}
for(let q=0;q<900&&crates.length<34;q++){const x=(rnd()-.5)*220,z=(rnd()-.5)*220;if(free(x,z,1)&&H(x,z)>1.6&&!trees.some(t=>len(t.x-x,t.z-z)<2.4)&&!rocks.some(t=>len(t.x-x,t.z-z)<t.r+2))crate(x,z)}
// obstacles rangés par cases de 8 m pour aller vite
const hash=new Map(),hk=(x,z)=>(Math.floor(x/8)+99)*200+Math.floor(z/8)+99;
const put=(o,x0,x1,z0,z1,k)=>{for(let x=Math.floor((x0-1)/8);x<=Math.floor((x1+1)/8);x++)for(let z=Math.floor((z0-1)/8);z<=Math.floor((z1+1)/8);z++){const q=(x+99)*200+z+99;let c=hash.get(q);if(!c)hash.set(q,c={t:[],r:[],b:[]});c[k].push(o)}};
for(const o of trees)put(o,o.x-o.r,o.x+o.r,o.z-o.r,o.z+o.r,'t');for(const o of rocks)put(o,o.x-o.r,o.x+o.r,o.z-o.r,o.z+o.r,'r');for(const o of[...boxes,...crates])put(o,o.x0,o.x1,o.z0,o.z1,'b');
const NONE={t:[],r:[],b:[]},near=(x,z)=>hash.get(hk(x,z))||NONE;
const solid=(x,y,z)=>{const c=near(x,z);for(const b of c.b)if(!b.off&&x>b.x0&&x<b.x1&&z>b.z0&&z<b.z1&&y>b.y0&&y<b.y1)return b;for(const t of c.t)if(!t.off&&len(x-t.x,z-t.z)<.42&&y<t.y+3.4*t.s)return t;for(const r of c.r)if(len(x-r.x,(y-r.y)*1.25,z-r.z)<r.r)return r;return null};
function los(a,b,ya=1.6,yb=1.3){const dx=b.x-a.x,dy=b.y+yb-a.y-ya,dz=b.z-a.z,n=Math.ceil(len(dx,dz)/1.5);for(let k=1;k<n;k++){const f=k/n,x=a.x+dx*f,y=a.y+ya+dy*f,z=a.z+dz*f;if(H(x,z)>y)return false;for(const q of near(x,z).b)if(!q.off&&x>q.x0&&x<q.x1&&z>q.z0&&z<q.z1&&y>q.y0&&y<q.y1)return false}return true}
// déplacement avec collisions ; rend la hauteur du sol sous les pieds
function walk(u,dx,dz){
  let x=u.x+dx,z=u.z+dz;const d=len(x,z);if(d>EDGE){x*=EDGE/d;z*=EDGE/d}
  if(H(x,z)<-.7){const h0=H(u.x,u.z);if(H(x,z)<h0){x=u.x;z=u.z}}
  const c=near(x,z);let fl=H(x,z);
  for(const t of c.t)if(!t.off){const a=x-t.x,b=z-t.z,q=len(a,b)||.01,m=.95;if(q<m){x=t.x+a/q*m;z=t.z+b/q*m}}
  for(const t of c.r){const a=x-t.x,b=z-t.z,q=len(a,b)||.01,m=t.r+.35;if(q<m&&u.y<t.y+t.r*.75){x=t.x+a/q*m;z=t.z+b/q*m}}
  for(const b of c.b)if(!b.off){const px=clamp(x,b.x0,b.x1),pz=clamp(z,b.z0,b.z1),a=x-px,e=z-pz,q=len(a,e);if(q>=.42)continue;
    if(u.y>=b.y1-.45){fl=Math.max(fl,b.y1);continue}if(u.y+1.75<b.y0)continue;
    if(q>.001){x=px+a/q*.42;z=pz+e/q*.42}else{const o=[[x-b.x0,-1,0],[b.x1-x,1,0],[z-b.z0,0,-1],[b.z1-z,0,1]].sort((p,q)=>p[0]-q[0])[0];x+=o[1]*(o[0]+.42);z+=o[2]*(o[0]+.42)}}
  u.x=x;u.z=z;return Math.max(fl,H(x,z)>fl?H(x,z):fl);
}

/* ---------- la 3D ---------- */
let T=null,V=null,loading=null;
function load(){return loading||=new Promise((ok,no)=>{if(window.THREE)return ok();const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';s.onload=ok;s.onerror=()=>{loading=null;no()};document.head.append(s)})}
const M4=()=>new T.Matrix4(),hide=()=>M4().makeScale(0,0,0);
function world(){
  T=window.THREE;const ren=new T.WebGLRenderer({antialias:true,powerPreference:'high-performance'}),sc=new T.Scene(),cam=new T.PerspectiveCamera(74,1,.05,420);
  cam.rotation.order='YXZ';sc.add(cam);sc.background=new T.Color('#8fd3ff');sc.fog=new T.Fog('#a9defc',70,260);
  sc.add(new T.HemisphereLight('#e6f6ff','#6f8450',.62));const sun=new T.DirectionalLight('#fff2cf',.5);sun.position.set(60,90,40);sc.add(sun);
  const mat=(c,o={})=>new T.MeshLambertMaterial({color:c,...o}),mesh=(g,m,x=0,y=0,z=0,p=sc)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);p.add(q);return q};
  // sol en couleurs
  const pos=new Float32Array(N1*N1*3),col=new Float32Array(N1*N1*3),ix=[],C=new T.Color();
  for(let j=0;j<N1;j++)for(let i=0;i<N1;i++){const k=j*N1+i,x=i*CELL-SIZE/2,z=j*CELL-SIZE/2,h=grid[k],sl=Math.abs(grid[Math.min(k+1,N1*N1-1)]-h)+Math.abs(grid[Math.min(k+N1,N1*N1-1)]-h),n=Math.sin(x*.7+z*.31)*Math.cos(z*.53)*.035;
    pos.set([x,h,z],k*3);C.set(h<1.25?'#f4dc98':sl>2.7?'#a79c93':h>14?'#dfe9e4':h>9?'#6fb255':'#64c150');if(SITES.some(s=>len(x-s.x,z-s.z)<8.5))C.set('#d9b77a');C.offsetHSL(0,0,n);col.set([C.r,C.g,C.b],k*3);
    if(i<SEG&&j<SEG)ix.push(k,k+N1,k+1,k+1,k+N1,k+N1+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('color',new T.BufferAttribute(col,3));g.setIndex(ix);g.computeVertexNormals();mesh(g,new T.MeshLambertMaterial({vertexColors:true}));
  const sea=mesh(new T.PlaneGeometry(1200,1200),mat('#2f9fe0',{transparent:true,opacity:.86}),0,0,0);sea.rotation.x=-Math.PI/2;
  // arbres, rochers, caisses (dessinés en un seul lot chacun)
  const inst=(geo,m,n)=>{const q=new T.InstancedMesh(geo,m,n);q.frustumCulled=false;sc.add(q);return q},O=new T.Object3D(),setM=(q,k,x,y,z,s,ry=0,sy=s)=>{O.position.set(x,y,z);O.rotation.set(0,ry,0);O.scale.set(s,sy,s);O.updateMatrix();q.setMatrixAt(k,O.matrix)};
  const trunk=inst(new T.CylinderGeometry(.28,.42,3.4,7).translate(0,1.7,0),mat('#8a5a30'),trees.length),
    round=inst(new T.IcosahedronGeometry(1.9,1).translate(0,4.4,0),mat('#3f9e3c',{flatShading:true}),trees.length),pine=inst(new T.ConeGeometry(1.9,5,8).translate(0,4.8,0),mat('#2b7f4a',{flatShading:true}),trees.length),
    disc=inst(new T.CircleGeometry(1.7,14).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#123010',transparent:true,opacity:.2,depthWrite:false}),trees.length);
  const tree=(k)=>{const t=trees[k],s=t.off?0:t.s;setM(trunk,k,t.x,t.y-.2,t.z,s);setM(round,k,t.x,t.y,t.z,t.kind?0:s,t.x);setM(pine,k,t.x,t.y,t.z,t.kind?s:0,t.x);setM(disc,k,t.x,t.y+.1,t.z,s);for(const q of[trunk,round,pine,disc])q.instanceMatrix.needsUpdate=true};
  trees.forEach((_,k)=>tree(k));
  const rk=inst(new T.DodecahedronGeometry(1,0),mat('#9a96a3',{flatShading:true}),rocks.length);rocks.forEach((r,k)=>setM(rk,k,r.x,r.y,r.z,r.r,r.a,r.r*.8));
  const cc=document.createElement('canvas');cc.width=cc.height=64;const x=cc.getContext('2d');x.fillStyle='#c9833f';x.fillRect(0,0,64,64);x.strokeStyle='#7d4519';x.lineWidth=8;x.strokeRect(4,4,56,56);x.beginPath();x.moveTo(6,6);x.lineTo(58,58);x.moveTo(58,6);x.lineTo(6,58);x.stroke();x.fillStyle='#ffd21f';x.beginPath();x.arc(32,32,10,0,7);x.fill();
  const box=inst(new T.BoxGeometry(1.3,1.3,1.3),new T.MeshLambertMaterial({map:new T.CanvasTexture(cc)}),crates.length);const boxM=k=>{const b=crates[k];setM(box,k,b.x,b.y+.6,b.z,b.off?0:1);box.instanceMatrix.needsUpdate=true};crates.forEach((_,k)=>boxM(k));
  // maisons
  for(const h of houses){const wall=mat(h.col),roof=mat('#a8452f');h.B.forEach((b,k)=>mesh(new T.BoxGeometry(b.x1-b.x0,b.y1-b.y0,b.z1-b.z0),k===h.B.length-1?roof:wall,(b.x0+b.x1)/2,(b.y0+b.y1)/2,(b.z0+b.z1)/2));const p=mesh(new T.ConeGeometry(6.3,2.4,4).rotateY(Math.PI/4).scale(1.1,1,.88),mat('#c9583b',{flatShading:true}),h.x,h.h+4.8,h.z);void p}
  // drapeaux des deux camps, nuages
  for(const t of[0,1]){const s=SITES[t];mesh(new T.CylinderGeometry(.14,.14,11,6),mat('#ffffff'),s.x,s.h+5.5,s.z-7);mesh(new T.BoxGeometry(4.2,2.5,.12),mat(PAINT[t]),s.x+2.1,s.h+9.6,s.z-7)}
  const cl=new T.MeshBasicMaterial({color:'#ffffff',fog:false}),sg=new T.IcosahedronGeometry(1,1),clouds=[];for(let k=0;k<15;k++){const q=new T.Group();q.position.set((rnd()-.5)*420,58+rnd()*26,(rnd()-.5)*420);for(let j=0;j<4;j++){const m=mesh(sg,cl,(j-1.5)*7,rnd()*3,rnd()*5,q);m.scale.set(6+rnd()*4,3.4+rnd()*2,5+rnd()*3)}sc.add(q);clouds.push(q)}
  // tirs, taches, éclats
  const ballG=new T.SphereGeometry(.16,8,6),bm=PAINT.map(p=>new T.MeshBasicMaterial({color:p})),balls=Array.from({length:90},()=>{const q=mesh(ballG,bm[0]);q.visible=false;return q});
  const spG=new T.CircleGeometry(1,9),sm=PAINT.map(p=>new T.MeshBasicMaterial({color:p,polygonOffset:true,polygonOffsetFactor:-3,side:T.DoubleSide})),spl=Array.from({length:110},()=>{const q=mesh(spG,sm[0]);q.visible=false;return q});
  const spr=Array.from({length:100},()=>{const q=new T.Sprite(new T.SpriteMaterial({transparent:true,alphaTest:.05}));q.center.set(.5,6/220);q.scale.set(2.13,2.93,1);q.visible=false;sc.add(q);const d=mesh(new T.CircleGeometry(.6,14).rotateX(-Math.PI/2),new T.MeshBasicMaterial({color:'#123010',transparent:true,opacity:.28,depthWrite:false}));q.shade=d;return q});
  const mc={},mt=c=>mc[c]||=new T.MeshBasicMaterial({color:c,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-3});
  const rings=Array.from({length:14},()=>{const q=mesh(new T.TorusGeometry(1,.07,6,36).rotateX(Math.PI/2),new T.MeshBasicMaterial({transparent:true}));q.visible=false;return q}),beams=Array.from({length:6},()=>{const q=mesh(new T.CylinderGeometry(.09,.09,1,7).rotateX(Math.PI/2),new T.MeshBasicMaterial({transparent:true}));q.visible=false;return q}),holes=Array.from({length:4},()=>{const q=new T.Group();mesh(new T.SphereGeometry(1.1,18,14),new T.MeshBasicMaterial({color:'#0c0420'}),0,0,0,q);const r=mesh(new T.TorusGeometry(2.1,.22,8,40),new T.MeshBasicMaterial({color:'#b06bff'}),0,0,0,q);r.rotation.x=1.2;q.visible=false;sc.add(q);return q});
  const wall=mesh(new T.CylinderGeometry(1,1,120,64,1,true),new T.MeshBasicMaterial({color:'#8a3cff',transparent:true,opacity:.3,side:T.DoubleSide,depthWrite:false,fog:false}));
  // le bus volant : moitié rouge, moitié bleu, avec des ailes et des hélices (l'avant est vers -z)
  const bus=new T.Group(),bx=(w,h,d,c,x,y,z)=>mesh(new T.BoxGeometry(w,h,d),mat(c),x,y,z,bus),props=[];
  bx(1.8,2.6,9.4,PAINT[0],-.9,0,0);bx(1.8,2.6,9.4,PAINT[1],.9,0,0);bx(3.3,.35,8.9,'#ffffff',0,1.45,0);bx(3.7,.3,9.5,'#ffd21f',0,-.55,0);
  for(const q of[-1,1])for(let k=0;k<4;k++)bx(.08,1,1.5,'#bfeaff',q*1.81,.55,-3+k*2);bx(3,1.1,.08,'#bfeaff',0,.5,-4.72);bx(2.4,1,.08,'#1c1330',0,.4,4.72);
  for(const q of[-1,1]){bx(5.6,.24,2,q<0?PAINT[0]:PAINT[1],q*4.5,.1,-.4);bx(1.2,.3,2.05,'#ffd21f',q*7.4,.1,-.4);const e=mesh(new T.CylinderGeometry(.5,.42,1.7,12).rotateX(Math.PI/2),mat('#1c1330'),q*4.6,.1,-1.5,bus);void e;const p=new T.Group();p.position.set(q*4.6,.1,-2.5);mesh(new T.BoxGeometry(3,.26,.08),mat('#ffffff'),0,0,0,p);mesh(new T.BoxGeometry(.26,3,.08),mat('#ffffff'),0,0,0,p);mesh(new T.SphereGeometry(.28,10,8),mat('#ffd21f'),0,0,0,p);bus.add(p);props.push(p);
    mesh(new T.SphereGeometry(.3,10,8),new T.MeshBasicMaterial({color:'#fff6b0'}),q*1.15,-.75,-4.75,bus);for(const z of[-2.9,2.9])mesh(new T.CylinderGeometry(.62,.62,.4,14).rotateZ(Math.PI/2),mat('#1c1330'),q*1.6,-1.4,z,bus);bx(2.2,.2,1.3,'#ffd21f',q*1.6,1.2,4.6)}
  bx(.24,2,1.6,'#ffd21f',0,2.4,4);bus.visible=false;sc.add(bus);
  // les parachutes : une voile rayée aux couleurs du clan et ses fils
  const vm={},voile=e=>{const o=R.chute(e);return vm[o.m+o.a+o.b]||=(()=>{const t=new T.CanvasTexture(R.toile(o));return new T.MeshLambertMaterial({map:t,side:T.DoubleSide,emissive:'#ffffff',emissiveMap:t,emissiveIntensity:.3})})()};
  const vg=new T.SphereGeometry(2.3,24,8,0,TAU,0,Math.PI*.42).scale(1,.8,1),fg=new T.BufferGeometry();{const L=[];for(let k=0;k<8;k++){const a=k*TAU/8;L.push(Math.cos(a)*2.22,.45,Math.sin(a)*2.22,0,-2.5,0)}fg.setAttribute('position',new T.Float32BufferAttribute(L,3))}
  const rouge=mat(PAINT[0]),chutes=Array.from({length:100},()=>{const q=new T.Group();q.v=mesh(vg,rouge,0,0,0,q);q.add(new T.LineSegments(fg,new T.LineBasicMaterial({color:'#ffffff'})));q.visible=false;sc.add(q);return q});
  const esp=new T.Sprite(new T.SpriteMaterial({transparent:true,depthTest:false,fog:false}));esp.renderOrder=9;esp.visible=false;cam.add(esp);
  const hand=new T.Group();hand.scale.setScalar(.72);cam.add(hand);
  return{esp,bus,props,voile,chutes,ren,sc,cam,tree,boxM,clouds,balls,bm,spl,sm,spr,hand,wall,mt,rings,beams,holes,sp:0,held:'',tex:{}};
}
// personnage en image : de face ou de dos, deux pas de marche
function tex(t,i,back,ph){
  const k=t+''+i+back+ph+JSON.stringify(R.tenue(t,i));if(V.tex[k])return V.tex[k];
  const m=R.img(t,i);if(!m.complete||!m.naturalWidth)return null;const b=back?R.backImg(t,i):m;if(!b)return null;
  const cv=document.createElement('canvas');cv.width=160;cv.height=220;const c=cv.getContext('2d'),h=150,x=80,y=214,s=ph?h*.1:-h*.1;
  c.fillStyle=t?'#082a7a':'#7d0d17';for(const q of[-1,1]){c.beginPath();c.roundRect(x+q*h*.11-h*.07,y-h*.24-Math.max(0,s*q)*.8,h*.15,h*.24,h*.05);c.fill()}
  c.drawImage(b,x-h*.396,y-h*.16-h*1.0585,h*.792,h*1.0585);
  if(!back){c.fillStyle='#ffd21f';c.strokeStyle='#1c1330';c.lineWidth=4;c.beginPath();c.arc(x+34,y-54,15,0,7);c.fill();c.stroke();c.fillStyle=PAINT[t];c.beginPath();c.arc(x+34,y-54,7,0,7);c.fill()}
  const q=new T.CanvasTexture(cv);q.minFilter=T.LinearFilter;return V.tex[k]=q;
}
// ce que l'on tient en main
function holdModel(u){
  const id=u.sel<2?u.arm[u.sel].n+u.t:u.sel;if(V.held===id)return;V.held=id;while(V.hand.children.length)V.hand.remove(V.hand.children[0]);
  const mat=c=>new T.MeshLambertMaterial({color:c,emissive:c,emissiveIntensity:.18}),add=(g,c,x,y,z,rx=0,rz=0)=>{const m=new T.Mesh(g,mat(c));m.position.set(x,y,z);m.rotation.set(rx,0,rz);V.hand.add(m)},B=(x,y,z)=>new T.BoxGeometry(x,y,z),Cy=(r,R2,l)=>new T.CylinderGeometry(r,R2,l,14);
  if(u.sel<2){const a=u.arm[u.sel],p=a.p.map(q=>q[1]).filter(c=>c!=='T'),big=a.slot?1.25:1;
    add(B(.13*big,.15*big,.36),p[0],0,0,-.16);add(B(.08,.2,.1),p[2]||p[1],0,-.15,.08,.25);add(Cy(.05*big,.05*big,.42),p[1],0,.02,-.48,Math.PI/2);add(Cy(.07*big,.06*big,.1),PAINT[u.t],0,.02,-.7,Math.PI/2);
    if(a.v>800){add(Cy(.045,.045,.3),'#1c1330',0,.14,-.1,Math.PI/2);add(Cy(.04,.04,.02),'#8ffcff',0,.14,.06,Math.PI/2)}else add(new T.SphereGeometry(.1*big,14,10),PAINT[u.t],0,.16*big,-.05);
    add(new T.SphereGeometry(.09,10,8),'#f7c9a0',0,-.17,.14)}
  else if(u.sel===2){add(B(.34,.05,.16),'#f2c9a0',0,0,-.3,.5);add(B(.13,.06,.165),'#ffffff',0,.004,-.3,.5);add(B(.09,.07,.03),'#e0232e',0,.008,-.3,.5);add(B(.03,.07,.09),'#e0232e',0,.008,-.3,.5)}
  else{add(Cy(.03,.035,.85),'#9a6233',0,.05,-.25,-.35);add(B(.62,.09,.09),'#c3ccdd',0,.42,-.42,-.35);add(new T.ConeGeometry(.05,.2,6),'#e7ecf5',-.4,.42,-.42,0,Math.PI/2);add(new T.ConeGeometry(.05,.2,6),'#e7ecf5',.4,.42,-.42,0,-Math.PI/2);add(new T.SphereGeometry(.09,10,8),'#f7c9a0',0,-.18,-.16)}
}

/* ---------- commandes : souris, clavier, doigt ---------- */
const K=new Set(),live=()=>R.arcade.G===G&&R.arcade.running&&!R.arcade.paused;
let noLock=false,mx=0,my=0,clicks=0,taps=0,edge=0,finger=null;
const cv=document.getElementById('cv'),wrapEl=document.getElementById('wrap');
const lock=()=>{if(noLock||matchMedia('(pointer:coarse)').matches)return;try{const p=cv.requestPointerLock();p?.catch?.(()=>{noLock=true})}catch(e){noLock=true}};
document.addEventListener('pointerlockerror',()=>{noLock=true});
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&live())R.arcade.pause(true)});
addEventListener('keydown',e=>{if(!live()||e.ctrlKey||e.metaKey)return;const k=e.key.toLowerCase();if(!e.repeat&&S().me)press(k);K.add(k.length===1?k:e.code)});
addEventListener('keyup',e=>{K.delete(e.key.toLowerCase());K.delete(e.code)});addEventListener('blur',()=>K.clear());
document.addEventListener('mousemove',e=>{if(!live())return;if(document.pointerLockElement===cv||noLock){mx+=clamp(e.movementX,-200,200);my+=clamp(e.movementY,-200,200)}
  if(noLock&&e.target===cv){const r=cv.getBoundingClientRect(),f=(e.clientX-r.left)/r.width;edge=f<.12?-1:f>.88?1:0}else edge=0});
cv.addEventListener('mousedown',e=>{if(!live()||performance.now()-taps<250)return;if(document.pointerLockElement!==cv&&!noLock)return lock();if(e.button===0)clicks--;else if(e.button===2)clicks++});
wrapEl.addEventListener('contextmenu',e=>{if(R.arcade.G===G)e.preventDefault()});
wrapEl.addEventListener('wheel',e=>{if(live()){clicks+=Math.sign(e.deltaY);e.preventDefault()}},{passive:false});
cv.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'&&live()&&!finger){finger={id:e.pointerId,x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)}});
cv.addEventListener('pointermove',e=>{if(finger?.id===e.pointerId){mx+=(e.clientX-finger.x)*2.2;my+=(e.clientY-finger.y)*2.2;finger.x=e.clientX;finger.y=e.clientY}});
for(const n of['pointerup','pointercancel'])cv.addEventListener(n,e=>{if(finger?.id===e.pointerId)finger=null});
const S=()=>G.state||{};
function press(k){const u=S().me;if(k==='q')G.pick(u,u.sel===3?u.old:3);else if('123'.includes(k)&&k)G.pick(u,+k-1);else if(k==='&'||k==='é'||k==='"')G.pick(u,'&é"'.indexOf(k));else if(k==='e'||k==='r')G.reload(u);else if(k==='f')G.power(u)}

/* ---------- les pouvoirs ----------
   n nom, d description, cd recharge (s), rng distance à laquelle un robot s'en sert, me:1 = sert à se protéger, go(jeu, joueur, direction) */
const shot=(G,u,d,o)=>{for(let k=0;k<(o.n||1);k++){const a=Math.atan2(d[0],d[2])+((k-((o.n||1)-1)/2)*(o.fan||0))+(Math.random()-.5)*(o.spr||0),h=len(d[0],d[2]),v=o.v||34;
  G.state.B.push({x:u.x+d[0]*.7,y:u.y+1.4+d[1]*.7,z:u.z+d[2]*.7,vx:Math.sin(a)*h*v,vy:(d[1]+(o.up||0))*v+(Math.random()-.5)*(o.spr||0)*8,vz:Math.cos(a)*h*v,l:o.l||2,t:u.t,u,dmg:o.dmg*(u.human?1:u.pow),rad:o.rad||0,bo:0,sz:o.sz||1.6,col:o.col,home:o.home,g:o.g,fx:o.fx})}};
const around=(G,u,r)=>G.state.U.filter(e=>foe(e,u)&&e.dead<=0&&!e.fly&&len(e.x-u.x,e.z-u.z)<r&&Math.abs(e.y-u.y)<6).sort((a,b)=>len(a.x-u.x,a.z-u.z)-len(b.x-u.x,b.z-u.z));
const flat=d=>{const h=len(d[0],d[2])||1;return[d[0]/h,d[2]/h]};
const ring=(G,u,r,col)=>G.state.fx.push({k:'ring',x:u.x,y:u.y+.5,z:u.z,r,col,l:.6,m:.6}),beam=(G,u,e,col)=>G.state.fx.push({k:'beam',x:u.x,y:u.y+1.2,z:u.z,X:e.x,Y:e.y+1.2,Z:e.z,col,l:.3,m:.3});
const POW=R.POWERS={
  base:{n:'Turbo',d:'Tu cours beaucoup plus vite pendant 4 secondes',c:'#ff8a1f',cd:14,me:1,go:(G,u)=>{u.fast=4}},
  phenix:{n:'Boules de feu',d:'Lance 3 boules de feu qui explosent',c:'#ff6a1f',cd:12,rng:40,go:(G,u,d)=>shot(G,u,d,{n:3,fan:.1,v:36,dmg:30,rad:2.6,sz:3,col:'#ff6a1f'})},
  dragon:{n:'Souffle de feu',d:'Crache un grand nuage de flammes de près',c:'#ff3b1f',cd:12,rng:11,go:(G,u,d)=>shot(G,u,d,{n:14,fan:.05,spr:.3,v:24,l:.5,dmg:9,sz:2.6,col:'#ff8a1f'})},
  yeti:{n:'Boule de neige géante',d:'Une énorme boule de neige qui ralentit',c:'#bfeaff',cd:12,rng:30,go:(G,u,d)=>shot(G,u,d,{v:26,up:.06,dmg:35,rad:4.5,sz:6,col:'#ffffff',g:7,fx:'slow'})},
  pingouin:{n:'Glissade',d:'Glisse à toute vitesse et renverse les autres',c:'#5df2ff',cd:10,rng:16,go:(G,u,d)=>{const f=flat(d);u.dash={t:.9,x:f[0],z:f[1],sp:23,dmg:30,hit:[]}}},
  ninja:{n:'Étoiles ninja',d:'Lance 5 étoiles en éventail',c:'#2f2a4a',cd:10,rng:26,go:(G,u,d)=>shot(G,u,d,{n:5,fan:.07,v:52,dmg:16,sz:1.5,col:'#3a3560'})},
  chat:{n:'Bond de chat',d:'Un saut géant pour passer partout',c:'#f29a3a',cd:7,me:1,go:(G,u)=>{u.vy=17;u.y+=.3;u.air=true}},
  robot:{n:'Missiles',d:'2 missiles qui suivent les adversaires',c:'#98a4bb',cd:14,rng:40,go:(G,u,d)=>shot(G,u,d,{n:2,fan:.5,v:24,l:3.4,dmg:30,rad:2.4,sz:2.4,col:'#c3ccdd',home:1})},
  alien:{n:'Téléportation',d:'Te téléporte 16 mètres devant toi',c:'#7ed957',cd:11,me:1,go:(G,u,d)=>{const f=flat(d);ring(G,u,3,'#7ed957');for(let k=16;k>2;k--){const x=u.x+f[0]*k,z=u.z+f[1]*k,y=H(x,z);if(len(x,z)<EDGE-2&&y>.3&&!solid(x,y+.6,z)&&!solid(x,y+1.5,z)){u.x=x;u.z=z;u.y=y;break}}ring(G,u,3,'#7ed957')}},
  panda:{n:'Peau épaisse',d:'Donne un bouclier de 50',c:'#39d3ff',cd:18,me:1,go:(G,u)=>{u.sh=Math.max(u.sh,50);ring(G,u,2.5,'#39d3ff')}},
  grenouille:{n:'Langue géante',d:'Attrape un adversaire et le tire vers toi',c:'#54b948',cd:12,rng:24,go:(G,u,d)=>{const f=flat(d),e=around(G,u,27).find(e=>((e.x-u.x)*f[0]+(e.z-u.z)*f[1])/len(e.x-u.x,e.z-u.z)>.8&&los(u,e));if(!e)return false;const D=len(e.x-u.x,e.z-u.z);beam(G,u,e,'#ff5fb0');e.dash={t:Math.max(0,(D-2.5)/26),x:(u.x-e.x)/D,z:(u.z-e.z)/D,sp:26};G.damage(e,20*(u.human?1:u.pow),u)}},
  lion:{n:'Rugissement',d:'Repousse et ralentit tous ceux autour de toi',c:'#ffb52e',cd:13,rng:9,go:(G,u)=>{ring(G,u,11,'#ffb52e');for(const e of around(G,u,11)){const D=len(e.x-u.x,e.z-u.z)||1;e.dash={t:.35,x:(e.x-u.x)/D,z:(e.z-u.z)/D,sp:22};e.slowT=2.5;G.damage(e,28*(u.human?1:u.pow),u)}}},
  pirate:{n:'Boulet de canon',d:'Un gros boulet qui fait une grande explosion',c:'#3a3344',cd:14,rng:34,go:(G,u,d)=>shot(G,u,d,{v:30,up:.12,dmg:55,rad:5.5,sz:5,col:'#2b2733',g:12})},
  zombie:{n:'Vol de vie',d:'Prend 30 de vie à un adversaire proche',c:'#94b87c',cd:11,rng:11,go:(G,u)=>{const e=around(G,u,13).find(e=>los(u,e));if(!e)return false;beam(G,u,e,'#7ed957');G.damage(e,30,u);u.hp=Math.min(100,u.hp+30)}},
  licorne:{n:'Arc-en-ciel',d:'Rend 40 de vie à toi et à tes amis proches',c:'#ff7cc4',cd:17,me:1,hurt:1,go:(G,u)=>{ring(G,u,12,'#ff7cc4');ring(G,u,8,'#ffd21f');for(const e of G.state.U)if(!foe(e,u)&&e.dead<=0&&len(e.x-u.x,e.z-u.z)<12)e.hp=Math.min(100,e.hp+40)}},
  fantome:{n:'Invisible',d:'Personne ne te voit pendant 6 secondes',c:'#e2defa',cd:17,me:1,go:(G,u)=>{u.invis=6;ring(G,u,2.5,'#ffffff')}},
  requin:{n:'Morsure',d:'Fonce sur l\'adversaire et le croque',c:'#6ba3c4',cd:10,rng:10,go:(G,u,d)=>{const f=flat(d);u.dash={t:.42,x:f[0],z:f[1],sp:27,dmg:45,hit:[]}}},
  momie:{n:'Bandelettes',d:'Emballe un adversaire : il ne peut plus bouger',c:'#efe3c2',cd:12,rng:28,go:(G,u,d)=>shot(G,u,d,{v:44,dmg:18,sz:2.6,col:'#efe3c2',fx:'root'})},
  astronaute:{n:'Jetpack',d:'Vole pendant 4 secondes : garde « Sauter » appuyé pour monter',c:'#f3f5fb',cd:14,me:1,go:(G,u)=>{u.jet=4;u.vy=11;u.y+=.3}},
  or:{n:'Invincible',d:'Rien ne peut te blesser pendant 3 secondes',c:'#ffcf33',cd:19,me:1,hurt:1,go:(G,u)=>{u.gold=3;ring(G,u,3,'#ffcf33')}},
  galaxie:{n:'Trou noir',d:'Un trou noir qui aspire les adversaires',c:'#8a3cff',cd:17,rng:22,go:(G,u,d)=>{const f=flat(d),e=around(G,u,24).find(e=>((e.x-u.x)*f[0]+(e.z-u.z)*f[1])/len(e.x-u.x,e.z-u.z)>.85),D=e?len(e.x-u.x,e.z-u.z):13,x=u.x+f[0]*D,z=u.z+f[1]*D;G.state.holes.push({x,z,y:H(x,z)+1.6,l:3,u,tick:0})}},
  citrouille:{n:'Citrouilles',d:'Lance 3 citrouilles qui explosent',c:'#ff8a1f',cd:12,rng:26,go:(G,u,d)=>shot(G,u,d,{n:3,fan:.18,v:26,up:.12,dmg:26,rad:3.2,sz:3.4,col:'#ff8a1f',g:9})},
  lave:{n:'Volcan',d:'Des boules de lave partent tout autour de toi',c:'#ff5a1f',cd:13,rng:12,go:(G,u,d)=>{ring(G,u,6,'#ff5a1f');shot(G,u,[d[0],.05,d[2]],{n:12,fan:Math.PI/6,v:24,l:.7,dmg:26,rad:2,sz:3,col:'#ff5a1f'})}},
  dino:{n:'Charge',d:'Fonce tout droit et bouscule tout le monde',c:'#3f9e3c',cd:11,rng:18,go:(G,u,d)=>{const f=flat(d);ring(G,u,3,'#3f9e3c');u.dash={t:1,x:f[0],z:f[1],sp:22,dmg:48,hit:[]}}},
  vampire:{n:'Chauves-souris',d:'4 chauves-souris qui suivent les adversaires',c:'#7a1a4d',cd:13,rng:36,go:(G,u,d)=>shot(G,u,d,{n:4,fan:.35,v:22,l:3.2,dmg:17,sz:2.2,col:'#3a1030',home:1})},
  poulpe:{n:'Jet d\'encre',d:'Une grosse tache d\'encre qui ralentit',c:'#b04ae0',cd:12,rng:28,go:(G,u,d)=>shot(G,u,d,{n:3,fan:.22,v:28,up:.06,dmg:24,rad:3.6,sz:3.6,col:'#4a1a70',g:7,fx:'slow'})},
  gorille:{n:'Poings au sol',d:'Tape le sol et fait sauter tous ceux autour',c:'#6b7690',cd:12,rng:8,go:(G,u)=>{ring(G,u,10,'#98a4bb');for(const e of around(G,u,10)){e.vy=11;e.y+=.3;e.air=true;G.damage(e,38*(u.human?1:u.pow),u)}}},
  sorciere:{n:'Potion magique',d:'Lance une potion qui explose et ralentit',c:'#7ed957',cd:12,rng:28,go:(G,u,d)=>shot(G,u,d,{v:27,up:.1,dmg:42,rad:5,sz:4,col:'#7ed957',g:9,fx:'slow'})},
  plante:{n:'Lianes',d:'Des lianes attrapent 3 adversaires proches',c:'#23874a',cd:14,rng:13,go:(G,u)=>{const L=around(G,u,15).filter(e=>los(u,e)).slice(0,3);if(!L.length)return false;for(const e of L){beam(G,u,e,'#3dbb6a');if(e.gold<=0&&e.inv<=0)e.rootT=2.2;G.damage(e,18*(u.human?1:u.pow),u)}}},
  samourai:{n:'Coup de sabre',d:'Traverse les adversaires d\'un seul coup rapide',c:'#e0232e',cd:10,rng:9,go:(G,u,d)=>{const f=flat(d);ring(G,u,2.5,'#ffffff');u.dash={t:.32,x:f[0],z:f[1],sp:34,dmg:52,hit:[]}}},
  cristal:{n:'Pluie de cristaux',d:'7 cristaux explosifs, et un petit bouclier',c:'#8ffcff',cd:14,rng:32,go:(G,u,d)=>{u.sh=Math.min(50,u.sh+20);shot(G,u,d,{n:7,fan:.08,v:44,dmg:20,rad:1.8,sz:2.2,col:'#8ffcff'})}},
  megarobot:{n:'Super missiles',d:'4 missiles qui suivent les adversaires, et un petit bouclier',c:'#ffcf33',cd:15,rng:40,go:(G,u,d)=>{u.sh=Math.min(50,u.sh+20);shot(G,u,d,{n:4,fan:.4,v:25,l:3.4,dmg:26,rad:2.4,sz:2.6,col:'#ffcf33',home:1})}},
  loup:{n:'Hurlement',d:'Ralentit tous les adversaires autour et te fait courir vite',c:'#5f739b',cd:13,rng:10,go:(G,u)=>{ring(G,u,12,'#8fa3c7');u.fast=4;for(const e of around(G,u,12)){e.slowT=3;G.damage(e,24*(u.human?1:u.pow),u)}}},
  pharaon:{n:'Tempête de sable',d:'Un grand nuage de sable qui ralentit',c:'#e8c477',cd:13,rng:22,go:(G,u,d)=>shot(G,u,d,{n:9,fan:.08,spr:.12,v:27,l:1,dmg:14,rad:1.8,sz:3,col:'#e8c477',fx:'slow'})},
  dragonor:{n:'Feu d\'or',d:'5 boules de feu dorées, et rien ne te blesse pendant 1 seconde',c:'#ffcf33',cd:14,rng:38,go:(G,u,d)=>{u.gold=Math.max(u.gold,1);shot(G,u,d,{n:5,fan:.11,v:37,dmg:28,rad:2.7,sz:3.2,col:'#ffcf33'})}},
  bonhomme:{n:'Bataille de neige',d:'8 boules de neige qui ralentissent',c:'#ffffff',cd:12,rng:26,go:(G,u,d)=>shot(G,u,d,{n:8,fan:.07,spr:.08,v:32,dmg:13,rad:1.5,sz:2.6,col:'#ffffff',g:4,fx:'slow'})},
  soleil:{n:'Rayons du soleil',d:'Des rayons partent tout autour de toi',c:'#ffd21f',cd:13,rng:14,go:(G,u,d)=>{ring(G,u,8,'#ffd21f');shot(G,u,[d[0],.03,d[2]],{n:16,fan:Math.PI/8,v:30,l:.7,dmg:24,rad:1.6,sz:2.2,col:'#ffd21f'})}},
  cornet:{n:'Glace magique',d:'Te rend 35 de vie et te donne un petit bouclier',c:'#ff9ad0',cd:16,me:1,hurt:1,go:(G,u)=>{u.hp=Math.min(100,u.hp+35);u.sh=Math.min(50,u.sh+25);ring(G,u,3,'#ff9ad0')}},
  tortue:{n:'Carapace',d:'Bouclier de 50, et rien ne te blesse pendant 1,5 seconde',c:'#7ed957',cd:18,me:1,hurt:1,go:(G,u)=>{u.sh=50;u.gold=1.5;ring(G,u,3,'#7ed957')}},
  lunaire:{n:'Saut lunaire',d:'Un saut immense, puis tu planes un moment',c:'#d9d6e8',cd:12,me:1,go:(G,u)=>{u.vy=15;u.y+=.3;u.air=true;u.jet=2.5}},
  tigre:{n:'Bond du tigre',d:'Bondit sur l\'adversaire et le griffe',c:'#ff8a1f',cd:10,rng:12,go:(G,u,d)=>{const f=flat(d);u.dash={t:.48,x:f[0],z:f[1],sp:27,dmg:46,hit:[]}}},
  legende:{n:'Rouge et bleu',d:'6 boules rouges et bleues qui suivent les adversaires, et un bouclier',c:'#ffd21f',cd:15,rng:36,go:(G,u,d)=>{u.sh=Math.min(50,u.sh+25);for(const[c,s]of[['#e0232e',-1],['#1558e6',1]]){const a=Math.atan2(d[0],d[2])+s*.35;shot(G,u,[Math.sin(a),d[1],Math.cos(a)],{n:3,fan:.16,v:27,l:3,dmg:20,rad:2,sz:2.6,col:c,home:1})}}},
  temple:{n:'Poing de pierre',d:'Le sol tremble : tout le monde saute et reste bloqué',c:'#8f9a86',cd:15,rng:10,go:(G,u)=>{ring(G,u,12,'#3dbb6a');u.sh=Math.min(50,u.sh+15);for(const e of around(G,u,12)){e.vy=10;e.y+=.3;e.air=true;if(e.gold<=0&&e.inv<=0)e.rootT=1.8;G.damage(e,40*(u.human?1:u.pow),u)}}},
  krakenroi:{n:'Tourbillon',d:'Un tourbillon attire tous ceux autour de toi et les ralentit',c:'#1cc4bd',cd:14,rng:12,go:(G,u)=>{const L=around(G,u,14).filter(e=>los(u,e));if(!L.length)return false;for(const r of[5,9,14])ring(G,u,r,'#1cc4bd');for(const e of L){const D=len(e.x-u.x,e.z-u.z)||1;beam(G,u,e,'#0b7f86');e.dash={t:Math.max(0,(D-3)/26),x:(u.x-e.x)/D,z:(u.z-e.z)/D,sp:26};e.slowT=2.5;G.damage(e,30*(u.human?1:u.pow),u)}}},
  krakenor:{n:'Tourbillon d\'or',d:'Un tourbillon attire tous ceux autour de toi et te donne un bouclier de 30',c:'#ffcf33',cd:14,rng:12,go:(G,u)=>{const L=around(G,u,14).filter(e=>los(u,e));if(!L.length)return false;u.sh=Math.max(u.sh,30);for(const r of[5,9,14])ring(G,u,r,'#ffcf33');for(const e of L){const D=len(e.x-u.x,e.z-u.z)||1;beam(G,u,e,'#e09a00');e.dash={t:Math.max(0,(D-3)/26),x:(u.x-e.x)/D,z:(u.z-e.z)/D,sp:26};G.damage(e,30*(u.human?1:u.pow),u)}}},
  neptune:{n:'Grande vague',d:'Une vague de 9 boules d\'eau qui ralentit',c:'#39d3ff',cd:14,rng:26,go:(G,u,d)=>{ring(G,u,4,'#39d3ff');shot(G,u,d,{n:9,fan:.13,v:30,l:1.1,dmg:24,rad:2.4,sz:3.4,col:'#39d3ff',fx:'slow'})}},
  mage:{n:'Pluie d\'étoiles',d:'8 étoiles qui suivent les adversaires',c:'#ffd21f',cd:15,rng:38,go:(G,u,d)=>shot(G,u,d,{n:8,fan:.17,v:26,l:3,dmg:17,rad:1.8,sz:2,col:'#ffd21f',home:1})},
  toucan:{n:'Pluie de fruits',d:'6 fruits qui explosent',c:'#ff8a1f',cd:12,rng:28,go:(G,u,d)=>shot(G,u,d,{n:6,fan:.1,spr:.1,v:28,up:.1,dmg:18,rad:2.4,sz:2.8,col:'#ff8a1f',g:8})},
  serpent:{n:'Venin royal',d:'3 jets de venin qui suivent et ralentissent',c:'#54b948',cd:13,rng:34,go:(G,u,d)=>shot(G,u,d,{n:3,fan:.3,v:26,l:3,dmg:26,rad:2,sz:2.6,col:'#54b948',home:1,fx:'slow'})},
  crabe:{n:'Grosses pinces',d:'Attrape 2 adversaires proches et les bloque',c:'#ff5a3c',cd:13,rng:11,go:(G,u)=>{const L=around(G,u,13).filter(e=>los(u,e)).slice(0,2);if(!L.length)return false;for(const e of L){beam(G,u,e,'#ff5a3c');if(e.gold<=0&&e.inv<=0)e.rootT=2.2;G.damage(e,32*(u.human?1:u.pow),u)}}},
  kraken:{n:'Tentacules',d:'4 tentacules bloquent les adversaires, et un petit bouclier pour toi',c:'#ffcf33',cd:15,rng:15,go:(G,u)=>{const L=around(G,u,17).filter(e=>los(u,e)).slice(0,4);if(!L.length)return false;u.sh=Math.min(50,u.sh+20);for(const e of L){beam(G,u,e,'#ffcf33');if(e.gold<=0&&e.inv<=0)e.rootT=2;G.damage(e,28*(u.human?1:u.pow),u)}}},
  hibou:{n:'Vol silencieux',d:'Invisible 4 secondes, et tu planes',c:'#7a52b5',cd:15,me:1,go:(G,u)=>{u.invis=4;u.vy=10;u.y+=.3;u.air=true;u.jet=1.8;ring(G,u,2.5,'#7a52b5')}},
  roinuit:{n:'Nuit noire',d:'Ralentit tout le monde autour, et tu deviens invisible 2 secondes',c:'#9a7bff',cd:15,rng:12,go:(G,u)=>{ring(G,u,15,'#9a7bff');u.invis=2;for(const e of around(G,u,15)){e.slowT=3;G.damage(e,30*(u.human?1:u.pow),u)}}},
  cyborg:{n:'Rayon laser',d:'Un laser instantané qui va très loin',c:'#ff3b4a',cd:12,rng:50,go:(G,u,d)=>{let k=1,e=null;for(;k<75;k+=.5){const x=u.x+d[0]*k,y=u.y+1.45+d[1]*k,z=u.z+d[2]*k;e=G.state.U.find(e=>foe(e,u)&&e.dead<=0&&y>e.y-.1&&y<e.y+2.3&&len(e.x-x,e.z-z)<.8);if(e||y<H(x,z)||solid(x,y,z))break}beam(G,u,{x:u.x+d[0]*k,y:u.y+.25+d[1]*k,z:u.z+d[2]*k},'#ff3b4a');if(e)G.damage(e,45*(u.human?1:u.pow),u)}}
};
for(const[k,[b,,or]]of Object.entries(R.VARI))POW[k]=or?{...POW[b],d:POW[b].d+'. Il se recharge plus vite',cd:POW[b].cd-(or>1?8:5)}:POW[b];
POW.dragonglace={n:'Souffle de glace',d:'Crache un nuage glacé qui ralentit',c:'#8ffcff',cd:12,rng:11,go:(G,u,d)=>shot(G,u,d,{n:14,fan:.05,spr:.3,v:24,l:.5,dmg:9,rad:1.2,sz:2.6,col:'#bfeaff',fx:'slow'})};
POW['s3n-perso2']={...POW.dragonglace,n:'Souffle des mers'};POW['s4p-perso1']={...POW.dragonor,n:'Feu de la nuit',d:'5 boules de feu bleues, et rien ne te blesse pendant 1 seconde'};
const powOf=u=>POW[R.tenue(u.t,u.i).perso]||POW.base;

// un endroit au hasard dans un cercle, sur la terre ferme
const coin=(X,Z,r)=>{for(let q=0;q<12;q++){const a=Math.random()*TAU,d=Math.sqrt(Math.random())*r,x=X+Math.cos(a)*d,z=Z+Math.sin(a)*d;if(len(x,z)<112&&H(x,z)>1.4&&!solid(x,H(x,z)+1,z))return[x,z]}return[X,Z]};
/* ---------- le jeu ---------- */
const G=R.games.ile={
  title:'Battle Royale',short:'Battle Royale',get pitch(){const p=powOf({t:R.me(),i:0});return`En 3D, à la première personne, sur une grande île. Jusqu'à 100 joueurs : le dernier debout gagne !<br><b>Ton pouvoir (touche F) : ${p.n}.</b> ${p.d}. Change de personnage à la boutique pour changer de pouvoir.<br><b>Ton skin : ${R.rarete(R.tenue(R.me(),0).perso)[0]}.</b> Dégâts +${R.rarete(R.tenue(R.me(),0).perso)[1]} %.`},action:'Tirer',second:'Sauter',quitKey:'z',state:null,
  fields:[{k:'m',label:'Mode',o:[['cent','Chacun pour soi : 100 joueurs'],['solo','Chacun pour soi : 10 joueurs'],['clan5','5 contre 5 : dernier clan debout'],['clan','5 contre 5 : premier à 25 points']]},{k:'level',label:'Difficulté',o:[['facile','Facile'],['normal','Normal'],['difficile','Difficile']]},{k:'sens',label:'Vitesse du regard',o:[['normal','Normale'],['lent','Lente'],['rapide','Rapide']]}],
  get help(){return[['Le but',['<b>5 contre 5</b> : une seule vie chacun, et le dernier clan debout gagne ! Si tu es éliminé, tu regardes ton clan finir.','<b>Chacun pour soi</b> : 100 ou 10 joueurs, une seule vie, le dernier encore en jeu gagne. Rouge ou bleu, tout le monde est ton adversaire !','Au début, tout le monde est dans le <b>bus volant</b>. Saute quand tu veux avec <b>Espace</b>, dirige-toi en l\'air, et ouvre ton <b>parachute</b> avec Espace (sinon il s\'ouvre tout seul). Tu peux le décorer à la boutique.','Juste après l\'atterrissage, personne ne peut être touché : cours chercher des caisses.','La <b>zone</b> rétrécit : reste dans le cercle blanc de la carte, sinon tu perds de la vie.','<b>Premier à 25 points</b> : 5 contre 5 sans zone, et tu reviens en jeu quand tu es éliminé.','La carte en haut à droite montre les maisons, les caisses et les joueurs proches.']],
    ['Les touches',['<b>Souris</b> : regarder autour de toi','<kbd>↑</kbd> ou <kbd>W</kbd> : avancer. <kbd>↓</kbd> ou <kbd>S</kbd> : reculer. <kbd>A</kbd> <kbd>D</kbd> : aller à gauche, à droite','<kbd>Espace</kbd> : tirer (ou utiliser ce que tu tiens)','<kbd>N</kbd> ou <kbd>B</kbd> : sauter','<b>Clic droit</b> et <b>clic gauche</b> : changer d\'arme','<kbd>F</kbd> : ton <b>pouvoir</b> spécial','<kbd>Q</kbd> : sortir ou ranger la pioche','<kbd>E</kbd> : recharger. <kbd>M</kbd> : pause','<kbd>Z</kbd> : quitter la partie (appuie 2 fois)','Sans souris : <kbd>←</kbd> <kbd>→</kbd> tournent la tête.','Téléphone : le rond pour bouger, glisse le doigt sur l\'écran pour regarder, touche les cases pour changer d\'arme.']],
    ['Ton inventaire',['Cases <b>1</b> et <b>2</b> : tes 2 armes, choisies et améliorées à la boutique.','Case <b>3</b> : les bandages. Prends-en un en main et appuie sur Espace : <b>+50 de vie</b>.','La <b>pioche</b> : elle casse les caisses et les arbres, et fait 40 de dégâts de très près.']],
    ['Les caisses',['Casse les caisses en bois pour trouver un bandage, un bouclier (+50) ou des pièces.','Un arbre coupé peut donner une pomme : +15 de vie.']],
    ['Les pièces',['<b>50 pièces</b> par adversaire que tu élimines, plus <b>5 pièces</b> si tu gagnes. Éliminer quelqu\'un remplit ta vie.']],
    ['Les pouvoirs (touche F)',['Chaque personnage a son pouvoir. Il se recharge tout seul après.','Plus ton skin est <b>rare</b>, plus tes attaques font de dégâts : Rare +10 %, Épique +20 %, Légendaire +30 %, Mythique +40 %, Suprême +50 %, Ultime +60 %.',...Object.entries(POW).filter(([k])=>!R.VARI[k]).map(([k,p])=>`<b>${k==='base'?'Sans personnage':R.shopName?.(k)||k}</b> : ${p.n}. ${p.d}.`)]]]},
  init(o,s){
    this.opt=o;
    if(!V){if(this.err)return;load().then(()=>{try{V=world();this.init(this.opt,s)}catch(e){this.err='Ton appareil ne peut pas afficher ce jeu en 3D.';this.state={msg:this.err};if(document.pointerLockElement)document.exitPointerLock()}},()=>{this.state={msg:'La 3D n\'a pas pu se charger. Vérifie ta connexion, puis rouvre le jeu.'}});return}
    for(const[L,f]of[[trees,V.tree],[crates,V.boxM]])L.forEach((q,k)=>{q.hp=L===trees?100:50;q.k=k;if(q.off){q.off=0;f(k)}});
    for(const q of V.spl)q.visible=false;V.held='';
    royal=o.m!=='clan';cent=o.m==='cent';sol=cent||o.m==='solo';const me=R.me(),U=[];for(const t of[0,1])for(let i=0;i<(cent?50:5);i++){const h=t===me&&i===0;U.push({t,i,k:i<5?i:5+(i-5)%18,human:h,arm:h?[0,1].map(k=>{const j=R.bank.looks.jeu||{},id=R.ARMES[j['arme'+k]]?j['arme'+k]:k?'canon':'pistolet';return R.armeStat(id)}):R.botArmes(),hits:0,dead:0,str:1})}
    const st=this.state={U,me:U.find(u=>u.human),lv:LV[o.level],sens:SENS[o.sens],score:s?.score||[0,0],B:[],P:[],feed:[],hurt:[],fx:[],holes:[],gold:0,t:0,mark:0,kick:0,swing:0,bob:0,over:null,solo:royal,zone:{x:0,z:0,r:150},end:0};
    if(royal){const a=Math.random()*7;st.zone.cx=Math.cos(a)*45;st.zone.cz=Math.sin(a)*45;st.slots=[0,1,2,3,4,5,6,7,8,9].sort(()=>Math.random()-.5)}
    for(const u of U)this.spawn(u);this.embarque();K.clear();mx=my=clicks=0;
  },
  save(){return{score:this.state?.score||[0,0]}},
  focus(on){if(on&&!this.err)lock();else{K.clear();if(document.pointerLockElement)document.exitPointerLock()}},
  spawn(u){if(!u.human)u.arm=R.botArmes();u.chg=18+Math.random()*14;const s=SITES[u.t],a=u.i*1.257;Object.assign(u,{x:s.x+Math.cos(a)*4.5,z:s.z+Math.sin(a)*4.5,vy:0,hp:100,sh:0,dead:0,inv:2,sel:0,old:0,am:u.arm.map(a=>a.ammo),load:0,cool:.4,band:1,heal:0,yaw:u.t?Math.PI/2:-Math.PI/2,pitch:0,think:Math.random()*.4,see:null,gx:0,gz:0,stuck:0,side:0,walk:0,slowT:0,rootT:0,fast:0,dash:null,invis:0,jet:0,gold:0,burst:0,pcd:royal?3:1});
    if(sol&&!cent){const k=this.state.slots[u.t*5+u.i]*TAU/10+.3;for(let r=104;r>60;r-=4){u.x=Math.cos(k)*r;u.z=Math.sin(k)*r;if(H(u.x,u.z)>1.5&&!solid(u.x,H(u.x,u.z)+1,u.z))break}}
    u.y=H(u.x,u.z)},
  // ---------- le bus volant ----------
  // le temps commence à -16,5 s ; les portes s'ouvrent à -14 s. u.fly : 1 dans le bus, 2 en l'air, 0 au sol
  embarque(){
    const S=this.state,a=Math.random()*TAU,d=(Math.random()-.5)*50,dx=Math.cos(a),dz=Math.sin(a);S.t=-16.5;S.bus={dx,dz,ox:-dz*d,oz:dx*d,yaw:Math.atan2(-dx,-dz),s:0,x:0,y:50,z:0};this.roule();
    const but=[0,1].map(()=>houses[Math.random()*houses.length|0]);
    for(const u of S.U){const h=sol||u.i>2?houses[Math.random()*houses.length|0]:but[u.t],b=Math.random()*TAU;u.fly=1;u.inv=0;u.voile=false;u.vx=u.vz=0;u.poi=h;u.cx=h.x+Math.cos(b)*(7+Math.random()*6);u.cz=h.z+Math.sin(b)*(7+Math.random()*6);if(cent){[u.cx,u.cz]=coin(0,0,104);u.poi={x:u.cx,z:u.cz}}
      u.saut=clamp((u.cx-S.bus.ox)*dx+(u.cz-S.bus.oz)*dz-14-Math.random()*22,-104+Math.random()*8,100);u.ouvre=15+Math.random()*8;u.yaw=S.bus.yaw;if(u.human){u.pitch=-.3;u.yaw+=.65;u.tenu=true}Object.assign(u,{x:S.bus.x,y:S.bus.y,z:S.bus.z})}
  },
  roule(){const S=this.state,b=S.bus;b.s=-108+(S.t+14)*16;b.x=b.ox+b.dx*b.s;b.z=b.oz+b.dz*b.s;b.y=50+Math.sin(S.t*1.7)*.4},
  vole(u,dt){
    const S=this.state,b=S.bus;let ax=0,az=0,go=false;
    if(u.human){
      const n=R.touch,key=(...k)=>k.some(q=>K.has(q)),on=key('n','b',' ')||n.r||n.a;
      u.yaw=wrap(u.yaw-mx*S.sens-((key('ArrowRight')?1:0)-(key('ArrowLeft')?1:0)+edge)*2.1*dt);u.pitch=clamp(u.pitch-my*S.sens,-1.2,.5);mx=my=clicks=0;
      let r=(key('d')?1:0)-(key('a')?1:0)+n.x,f=(key('w','ArrowUp')?1:0)-(key('s','ArrowDown')?1:0)-n.y;const l=Math.max(1,len(r,f));r/=l;f/=l;ax=-Math.sin(u.yaw)*f+Math.cos(u.yaw)*r;az=-Math.cos(u.yaw)*f-Math.sin(u.yaw)*r;
      go=on&&!u.tenu;u.tenu=on;
    }else if(u.fly===1)go=b.s>=u.saut;else{const dx=u.cx-u.x,dz=u.cz-u.z,d=len(dx,dz);if(d>2){ax=dx/d;az=dz/d;u.yaw=wrap(u.yaw+wrap(Math.atan2(-ax,-az)-u.yaw)*Math.min(1,dt*4))}}
    if(u.fly===1){
      u.x=b.x;u.y=b.y-1;u.z=b.z;if(b.s<-108||!go&&b.s<108)return;
      Object.assign(u,{fly:2,air:true,vx:b.dx*12,vy:-2,vz:b.dz*12,y:b.y-3,x:b.x+(Math.random()-.5)*2,z:b.z+(Math.random()-.5)*2});if(u.human)R.tone([[700,0,.12],[520,.1,.12],[360,.2,.25]],'triangle');return;
    }
    const sol0=H(u.x,u.z),haut=u.y-Math.max(sol0,0);
    if(!u.voile&&(u.human?go||haut<17:haut<u.ouvre)){u.voile=true;if(u.human)R.tone([[200,0,.1],[420,.08,.14],[620,.18,.2]],'triangle')}
    const v=u.voile?10.5:14,k=Math.min(1,dt*2.2);u.vx+=(ax*v-u.vx)*k;u.vz+=(az*v-u.vz)*k;u.vy+=((u.voile?-5:-13)-u.vy)*Math.min(1,dt*(u.voile?5:1.6));u.y+=u.vy*dt;u.walk=0;
    let fl=sol0;if(haut<7)fl=walk(u,u.vx*dt,u.vz*dt);else{u.x+=u.vx*dt;u.z+=u.vz*dt}
    const d=len(u.x,u.z);if(d>112){u.x*=112/d;u.z*=112/d;fl=Math.max(H(u.x,u.z),fl)}
    if(u.y<=fl){Object.assign(u,{y:fl,fly:0,voile:false,air:false,vy:0,inv:royal?0:2,cool:.3,gx:u.x,gz:u.z});if(u.human){u.pitch=0;mx=my=0;this.tell('Atterri ! Cherche des caisses');R.tone([[150,0,.1],[520,.08,.1],[780,.17,.18]],'triangle')}}
  },
  say(s,x,y,z,l=1){this.state.P.push({s,x,y,z,l})},
  tell(s){const S=this.state;S.note={s,l:1.6}},
  pick(u,k){if(!u||u.dead>0||u.fly||u.sel===k)return;u.old=u.sel<3?u.sel:u.old;u.sel=k;u.load=0;u.heal=0;u.cool=Math.max(u.cool,.12);R.tone([[330,0,.05],[440,.05,.07]],'triangle')},
  power(u){
    const S=this.state;if(!u||u.dead>0||u.fly||S.over)return;const p=powOf(u);
    if(u.pcd>0){if(u.human){this.tell(`${p.n} dans ${Math.ceil(u.pcd)} s`);R.tone([[180,0,.06]])}return}
    const cp=Math.cos(u.pitch);let d=[-Math.sin(u.yaw)*cp,Math.sin(u.pitch),-Math.cos(u.yaw)*cp],best=u.human?.955:.5;
    for(const e of S.U)if(foe(e,u)&&e.dead<=0&&e.invis<=0){const v=[e.x-u.x,e.y+1.1-u.y-1.45,e.z-u.z],l=len(...v)||1,c=(v[0]*d[0]+v[1]*d[1]+v[2]*d[2])/l;if(l<60&&c>best&&los(u,e)){best=c;S.aim=v.map(n=>n/l)}}
    if(S.aim){d=S.aim;S.aim=null}
    if(p.go(this,u,d)===false){if(u.human)this.tell('Personne à portée');return}
    u.pcd=p.cd;if(u.human){this.tell(p.n+' !');S.kick=1;R.tone([[260,0,.1],[520,.07,.12],[880,.15,.25]],'sawtooth')}
  },
  reload(u){if(u.sel>1||u.load>0||u.am[u.sel]>=u.arm[u.sel].ammo)return;u.load=u.arm[u.sel].load;if(u.human)R.tone([[260,0,.08],[200,.1,.08]])},
  splat(x,y,z,nx,ny,nz,t,r){const q=V.spl[V.sp=(V.sp+1)%V.spl.length];q.material=typeof t==='string'?V.mt(t):V.sm[t];q.position.set(x+nx*.04,y+ny*.04,z+nz*.04);q.lookAt(x+nx,y+ny,z+nz);q.scale.setScalar(r*(.8+Math.random()*.4));q.rotateZ(Math.random()*6);q.visible=true},
  fire(u,dx,dy,dz){ // direction unitaire
    const S=this.state,W=u.arm[u.sel];if(u.load>0||u.cool>0)return;if(u.am[u.sel]<=0)return this.reload(u);
    u.am[u.sel]--;u.cool=u.human?W.gap:u.gap*(W.bgap||1)*(.7+Math.random()*.6);
    const v=W.v*.14,yaw=Math.atan2(dx,dz),h=len(dx,dz),rx=dz/h,rz=-dx/h,oy=u.y+1.5;
    for(const f of W.fan||[0])for(const o of W.side||[0]){const a=yaw+f*.45+(Math.random()-.5)*(W.spr||0)*.7,yy=dy+(Math.random()-.5)*(W.spr||0)*.5;S.B.push({x:u.x+rx*(o*.03-(u.human?.18:0))+dx*.5,y:oy-(u.human?.12:0)+dy*.5,z:u.z+rz*(o*.03-(u.human?.18:0))+dz*.5,vx:Math.sin(a)*h*v,vy:yy*v,vz:Math.cos(a)*h*v,l:W.l*1.6,t:u.t,u,dmg:W.dmg*(u.human?1:u.pow),rad:(W.rad||0)/15,bo:W.bo||0,home:W.home,sz:W.rad?2:W.sz?W.sz/7:1})}
    if(u.human){S.kick=1;R.tone(W.rad?[[130,0,.16],[90,.05,.2]]:W.v>800?[[900,0,.05],[200,.04,.2]]:[[W.gap<.2?560:420,0,.06]],W.rad||W.v>800?'sawtooth':'triangle')}
  },
  damage(e,d,by,hx,hz){
    const S=this.state;if(e.dead>0||e.fly||e.inv>0||e.gold>0||S.over||S.t<(royal?12:5.5))return; // 12 s de préparation en mode dernier debout
    d*=R.force(by);if(e===this.state.me)d*=1-R.esp('garde');if(cent&&by&&!by.human)d*=e.human?.7:(S.t<90?.17:.25)/(by.pow||1); /* à 100, la bataille doit durer */d=Math.max(1,Math.round(d));const a=Math.min(e.sh,d);e.sh-=a;e.hp-=d-a;
    if(e===S.me){if(by)S.hurt.push({a:Math.atan2(by.x-e.x,by.z-e.z),l:1});R.tone([[180,0,.12]],'sawtooth')}
    if(by===S.me){S.mark=.2;this.say('-'+d,e.x,e.y+2.3,e.z,.7);R.tone([[700,0,.05]],'triangle')}
    if(!e.human&&by){e.see=by;e.think=.3}
    if(e.hp>0)return;
    e.hp=0;e.dead=royal?1e9:4;e.by=by;if(by){by.hits++;S.score[by.t]++}S.feed.push({a:by,b:e,l:5});if(S.feed.length>4)S.feed.shift();for(let k=0;k<6;k++)this.splat(e.x+(Math.random()-.5)*2.4,H(e.x,e.z)+.05,e.z+(Math.random()-.5)*2.4,0,1,0,by?by.t:1-e.t,.5+Math.random()*.5);
    if(by===S.me){S.gold+=50;R.bank.coins+=50;R.saveBank();by.hp=100;this.tell('Éliminé ! +50 pièces, vie pleine');R.tone([[660,0,.09],[990,.08,.1],[1320,.16,.2]],'triangle')}
    if(royal){const left=S.U.filter(u=>u.dead<=0);
      if(!sol){const t=[0,1].find(t=>!left.some(u=>u.t===t));if(t!==undefined&&!(S.end>0)){S.wt=1-t;S.end=1.8}if(e===S.me&&!(S.end>0))this.tell('Regarde ton clan finir la bataille');return}
      if(e===S.me)S.rank=left.length+1;if(e===S.me||left.length<2)S.end=1.8;if(left.length===1&&left[0]===S.me)S.rank=1;return}
    if(S.score[by.t]>=GOAL){const m=S.U.filter(u=>u.t===by.t).sort((p,q)=>q.hits-p.hits)[0];S.over={win:by.t===R.me(),title:`Les ${R.esc(R.TEAM[by.t])} gagnent !`,text:`${S.score[by.t]} à ${S.score[1-by.t]}. Meilleur joueur : ${R.esc(R.nm(m.t,m.i))} (${m.hits} points)${S.gold?`. Pièces gagnées : ${S.gold}`:''}`};this.focus(false)}
  },
  smash(o,d,u){ // casser une caisse ou un arbre
    const S=this.state;if(o.off||o.k===undefined||o.hp===undefined)return;o.hp-=d;const cr=o.x0!==undefined;R.tone([[cr?190:140,0,.08],[90,.04,.08]],'square');if(o.hp>0)return;
    o.off=S.t+45;(cr?V.boxM:V.tree)(o.k);if(!u.human)return;
    if(cr){const r=Math.random();if(r<.4&&u.band<3){u.band++;this.tell('+1 bandage')}else if(r<.7){u.sh=Math.min(50,u.sh+50);this.tell('Bouclier +50')}else{S.gold+=3;R.bank.coins+=3;R.saveBank();this.tell('+3 pièces')}R.tone([[660,0,.08],[880,.08,.14]],'triangle')}
    else if(Math.random()<.5&&u.hp<100){u.hp=Math.min(100,u.hp+15);this.tell('Une pomme ! +15 vie');R.tone([[660,0,.08],[880,.08,.14]],'triangle')}
  },
  use(u){
    const S=this.state;
    if(u.sel===3){if(u.cool>0)return;u.cool=.45;S.swing=1;const fx=-Math.sin(u.yaw),fz=-Math.cos(u.yaw);
      const e=S.U.find(e=>foe(e,u)&&e.dead<=0&&len(e.x-u.x,e.z-u.z)<3.4&&Math.abs(e.y-u.y)<2.5&&((e.x-u.x)*fx+(e.z-u.z)*fz)/(len(e.x-u.x,e.z-u.z)||1)>.5);if(e)return this.damage(e,40,u);
      let b=null,bd=3.1;for(const o of[...crates,...trees]){if(o.off)continue;const d=len(o.x-u.x,o.z-u.z);if(d<bd&&((o.x-u.x)*fx+(o.z-u.z)*fz)/d>.55){bd=d;b=o}}if(b)this.smash(b,35,u);else R.tone([[300,0,.05]],'triangle');return}
    if(u.sel===2){if(u.heal>0||u.cool>0)return;if(!u.band){u.cool=.6;return this.tell('Plus de bandage')}if(u.hp>=100){u.cool=.6;return this.tell('Vie déjà pleine')}u.heal=1;u.band--;R.tone([[440,0,.1],[520,.12,.1]],'triangle');return}
    if(u.load>0||u.cool>0)return;
    // direction du regard, avec une petite aide à la visée
    const cp=Math.cos(u.pitch);let d=[-Math.sin(u.yaw)*cp,Math.sin(u.pitch),-Math.cos(u.yaw)*cp];const W=u.arm[u.sel],v=W.v*.14,R0=Math.min(130,v*W.l*1.6);let best=.9955;
    for(const e of S.U)if(foe(e,u)&&e.dead<=0&&e.invis<=0){const x=e.x-u.x,z=e.z-u.z,q=len(x,z),k=q/v,p=[x+(e.vx||0)*k,e.y+1.15-u.y-1.5,z+(e.vz||0)*k],l=len(...p),c0=(x*d[0]+(e.y+1.15-u.y-1.5)*d[1]+z*d[2])/(len(x,z,e.y+1.15-u.y-1.5)||1);if(q<R0&&c0>Math.min(best,Math.cos(Math.atan2(1.1,q)))&&los(u,e)){best=Math.max(best,c0);d=p.map(n=>n/l)}}
    this.fire(u,...d);
  },
  step(dt,input){
    const S=this.state;if(!S.U)return;S.t+=dt;const me=S.me;if(S.bus){this.roule();if(S.bus.s>330)S.bus=null}
    if(royal){
      if(S.end>0&&(S.end-=dt)<=0){if(!sol){const w=S.wt===me.t,b=[...S.U].filter(u=>u.t===S.wt).sort((p,q)=>q.hits-p.hits)[0],k=S.U.filter(u=>u.t===S.wt&&u.dead<=0).length;S.over={win:w,title:w?'Victoire royale !':`Les ${R.esc(R.TEAM[S.wt])} gagnent !`,text:`${w?'Ton clan est':'Ils sont'} le dernier debout, avec ${k} joueur${k>1?'s':''} en vie. Tes éliminations : ${me.hits}. Meilleur joueur : ${R.esc(R.nm(b.t,b.i))} (${b.hits}).${S.gold?` Pièces gagnées : ${S.gold}.`:''}`.replace('Ils sont le dernier debout','Leur clan est le dernier debout')};this.focus(false);return}
        const n=S.rank,w=n===1,b=[...S.U].sort((p,q)=>q.hits-p.hits)[0];S.over={win:w,title:w?'Victoire royale !':`Tu finis ${n}e sur ${S.U.length}`,text:`${w?'Tu es le dernier debout ! ':''}Tes éliminations : ${me.hits}.${b!==me?` Le plus fort : ${R.esc(R.nm(b.t,b.i))} (${b.hits}).`:''}${S.gold?` Pièces gagnées : ${S.gold}.`:''}`};this.focus(false);return}
      // la zone attend 25 s, puis rétrécit pendant 2 min 30
      const Z=S.zone,f=clamp((S.t-25)/150,0,1);Z.r=150-143*f;Z.x=Z.cx*f;Z.z=Z.cz*f;if(S.t>22&&!S.warn){S.warn=1;this.tell('La zone rétrécit !');R.tone([[440,0,.2],[330,.25,.3]],'triangle')}
      for(const u of S.U)if(u.dead<=0){u.out=len(u.x-Z.x,u.z-Z.z)>Z.r;if(u.out&&(u.burn=(u.burn||0)+dt)>1){u.burn=0;const s=u.inv;u.inv=0;this.damage(u,f<.5?6:12,null);u.inv=s}}
      if(S.over)return;
    }
    for(const L of[crates,trees])for(const o of L)if(o.off&&o.off<S.t&&!S.U.some(u=>len(u.x-o.x,u.z-o.z)<3)){o.off=0;o.hp=L===trees?100:50;(L===trees?V.tree:V.boxM)(o.k)}
    S.mark-=dt;S.kick=Math.max(0,S.kick-dt*7);S.swing=Math.max(0,S.swing-dt*3.2);if(S.note&&(S.note.l-=dt)<=0)S.note=null;
    for(const k of['P','feed','hurt']){for(const p of S[k]){p.l-=dt;if(k==='P')p.y+=dt*1.2}S[k]=S[k].filter(p=>p.l>0)}
    for(const u of S.U){
      if(u.dead>0){if(royal)continue;u.dead-=dt;if(u.dead<=0)this.spawn(u);continue}
      if(u.fly){this.vole(u,dt);continue}
      u.cool-=dt;u.inv-=dt;for(const k of['slowT','rootT','fast','invis','jet','gold','pcd'])u[k]=Math.max(0,u[k]-dt);const x0=u.x,z0=u.z;let ax=0,az=0,sp=0,jump=false;
      if(u.load>0&&(u.load-=dt)<=0){u.load=0;u.am[u.sel]=u.arm[u.sel].ammo;if(u.human)R.tone([[500,0,.07],[760,.08,.12]],'triangle')}else if(u.sel<2&&u.am[u.sel]<=0){if(!u.human&&u.am[1-u.sel]>0){u.sel=1-u.sel;u.cool=Math.max(u.cool,.4)}else this.reload(u)}
      if(u.heal>0&&(u.heal-=dt)<=0){u.heal=0;const v=Math.min(50,100-u.hp);u.hp+=v;if(u.human){this.tell('+'+v+' vie');R.tone([[660,0,.1],[990,.1,.2]],'triangle')}}
      if(u.human){
        const n=R.touch,key=(...k)=>k.some(q=>K.has(q));
        u.yaw=wrap(u.yaw-mx*S.sens-((key('ArrowRight')?1:0)-(key('ArrowLeft')?1:0)+edge)*2.1*dt);u.pitch=clamp(u.pitch-my*S.sens,-1.35,1.35);mx=my=0;
        if(clicks){const k=u.sel>2?u.old:((u.sel+Math.sign(clicks))%3+3)%3;clicks=0;this.pick(u,k)}
        let r=(key('d')?1:0)-(key('a')?1:0)+n.x,f=(key('w','ArrowUp')?1:0)-(key('s','ArrowDown')?1:0)-n.y;const l=Math.max(1,len(r,f));r/=l;f/=l;
        ax=-Math.sin(u.yaw)*f+Math.cos(u.yaw)*r;az=-Math.cos(u.yaw)*f-Math.sin(u.yaw)*r;sp=(u.heal>0?5:8.2)*(1+R.esp('vitesse'));jump=key('n','b')||n.r;
        if(key(' ')||n.a)this.use(u);S.bob+=len(ax,az)*dt*9;
      }else{
        const lv=!sol&&u.t===me.t?LV.normal:S.lv;sp=lv.sp;u.gap=lv.gap;u.pow=lv.dmg;u.think-=dt;if((u.chg-=dt)<=0&&!u.see){u.chg=18+Math.random()*14;u.arm=R.botArmes();u.am=u.arm.map(a=>a.ammo);u.sel=0;u.load=0} // il trouve de nouvelles armes
        
        if(u.think<=0){
          u.think=.35+Math.random()*.3;const F=S.U.filter(e=>foe(e,u)&&e.dead<=0&&!e.fly&&e.invis<=0).map(e=>({e,d:len(e.x-u.x,e.z-u.z)})).sort((a,b)=>a.d-b.d);
          if(u.see&&u.load<=0){const P=k=>u.arm[k].v*u.arm[k].l*.224,D=len(u.see.x-u.x,u.see.z-u.z);if(u.am[1-u.sel]>0&&(P(u.sel)<D&&P(1-u.sel)>P(u.sel)||Math.random()<.05)){u.sel=1-u.sel;u.cool=Math.max(u.cool,.4)}}
          u.see=F.find(({e,d})=>d<(royal?S.t<12?0:cent&&S.t<70?20:36:S.t<5.5?0:48)&&los(u,e))?.e||null;const g=F[u.i%Math.min(2,F.length||1)]?.e;
          if(g){if(!u.goal||Math.random()<.2)u.off=[(Math.random()-.5)*26,(Math.random()-.5)*26];u.goal=1;u.gx=g.x+u.off[0];u.gz=g.z+u.off[1]}
          // au début, chacun explore les maisons ; ensuite, on se cherche dans la zone
          if(royal&&!u.see&&(S.t<(cent?80:45)||u.i%2)){if(!u.poi||len(u.poi.x-u.x,u.poi.z-u.z)<6||Math.random()<.02){const Z=S.zone,L=houses.filter(h=>len(h.x-Z.x,h.z-Z.z)<Z.r*.8);u.poi=cent&&Math.random()<.7?(([x,z])=>({x,z}))(coin(Z.x,Z.z,Z.r*.8)):L.length?L[Math.random()*L.length|0]:null}if(u.poi){u.gx=u.poi.x+(u.off?.[0]||0)*.3;u.gz=u.poi.z+(u.off?.[1]||0)*.3}}
          if(royal){const Z=S.zone;if(len(u.x-Z.x,u.z-Z.z)>Z.r*.86-2){u.gx=Z.x+(Math.random()-.5)*Z.r*.6;u.gz=Z.z+(Math.random()-.5)*Z.r*.6;if(u.out)u.see=null}}
          if(Math.random()<.3)u.str=Math.random()<.5?-1:1;
        }
        if(u.see&&u.see.dead<=0){
          const e=u.see,dx=e.x-u.x,dz=e.z-u.z,d=len(dx,dz)||1;u.yaw=Math.atan2(-dx,-dz);const b=d<11?-.7:d>24?.8:0;ax=dx/d*b-dz/d*.7*u.str;az=dz/d*b+dx/d*.7*u.str;
          if(u.cool<=0&&u.load<=0){const v=u.arm[u.sel].v*.14,k=d/v,X=dx+(e.vx||0)*k*.7,Z=dz+(e.vz||0)*k*.7,Y=e.y+1.1-u.y-1.5,q=lv.err,l=len(X,Y,Z);this.fire(u,X/l+(Math.random()-.5)*2*q,Y/l+(Math.random()-.5)*q,Z/l+(Math.random()-.5)*2*q)}
          if(e.invis>0)u.see=null;const P=powOf(u);if(u.pcd<=0&&Math.random()<dt*(P.me?.5:1.1)&&(P.me?!P.hurt||u.hp<55:d<P.rng)){u.pitch=Math.atan2(e.y-u.y,d);this.power(u);u.pitch=0}
          jump=Math.random()<dt*.35;
        }else{const dx=u.gx-u.x,dz=u.gz-u.z,d=len(dx,dz)||1;if(d>3){ax=dx/d;az=dz/d;u.yaw=wrap(u.yaw+wrap(Math.atan2(-ax,-az)-u.yaw)*Math.min(1,dt*6))}else u.think=0}
        if(u.side>0){u.side-=dt;const a=ax;ax=ax*.25-az*u.str;az=az*.25+a*u.str;jump=jump||u.side>.7}
      }
      if(S.over)return;
      if(u.fast>0)sp*=1.65;if(u.slowT>0)sp*=.45;if(u.rootT>0){sp=0;jump=false}if(u.jet>0)sp*=1.25;
      if(u.dash){const q=u.dash;q.t-=dt;ax=q.x;az=q.z;sp=q.sp;if(q.dmg)for(const e of S.U)if(foe(e,u)&&e.dead<=0&&!q.hit.includes(e)&&len(e.x-u.x,e.z-u.z)<1.7&&Math.abs(e.y-u.y)<2){q.hit.push(e);this.damage(e,q.dmg*(u.human?1:u.pow),u)}if(q.t<=0)u.dash=null;if(S.over)return}
      const fl=walk(u,ax*sp*dt,az*sp*dt),m=len(ax,az);
      if(!u.human&&m>.4){if(len(u.x-x0,u.z-z0)<sp*dt*.35)u.stuck+=dt;else u.stuck=Math.max(0,u.stuck-dt);if(u.stuck>.35){u.stuck=0;u.side=.9;if(Math.random()<.5)u.str*=-1}}
      u.air=u.y>fl+.12;if(jump&&!u.air&&u.vy<=0){u.vy=8.6;u.air=true;if(u.human)R.tone([[300,0,.06],[420,.05,.07]],'triangle')}
      if(u.jet>0)u.vy+=((jump||!u.human&&u.y<fl+7?8:-.6)-u.vy)*Math.min(1,dt*3);else u.vy-=23*dt;u.y+=u.vy*dt;if(u.y<=fl||(!u.air&&u.vy<=0&&u.y-fl<.6)){u.y=fl;u.vy=0}
      u.vx=(u.x-x0)/dt;u.vz=(u.z-z0)/dt;u.walk=m>.15?u.walk+dt*9:0;
    }
    const vif=S.U.filter(u=>u.dead<=0&&!u.fly);for(let i=0;i<vif.length;i++)for(let j=i+1;j<vif.length;j++){const p=vif[i],q=vif[j];if(Math.abs(p.x-q.x)>.9)continue;const dx=q.x-p.x,dz=q.z-p.z,d=len(dx,dz)||.01;if(d<.9){const k=(.9-d)/2/d;if(!p.human){p.x-=dx*k;p.z-=dz*k}if(!q.human){q.x+=dx*k;q.z+=dz*k}}}
    for(const f of S.fx)f.l-=dt;S.fx=S.fx.filter(f=>f.l>0);
    for(const q of S.holes){q.l-=dt;q.tick-=dt;const hit=q.tick<=0;if(hit)q.tick=.5;for(const e of S.U)if(foe(e,q.u)&&e.dead<=0&&!e.fly){const D=len(e.x-q.x,e.z-q.z);if(D<11){if(D>.8)walk(e,(q.x-e.x)/D*7*dt,(q.z-e.z)/D*7*dt);if(hit)this.damage(e,9*(q.u.human?1:q.u.pow),q.u);if(S.over)return}}}
    S.holes=S.holes.filter(q=>q.l>0);
    for(const b of S.B){
      b.l-=dt;const v=len(b.vx,b.vy,b.vz);
      if(b.home){const f=S.U.filter(e=>foe(e,b.u)&&e.dead<=0&&e.invis<=0).map(e=>({e,d:len(e.x-b.x,e.y-b.y,e.z-b.z)})).sort((p,q)=>p.d-q.d)[0];if(f&&f.d<40){const k=Math.min(1,dt*4),X=(f.e.x-b.x)/f.d*v,Y=(f.e.y+1.1-b.y)/f.d*v,Z=(f.e.z-b.z)/f.d*v;b.vx+=(X-b.vx)*k;b.vy+=(Y-b.vy)*k;b.vz+=(Z-b.vz)*k}}else b.vy-=(b.g??2.2)*dt;
      const n=Math.max(1,Math.ceil(v*dt/.55));
      for(let k=0;k<n&&b.l>0;k++){
        const px=b.x,py=b.y,pz=b.z;b.x+=b.vx*dt/n;b.y+=b.vy*dt/n;b.z+=b.vz*dt/n;
        const e=S.U.find(e=>foe(e,b.u)&&e.dead<=0&&b.y>e.y-.1&&b.y<e.y+2.25&&len(e.x-b.x,e.z-b.z)<.62+b.sz*.06),g=H(b.x,b.z),o=e?null:solid(b.x,b.y,b.z);
        if(!e&&!o&&b.y>g&&b.y>0)continue;
        if(!e&&b.bo>0){b.bo--;if(o){b.vx*=-1;b.vz*=-1}else b.vy=Math.abs(b.vy)*.8+2;b.x=px;b.y=py;b.z=pz;continue}
        b.l=0;if(b.rad){for(const f of S.U)if(foe(f,b.u)&&len(f.x-b.x,f.y+1-b.y,f.z-b.z)<b.rad){if(b.fx==='slow')f.slowT=3;this.damage(f,b.dmg*(f===e?1:.7),b.u)}if(b.col)S.fx.push({k:'ring',x:b.x,y:b.y,z:b.z,r:b.rad,col:b.col,l:.4,m:.4})}else if(e){if(b.fx==='root'&&e.gold<=0&&e.inv<=0)e.rootT=2.5;this.damage(e,b.dmg,b.u)}
        if(o)this.smash(o,b.dmg*.5,b.u);const r=b.rad?1.6:.32*b.sz+.12,pc=b.col||b.t;
        if(!e){if(o){const q=v||1;this.splat(px,py,pz,-b.vx/q,0,-b.vz/q,pc,r)}else if(b.y>0){const a=H(b.x+.6,b.z)-H(b.x-.6,b.z),c=H(b.x,b.z+.6)-H(b.x,b.z-.6),q=len(a,1.2,c);this.splat(b.x,g,b.z,-a/q,1.2/q,-c/q,pc,r)}}
      }
      if(S.over)return;
    }
    S.B=S.B.filter(b=>b.l>0);
  },
  hud(){const S=this.state,s=S.score||[0,0];if(S.solo&&!sol)return[0,1].map(t=>{const n=S.U.filter(u=>u.t===t&&u.dead<=0).length,l=`<span>${R.esc(R.TEAM[t])} en vie</span>`;return t?`${l}<b>${n}</b>`:`<b>${n}</b>${l}`});if(S.solo)return[`<b>${S.U.filter(u=>u.dead<=0).length}</b><span>en jeu</span>`,`<span>éliminés</span><b>${S.me.hits}</b>`];return[`<b>${s[0]}</b><span>${R.esc(R.TEAM[0])}</span>`,`<span>${R.esc(R.TEAM[1])}</span><b>${s[1]}</b>`]},
  tap(x,y){const s=(this.slots||[]).find(s=>x>=s.x&&x<=s.x+s.w&&y>=s.y&&y<=s.y+s.h);if(s&&!document.pointerLockElement){taps=performance.now();s.k===4?this.power(this.state.me):this.pick(this.state.me,s.k)}},
  draw(c,w,h){
    const S=this.state,d=Math.min(2,devicePixelRatio||1);
    if(!S.U){c.fillStyle='#1c1330';c.fillRect(0,0,w,h);R.text(c,S.msg,w/2,h/2,Math.min(30*d,w/24));return}
    const u=S.me,{ren,cam,sc}=V,q=Math.min(1,1280/w,800/h),rw=Math.round(w*q),rh=Math.round(h*q);
    if(V.w!==rw||V.h!==rh){V.w=rw;V.h=rh;ren.setSize(rw,rh,false);cam.aspect=rw/rh;cam.fov=rw>rh?72:88;cam.updateProjectionMatrix()}
    const dead=u.dead>0;cam.position.set(u.x,u.y+(dead?.6+(royal?3:Math.max(0,4-u.dead)*2.2):1.62)+(u.air?0:Math.sin(S.bob)*.045),u.z);cam.rotation.set(dead?-.7:u.pitch,u.yaw,0);
    // éliminé en 5 contre 5 : on regarde un coéquipier
    const sp=dead&&royal&&!sol?S.U.find(e=>e.t===u.t&&e.dead<=0):null;S.spec=sp;if(sp){S.cy=(S.cy??sp.yaw)+wrap(sp.yaw-(S.cy??sp.yaw))*.06;const X=sp.x+Math.sin(S.cy)*5.5,Z=sp.z+Math.cos(S.cy)*5.5;cam.position.set(X,Math.max(sp.y+3.4,H(X,Z)+1),Z);cam.rotation.set(-.28,S.cy,0)}
    // dans le bus et en l'air : la caméra est derrière
    if(u.fly){const b=S.bus,cp=Math.cos(u.pitch),D=u.fly===1?19:8.5,X=(u.fly===1&&b?b.x:u.x)+Math.sin(u.yaw)*cp*D,Z=(u.fly===1&&b?b.z:u.z)+Math.cos(u.yaw)*cp*D,Y=(u.fly===1&&b?b.y+1:u.y+2.6)-Math.sin(u.pitch)*D;cam.position.set(X,Math.max(Y,H(X,Z)+1),Z)}
    V.bus.visible=!!S.bus;if(S.bus){const b=S.bus;V.bus.position.set(b.x,b.y,b.z);V.bus.rotation.set(0,b.yaw,Math.sin(S.t*1.3)*.04);for(const p of V.props)p.rotation.z=S.t*23}
    for(let k=S.U.length;k<V.spr.length;k++)V.spr[k].visible=V.spr[k].shade.visible=V.chutes[k].visible=false;
    S.U.forEach((e,k)=>{const q=V.chutes[k];q.visible=e.fly===2&&!!e.voile;if(q.visible){q.v.material=V.voile(e);q.position.set(e.x,e.y+3.9,e.z);q.rotation.set(clamp(e.vz*.02,-.2,.2),0,clamp(-e.vx*.02,-.2,.2))}});
    {const id=R.esprit(),m=id&&R.espImg(id),q=V.esp;q.visible=!!m&&!dead&&m.complete&&m.naturalWidth>0;if(q.visible){if(q.k!==id){q.k=id;const cv=document.createElement('canvas');cv.width=272;cv.height=288;cv.getContext('2d').drawImage(m,0,0,272,288);q.material.map=new T.CanvasTexture(cv);q.material.map.minFilter=T.LinearFilter;q.material.needsUpdate=true}const s=performance.now()/1000,L=rw>rh;q.position.set((L?-.95:-.42)+Math.sin(s*1.3)*.04,(L?-.12:-.05)+Math.sin(s*2.6)*.05,-1.6);q.material.rotation=Math.sin(s*2)*.1;q.scale.set(L?.34:.25,L?.36:.265,1)}} // mon esprit flotte à côté de moi
    holdModel(u);V.hand.visible=!dead&&!u.fly;const land=rw>rh,sw=Math.sin(S.swing*Math.PI);V.hand.position.set(land?.36:.2,-.31+Math.abs(Math.cos(S.bob))*.018-(u.load>0?.16*Math.sin(Math.PI*u.load/u.arm[Math.min(1,u.sel)].load):0),-.62+S.kick*.09);V.hand.rotation.set(S.kick*.12-(u.sel===3?sw*1.1:0),.1,u.sel===2?0:.03);
    S.U.forEach((e,k)=>{const m=V.spr[k];m.visible=m.shade.visible=(!e.human||e.fly===2)&&e.fly!==1&&e.dead<=0&&!(e.inv>0&&Math.floor(S.t*9)%2);if(!m.visible)return;
      const tc=[cam.position.x-e.x,cam.position.z-e.z],back=(-Math.sin(e.yaw)*tc[0]-Math.cos(e.yaw)*tc[1])<0?1:0,x=tex(e.t,e.k,back,e.walk&&Math.sin(e.walk)>0?1:0);if(!x){m.visible=false;return}
      if(m.material.map!==x){m.material.map=x;m.material.needsUpdate=true}m.material.color.set(e.gold>0?'#ffd84a':e.slowT>0||e.rootT>0?'#8fd0ff':'#ffffff');m.material.opacity=e.invis>0?(foe(e,u)?.07:.4):1;m.material.alphaTest=e.invis>0?.01:.05;m.shade.visible=e.invis<=0;m.position.set(e.x,e.y,e.z);m.shade.position.set(e.x,H(e.x,e.z)+.07,e.z)});
    const BV=cent?S.B.filter(b=>len(b.x-u.x,b.z-u.z)<110):S.B;V.balls.forEach((m,k)=>{const b=BV[k];m.visible=!!b;if(b){m.material=b.col?V.mt(b.col):V.bm[b.t];m.position.set(b.x,b.y,b.z);m.scale.setScalar(b.sz)}});
    const R3=S.fx.filter(f=>f.k==='ring'&&(!cent||len(f.x-u.x,f.z-u.z)<110)),BM=S.fx.filter(f=>f.k==='beam');
    V.rings.forEach((m,k)=>{const f=R3[k];m.visible=!!f;if(f){const q=1-f.l/f.m;m.position.set(f.x,f.y,f.z);m.scale.setScalar(f.r*(.25+.75*q));m.material.color.set(f.col);m.material.opacity=1-q}});
    V.beams.forEach((m,k)=>{const f=BM[k];m.visible=!!f;if(f){m.position.set((f.x+f.X)/2,(f.y+f.Y)/2,(f.z+f.Z)/2);m.lookAt(f.X,f.Y,f.Z);m.scale.set(1,1,len(f.X-f.x,f.Y-f.y,f.Z-f.z));m.material.color.set(f.col);m.material.opacity=f.l/f.m}});
    V.holes.forEach((m,k)=>{const f=S.holes[k];m.visible=!!f;if(f){m.position.set(f.x,f.y,f.z);m.rotation.y=S.t*6;m.scale.setScalar(Math.min(1,f.l*2)*(1+Math.sin(S.t*14)*.06))}});
    for(const q of V.clouds){q.position.x+=.012;if(q.position.x>230)q.position.x=-230}
    V.wall.visible=!!S.solo;if(S.solo){const Z=S.zone;V.wall.position.set(Z.x,20,Z.z);V.wall.scale.set(Z.r,1,Z.r)}
    ren.render(sc,cam);c.drawImage(ren.domElement,0,0,w,h);

    /* informations à l'écran */
    const pr=(x,y,z)=>{const v=new T.Vector3(x,y,z).project(cam);return v.z<1?[(v.x+1)/2*w,(1-v.y)/2*h]:null};
    for(const e of S.U)if(!e.human&&e.dead<=0&&e.fly!==1){const D=len(e.x-u.x,e.z-u.z),fr=!foe(e,u);if(!fr&&(e.invis>0||cent&&e.fly||D>(cent?32:60)||!los(u,e,1.6,2)))continue;const p=pr(e.x,e.y+2.75,e.z);if(!p)continue;const z=clamp(16/D,.55,1)*d;R.text(c,R.nm(e.t,e.i),p[0],p[1],15*z,e.t?'#9cc4ff':'#ffb0b0');if(D<60){c.fillStyle='#1c1330';c.fillRect(p[0]-25*z,p[1]+5*z,50*z,8*z);c.fillStyle=lifeCol(e.hp);c.fillRect(p[0]-23*z,p[1]+7*z,46*z*e.hp/100,4*z)}}
    for(const p of S.P){const a=pr(p.x,p.y,p.z);if(a)R.text(c,p.s,a[0],a[1],24*d,'#ffd21f')}
    for(const g of S.hurt){c.fillStyle=`rgba(255,40,60,${.3*g.l})`;const a=wrap(g.a-(u.yaw+Math.PI));c.save();c.translate(w/2,h/2);c.rotate(-a);c.beginPath();c.arc(0,0,Math.min(w,h)*.3,-Math.PI/2-.4,-Math.PI/2+.4);c.arc(0,0,Math.min(w,h)*.26,-Math.PI/2+.4,-Math.PI/2-.4,true);c.fill();c.restore()}
    if(u.hp<30&&!dead){const g=c.createRadialGradient(w/2,h/2,h*.35,w/2,h/2,h*.85);g.addColorStop(0,'#ff203000');g.addColorStop(1,'#ff203088');c.fillStyle=g;c.fillRect(0,0,w,h)}
    const pads=w>h&&matchMedia('(pointer:coarse)').matches,z=Math.min(d,w/416),W=w/z,Hh=h/z;c.save();c.scale(z,z);
    if(!dead&&!u.fly){c.strokeStyle='#1c1330';c.lineWidth=5;const X=()=>{c.beginPath();for(const[a,b]of[[1,0],[-1,0],[0,1],[0,-1]]){c.moveTo(W/2+a*6,Hh/2+b*6);c.lineTo(W/2+a*14,Hh/2+b*14)}c.stroke()};X();c.strokeStyle='#fff';c.lineWidth=2.5;X();
      if(S.mark>0){c.strokeStyle='#ffd21f';c.lineWidth=3.5;c.beginPath();for(const[a,b]of[[1,1],[-1,1],[1,-1],[-1,-1]]){c.moveTo(W/2+a*9,Hh/2+b*9);c.lineTo(W/2+a*17,Hh/2+b*17)}c.stroke()}}
    // carte
    const mr=Math.min(62,W*.15),mxx=W-mr-12,myy=mr+12,ms=mr/140;c.fillStyle='#2f9fe0e6';c.beginPath();c.arc(mxx,myy,mr,0,7);c.fill();c.strokeStyle='#1c1330';c.lineWidth=4;c.stroke();c.fillStyle='#64c150';c.beginPath();c.arc(mxx,myy,125*ms,0,7);c.fill();c.fillStyle='#a8452f';for(const q of houses)c.fillRect(mxx+q.x*ms-2.2,myy+q.z*ms-1.8,4.4,3.6);c.fillStyle='#7d4519';for(const q of crates)if(!q.off)c.fillRect(mxx+q.x*ms-1,myy+q.z*ms-1,2,2);
    if(S.solo){const Z=S.zone;c.save();c.beginPath();c.arc(mxx,myy,mr,0,7);c.clip();c.fillStyle='#8a3cff70';c.beginPath();c.arc(mxx,myy,mr,0,TAU);c.moveTo(mxx+Z.x*ms+Z.r*ms,myy+Z.z*ms);c.arc(mxx+Z.x*ms,myy+Z.z*ms,Z.r*ms,0,TAU,true);c.fill();c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(mxx+Z.x*ms,myy+Z.z*ms,Z.r*ms,0,7);c.stroke();c.restore()}
    if(S.bus&&S.bus.s<125){const b=S.bus,P=s=>[mxx+(b.ox+b.dx*s)*ms,myy+(b.oz+b.dz*s)*ms];c.save();c.strokeStyle='#fff';c.lineWidth=2.5;c.setLineDash([5,4]);c.beginPath();c.moveTo(...P(Math.max(-118,b.s)));c.lineTo(...P(118));c.stroke();c.setLineDash([]);c.translate(...P(Math.max(-122,b.s)));c.rotate(-b.yaw);c.strokeStyle='#1c1330';c.lineWidth=1.5;c.fillStyle='#ffd21f';c.beginPath();c.roundRect(-8,-1.5,16,3.5,1);c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.roundRect(-3.5,-8,7,16,2);c.fill();c.stroke();c.restore()}
    for(const e of S.U)if(e.dead<=0&&!e.human&&e.fly!==1&&(!foe(e,u)||e.invis<=0&&(!S.solo||len(e.x-u.x,e.z-u.z)<55))){c.fillStyle=PAINT[e.t];c.strokeStyle='#fff';c.lineWidth=1;c.beginPath();c.arc(mxx+e.x*ms,myy+e.z*ms,3.2,0,7);c.fill();c.stroke()}
    if(u.fly!==1){c.save();c.translate(mxx+u.x*ms,myy+u.z*ms);c.rotate(-u.yaw);c.fillStyle='#ffd21f';c.strokeStyle='#1c1330';c.lineWidth=1.5;c.beginPath();c.moveTo(0,-8);c.lineTo(5.5,6);c.lineTo(-5.5,6);c.closePath();c.fill();c.stroke();c.restore()}
    // éliminations
    S.feed.forEach((f,k)=>{const A=f.a?R.nm(f.a.t,f.a.i):'La zone',M=' a éliminé ',N=R.nm(f.b.t,f.b.i);c.font='900 14px Nunito,system-ui,sans-serif';c.textAlign='left';const a=c.measureText(A).width,m=c.measureText(M).width,n=c.measureText(N).width,x=12,y=10+k*28;c.globalAlpha=Math.min(1,f.l);c.fillStyle='#1c1330d9';c.beginPath();c.roundRect(x,y,a+m+n+20,24,8);c.fill();if(f.a?.human||f.b.human){c.strokeStyle='#ffd21f';c.lineWidth=2;c.stroke()}const col=t=>t?'#7db4ff':'#ff8a8a';c.fillStyle=f.a?col(f.a.t):'#c9a6ff';c.fillText(A,x+10,y+17);c.fillStyle='#fff';c.fillText(M,x+10+a,y+17);c.fillStyle=col(f.b.t);c.fillText(N,x+10+a+m,y+17);c.globalAlpha=1});
    if(u.fly&&!S.over){const doigt=matchMedia('(pointer:coarse)').matches,b=S.bus,T1=(s,y,z,col)=>R.text(c,s,W/2,Hh*y+(W<560?mr*2-Hh*.15+48:0),Math.min(z,W/14),col),ou=doigt?'touche Sauter':'appuie sur Espace';
      if(u.fly===1&&b){if(b.s<-108)T1(`Les portes s'ouvrent dans ${Math.ceil((-108-b.s)/16)}`,.17,28);else{T1('Saute du bus !',.17,38,'#ffd21f');T1(doigt?'Touche « Sauter »':'Appuie sur Espace',.17+30/Hh,20)}}
      else if(u.fly===2){T1(`${Math.max(0,Math.round(u.y-Math.max(0,H(u.x,u.z))))} m`,.15,32,'#ffd21f');T1(u.voile?(doigt?'Le rond : choisis où atterrir':'Flèches ou W A S D : choisis où atterrir'):`Parachute : ${ou}, ou attends`,.15+28/Hh,19)}}
    if(S.solo&&S.t<12&&!u.fly)R.text(c,`Prépare-toi ! Combat dans ${Math.ceil(12-S.t)}`,W/2,Hh*.2,Math.min(26,W/16));
    if(u.out&&!dead&&!u.fly)R.text(c,'Retourne dans la zone !',W/2,Hh*.22,Math.min(28,W/15),'#ff8a8a');
    if(S.note)R.text(c,S.note.s,W/2,Hh*.3,Math.min(26,W/16),'#ffd21f');
    // vie et inventaire
    this.slots=[];const q2=pads?Math.min(1,(W-400)/406):1,ox=(pads?(150+W-248)/2:W/2)-203*q2,oy=Hh-98*q2;c.translate(ox,oy);c.scale(q2,q2);c.fillStyle='#1c1330e6';c.beginPath();c.roundRect(0,0,406,92,16);c.fill();
    c.fillStyle='#fff3';c.beginPath();c.roundRect(8,8,390,17,8);c.fill();if(u.hp>3&&!dead){c.fillStyle=lifeCol(u.hp);c.beginPath();c.roundRect(8,8,390*u.hp/100,17,8);c.fill()}if(u.sh>0){c.fillStyle='#39d3ff';c.beginPath();c.roundRect(8,8,390*u.sh/100,6,3);c.fill()}R.text(c,'Vie '+(dead?0:u.hp)+(u.sh>0?'  Bouclier '+u.sh:''),203,21.5,13.5);
    const PW=powOf(u);[3,0,1,2,4].forEach((k,n)=>{const X=8+n*66,on=u.sel===k;this.slots.push({k,x:(ox+X*q2)*z,y:(oy+31*q2)*z,w:62*q2*z,h:55*q2*z});c.fillStyle=on?'#5418a0':'#ffffff1f';c.beginPath();c.roundRect(X,31,62,55,10);c.fill();
      const f=on&&u.load>0?1-u.load/u.arm[k].load:k===2&&u.heal>0?1-u.heal:k===4&&u.pcd>0?1-u.pcd/PW.cd:0;if(f>0){c.fillStyle='#ffd21f55';c.beginPath();c.roundRect(X,31,62*f,55,10);c.fill()}if(on){c.strokeStyle='#ffd21f';c.lineWidth=3;c.beginPath();c.roundRect(X,31,62,55,10);c.stroke()}
      c.save();c.translate(X+36,51);c.globalAlpha=k===2&&!u.band?.35:1;
      if(k<2){c.scale(.92,.92);for(const p of u.arm[k].p){c.fillStyle=p[1]==='T'?PAINT[u.t]:p[1];c.fill(p[2]||=new Path2D(p[0]))}}
      else if(k===2){c.rotate(-.5);c.fillStyle='#f2c9a0';c.beginPath();c.roundRect(-19,-7.5,38,15,7);c.fill();c.fillStyle='#fff';c.fillRect(-7.5,-7.5,15,15);c.fillStyle='#e0232e';c.fillRect(-2,-5,4,10);c.fillRect(-5,-2,10,4)}
      else if(k===4){const ok=u.pcd<=0;c.globalAlpha=ok?1:.4;c.fillStyle=PW.c;c.strokeStyle='#fff';c.lineWidth=2.5;c.beginPath();c.arc(0,0,14+(ok?Math.sin(S.t*6)*1.2:0),0,7);c.fill();c.stroke();c.fillStyle='#fff';c.strokeStyle='#1c1330';c.lineWidth=1.5;R.star(c,0,0,9);c.stroke()}
      else{c.rotate(.6);c.fillStyle='#b0733c';c.fillRect(-2,-11,4,27);c.fillStyle='#c3ccdd';c.beginPath();c.moveTo(-17,-5);c.quadraticCurveTo(0,-19,17,-5);c.quadraticCurveTo(0,-11,-17,-5);c.fill()}
      c.restore();R.text(c,k===3?'Q':k===4?'F':k+1,X+10,45,12,'#ffd21f',null);R.text(c,k===4?(u.pcd>0?Math.ceil(u.pcd)+' s':'Pouvoir'):k===3?'Pioche':k===2?(u.heal>0?'Soin…':'x'+u.band):on&&u.load>0?'Recharge':u.am[k]+'/'+u.arm[k].ammo,X+31,80,12,'#fff',null)});
    c.fillStyle='#ffd21f';c.strokeStyle='#b87a00';c.lineWidth=3;c.beginPath();c.arc(370,49,10,0,7);c.fill();c.stroke();R.text(c,S.gold,370,80,17,'#fff',null);c.restore();
    if(dead){R.text(c,u.by?`${R.nm(u.by.t,u.by.i)} t'a éliminé !`:'La zone t\'a éliminé !',w/2,h*.42,Math.min(w/18,38*d));if(S.spec)R.text(c,`Tu regardes ${R.nm(S.spec.t,S.spec.i)}`,w/2,h*.42+Math.min(w/13,48*d),Math.min(w/22,28*d));else R.text(c,S.solo?(sol?`Tu finis ${S.rank}e`:'Ton clan est éliminé'):`Retour dans ${Math.ceil(u.dead)}…`,w/2,h*.42+Math.min(w/13,48*d),Math.min(w/22,28*d))}
  }
};
}
