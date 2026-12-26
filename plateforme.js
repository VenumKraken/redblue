// Jeu de plateforme : la course aux étoiles
{
const R=window.RVB,T=45,HT=540;
// Un niveau = une suite de morceaux [largeur, hauteur du sol (0 = trou), {options}]. Positions en cases, depuis le bas gauche du morceau.
// p plateformes [x,hauteur,largeur] · m plateforme mobile [x,hauteur,largeur,trajet] · s étoiles [x,y] · e ennemis [x] · k pics [x] · b trampolines [x] · c drapeau de reprise · boss · goal
const LEVELS=[
 {name:'La prairie',sky:['#58bdf5','#d6f3ff'],far:'#9fd9c2',near:'#5fbf7a',top:'#3f9e3c',soil:'#a8652f',soil2:'#8c4f20',seg:[
  [12,2,{s:[[6,3],[7,3],[8,3]]}],[2,0],[10,2,{e:[6],s:[[3,3],[4,4]]}],[9,3,{p:[[2,5,3]],s:[[2,5],[3,5],[4,5]]}],[2,0,{s:[[.5,6]]}],
  [12,2,{c:1,k:[5],s:[[5,5]],e:[9]}],[10,2,{b:[2],p:[[4,7,4]],s:[[4,7],[5,7],[6,7],[7,7]]}],[2,0],[11,3,{e:[4,9],s:[[6,4],[7,4]]}],[3,0,{s:[[1,6]]}],[12,2,{goal:8}]]},
 {name:'Le canyon',sky:['#ff9a4d','#ffe3a6'],far:'#e88a52',near:'#cf6236',top:'#e8a33d',soil:'#b04a24',soil2:'#8f3718',seg:[
  [11,2,{s:[[6,3],[7,3]],e:[8]}],[3,0,{s:[[1,5]]}],[10,3,{c:1,k:[4],s:[[4,6]]}],[7,0,{m:[1,3,2,4],s:[[3,5],[4,5]]}],[10,3,{c:1,e:[5]}],
  [6,5,{s:[[2,6],[3,6]]}],[3,0],[9,4,{b:[2],p:[[4,9,3]],s:[[4,9],[5,9],[6,9]],e:[7]}],[8,0,{p:[[1,4,3],[5,5,3]],s:[[1,4],[2,4],[5,5],[6,5]]}],
  [10,3,{c:1,k:[4,5],s:[[4,6],[5,6]]}],[7,0,{m:[1,3,2,4]}],[11,2,{e:[4,8]}],[2,0],[12,3,{goal:8}]]},
 {name:'Le château du Boss',sky:['#2a1256','#8b3fb0'],far:'#4b2280',near:'#3a1866',top:'#ffb52e',soil:'#5b3a86',soil2:'#462a6b',seg:[
  [10,2,{e:[7],s:[[5,3]]}],[3,0],[8,4,{k:[4],s:[[4,7]]}],[7,0,{m:[1,4,2,4],s:[[3,6]]}],[9,4,{c:1,e:[3,7]}],
  [9,0,{p:[[1,5,2],[4,6,1],[7,5,1]],s:[[1,5],[4,6],[7,5]]}],[10,3,{k:[3,7],e:[5],s:[[3,6],[7,6]]}],[3,0],[9,2,{c:1,b:[2],p:[[4,7,4]],s:[[4,7],[5,7],[6,7],[7,7]]}],
  [2,0],[20,2,{c:1,boss:14}],[8,2,{goal:4}]]}
];
function build(n){
  const L={...LEVELS[n],H:[],P:[],S:[],E:[],K:[],B:[],C:[],goal:0,boss:null};let X=0;
  for(const[w,h,o={}]of L.seg){
    for(let i=0;i<w;i++)L.H.push(h);
    for(const[x,y,q]of o.p||[])L.P.push({x:(X+x)*T,y:HT-y*T,w:q*T,vx:0});
    if(o.m){const[x,y,q,r]=o.m;L.P.push({x:(X+x)*T,x0:(X+x)*T,y:HT-y*T,w:q*T,r:r*T,vx:0,mob:1})}
    for(const[x,y]of o.s||[])L.S.push({x:(X+x+.5)*T,y:HT-(y+.5)*T});
    for(const x of o.e||[]){let a=X,b=X+w;for(const k of o.k||[]){if(k<x)a=Math.max(a,X+k+1);if(k>x)b=Math.min(b,X+k)}for(const k of o.b||[])if(k<x)a=Math.max(a,X+k+1);L.E.push({x:(X+x+.5)*T,y:HT-h*T,a:a*T+20,b:b*T-20,d:-1,h:34,w:20,hp:1,sp:55,fl:0})}
    for(const x of o.k||[])L.K.push({x:(X+x+.5)*T,y:HT-h*T});
    for(const x of o.b||[])L.B.push({x:(X+x+.5)*T,y:HT-h*T,q:0});
    if(o.c)L.C.push({x:(X+.8)*T,y:HT-h*T});
    if(o.boss)L.E.push(L.boss={x:(X+o.boss)*T,y:HT-h*T,a:(X+4)*T,b:(X+w-1)*T,d:-1,h:96,w:50,hp:3,sp:110,fl:0,big:1});
    if(o.goal){L.goal=(X+o.goal)*T;L.goalY=HT-h*T}
    X+=w;
  }
  L.w=X*T;return L;
}
const newP=(t,i)=>({t,i,x:90,y:HT-2*T,vx:0,vy:0,cx:90,cy:HT-2*T,face:1,walk:0,ground:true,coy:0,buf:0,was:false,inv:0,hp:3,stars:0,on:null});

const G=R.games.plateforme={
  title:'La course aux étoiles',pitch:'Saute, ramasse les étoiles et rejoins la coupe. Au bout du chemin, le Boss t\'attend !',action:'Sauter',state:null,
  fields:[{k:'players',label:'Joueurs',o:[['1','1 joueur'],['2','2 joueurs (clavier)']]},{k:'level',label:'Niveau',o:LEVELS.map((l,i)=>[String(i),`${i+1}. ${l.name}`])}],
  short:'la plateforme',
  help:[['Le but',['Avance vers la droite, ramasse les étoiles et touche la <b>coupe</b>.','Seul, tu as <b>3 vies</b>. À deux, celui qui a le plus d\'étoiles gagne.']],
    ['Les pièces',['Chaque étoile ramassée vaut <b>1 pièce</b>. Le Boss battu donne 5 étoiles.','Tu gagnes encore <b>5 pièces</b> à chaque niveau réussi. Dépense-les dans la boutique !']],
    ['Les touches',['Joueur 1 : <kbd>Z</kbd> <kbd>Q</kbd> <kbd>S</kbd> <kbd>D</kbd> pour bouger, <kbd>Espace</kbd> pour sauter','Joueur 2 : <kbd>←</kbd> <kbd>↑</kbd> <kbd>↓</kbd> <kbd>→</kbd> pour bouger, <kbd>Entrée</kbd> pour sauter','Seul, tu peux utiliser les touches du joueur 1 ou du joueur 2.','Téléphone ou tablette : le rond à gauche pour bouger, le bouton jaune pour sauter','Pause : <kbd>M</kbd>']],
    ['Les astuces',['Garde le bouton appuyé pour sauter plus haut.','Saute <b>sur la tête</b> des monstres, ne les touche pas de côté.','Le trampoline rouge t\'envoie très haut.','Attention aux pics et aux trous !','Les drapeaux te font repartir de là si tu tombes.','Le Boss : 3 sauts sur la tête et il est battu.']]],
  init(o,s){
    const n=+o.level,two=o.players==='2',t=R.me(),i=0;
    this.state={n,two,L:build(n),pl:two?[newP(t,i),newP(1-t,0)]:[newP(t,i)],P:[],t:0,over:null};
  },
  save(){return{}},
  next(o){o.level=String(Math.min(LEVELS.length-1,+o.level+1))},
  // chaque étoile vaut 1 pièce pour la boutique
  star(p,n){p.stars+=n;R.bank.coins+=n;R.saveBank()},
  hurt(p,fall){
    const S=this.state;if(!fall&&p.inv>0)return;
    R.tone([[180,0,.25]],'sawtooth');p.inv=1.8;
    if(!S.two)p.hp--;
    if(fall){p.x=p.cx;p.y=p.cy;p.vx=p.vy=0}else p.vy=-430;
    if(p.hp<=0)S.over={win:false,title:'Oh non !',text:`Plus de vies. Pièces des étoiles gardées : ${p.stars}.`};
  },
  step(dt,input){
    const S=this.state,L=S.L;S.t+=dt;
    for(const q of L.P)if(q.mob){const x=q.x0+q.r*(.5-.5*Math.cos(S.t*1.1));q.vx=(x-q.x)/dt;q.x=x}
    for(const e of L.E)if(e.hp>0){e.fl-=dt;e.x+=e.d*e.sp*dt;if(e.x<e.a){e.x=e.a;e.d=1}if(e.x>e.b){e.x=e.b;e.d=-1}}
    for(const b of L.B)b.q=Math.max(0,b.q-dt*4);
    S.pl.forEach((p,n)=>{
      const k=input(S.two?n:0),jump=k.a||k.y<-.55;
      p.inv-=dt;p.buf=jump&&!p.was?.12:p.buf-dt;p.was=jump;
      const goal=Math.abs(k.x)>.15?k.x*265:0;p.vx+=(goal-p.vx)*Math.min(1,dt*(p.ground?14:8));
      if(k.x)p.face=k.x<0?-1:1;
      p.walk=p.ground&&Math.abs(p.vx)>25?p.walk+dt*15:0;
      p.coy=p.ground?.1:p.coy-dt;
      if(p.buf>0&&p.coy>0){p.vy=-790;p.buf=p.coy=0;p.ground=false;p.on=null;p.spring=false;R.tone([[380,0,.08],[520,.05,.1]],'triangle')}
      if(!jump&&!p.spring&&p.vy<-330)p.vy=-330;
      p.vy=Math.min(900,p.vy+2050*dt);
      // déplacement horizontal
      const col=x=>{const h=L.H[Math.floor(x/T)];return h?HT-h*T:Infinity};
      const nx=Math.max(16,Math.min(L.w-16,p.x+(p.vx+(p.on?p.on.vx:0))*dt)),side=nx>p.x?13:-13;
      if(p.y>col(nx+side)+3)p.vx=0;else p.x=nx;
      // déplacement vertical
      const y0=p.y,y1=p.y+p.vy*dt,fl=Math.min(col(p.x-12),col(p.x+12));
      p.y=y1;p.ground=false;p.on=null;
      if(p.vy>=0){
        for(const q of L.P)if(y0<=q.y+3&&y1>=q.y&&p.x>q.x-10&&p.x<q.x+q.w+10){p.y=q.y;p.vy=0;p.ground=true;p.on=q;p.spring=false}
        if(!p.on&&y1>=fl){p.y=fl;p.vy=0;p.ground=true;p.spring=false}
      }
      if(p.y>HT+90){this.hurt(p,true);return}
      for(const q of L.C)if(p.x>q.x&&q.x>p.cx){p.cx=q.x;p.cy=q.y;q.on=true}
      for(const b of L.B)if(p.vy>=0&&Math.abs(p.x-b.x)<28&&p.y>b.y-20&&p.y<=b.y+2){p.vy=-1130;p.ground=false;p.coy=0;p.spring=true;b.q=1;R.tone([[300,0,.1],[700,.08,.2]],'triangle')}
      for(const s of L.S)if(!s.got&&Math.abs(p.x-s.x)<32&&Math.abs(p.y-28-s.y)<42){s.got=true;this.star(p,1);S.P.push({x:s.x,y:s.y-24,l:.7,s:'+1 pièce'});R.tone([[880,0,.08],[1170,.07,.14]],'triangle')}
      for(const q of L.K)if(Math.abs(p.x-q.x)<24&&p.y>q.y-20&&p.y<=q.y+2)this.hurt(p);
      for(const e of L.E)if(e.hp>0&&Math.abs(p.x-e.x)<e.w+12&&p.y>e.y-e.h&&p.y-54<e.y){
        if(p.vy>0&&y0<=e.y-e.h*.55){
          p.vy=e.big?-720:-520;p.spring=true;p.ground=false;
          if(e.fl<=0){e.hp--;e.fl=1;e.sp*=1.4;R.tone([[150,0,.15],[90,.1,.2]]);S.P.push({x:e.x,y:e.y-e.h-14,l:1,s:e.big?(e.hp?`Encore ${e.hp} !`:'Boss battu !'):'Plop !'});if(e.hp<=0&&e.big)this.star(p,5)}
        }else if(e.fl<=0)this.hurt(p);
      }
      if(L.boss?.hp>0&&p.x>L.boss.b+20)p.x=L.boss.b+20;
      if(p.x>L.goal-14&&p.y>L.goalY-120&&!S.over){
        const more=S.n<LEVELS.length-1;
        if(S.two){this.star(p,5);const[a,b]=S.pl,w=a.stars===b.stars?null:a.stars>b.stars?a:b;S.over={win:true,next:more,title:w?`${R.esc(R.nm(w.t,w.i))} gagne !`:'Égalité !',text:`${R.esc(R.nm(a.t,a.i))} : ${a.stars} étoiles. ${R.esc(R.nm(b.t,b.i))} : ${b.stars} étoiles. Premier à la coupe : +5 pour ${R.esc(R.nm(p.t,p.i))}.`}}
        else S.over={win:true,next:more,title:more?'Niveau réussi !':'Tu as battu le Boss !',text:`Étoiles : ${p.stars} sur ${L.S.length+(L.boss?5:0)}. Pièces des étoiles : ${p.stars}.`};
      }
    });
    for(const p of S.P){p.l-=dt;p.y-=30*dt}S.P=S.P.filter(p=>p.l>0);
  },
  hud(){const S=this.state,a=S.pl[0],b=S.pl[1],l=p=>`<span>${R.esc(R.nm(p.t,p.i))}</span>`;
    return S.two?[`<b>${a.stars}</b><span>étoiles</span>`,`<span>étoiles</span><b>${b.stars}</b>`]:[`<b>${a.stars}</b><span>étoiles sur ${S.L.S.length+(S.L.boss?5:0)}</span>`,`<span class="hp" role="img" aria-label="${a.hp} vies">${[0,1,2].map(i=>`<svg viewBox="0 0 24 22"><path d="M12 21L2 11Q-1 4 5 1Q10 0 12 5Q14 0 19 1Q25 4 22 11Z" fill="${i<a.hp?'#ffd21f':'#0005'}"/></svg>`).join('')}</span>`]},
  draw(c,w,h){const S=this.state;if(S.two){this.view(c,S.pl[0],0,w/2,h);this.view(c,S.pl[1],w/2,w/2,h);c.fillStyle='#1c1330';c.fillRect(w/2-4,0,8,h)}else this.view(c,S.pl[0],0,w,h)},
  view(c,me,x0,w,h){
    const S=this.state,L=S.L,s=Math.min(h/HT,w/480),W=w/s,V=h/s,up=V-HT,cam=Math.max(0,Math.min(L.w-W,me.x-W*.4));
    c.save();c.beginPath();c.rect(x0,0,w,h);c.clip();c.translate(x0,0);c.scale(s,s);
    const k=c.createLinearGradient(0,0,0,V);k.addColorStop(0,L.sky[0]);k.addColorStop(1,L.sky[1]);c.fillStyle=k;c.fillRect(0,0,W,V);
    c.translate(0,up);
    c.fillStyle='#fff8a8';c.beginPath();c.arc(W*.78,95,46,0,7);c.fill();
    const hills=(col,f,y,r,d)=>{c.fillStyle=col;const o=cam*f%d;for(let x=-d-o;x<W+d*2;x+=d){c.beginPath();c.ellipse(x,y,r,r*.75,0,0,7);c.fill()}};
    hills(L.far,.2,HT-20,210,300);
    c.fillStyle='#ffffffb0';for(let q=0;q<9;q++){const x=((q*331-cam*.12)%(W+400)+W+400)%(W+400)-200,y=60+q*47%130;for(const[a,b,r]of[[0,0,24],[26,-10,30],[56,0,22]]){c.beginPath();c.arc(x+a,y+b,r,0,7);c.fill()}}
    hills(L.near,.45,HT+30,170,230);
    c.translate(-cam,0);
    const a=Math.floor(cam/T),b=Math.ceil((cam+W)/T);
    for(let i=a;i<=b&&i<L.H.length;i++)if(L.H[i]){const y=HT-L.H[i]*T,x=i*T;c.fillStyle=L.soil;c.fillRect(x,y,T+1,HT-y+2);c.fillStyle=L.soil2;c.fillRect(x+(i%2?8:26),y+34,12,8);c.fillRect(x+(i%2?28:6),y+64,10,7);c.fillStyle=L.top;c.fillRect(x,y,T+1,13);c.beginPath();c.arc(x+11,y+12,9,0,Math.PI);c.arc(x+33,y+12,9,0,Math.PI);c.fill()}
    for(const q of L.P){c.fillStyle=q.mob?'#ffd21f':L.top;c.beginPath();c.roundRect(q.x,q.y,q.w,18,9);c.fill();c.fillStyle='#0003';c.fillRect(q.x+9,q.y+12,q.w-18,5)}
    for(const q of L.C){c.fillStyle='#fff';c.fillRect(q.x-3,q.y-80,6,80);c.fillStyle=q.on?'#ffd21f':'#cfc9d9';c.beginPath();c.moveTo(q.x+3,q.y-80);c.lineTo(q.x+44,q.y-65);c.lineTo(q.x+3,q.y-50);c.fill()}
    for(const q of L.K){c.fillStyle='#e9e6f2';c.strokeStyle='#1c1330';c.lineWidth=2;for(const d of[-15,0,15]){c.beginPath();c.moveTo(q.x+d-8,q.y);c.lineTo(q.x+d,q.y-26);c.lineTo(q.x+d+8,q.y);c.closePath();c.fill();c.stroke()}}
    for(const q of L.B){const z=14+q.q*16;c.strokeStyle='#1c1330';c.lineWidth=4;c.beginPath();c.moveTo(q.x-14,q.y);c.lineTo(q.x+14,q.y-z);c.moveTo(q.x+14,q.y);c.lineTo(q.x-14,q.y-z);c.stroke();c.fillStyle='#e0232e';c.beginPath();c.roundRect(q.x-24,q.y-z-9,48,11,5);c.fill()}
    c.lineWidth=3;c.strokeStyle='#b87a00';for(const q of L.S)if(!q.got){c.fillStyle='#ffd21f';R.star(c,q.x,q.y+Math.sin(S.t*4+q.x)*4,15);c.stroke()}
    { // la coupe
      const x=L.goal,y=L.goalY;c.fillStyle='#fff';c.fillRect(x-34,y-18,68,18);c.strokeStyle='#ffd21f';c.lineWidth=8;c.beginPath();c.arc(x-24,y-78,13,0,7);c.arc(x+24,y-78,13,0,7);c.stroke();c.fillStyle='#ffd21f';c.fillRect(x-6,y-48,12,30);c.fillRect(x-20,y-26,40,9);c.beginPath();c.moveTo(x-28,y-100);c.lineTo(x+28,y-100);c.quadraticCurveTo(x+26,y-46,x,y-44);c.quadraticCurveTo(x-26,y-46,x-28,y-100);c.fill();c.fillStyle='#b87a00';R.star(c,x,y-76,13)}
    for(const e of L.E)if(e.hp>0){ // petits monstres et Boss
      if(e.fl>0&&Math.floor(S.t*12)%2)continue;
      const r=e.w,sq=1+Math.sin(S.t*9+e.a)*.05,H=e.h;c.save();c.translate(e.x,e.y);c.scale(1/sq,sq);
      c.fillStyle='#ffd21f';for(const d of[-1,1]){c.beginPath();c.moveTo(d*r*.85,-H*.6);c.lineTo(d*r*.8,-H*1.25);c.lineTo(d*r*.25,-H*.85);c.fill()}
      c.fillStyle=e.big?'#7a2fd0':'#a13bd6';c.beginPath();c.ellipse(0,-H*.48,r,H*.5,0,0,7);c.fill();
      for(const d of[-1,1]){c.fillStyle='#fff';c.beginPath();c.arc(d*r*.38,-H*.58,r*.25,0,7);c.fill();c.fillStyle='#1c1330';c.beginPath();c.arc(d*r*.38+e.d*r*.08,-H*.55,r*.13,0,7);c.fill()}
      c.strokeStyle='#1c1330';c.lineWidth=r*.13;c.beginPath();c.moveTo(-r*.7,-H*.86);c.lineTo(-r*.15,-H*.7);c.moveTo(r*.7,-H*.86);c.lineTo(r*.15,-H*.7);c.moveTo(-r*.3,-H*.22);c.lineTo(r*.3,-H*.22);c.stroke();c.restore()}
    for(const p of S.pl)if(p.inv<=0||Math.floor(S.t*12)%2)R.char(c,p.t,p.i,p.x,p.y,66,p.ground?p.walk:1.2,p.face*(p.t?-1:1));
    for(const p of S.P)R.text(c,p.s,p.x,p.y,24,'#ffd21f');
    c.translate(cam,0);if(S.t<2.5)R.text(c,`Niveau ${S.n+1} : ${L.name}`,W/2,190,Math.min(40,W/13));
    c.restore();
  }
};
}
