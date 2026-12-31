// Jeu de plateforme : la course aux étoiles
{
const R=window.RVB,T=45,HT=540;
// Un niveau = une suite de morceaux [largeur, hauteur du sol (0 = trou), {options}]. Positions en cases, depuis le bas gauche du morceau.
// p plateformes [x,hauteur,largeur] · m plateforme mobile [x,hauteur,largeur,trajet] · s étoiles [x,y] · e ennemis [x] · k pics [x] · b trampolines [x] · v ascenseur [x,hauteur,largeur,montée] · f plateforme qui tombe [x,hauteur,largeur] · c drapeau de reprise · boss [x,vies] ou x · goal
// Un niveau peut aussi avoir : grav (gravité, 1 = normale), glace, nuit, neige, liq (couleur du liquide dans les trous), astre (couleur du soleil), boss0 (couleurs du Boss)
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
  [2,0],[20,2,{c:1,boss:14}],[8,2,{goal:4}]]},
 {name:'La plage',sky:['#39c0ff','#e4fbff'],far:'#7fd8e8',near:'#3fb8cf',top:'#ffe39a',soil:'#e8bf68',soil2:'#cf9f45',liq:'#1f9fe0',seg:[
  [11,2,{s:[[5,3],[6,3],[7,3]],e:[8]}],[3,0,{s:[[1,5]]}],[9,2,{b:[3],p:[[4,7,3]],s:[[4,7],[5,7],[6,7]]}],[8,0,{p:[[1,3,2],[5,4,2]],s:[[1,4],[2,4],[5,5],[6,5]]}],
  [10,3,{c:1,e:[4,8],s:[[6,4]]}],[6,0,{f:[[1,3,2],[4,4,1]],s:[[2,4]]}],[10,2,{c:1,k:[5],s:[[5,5],[8,3]]}],[7,0,{m:[1,3,2,4],s:[[3,5],[4,5]]}],[10,3,{c:1,e:[3,7],p:[[5,6,3]],s:[[5,6],[6,6],[7,6]]}],[3,0],[11,2,{goal:7}]]},
 {name:'La forêt de nuit',sky:['#101a4a','#3b5a9c'],far:'#1f3f6b',near:'#18305a',top:'#2f9e6a',soil:'#4a3a5e',soil2:'#382a4a',nuit:1,astre:'#fdf6d0',seg:[
  [10,2,{e:[6],s:[[4,3],[5,3]]}],[2,0],[8,4,{s:[[3,5],[4,5]],k:[5]}],[4,0,{p:[[1,5,2]],s:[[1,6],[2,6]]}],[10,5,{c:1,e:[4,8]}],[3,0],[8,3,{k:[3],s:[[3,6]],e:[6]}],
  [5,0,{v:[1,2,3,4],s:[[2,8]]}],[9,6,{c:1,e:[5],s:[[3,7],[7,7]]}],[8,0,{f:[[1,6,2],[5,5,2]],s:[[1,7],[5,6]]}],[10,3,{c:1,b:[2],p:[[4,8,4]],s:[[4,8],[5,8],[6,8],[7,8]],e:[7]}],[3,0,{s:[[1,6]]}],[10,3,{k:[3,6]}],[2,0],[10,2,{goal:6}]]},
 {name:'La montagne de glace',sky:['#8fd3ff','#f4fbff'],far:'#cfe8f7',near:'#a9d3ec',top:'#ffffff',soil:'#8fc4e6',soil2:'#6fa9d0',glace:1,neige:1,liq:'#4a9fd0',seg:[
  [13,2,{s:[[6,3],[7,3],[8,3]]}],[2,0],[12,3,{e:[7],s:[[4,4],[5,4]]}],[3,0,{s:[[1,6]]}],[12,3,{c:1,k:[6],s:[[6,6]]}],[7,0,{m:[1,3,3,3],s:[[3,5],[4,5]]}],[11,4,{c:1,e:[5,9]}],
  [6,0,{v:[1,3,3,3],s:[[2,8]]}],[11,6,{c:1,s:[[5,7],[6,7],[7,7]],k:[8]}],[3,0],[11,4,{e:[6],b:[2],p:[[4,8,3]],s:[[4,8],[5,8],[6,8]]}],[8,0,{p:[[1,4,2],[5,4,2]],s:[[1,5],[5,5]]}],[13,3,{goal:9}]]},
 {name:'Le désert des pyramides',sky:['#ffb84d','#fff0c0'],far:'#f0c070',near:'#d99a45',top:'#ffd977',soil:'#d08a3a',soil2:'#b06f28',seg:[
  [10,2,{e:[7],s:[[5,3]]}],[3,3],[3,5,{s:[[1,6]]}],[3,7,{s:[[1,8]]}],[3,5,{s:[[1,6]]}],[3,3],[8,2,{c:1,k:[3,6],s:[[3,5],[6,5]]}],[3,0],[8,3,{c:1,e:[3,6]}],
  [9,0,{f:[[1,3,2],[4,4,2],[7,5,1]],s:[[1,4],[4,5],[7,6]]}],[9,4,{c:1,k:[4,5],s:[[4,7],[5,7]]}],[7,0,{m:[1,4,2,3],s:[[2,6],[4,6]]}],[3,4,{c:1}],[3,6],[3,8,{s:[[1,9]]}],[6,0,{v:[2,4,2,4],s:[[2,10]]}],[9,4,{e:[4,7]}],[2,0],[10,2,{goal:6}]]},
 {name:'Le volcan du Boss de feu',sky:['#3a0d16','#d9481f'],far:'#5e1a1f',near:'#451218',top:'#ff7a2f',soil:'#4a2a2f',soil2:'#331a20',liq:'#ff5a1f',astre:'#ffb04a',boss0:['#e0402a','#ffb52e'],seg:[
  [10,2,{e:[6,8],s:[[4,3]]}],[3,0,{s:[[1,5]]}],[7,3,{k:[3],s:[[3,6]]}],[9,0,{f:[[1,3,2],[4,4,2],[7,4,1]],s:[[1,4],[4,5],[7,5]]}],[9,4,{c:1,e:[4,7]}],[7,0,{m:[1,4,2,4],s:[[3,6],[4,6]]}],[8,4,{c:1,k:[3,4],s:[[3,7],[4,7]]}],
  [5,0,{v:[1,3,3,4],s:[[2,9]]}],[8,7,{c:1,e:[5]}],[8,0,{p:[[1,7,1],[4,6,1],[6,5,1]],s:[[1,8],[4,7],[6,6]]}],[9,3,{c:1,b:[2],p:[[4,8,4]],s:[[4,8],[5,8],[6,8],[7,8]]}],[3,0],[21,2,{c:1,boss:[15,4]}],[8,2,{goal:4}]]},
 {name:'Le pays des bonbons',sky:['#ff9ad0','#fff0f8'],far:'#ffc4e4',near:'#ff8fc0',top:'#ffffff',soil:'#ff7ac0',soil2:'#e0559f',liq:'#8a4b2a',seg:[
  [9,2,{b:[6],s:[[3,3]],p:[[7,7,2]]}],[4,0,{p:[[1,7,2]],s:[[1,8],[2,8]]}],[9,3,{e:[3,6],s:[[5,4]]}],[8,0,{m:[1,3,2,4],p:[[2,7,3]],s:[[3,5],[4,5]]}],[8,3,{c:1,k:[4],b:[2],p:[[4,8,3]],s:[[4,8],[5,8],[6,8]]}],[7,0,{f:[[1,4,1],[3,5,1],[5,5,1]],s:[[1,5],[3,6],[5,6]]}],
  [9,4,{c:1,e:[3,5,7]}],[5,0,{v:[1,3,3,5],s:[[2,10]]}],[7,7,{c:1,s:[[3,8],[4,8]],k:[5]}],[9,0,{p:[[1,6,1],[3,5,1],[5,6,1],[7,5,1]],s:[[1,7],[3,6],[5,7],[7,6]]}],[9,3,{c:1,e:[4,7]}],[3,0],[10,2,{goal:6}]]},
 {name:'Le royaume des nuages',sky:['#7fb8ff','#ffffff'],far:'#e4f0ff',near:'#cfe2ff',top:'#ffffff',soil:'#d6e4fb',soil2:'#bcd0f2',seg:[
  [8,3,{s:[[4,4],[5,4]]}],[9,0,{p:[[1,3,2],[4,5,2],[7,6,2]],s:[[1,4],[4,6],[7,7]]}],[5,6,{c:1,s:[[3,7]]}],[8,0,{m:[1,6,2,4],s:[[3,8],[5,8]]}],[6,5,{c:1,e:[3]}],[10,0,{f:[[1,5,1],[3,6,1],[5,7,1],[8,7,1]],s:[[1,6],[3,7],[5,8],[8,8]]}],
  [6,6,{c:1,k:[3],s:[[3,9]]}],[6,0,{v:[2,2,2,5],s:[[2,9]]}],[6,7,{c:1,e:[2,4]}],[13,0,{p:[[1,6,1]],m:[3,5,2,3],f:[[9,5,1],[11,5,1]],s:[[1,7],[5,7],[9,6],[11,6]]}],[7,4,{c:1,b:[3],p:[[4,9,3]],s:[[4,9],[5,9],[6,9]]}],[3,0],[9,3,{goal:6}]]},
 {name:'La base dans l\'espace',sky:['#05061c','#2a1f6b'],far:'#1b1650',near:'#2a2270',top:'#9fb0d6',soil:'#5a6590',soil2:'#465078',nuit:1,astre:'#ff9a6a',grav:.55,seg:[
  [9,2,{s:[[5,5],[6,6]],e:[7]}],[5,0,{s:[[1,6],[2,7],[3,6]]}],[7,3,{k:[2,3,4],s:[[3,7]]}],[10,0,{p:[[4,5,2]],s:[[1,7],[4,6],[5,6],[8,7]]}],[8,4,{c:1,e:[3,6]}],[7,0,{f:[[3,7,1]],s:[[3,8]]}],[6,8,{c:1,s:[[3,9]]}],[11,0,{m:[3,6,2,3],s:[[5,8],[6,8]]}],
  [8,4,{c:1,k:[3,4,5],e:[7],s:[[4,8]]}],[6,0,{s:[[2,8],[3,8]]}],[7,6,{c:1,e:[3,5]}],[12,0,{p:[[3,7,1],[8,6,1]],s:[[3,8],[8,7]]}],[8,3,{c:1}],[5,0,{s:[[2,8]]}],[10,2,{goal:6}]]},
 {name:'Le palais du Super Boss',sky:['#14062e','#e0457a'],far:'#3d1450',near:'#2a0d3d',top:'#ffd21f',soil:'#6a2a5e',soil2:'#4f1c47',nuit:1,liq:'#b06bff',astre:'#ff7ac0',boss0:['#d3154f','#ffd21f'],seg:[
  [9,2,{e:[4,7]}],[3,0,{s:[[1,5]]}],[8,3,{k:[3,5],s:[[4,6]]}],[7,0,{f:[[1,4,1],[3,5,1],[5,6,1]],s:[[1,5],[3,6],[5,7]]}],[8,6,{c:1,e:[3,6]}],[8,0,{m:[1,6,2,4],s:[[3,8],[4,8]]}],[8,5,{c:1,k:[3,4],e:[6],s:[[3,8],[4,8]]}],[5,0,{v:[1,3,3,5],s:[[2,10]]}],
  [6,8,{c:1,s:[[3,9]]}],[9,0,{p:[[1,7,1],[4,6,1],[7,5,1]],s:[[1,8],[4,7],[7,6]]}],[8,4,{c:1,e:[3,5,7]}],[8,0,{f:[[1,4,2],[5,5,2]],s:[[1,5],[5,6]]}],[8,3,{c:1,b:[2],p:[[4,8,3]],s:[[4,8],[5,8],[6,8]]}],[3,0],[22,2,{c:1,boss:[16,5]}],[8,2,{goal:4}]]}
];
function build(n){
  const L={...LEVELS[n],H:[],P:[],S:[],E:[],K:[],B:[],C:[],goal:0,boss:null};L.g=L.grav||1;let X=0;
  for(const[w,h,o={}]of L.seg){
    for(let i=0;i<w;i++)L.H.push(h);
    for(const[x,y,q]of o.p||[])L.P.push({x:(X+x)*T,y:HT-y*T,w:q*T,vx:0});
    if(o.m){const[x,y,q,r]=o.m;L.P.push({x:(X+x)*T,x0:(X+x)*T,y:HT-y*T,w:q*T,r:r*T,vx:0,mob:1})}
    if(o.v){const[x,y,q,r]=o.v;L.P.push({x:(X+x)*T,y0:HT-y*T,y:HT-y*T,w:q*T,r:r*T,vx:0,mob:2})}
    for(const[x,y,q]of o.f||[])L.P.push({x:(X+x)*T,y0:HT-y*T,y:HT-y*T,w:q*T,vx:0,mob:3,q:0});
    for(const[x,y]of o.s||[])L.S.push({x:(X+x+.5)*T,y:HT-(y+.5)*T});
    for(const x of o.e||[]){let a=X,b=X+w;for(const k of o.k||[]){if(k<x)a=Math.max(a,X+k+1);if(k>x)b=Math.min(b,X+k)}for(const k of o.b||[])if(k<x)a=Math.max(a,X+k+1);L.E.push({x:(X+x+.5)*T,y:HT-h*T,a:a*T+20,b:b*T-20,d:-1,h:34,w:20,hp:1,sp:55,fl:0})}
    for(const x of o.k||[])L.K.push({x:(X+x+.5)*T,y:HT-h*T});
    for(const x of o.b||[])L.B.push({x:(X+x+.5)*T,y:HT-h*T,q:0});
    if(o.c)L.C.push({x:(X+.8)*T,y:HT-h*T});
    if(o.boss){const[bx,hp]=[].concat(o.boss,3);L.E.push(L.boss={x:(X+bx)*T,y:HT-h*T,a:(X+4)*T,b:(X+w-1)*T,d:-1,h:96,w:50,hp,sp:110,fl:0,big:1,up:hp>3?1.22:1.4,col:L.boss0})}
    if(o.goal){L.goal=(X+o.goal)*T;L.goalY=HT-h*T}
    X+=w;
  }
  L.w=X*T;return L;
}
const newP=(t,i)=>({t,i,x:90,y:HT-2*T,vx:0,vy:0,cx:90,cy:HT-2*T,face:1,walk:0,ground:true,coy:0,buf:0,was:false,inv:0,hp:3+(t===R.me()&&i===0&&R.esp('garde')?R.espGrade()>2?2:1:0),stars:0,on:null});

R.NIVEAUX={LEVELS,build};
const G=R.games.plateforme={
  title:'La course aux étoiles',pitch:'Saute, ramasse les étoiles et rejoins la coupe. 12 niveaux et 3 Boss t\'attendent !',action:'Sauter',state:null,
  get fields(){return[{k:'players',label:'Joueurs',o:[['1','1 joueur'],['2','2 joueurs (clavier)']]},{k:'level',label:'Niveau',o:LEVELS.map((l,i)=>[String(i),`${i+1}. ${l.name}${(R.bank.plat||[]).includes(i)?' (réussi)':''}`])}]},
  short:'la plateforme',
  help:[['Le but',['Avance vers la droite, ramasse les étoiles et touche la <b>coupe</b>.','Seul, tu as <b>3 vies</b>. À deux, celui qui a le plus d\'étoiles gagne.']],
    ['Les pièces',['Chaque étoile ramassée vaut <b>10 pièces</b>. Le Boss battu donne 5 étoiles, donc <b>50 pièces</b> !','Tu gagnes encore <b>5 pièces</b> à chaque niveau réussi. Dépense-les dans la boutique !']],
    ['Les touches',['Joueur 1 : <kbd>Z</kbd> <kbd>Q</kbd> <kbd>S</kbd> <kbd>D</kbd> pour bouger, <kbd>Espace</kbd> pour sauter','Joueur 2 : <kbd>←</kbd> <kbd>↑</kbd> <kbd>↓</kbd> <kbd>→</kbd> pour bouger, <kbd>Entrée</kbd> pour sauter','Seul, tu peux utiliser les touches du joueur 1 ou du joueur 2.','Téléphone ou tablette : le rond à gauche pour bouger, le bouton jaune pour sauter','Pause : <kbd>M</kbd>']],
    ['Les astuces',['Garde le bouton appuyé pour sauter plus haut.','Saute <b>sur la tête</b> des monstres, ne les touche pas de côté.','Le trampoline rouge t\'envoie très haut.','Attention aux pics et aux trous !','Les drapeaux te font repartir de là si tu tombes.','Les Boss sont aux niveaux 3, 8 et 12 : saute 3, 4 ou 5 fois sur leur tête pour les battre.','Les plateformes <b>orange</b> tombent quand tu montes dessus : ne reste pas !','Les plateformes <b>bleues</b> sont des ascenseurs.','Sur la <b>glace</b>, ça glisse. Dans l\'<b>espace</b>, tu sautes très haut !']]],
  init(o,s){
    const n=+o.level,two=o.players==='2',t=R.me(),i=0;
    this.state={n,two,L:build(n),pl:two?[newP(t,i),newP(1-t,0)]:[newP(t,i)],P:[],t:0,over:null};
  },
  save(){return{}},
  next(o){o.level=String(Math.min(LEVELS.length-1,+o.level+1))},
  // chaque étoile vaut 10 pièces pour la boutique
  star(p,n){p.stars+=n;R.bank.coins+=n*10;R.saveBank()},
  hurt(p,fall){
    const S=this.state;if(!fall&&p.inv>0)return;
    R.tone([[180,0,.25]],'sawtooth');p.inv=1.8;
    if(!S.two)p.hp--;
    if(fall){p.x=p.cx;p.y=p.cy;p.vx=p.vy=0}else p.vy=-430;
    if(p.hp<=0)S.over={win:false,title:'Oh non !',text:`Plus de vies. Pièces des étoiles gardées : ${p.stars*10}.`};
  },
  step(dt,input){
    const S=this.state,L=S.L;S.t+=dt;
    for(const q of L.P)if(q.mob===2)q.y=q.y0-q.r*(.5-.5*Math.cos(S.t*1.05)); // ascenseur
    else if(q.mob===3){if(q.q>0){q.q+=dt;if(q.q>.8)q.y+=(q.q-.8)*900*dt;if(q.q>3){q.q=0;q.y=q.y0}}} // tombe un peu après qu'on l'a touchée, puis revient
    else if(q.mob){const x=q.x0+q.r*(.5-.5*Math.cos(S.t*1.1));q.vx=(x-q.x)/dt;q.x=x}
    for(const e of L.E)if(e.hp>0){e.fl-=dt;e.x+=e.d*e.sp*dt;if(e.x<e.a){e.x=e.a;e.d=1}if(e.x>e.b){e.x=e.b;e.d=-1}}
    for(const b of L.B)b.q=Math.max(0,b.q-dt*4);
    S.pl.forEach((p,n)=>{
      const k=input(S.two?n:0),jump=k.a||k.y<-.55;
      p.inv-=dt;p.buf=jump&&!p.was?.12:p.buf-dt;p.was=jump;
      const goal=Math.abs(k.x)>.15?k.x*265*(p.t===R.me()&&p.i===0?1+R.esp('vitesse'):1):0;p.vx+=(goal-p.vx)*Math.min(1,dt*(p.ground?L.glace?3.2:14:L.glace?5:8));
      if(k.x)p.face=k.x<0?-1:1;
      p.walk=p.ground&&Math.abs(p.vx)>25?p.walk+dt*15:0;
      p.coy=p.ground?.1:p.coy-dt;
      if(p.buf>0&&p.coy>0){p.vy=-790*(p.t===R.me()&&p.i===0?1+R.esp('force')*.5:1);p.buf=p.coy=0;p.ground=false;p.on=null;p.spring=false;R.tone([[380,0,.08],[520,.05,.1]],'triangle')}
      if(!jump&&!p.spring&&p.vy<-330)p.vy=-330;
      p.vy=Math.min(900,p.vy+2050*L.g*dt);
      // déplacement horizontal
      const col=x=>{const h=L.H[Math.floor(x/T)];return h?HT-h*T:Infinity};
      const nx=Math.max(16,Math.min(L.w-16,p.x+(p.vx+(p.on?p.on.vx:0))*dt)),side=nx>p.x?13:-13;
      if(p.y>col(nx+side)+3)p.vx=0;else p.x=nx;
      // déplacement vertical
      if(p.on?.mob>1&&p.vy>=0&&p.on.y<HT)p.y=p.on.y;const y0=p.y,y1=p.y+p.vy*dt,fl=Math.min(col(p.x-12),col(p.x+12));
      p.y=y1;p.ground=false;p.on=null;
      if(p.vy>=0){
        for(const q of L.P)if(y0<=q.y+3&&y1>=q.y&&p.x>q.x-10&&p.x<q.x+q.w+10){p.y=q.y;p.vy=0;p.ground=true;p.on=q;p.spring=false;if(q.mob===3&&!q.q)q.q=.001}
        if(!p.on&&y1>=fl){p.y=fl;p.vy=0;p.ground=true;p.spring=false}
      }
      if(p.y>HT+90){this.hurt(p,true);return}
      for(const q of L.C)if(p.x>q.x&&q.x>p.cx){p.cx=q.x;p.cy=q.y;q.on=true}
      for(const b of L.B)if(p.vy>=0&&Math.abs(p.x-b.x)<28&&p.y>b.y-20&&p.y<=b.y+2){p.vy=-1130*Math.sqrt(L.g);p.ground=false;p.coy=0;p.spring=true;b.q=1;R.tone([[300,0,.1],[700,.08,.2]],'triangle')}
      for(const s of L.S)if(!s.got&&Math.abs(p.x-s.x)<32&&Math.abs(p.y-28-s.y)<42){s.got=true;this.star(p,1);S.P.push({x:s.x,y:s.y-24,l:.7,s:'+10 pièces'});R.tone([[880,0,.08],[1170,.07,.14]],'triangle')}
      for(const q of L.K)if(Math.abs(p.x-q.x)<24&&p.y>q.y-20&&p.y<=q.y+2)this.hurt(p);
      for(const e of L.E)if(e.hp>0&&Math.abs(p.x-e.x)<e.w+12&&p.y>e.y-e.h&&p.y-54<e.y){
        if(p.vy>0&&y0<=e.y-e.h*.55){
          p.vy=e.big?-720:-520;p.spring=true;p.ground=false;
          if(e.fl<=0){e.hp--;e.fl=1;e.sp*=e.up||1.4;R.tone([[150,0,.15],[90,.1,.2]]);S.P.push({x:e.x,y:e.y-e.h-14,l:1,s:e.big?(e.hp?`Encore ${e.hp} !`:'Boss battu !'):'Plop !'});if(e.hp<=0&&e.big)this.star(p,5)}
        }else if(e.fl<=0)this.hurt(p);
      }
      if(L.boss?.hp>0&&p.x>L.boss.b+20)p.x=L.boss.b+20;
      if(p.x>L.goal-14&&p.y>L.goalY-120&&!S.over){
        const more=S.n<LEVELS.length-1;
        const F=R.bank.plat||=[];if(!F.includes(S.n)){F.push(S.n);R.saveBank()}
        if(S.two){this.star(p,5);const[a,b]=S.pl,w=a.stars===b.stars?null:a.stars>b.stars?a:b;S.over={win:true,next:more,title:w?`${R.esc(R.nm(w.t,w.i))} gagne !`:'Égalité !',text:`${R.esc(R.nm(a.t,a.i))} : ${a.stars} étoiles. ${R.esc(R.nm(b.t,b.i))} : ${b.stars} étoiles. Premier à la coupe : +5 étoiles pour ${R.esc(R.nm(p.t,p.i))}.`}}
        else S.over={win:true,next:more,title:!more?'Tu as battu le Super Boss !':L.boss?'Boss battu !':'Niveau réussi !',text:`Étoiles : ${p.stars} sur ${L.S.length+(L.boss?5:0)}. Pièces des étoiles : ${p.stars*10}.`};
      }
    });
    for(const p of S.P){p.l-=dt;p.y-=30*dt}S.P=S.P.filter(p=>p.l>0);
  },
  hud(){const S=this.state,a=S.pl[0],b=S.pl[1],l=p=>`<span>${R.esc(R.nm(p.t,p.i))}</span>`;
    return S.two?[`<b>${a.stars}</b><span>étoiles</span>`,`<span>étoiles</span><b>${b.stars}</b>`]:[`<b>${a.stars}</b><span>étoiles sur ${S.L.S.length+(S.L.boss?5:0)}</span>`,`<span class="hp" role="img" aria-label="${a.hp} vies">${Array.from({length:Math.max(3,a.hp)},(_,i)=>i).map(i=>`<svg viewBox="0 0 24 22"><path d="M12 21L2 11Q-1 4 5 1Q10 0 12 5Q14 0 19 1Q25 4 22 11Z" fill="${i<a.hp?'#ffd21f':'#0005'}"/></svg>`).join('')}</span>`]},
  draw(c,w,h){const S=this.state;if(S.two){this.view(c,S.pl[0],0,w/2,h);this.view(c,S.pl[1],w/2,w/2,h);c.fillStyle='#1c1330';c.fillRect(w/2-4,0,8,h)}else this.view(c,S.pl[0],0,w,h)},
  view(c,me,x0,w,h){
    const S=this.state,L=S.L,s=Math.min(h/HT,w/480),W=w/s,V=h/s,up=V-HT,cam=Math.max(0,Math.min(L.w-W,me.x-W*.4));
    c.save();c.beginPath();c.rect(x0,0,w,h);c.clip();c.translate(x0,0);c.scale(s,s);
    const k=c.createLinearGradient(0,0,0,V);k.addColorStop(0,L.sky[0]);k.addColorStop(1,L.sky[1]);c.fillStyle=k;c.fillRect(0,0,W,V);
    c.translate(0,up);
    if(L.nuit){c.fillStyle='#fff';for(let q=0;q<60;q++){const x=((q*197-cam*.05)%W+W)%W;c.globalAlpha=.4+.6*Math.abs(Math.sin(S.t*1.3+q));c.fillRect(x,(q*83)%360-up*.6,q%4?2:3.5,q%4?2:3.5)}c.globalAlpha=1}
    c.fillStyle=L.astre||'#fff8a8';c.beginPath();c.arc(W*.78,95,46,0,7);c.fill();
    const hills=(col,f,y,r,d)=>{c.fillStyle=col;const o=cam*f%d;for(let x=-d-o;x<W+d*2;x+=d){c.beginPath();c.ellipse(x,y,r,r*.75,0,0,7);c.fill()}};
    hills(L.far,.2,HT-20,210,300);
    c.fillStyle=L.nuit?'#ffffff20':'#ffffffb0';for(let q=0;q<9;q++){const x=((q*331-cam*.12)%(W+400)+W+400)%(W+400)-200,y=60+q*47%130;for(const[a,b,r]of[[0,0,24],[26,-10,30],[56,0,22]]){c.beginPath();c.arc(x+a,y+b,r,0,7);c.fill()}}
    hills(L.near,.45,HT+30,170,230);
    c.translate(-cam,0);
    const a=Math.floor(cam/T),b=Math.ceil((cam+W)/T);
    if(L.liq)for(let i=a;i<=b&&i<L.H.length;i++)if(!L.H[i]){const x=i*T,y=HT-24;c.fillStyle=L.liq;c.fillRect(x,y,T+1,40);c.beginPath();c.arc(x+T/2,y+3+Math.sin(S.t*3+i)*3,T/2,Math.PI,0);c.fill();c.fillStyle='#fff5';c.fillRect(x+10,y+6,14,4)}
    for(let i=a;i<=b&&i<L.H.length;i++)if(L.H[i]){const y=HT-L.H[i]*T,x=i*T;c.fillStyle=L.soil;c.fillRect(x,y,T+1,HT-y+2);c.fillStyle=L.soil2;c.fillRect(x+(i%2?8:26),y+34,12,8);c.fillRect(x+(i%2?28:6),y+64,10,7);c.fillStyle=L.top;c.fillRect(x,y,T+1,13);c.beginPath();c.arc(x+11,y+12,9,0,Math.PI);c.arc(x+33,y+12,9,0,Math.PI);c.fill()}
    for(const q of L.P){if(q.y>HT+60)continue;c.save();if(q.mob===3&&q.q>0&&q.q<.8)c.translate(Math.sin(S.t*60)*2.5,0);c.fillStyle=['#fff','#ffd21f','#39c0ff','#ff8a1f'][q.mob||0];if(!q.mob)c.fillStyle=L.top;if(q.mob>1){c.strokeStyle='#1c1330';c.lineWidth=2.5}c.beginPath();c.roundRect(q.x,q.y,q.w,18,9);c.fill();if(!q.mob){c.strokeStyle='#1c133066';c.lineWidth=2}if(q.mob!==1)c.stroke();c.fillStyle='#0003';c.fillRect(q.x+9,q.y+12,q.w-18,5);c.restore()}
    for(const q of L.C){c.fillStyle='#fff';c.fillRect(q.x-3,q.y-80,6,80);c.fillStyle=q.on?'#ffd21f':'#cfc9d9';c.beginPath();c.moveTo(q.x+3,q.y-80);c.lineTo(q.x+44,q.y-65);c.lineTo(q.x+3,q.y-50);c.fill()}
    for(const q of L.K){c.fillStyle='#e9e6f2';c.strokeStyle='#1c1330';c.lineWidth=2;for(const d of[-15,0,15]){c.beginPath();c.moveTo(q.x+d-8,q.y);c.lineTo(q.x+d,q.y-26);c.lineTo(q.x+d+8,q.y);c.closePath();c.fill();c.stroke()}}
    for(const q of L.B){const z=14+q.q*16;c.strokeStyle='#1c1330';c.lineWidth=4;c.beginPath();c.moveTo(q.x-14,q.y);c.lineTo(q.x+14,q.y-z);c.moveTo(q.x+14,q.y);c.lineTo(q.x-14,q.y-z);c.stroke();c.fillStyle='#e0232e';c.beginPath();c.roundRect(q.x-24,q.y-z-9,48,11,5);c.fill()}
    c.lineWidth=3;c.strokeStyle='#b87a00';for(const q of L.S)if(!q.got){c.fillStyle='#ffd21f';R.star(c,q.x,q.y+Math.sin(S.t*4+q.x)*4,15);c.stroke()}
    { // la coupe
      const x=L.goal,y=L.goalY;c.fillStyle='#fff';c.fillRect(x-34,y-18,68,18);c.strokeStyle='#ffd21f';c.lineWidth=8;c.beginPath();c.arc(x-24,y-78,13,0,7);c.arc(x+24,y-78,13,0,7);c.stroke();c.fillStyle='#ffd21f';c.fillRect(x-6,y-48,12,30);c.fillRect(x-20,y-26,40,9);c.beginPath();c.moveTo(x-28,y-100);c.lineTo(x+28,y-100);c.quadraticCurveTo(x+26,y-46,x,y-44);c.quadraticCurveTo(x-26,y-46,x-28,y-100);c.fill();c.fillStyle='#b87a00';R.star(c,x,y-76,13)}
    for(const e of L.E)if(e.hp>0){ // petits monstres et Boss
      if(e.fl>0&&Math.floor(S.t*12)%2)continue;
      const r=e.w,sq=1+Math.sin(S.t*9+e.a)*.05,H=e.h;c.save();c.translate(e.x,e.y);c.scale(1/sq,sq);
      c.fillStyle=e.col?.[1]||'#ffd21f';for(const d of[-1,1]){c.beginPath();c.moveTo(d*r*.85,-H*.6);c.lineTo(d*r*.8,-H*1.25);c.lineTo(d*r*.25,-H*.85);c.fill()}
      c.fillStyle=e.col?.[0]||(e.big?'#7a2fd0':'#a13bd6');c.beginPath();c.ellipse(0,-H*.48,r,H*.5,0,0,7);c.fill();
      for(const d of[-1,1]){c.fillStyle='#fff';c.beginPath();c.arc(d*r*.38,-H*.58,r*.25,0,7);c.fill();c.fillStyle='#1c1330';c.beginPath();c.arc(d*r*.38+e.d*r*.08,-H*.55,r*.13,0,7);c.fill()}
      c.strokeStyle='#1c1330';c.lineWidth=r*.13;c.beginPath();c.moveTo(-r*.7,-H*.86);c.lineTo(-r*.15,-H*.7);c.moveTo(r*.7,-H*.86);c.lineTo(r*.15,-H*.7);c.moveTo(-r*.3,-H*.22);c.lineTo(r*.3,-H*.22);c.stroke();c.restore()}
    for(const p of S.pl)if(p.inv<=0||Math.floor(S.t*12)%2)R.char(c,p.t,p.i,p.x,p.y,66,p.ground?p.walk:1.2,p.face*(p.t?-1:1));
    for(const p of S.P)R.text(c,p.s,p.x,p.y,24,'#ffd21f');
    c.translate(cam,0);if(L.neige){c.fillStyle='#fff';for(let q=0;q<50;q++){const x=((q*131+Math.sin(S.t+q)*20-cam*.6)%W+W)%W,y=(q*77+S.t*(40+q%5*14))%V-up;c.beginPath();c.arc(x,y,2+q%3,0,7);c.fill()}}
    if(S.t<2.5)R.text(c,`Niveau ${S.n+1} : ${L.name}`,W/2,190,Math.min(40,W/13,W*1.75/(L.name.length+11)));
    c.restore();
  }
};
}
