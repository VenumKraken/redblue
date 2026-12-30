// La course de karts : vue derrière le kart, sol en fausse 3D, 10 pilotes, objets et cadeaux
{
const R=window.RVB,M=2048,ROAD=72,LAPS=3,TAU=Math.PI*2,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),len=Math.hypot;
const wrap=a=>{while(a>Math.PI)a-=TAU;while(a<-Math.PI)a+=TAU;return a};
const TRACKS=[
  {name:'La prairie',sky:['#4fb4f2','#d9f4ff'],g:['#5bbf55','#53b34d'],road:'#6d6a7c',curb:['#e0232e','#fff'],hill:'#3f9e6a',hill2:'#7fcf95',deco:0,
   p:[[400,1700],[300,1200],[330,600],[600,300],[1000,380],[1180,700],[1450,760],[1700,480],[1850,800],[1780,1400],[1500,1750],[1100,1600],[800,1760]]},
  {name:'Le désert',sky:['#ff8f4a','#ffe6a8'],g:['#f0c56c','#e8ba5c'],road:'#8c5a3c',curb:['#fff','#ff8a1f'],hill:'#c65f34',hill2:'#e5905a',deco:1,
   p:[[300,1000],[300,400],[700,250],[950,550],[750,900],[1000,1150],[1350,900],[1250,450],[1600,230],[1850,600],[1750,1100],[1800,1600],[1400,1800],[1050,1560],[700,1800],[350,1600]]},
  {name:'La nuit du Boss',sky:['#170a38','#7c36a8'],g:['#3b2070','#341a65'],road:'#565083',curb:['#ffd21f','#7a2fd0'],hill:'#2a1256',hill2:'#4b2280',deco:2,
   p:[[1000,1800],[500,1820],[250,1500],[480,1200],[300,850],[250,400],[600,220],[850,500],[800,900],[1100,1100],[1350,800],[1200,400],[1550,220],[1830,450],[1750,850],[1500,1150],[1800,1450],[1650,1800]]}
];
const LV={facile:224,normal:252,difficile:272},FILL=6;
const ITEMS={turbo:['Turbo','#ff8a1f'],ballon:['Ballon de peinture','#e0232e'],flaque:['Flaque','#7a2fd0'],bulle:['Bulle','#39d3ff'],gel:['Gel','#9fc4ff']};
const cache={};
function build(n){
  if(cache[n])return cache[n];
  const D=TRACKS[n],P=D.p,k=P.length,raw=[];
  for(let i=0;i<k;i++){const[a,b,c,d]=[-1,0,1,2].map(j=>P[(i+j+k)%k]);for(let s=0;s<40;s++){const t=s/40,f=q=>.5*(2*b[q]+(c[q]-a[q])*t+(2*a[q]-5*b[q]+4*c[q]-d[q])*t*t+(3*b[q]-a[q]-3*c[q]+d[q])*t*t*t);raw.push([f(0),f(1)])}}
  // points régulièrement espacés le long du circuit
  const C=[];let acc=0;for(let i=0;i<raw.length;i++){const a=raw[i],b=raw[(i+1)%raw.length],l=len(b[0]-a[0],b[1]-a[1]);while(acc<l){C.push([a[0]+(b[0]-a[0])*acc/l,a[1]+(b[1]-a[1])*acc/l]);acc+=16}acc-=l}
  const N=C.length,dir=C.map((p,i)=>{const q=C[(i+2)%N],r=C[(i-2+N)%N];return Math.atan2(q[1]-r[1],q[0]-r[0])});
  const cv=document.createElement('canvas');cv.width=cv.height=M;const g=cv.getContext('2d',{willReadFrequently:true});
  g.fillStyle=D.g[0];g.fillRect(0,0,M,M);g.fillStyle=D.g[1];for(let y=0;y<32;y++)for(let x=0;x<32;x++)if((x+y)%2)g.fillRect(x*64,y*64,64,64);
  let sd=7+n;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const line=(w,s,dash)=>{g.lineWidth=w;g.strokeStyle=s;g.setLineDash(dash||[]);g.lineJoin='round';g.beginPath();C.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.stroke()};
  line(ROAD*2+22,D.curb[1]);line(ROAD*2+22,D.curb[0],[34,34]);line(ROAD*2,D.road);line(5,'#ffffff90',[36,40]);g.setLineDash([]);
  const at=(i,o)=>{i=(Math.round(i)%N+N)%N;return[C[i][0]-Math.sin(dir[i])*o,C[i][1]+Math.cos(dir[i])*o]};
  g.save();g.translate(...C[0]);g.rotate(dir[0]);for(let x=0;x<3;x++)for(let y=0;y<12;y++){g.fillStyle=(x+y)%2?'#111':'#fff';g.fillRect(x*12-18,y*12-72,12,12)}g.restore();
  const pads=[.18,.47,.78].map(f=>Math.round(f*N));
  for(const i of pads){g.save();g.translate(...C[i]);g.rotate(dir[i]);g.fillStyle='#ff8a1f';g.fillRect(-28,-34,56,68);g.fillStyle='#ffd21f';for(const x of[-22,-4,14]){g.beginPath();g.moveTo(x,-28);g.lineTo(x+14,0);g.lineTo(x,28);g.lineTo(x-7,28);g.lineTo(x+6,0);g.lineTo(x-7,-28);g.fill()}g.restore()}
  const gifts=[.1,.33,.6,.88].flatMap(f=>[-45,-15,15,45].map(o=>{const[x,y]=at(f*N,o);return{x,y,off:0}}));
  const coins=[.04,.25,.4,.54,.7,.94].flatMap((f,q)=>[0,1,2].map(j=>{const[x,y]=at(f*N+j*4,q%2?-34:34);return{x,y}}));
  const deco=[];for(let q=0;q<600&&deco.length<110;q++){const x=60+rnd()*(M-120),y=60+rnd()*(M-120);if(Math.min(...C.map(p=>len(p[0]-x,p[1]-y)))>ROAD+38)deco.push({x,y,s:.8+rnd()*.7,k:rnd()})}
  const px=new Uint32Array(g.getImageData(0,0,M,M).data.buffer);
  const mm=document.createElement('canvas');mm.width=mm.height=140;const m=mm.getContext('2d');m.scale(140/M,140/M);m.lineJoin='round';for(const[w,s]of[[190,'#1c1330'],[110,'#fff']]){m.lineWidth=w;m.strokeStyle=s;m.beginPath();C.forEach((p,i)=>i?m.lineTo(...p):m.moveTo(...p));m.closePath();m.stroke()}
  return cache[n]={...D,kind:D.deco,C,N,dir,pads,gifts,coins,deco,px,at,mm,out:px[0]};
}
// pilote vu de dos : la tête de face, recouverte par l'arrière du crâne
const HAIR=['#2a1a12','#17100d','#c4501b','#0f0b0a','#f2c230'],BACK={ninja:'#2f2a4a',chat:'#f29a3a',robot:'#98a4bb',alien:'#7ed957',panda:'#ffffff',dragon:'#3dbb6a',grenouille:'#54b948',pingouin:'#24304d',lion:'#d0692a',pirate:'#d81f2a',zombie:'#3d3450',licorne:'#ff7cc4',fantome:'#e2defa',requin:'#6ba3c4',momie:'#efe3c2',astronaute:'#f3f5fb',or:'#ffcf33',galaxie:'#4a22a0',phenix:'#ff8a1f',yeti:'#ffffff',cyborg:'#39d3ff'};
const backs={};
function backImg(t,i){
  const l=R.tenue(t,i),k=t+''+i+JSON.stringify(l);if(backs[k])return backs[k];
  const m=R.img(t,i);if(!m.complete||!m.naturalWidth)return null;
  const cv=document.createElement('canvas');cv.width=240;cv.height=320;const g=cv.getContext('2d');g.drawImage(m,0,0,240,320);g.globalCompositeOperation='source-atop';g.fillStyle=BACK[l.perso]||HAIR[i%5];g.beginPath();
  if(l.perso==='astronaute')g.roundRect(26,112,188,116,50);else if(l.perso==='lion'||l.perso==='alien')g.roundRect(46,120,148,108,54);else g.roundRect(60,l.chapeau?126:108,120,l.chapeau?98:116,[20,20,58,58]);g.fill();return backs[k]=cv;
}
R.backImg=backImg;
const PCOL=[['#e0232e','#8f0f18'],['#1558e6','#0a2f8a']];
function kart(c,x,y,s,u,back,S){
  c.save();c.translate(x,y);c.scale(s,s);
  c.fillStyle='#0004';c.beginPath();c.ellipse(0,0,18,4,0,0,7);c.fill();
  if(u.spin>0)c.scale(Math.cos(S.t*16),1);
  c.rotate(clamp(u.lean,-1,1)*(back?.07:-.07));
  const j=u.v>30?Math.sin(S.t*50+u.i)*.25:0,sk=R.KART[R.tenue(u.t,u.i).kart],col=sk?sk.c:PCOL[u.t];
  c.fillStyle='#1c1330';for(const k of[-1,1]){c.beginPath();c.roundRect(k*13.5-3.5,-10,7,10.5,2.5);c.fill()}
  if(back&&u.boost>0){for(const k of[-6,6]){c.fillStyle='#ff8a1f';c.beginPath();c.ellipse(k,-6,3.6,4.5+Math.random()*4,0,0,7);c.fill();c.fillStyle='#ffd21f';c.beginPath();c.ellipse(k,-6,1.8,3,0,0,7);c.fill()}}
  c.translate(0,j);
  c.fillStyle=col[1];c.beginPath();c.roundRect(-12,-11,24,8.5,3);c.fill();
  const m=back?backImg(u.t,u.i):R.img(u.t,u.i);if(m&&(m.complete??true))c.drawImage(m,-15.6,-45,31.2,41.6);if(back&&u.h>=0&&u.t===R.me())R.espDraw(c,-23,-42,17);
  c.fillStyle=col[0];c.beginPath();c.roundRect(-11,-14,22,9,[4,4,2,2]);c.fill();if(sk)for(const q of sk.p){c.fillStyle=q[1];c.fill(q[2]||=new Path2D(q[0]))}c.fillStyle='#fff';c.beginPath();c.arc(0,-9.5,3.7,0,7);c.fill();c.fillStyle='#1c1330';c.font='6px "Lilita One",Impact,sans-serif';c.textAlign='center';c.fillText(u.i+1,0,-7.4);
  c.fillStyle=back?'#ff5a5a':'#fff6b0';for(const k of[-8.5,8.5]){c.beginPath();c.arc(k,-10.5,1.6,0,7);c.fill()}
  c.fillStyle='#c3ccdd';c.fillRect(-13,-5,26,2.4);
  if(back)for(const k of[-6,6]){c.fillStyle='#4a4560';c.beginPath();c.arc(k,-4.5,2,0,7);c.fill()}
  if(u.dt>.25&&back){c.fillStyle=u.dt>.8?'#ff8a1f':'#8ffcff';for(let q=0;q<4;q++){c.beginPath();c.arc(-u.dd*(15+Math.random()*7),-Math.random()*7,1.3,0,7);c.fill()}}
  if(u.bulle>0){c.fillStyle='#39d3ff33';c.strokeStyle='#bff4ff';c.lineWidth=1.3;c.beginPath();c.arc(0,-19,25,0,7);c.fill();c.stroke()}
  if(u.gel>0){c.fillStyle='#cfe6ffb0';c.strokeStyle='#fff';c.lineWidth=1.2;c.beginPath();c.roundRect(-17,-41,34,42,5);c.fill();c.stroke()}
  c.restore();
}
function deco(c,x,y,s,k,v){
  c.save();c.translate(x,y);c.scale(s,s);c.fillStyle='#0003';c.beginPath();c.ellipse(0,0,16,4,0,0,7);c.fill();
  if(k===0){c.fillStyle='#7a4a26';c.fillRect(-4,-24,8,24);const A=v<.5?['#2f8f3f','#45ab50']:['#d9772a','#f0963c'];c.fillStyle=A[0];for(const[a,b,r]of[[-13,-34,14],[13,-34,14],[0,-48,18]]){c.beginPath();c.arc(a,b,r,0,7);c.fill()}c.fillStyle=A[1];c.beginPath();c.arc(-5,-50,11,0,7);c.fill()}
  else if(k===1){if(v<.65){c.fillStyle='#3f8f4c';c.beginPath();c.roundRect(-6,-54,12,54,6);c.roundRect(-21,-40,8,20,4);c.roundRect(13,-46,8,22,4);c.fill();c.fillRect(-18,-26,14,7);c.fillRect(4,-30,14,7);c.fillStyle='#ff7cc4';c.beginPath();c.arc(0,-55,4,0,7);c.fill()}else{c.fillStyle='#b85a30';c.beginPath();c.moveTo(-26,0);c.lineTo(-18,-30);c.lineTo(4,-38);c.lineTo(20,-20);c.lineTo(26,0);c.fill();c.fillStyle='#8f3f1f';c.beginPath();c.moveTo(4,-38);c.lineTo(20,-20);c.lineTo(26,0);c.lineTo(6,0);c.fill()}}
  else if(v<.5){c.fillStyle='#1c1330';c.fillRect(-2.5,-50,5,50);c.fillStyle='#ffd21f40';c.beginPath();c.arc(0,-54,19,0,7);c.fill();c.fillStyle='#ffd21f';R.star(c,0,-54,11)}
  else{c.fillStyle='#7a2fd0';c.beginPath();c.moveTo(-15,0);c.lineTo(-7,-46);c.lineTo(0,-62);c.lineTo(9,-40);c.lineTo(16,0);c.fill();c.fillStyle='#b26bff';c.beginPath();c.moveTo(-15,0);c.lineTo(-7,-46);c.lineTo(0,-62);c.lineTo(-2,0);c.fill()}
  c.restore();
}
function icon(c,k,x,y,r){
  c.save();c.translate(x,y);c.scale(r/20,r/20);c.lineWidth=2.5;c.strokeStyle='#1c1330';c.fillStyle=ITEMS[k][1];
  if(k==='turbo'){c.beginPath();c.moveTo(5,-19);c.lineTo(-12,3);c.lineTo(-1,3);c.lineTo(-6,19);c.lineTo(13,-5);c.lineTo(2,-5);c.closePath();c.fill();c.stroke()}
  else if(k==='ballon'){c.beginPath();c.arc(0,0,14,0,7);c.fill();c.stroke();c.fillStyle='#fff9';c.beginPath();c.arc(-5,-5,4,0,7);c.fill()}
  else if(k==='flaque'){c.beginPath();c.ellipse(0,5,17,9,0,0,7);c.fill();c.stroke();c.beginPath();c.arc(8,-9,4,0,7);c.arc(-7,-7,3,0,7);c.fill()}
  else if(k==='bulle'){c.globalAlpha=.75;c.beginPath();c.arc(0,0,16,0,7);c.fill();c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(-6,-6,4,0,7);c.fill()}
  else{c.strokeStyle='#fff';c.lineWidth=4;for(let q=0;q<3;q++){c.rotate(Math.PI/3);c.beginPath();c.moveTo(0,-16);c.lineTo(0,16);c.moveTo(-5,-13);c.lineTo(0,-8);c.lineTo(5,-13);c.moveTo(-5,13);c.lineTo(0,8);c.lineTo(5,13);c.stroke()}}
  c.restore();
}
const views=[];
const ord=n=>n===1?'1er':n+'e';

const G=R.games.karts={
  title:'La course de karts',short:'la course de karts',pitch:'10 pilotes, 3 tours, des cadeaux et des surprises. Sois le premier à l\'arrivée !',action:'Boost',second:'Objet',state:null,
  get fields(){return[{k:'players',label:'Joueurs',o:[['1','1 joueur + robots'],['2','2 joueurs (clavier)']]},{k:'level',label:'Difficulté',o:[['facile','Facile'],['normal','Normal'],['difficile','Difficile']]},{k:'track',label:'Circuit',o:TRACKS.map((t,i)=>[String(i),`${i+1}. ${t.name}`])}]},
  help:[['Le but',['Fais <b>3 tours</b> et finis premier. Ton kart avance tout seul : tu n\'as qu\'à tourner !']],
    ['Les pièces',['Chaque pièce ramassée sur la route compte pour la boutique.','Si tu finis <b>1er</b>, tu gagnes <b>5 pièces</b> de plus.']],
    ['Les touches',['Joueur 1 : <kbd>Q</kbd> <kbd>D</kbd> pour tourner, <kbd>S</kbd> pour freiner, <kbd>Espace</kbd> pour le <b>boost</b>, <kbd>E</kbd> pour utiliser ton objet','Joueur 2 : <kbd>←</kbd> <kbd>→</kbd> pour tourner, <kbd>↓</kbd> pour freiner, <kbd>Entrée</kbd> pour le <b>boost</b>, <kbd>Maj</kbd> de droite pour l\'objet','Téléphone ou tablette : le rond à gauche pour tourner, les boutons « Boost » et « Objet »','Pause : <kbd>M</kbd>']],
    ['Les objets (dans les cadeaux)',['<b>Turbo</b> : un gros coup de vitesse.','<b>Ballon de peinture</b> : il file devant toi et fait tourner le premier kart touché.','<b>Flaque</b> : tu la laisses derrière toi, ça glisse !','<b>Bulle</b> : elle te protège de tout pendant 7 secondes.','<b>Gel</b> : tous ceux qui sont devant toi sont gelés un petit moment.']],
    ['Les astuces',['La <b>jauge de boost</b> se remplit toute seule en 6 secondes. Quand elle est jaune, fonce !','<b>Déraper</b> : appuie sur freiner en même temps que tu tournes. Quand les étincelles sont orange, relâche et tu as un mini-turbo.','Roule sur les flèches jaunes pour accélérer.','L\'herbe te ralentit beaucoup.']]],
  init(o){
    const T=build(+o.track),two=o.players==='2',hum=two?[[R.me(),0],[1-R.me(),0]]:[[R.me(),0]],U=[];
    const rest=[];for(let j=0;j<5;j++)for(const q of[0,1])if(!hum.some(h=>h[0]===q&&h[1]===j))rest.push([q,j]);
    const grid=[...rest.slice(0,5),...hum,...rest.slice(5)];
    grid.forEach(([t,i],n)=>{const idx=T.N-4-Math.floor(n/2)*4-(n%2)*2,[x,y]=T.at(idx,n%2?32:-32),h=hum.findIndex(h=>h[0]===t&&h[1]===i);
      U.push({t,i,h,x,y,a:T.dir[idx],ca:T.dir[idx],v:0,idx,lap:0,lean:0,boost:0,spin:0,gel:0,bulle:0,item:null,itT:0,dt:0,dd:0,jet:0,lane:(Math.random()-.5)*70,sk:.97+Math.random()*.05,done:0,safe:0,pos:n+1,was:{}})});
    this.state={T,n:+o.track,two,U,hum:hum.map((_,k)=>U.find(u=>u.h===k)),base:LV[o.level],gifts:T.gifts.map(g=>({...g})),coins:T.coins.map(q=>({...q})),pud:[],balls:[],P:[],t:0,wait:3.6,go:0,gold:0,end:0,over:null};
    this.rank();
  },
  save(){return{}},
  next(o){o.track=String((+o.track+1)%TRACKS.length)},
  prog(u){return u.lap*this.state.T.N+u.idx},
  rank(){const S=this.state;[...S.U].sort((a,b)=>(a.done||1e9)-(b.done||1e9)||this.prog(b)-this.prog(a)).forEach((u,i)=>u.pos=i+1)},
  say(u,s){if(u.h>=0)this.state.P.push({h:u.h,s,l:1.3})},
  hit(u){if(u.bulle>0||u.safe>0||u.done)return false;u.spin=1.1*(u.h>=0&&u.t===R.me()?1-2*R.esp('garde'):1);u.safe=2.4;u.boost=0;u.dt=0;if(u.h>=0)R.tone([[300,0,.12],[220,.1,.12],[150,.2,.2]],'sawtooth');return true},
  use(u){
    const S=this.state,k=u.item;if(!k||u.spin>0||u.gel>0)return;u.item=null;const ca=Math.cos(u.a),sa=Math.sin(u.a);
    if(k==='turbo'){u.boost=1.7;if(u.h>=0)R.tone([[300,0,.1],[500,.08,.1],[800,.16,.25]],'sawtooth')}
    else if(k==='bulle'){u.bulle=7;if(u.h>=0)R.tone([[700,0,.1],[1000,.1,.2]],'triangle')}
    else if(k==='flaque')S.pud.push({x:u.x-ca*38,y:u.y-sa*38,t:u.t,l:25});
    else if(k==='ballon'){S.balls.push({x:u.x+ca*30,y:u.y+sa*30,a:u.a,idx:u.idx,u,l:3.2});if(u.h>=0)R.tone([[420,0,.1]],'triangle')}
    else{for(const e of S.U)if(e!==u&&this.prog(e)>this.prog(u)&&!e.done&&e.bulle<=0){e.gel=1.5;this.say(e,'Gelé !')}if(u.h>=0)R.tone([[1200,0,.15],[900,.12,.15],[600,.24,.3]],'triangle')}
  },
  finish(){
    const S=this.state,me=[...S.hum].sort((a,b)=>a.pos-b.pos)[0],top=[...S.U].sort((a,b)=>a.pos-b.pos).slice(0,3).map(u=>`${ord(u.pos)} ${R.esc(R.nm(u.t,u.i))}`).join(', '),win=me.pos===1;
    S.over={win,next:win,nextLabel:'Circuit suivant',title:S.two?`${R.esc(R.nm(me.t,me.i))} finit ${ord(me.pos)} !`:win?'Tu as gagné !':`Tu finis ${ord(me.pos)}`,text:`Podium : ${top}.${S.gold?` Pièces ramassées : ${S.gold}.`:''}`};
  },
  step(dt,input){
    const S=this.state,T=S.T,{C,N,dir}=T;S.t+=dt;for(const p of S.P)p.l-=dt;S.P=S.P.filter(p=>p.l>0);
    if(S.wait>0){const a=Math.ceil(S.wait);S.wait-=dt;const b=Math.ceil(S.wait);if(a!==b&&b<=3)R.tone(b?[[440,0,.15]]:[[880,0,.4]]);if(S.wait<=0)S.go=1;return}
    S.go-=dt;
    const lead=Math.max(...S.hum.map(u=>this.prog(u)));
    for(const u of S.U){
      for(const k of['boost','spin','gel','bulle','safe'])u[k]=Math.max(0,u[k]-dt);
      let x=0,brake=false,drift=false;const human=u.h>=0&&!u.done;
      let max=u.h>=0?252*(u.t===R.me()?1+R.esp('vitesse')*.6:1):S.base*u.sk*(1+clamp((lead-this.prog(u))*.0006,-.07,.09));
      if(human){
        const n=input(u.h);x=clamp(n.x,-1,1);brake=n.y>.5;if(brake&&Math.abs(x)>.25&&u.v>120){drift=true;brake=false}
        if(n.r&&!u.was.r)this.use(u);
        // boost : la jauge se remplit toute seule, un appui la vide d'un coup
        if(u.boost<=0&&u.jet<1){u.jet=Math.min(1,u.jet+dt/FILL);if(u.jet===1)R.tone([[880,0,.06],[1175,.07,.12]],'triangle')}
        if(n.a&&!u.was.a){if(u.jet>=1&&u.spin<=0&&u.gel<=0){u.jet=0;u.boost=1.4*(u.t===R.me()?1+2*R.esp('force'):1);R.tone([[200,0,.12],[400,.08,.12],[800,.16,.3]],'sawtooth')}else R.tone([[160,0,.07]])}
        u.was={a:n.a,r:n.r};
      }else{
        const j=(u.idx+9)%N,[tx,ty]=T.at(j,u.lane),d=wrap(Math.atan2(ty-u.y,tx-u.x)-u.a);x=clamp(d*3,-1,1);
        if(u.item&&(u.itT-=dt)<=0)this.use(u);if(Math.random()<dt*.25)u.lane=(Math.random()-.5)*88;
      }
      const off=len(u.x-C[u.idx][0],u.y-C[u.idx][1]);
      if(off>ROAD+8&&u.boost<=0)max*=.5;if(brake)max*=.35;if(u.boost>0)max*=1.42;if(u.done)max*=.55;
      if(u.spin>0||u.gel>0){u.v*=Math.exp(-3.5*dt);x=0}
      else u.v+=clamp(max-u.v,-dt*(brake?420:260),dt*(u.boost>0?520:125));
      // dérapage : tourne plus court, puis mini-turbo
      if(drift&&Math.abs(x)>.25&&u.v>120&&u.spin<=0){if(!u.dt)u.dd=Math.sign(x);u.dt+=dt}
      else{if(u.dt>.8&&u.spin<=0){u.boost=Math.max(u.boost,.75);R.tone([[400,0,.08],[700,.06,.15]],'sawtooth')}u.dt=0}
      u.a=wrap(u.a+x*(u.dt>0?2.75:2.05)*Math.min(1,u.v/110)*dt);u.lean+=(x*(u.dt>0?1.6:1)-u.lean)*Math.min(1,dt*9);
      u.x=clamp(u.x+Math.cos(u.a)*u.v*dt,20,M-20);u.y=clamp(u.y+Math.sin(u.a)*u.v*dt,20,M-20);
      u.ca=wrap(u.ca+wrap(u.a-u.ca)*Math.min(1,dt*(u.dt>0?4.5:7)));
      let b=u.idx,bd=1e9;for(let q=-8;q<=14;q++){const j=(u.idx+q+N)%N,d=len(u.x-C[j][0],u.y-C[j][1]);if(d<bd){bd=d;b=j}}
      if(b-u.idx<-N/2){u.lap++;if(u.h>=0&&u.lap>1&&u.lap<=LAPS){this.say(u,u.lap===LAPS?'Dernier tour !':'Tour '+u.lap);R.tone([[660,0,.1],[880,.1,.2]],'triangle')}if(u.lap>LAPS&&!u.done){u.done=S.t;if(u.h>=0)this.say(u,'Arrivée !')}}
      else if(b-u.idx>N/2)u.lap--;
      u.idx=b;
      if(bd>330){[u.x,u.y]=C[b];u.a=u.ca=dir[b];u.v=0;this.say(u,'Retour en piste !')}
      if(human){const w=Math.cos(wrap(u.a-dir[b]));u.wrong=w<-.4&&u.v>40?(u.wrong||0)+dt:0}
      for(const i of T.pads)if(len(u.x-C[i][0],u.y-C[i][1])<38&&u.boost<.5&&u.spin<=0){u.boost=.9;if(u.h>=0)R.tone([[350,0,.08],[650,.06,.15]],'sawtooth')}
      for(const q of S.gifts)if(q.off<=0&&len(u.x-q.x,u.y-q.y)<24){q.off=5;if(!u.item&&!u.done){
        const r=Math.random();u.item=u.pos>=5&&r<.14?'gel':r<.42?'turbo':r<.62?'ballon':r<.82?'flaque':'bulle';if(u.pos===1&&u.item==='ballon')u.item='flaque';u.itT=1+Math.random()*4;if(u.h>=0)R.tone([[880,0,.07],[1100,.07,.07],[1320,.14,.15]],'triangle')}}
      if(human)for(const q of S.coins)if(!q.got&&len(u.x-q.x,u.y-q.y)<26){q.got=true;S.gold++;R.bank.coins++;R.saveBank();R.tone([[990,0,.07],[1320,.06,.14]],'triangle')}
      for(const q of S.pud)if(q.l>0&&len(u.x-q.x,u.y-q.y)<21){if(this.hit(u)||u.bulle>0)q.l=0}
    }
    for(const q of S.gifts)q.off-=dt;for(const q of S.pud)q.l-=dt;S.pud=S.pud.filter(q=>q.l>0);
    for(const b of S.balls){
      b.l-=dt;let bi=b.idx,bd=1e9;for(let q=0;q<=16;q++){const j=(b.idx+q)%N,d=len(b.x-C[j][0],b.y-C[j][1]);if(d<bd){bd=d;bi=j}}b.idx=bi;
      const near=S.U.filter(e=>e!==b.u&&!e.done&&len(e.x-b.x,e.y-b.y)<170&&Math.abs(wrap(Math.atan2(e.y-b.y,e.x-b.x)-b.a))<.9).sort((p,q)=>len(p.x-b.x,p.y-b.y)-len(q.x-b.x,q.y-b.y))[0],[tx,ty]=near?[near.x,near.y]:C[(bi+6)%N];
      b.a+=clamp(wrap(Math.atan2(ty-b.y,tx-b.x)-b.a),-5*dt,5*dt);b.x+=Math.cos(b.a)*470*dt;b.y+=Math.sin(b.a)*470*dt;
      const e=S.U.find(e=>e!==b.u&&!e.done&&len(e.x-b.x,e.y-b.y)<22);if(e){b.l=0;if(this.hit(e)){this.say(e,`Touché par ${R.nm(b.u.t,b.u.i)} !`);this.say(b.u,`Tu as touché ${R.nm(e.t,e.i)} !`)}}
    }
    S.balls=S.balls.filter(b=>b.l>0);
    for(let i=0;i<S.U.length;i++)for(let j=i+1;j<S.U.length;j++){const p=S.U[i],q=S.U[j],dx=q.x-p.x,dy=q.y-p.y,d=len(dx,dy)||1;if(d<27){const k=(27-d)/2/d;p.x-=dx*k;p.y-=dy*k;q.x+=dx*k;q.y+=dy*k}}
    this.rank();
    if(S.hum.every(u=>u.done)&&(S.end+=dt)>1.6)this.finish();
  },
  hud(){const S=this.state,[a,b]=S.hum,l=u=>Math.min(LAPS,Math.max(1,u.lap))+'/'+LAPS;return S.two?[`<b>${ord(a.pos)}</b><span>Tour ${l(a)}</span>`,`<span>Tour ${l(b)}</span><b>${ord(b.pos)}</b>`]:[`<b>${ord(a.pos)}</b><span>sur 10</span>`,`<span>Tour</span><b>${l(a)}</b>`]},
  draw(c,w,h){const S=this.state;if(S.two){this.view(c,S.hum[0],0,w/2,h,0);this.view(c,S.hum[1],w/2,w/2,h,1);c.fillStyle='#1c1330';c.fillRect(w/2-4,0,8,h)}else this.view(c,S.hum[0],0,w,h,0)},
  view(c,me,x0,w,h,vi){
    const S=this.state,T=S.T,hor=Math.round(h*.36),f=Math.max(w*.72,h*.62),H=50,B=132,ca=Math.cos(me.ca),sa=Math.sin(me.ca),cx=me.x-ca*B,cy=me.y-sa*B;
    c.save();c.beginPath();c.rect(x0,0,w,h);c.clip();c.translate(x0,0);
    // ciel et collines
    const k=c.createLinearGradient(0,0,0,hor);k.addColorStop(0,T.sky[0]);k.addColorStop(1,T.sky[1]);c.fillStyle=k;c.fillRect(0,0,w,hor+2);
    const pan=-me.ca/TAU*f*TAU,span=f*TAU,wx=q=>((q*span+pan)%span+span)%span-span/2+w/2;
    c.fillStyle=T.kind===2?'#ffe9a0':'#fff8c0';c.beginPath();c.arc(wx(.6),hor*.42,hor*.13,0,7);c.fill();
    if(T.kind===2){c.fillStyle='#fff';for(let q=0;q<50;q++)c.fillRect(wx(q*.377%1),hor*(q*.618%.8),h/260,h/260)}
    else{c.fillStyle='#ffffffc0';for(let q=0;q<9;q++){const X=wx(q/9+.03),Y=hor*(.25+q*.37%.4),r=hor*.07;for(const[a,b,z]of[[-1.1,.2,.8],[0,-.2,1.1],[1.2,.2,.8]]){c.beginPath();c.arc(X+a*r,Y+b*r,z*r,0,7);c.fill()}}}
    for(const[n,col,r]of[[14,T.hill2,.42],[22,T.hill,.26]]){c.fillStyle=col;for(let q=0;q<n;q++){c.beginPath();c.ellipse(wx(q/n),hor+hor*.08,span/n*.72,hor*r*(.8+q*.61%.5),0,0,7);c.fill()}}
    // sol : chaque ligne de l'écran correspond à une distance
    const bw=Math.min(460,Math.round(w/1.5)),bh=Math.max(2,Math.round((h-hor)*bw/w));let V=views[vi];
    if(!V||V.bw!==bw||V.bh!==bh){const cv=document.createElement('canvas');cv.width=bw;cv.height=bh;const g=cv.getContext('2d'),im=g.createImageData(bw,bh);V=views[vi]={bw,bh,cv,g,im,b:new Uint32Array(im.data.buffer)}}
    const buf=V.b,px=T.px,r=w/bw;let o=0;
    for(let y=0;y<bh;y++){const d=H*f/((y+.6)*r),st=d/f*r;let X=cx+ca*d+sa*st*bw/2,Y=cy+sa*d-ca*st*bw/2;const dx=-sa*st,dy=ca*st;for(let x=0;x<bw;x++){const ix=X|0,iy=Y|0;buf[o++]=ix>=0&&iy>=0&&ix<M&&iy<M?px[iy*M+ix]:T.out;X+=dx;Y+=dy}}
    V.g.putImageData(V.im,0,0);c.drawImage(V.cv,0,hor,w,h-hor);
    // tout ce qui est debout sur la piste, du plus loin au plus près
    const D=[],add=(x,y,fn,far=1300)=>{const dx=x-cx,dy=y-cy,z=dx*ca+dy*sa;if(z<34||z>far)return;const s=f/z,X=w/2+(-dx*sa+dy*ca)*s;if(X<-90*s||X>w+90*s)return;D.push([z,()=>fn(X,hor+H*s,s)])};
    for(const q of T.deco)add(q.x,q.y,(x,y,s)=>deco(c,x,y,s*q.s*1.5,T.kind,q.k));
    for(const q of S.gifts)if(q.off<=0)add(q.x,q.y,(x,y,s)=>{const b=(4+Math.sin(S.t*4+q.x)*2)*s,z=11*s;c.fillStyle='#0003';c.beginPath();c.ellipse(x,y,z,z*.25,0,0,7);c.fill();c.fillStyle='#ff5fb0';c.fillRect(x-z,y-b-z*2,z*2,z*2);c.fillStyle='#c42b7d';c.fillRect(x+z*.45,y-b-z*2,z*.55,z*2);c.fillStyle='#ffd21f';c.fillRect(x-z*.2,y-b-z*2,z*.4,z*2);c.fillRect(x-z,y-b-z*1.2,z*2,z*.4);c.beginPath();c.ellipse(x-z*.4,y-b-z*2.2,z*.45,z*.28,.5,0,7);c.ellipse(x+z*.4,y-b-z*2.2,z*.45,z*.28,-.5,0,7);c.fill()},1000);
    for(const q of S.coins)if(!q.got)add(q.x,q.y,(x,y,s)=>{const z=8*s;c.fillStyle='#ffd21f';c.strokeStyle='#b87a00';c.lineWidth=1.8*s;c.beginPath();c.ellipse(x,y-z*1.5,z*Math.max(.15,Math.abs(Math.cos(S.t*3+q.x))),z,0,0,7);c.fill();c.stroke()},900);
    for(const q of S.pud)add(q.x,q.y,(x,y,s)=>{c.fillStyle=q.t?'#1558e6':'#e0232e';c.beginPath();c.ellipse(x,y,17*s,5.5*s,0,0,7);c.ellipse(x+13*s,y-3*s,6*s,2.2*s,0,0,7);c.fill();c.fillStyle='#fff7';c.beginPath();c.ellipse(x-5*s,y-1.5*s,4*s,1.2*s,0,0,7);c.fill()},900);
    for(const q of S.balls)add(q.x,q.y,(x,y,s)=>{c.fillStyle=q.u.t?'#1558e6':'#e0232e';c.strokeStyle='#fff';c.lineWidth=1.5*s;c.beginPath();c.arc(x,y-9*s,8*s,0,7);c.fill();c.stroke()});
    for(const u of S.U)add(u.x,u.y,(x,y,s)=>{const near=u!==me&&f/s<B-14;if(near)c.globalAlpha=.28;kart(c,x,y,s,u,Math.cos(u.a-me.ca)>-.15,S);c.globalAlpha=1;if(near)return;if(u!==me&&s>1.3)R.text(c,R.nm(u.t,u.i),x,y-50*s,clamp(7*s,11,26),u.t?'#9cc4ff':'#ffb0b0')});
    D.sort((a,b)=>b[0]-a[0]).forEach(q=>q[1]());
    if(me.boost>0){c.strokeStyle='#ffffff90';c.lineWidth=h/180;for(let q=0;q<16;q++){const a=q*.393+S.t*3%.39,r1=h*(.45+Math.random()*.1);c.beginPath();c.moveTo(w/2+Math.cos(a)*r1*1.3,h*.5+Math.sin(a)*r1);c.lineTo(w/2+Math.cos(a)*r1*1.7,h*.5+Math.sin(a)*r1*1.4);c.stroke()}}
    // informations
    const z=Math.min(Math.min(2,devicePixelRatio||1),w/340);c.scale(z,z);const W=w/z,hh=h/z;
    c.fillStyle='#1c1330d9';c.strokeStyle='#ffd21f';c.lineWidth=3;c.beginPath();c.roundRect(12,12,66,66,16);c.fill();if(me.item)c.stroke();
    if(me.item){icon(c,me.item,45,45,22);c.textAlign='left';c.font='900 14px Nunito,system-ui,sans-serif';c.lineWidth=4;c.strokeStyle='#1c1330';c.strokeText(ITEMS[me.item][0],12,96);c.fillStyle='#fff';c.fillText(ITEMS[me.item][0],12,96)}
    const mm=Math.min(120,W*.26);c.globalAlpha=.92;c.drawImage(T.mm,W-mm-10,10,mm,mm);c.globalAlpha=1;for(const u of [...S.U].sort((a,b)=>a.h-b.h)){c.fillStyle=u===me?'#ffd21f':PCOL[u.t][0];c.strokeStyle='#1c1330';c.lineWidth=1.5;c.beginPath();c.arc(W-mm-10+u.x/M*mm,10+u.y/M*mm,u===me?6:3.5,0,7);c.fill();c.stroke()}
    if(!me.done){const F=me.jet>=1,bx=W/2-90,by=hh-36,pul=F?Math.sin(S.t*10)*1.5:0;c.fillStyle='#1c1330e6';c.beginPath();c.roundRect(bx-6,by-6,192,34,14);c.fill();c.fillStyle='#fff3';c.beginPath();c.roundRect(bx,by,180,22,9);c.fill();const jw=me.boost>0&&me.jet===0?180*Math.min(1,me.boost/1.4):180*me.jet;if(jw>4){c.fillStyle=F?'#ffd21f':'#ff8a1f';c.beginPath();c.roundRect(bx,by,jw,22,9);c.fill()}R.text(c,F?'BOOST !':'Boost',W/2,by+18,17+pul,F?'#1c1330':'#fff',null)}
    S.P.filter(p=>p.h===me.h).slice(-2).forEach((p,i)=>R.text(c,p.s,W/2,hh*.27+i*34,Math.min(30,W/13),'#ffd21f'));
    if(me.wrong>.8)R.text(c,'Demi-tour !',W/2,hh*.45,Math.min(46,W/8),'#ff8a8a');
    if(S.wait>0&&S.wait<=3)R.text(c,Math.ceil(S.wait),W/2,hh*.42,110,'#ffd21f');else if(S.wait>3)R.text(c,T.name,W/2,hh*.36,Math.min(46,W/9));else if(S.go>0)R.text(c,'Partez !',W/2,hh*.4,Math.min(74,W/6),'#ffd21f');
    if(me.done)R.text(c,ord(me.pos),W/2,hh*.45,100,'#ffd21f');
    c.restore();
  }
};
}
