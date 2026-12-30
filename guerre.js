// Jeu de guerre : la bataille de peinture, 5 contre 5
{
const R=window.RVB,T=40,W=30,H=16,GOAL=20,PAINT=['#e0232e','#1558e6'],VAL=25; // un éliminé lâche 2 pièces de 25, donc 50

// armes : voir R.ARMES dans boutique.js. Le joueur en emporte 2, choisies à la boutique (arme0 = touche O, arme1 = touche I)
const A_=R.ARMES,arms=human=>{const j=R.bank.looks.jeu||{};return human?[R.armeStat(A_[j.arme0]?j.arme0:'pistolet'),R.armeStat(A_[j.arme1]?j.arme1:'canon')]:R.botArmes()};
const weapon=(c,a,t)=>{for(const q of a.p){c.fillStyle=q[1]==='T'?PAINT[t]:q[1];c.fill(q[2]||=new Path2D(q[0]))}};
const ultOn=u=>!!u.ults?.[u.w],lifeCol=v=>v>50?'#39c46b':v>25?'#ffb52e':'#ff3b4a';
function icon(c,k,x,y,t,arm){
  c.save();c.translate(x,y);
  if(k<2)weapon(c,arm,t);
  else if(k===3){c.beginPath();c.moveTo(0,-15);c.quadraticCurveTo(8,-9,15,-10);c.quadraticCurveTo(15,8,0,16);c.quadraticCurveTo(-15,8,-15,-10);c.quadraticCurveTo(-8,-9,0,-15);c.fillStyle='#39d3ff';c.fill();c.strokeStyle='#fff';c.lineWidth=2.5;c.stroke();c.fillStyle='#ffd21f';R.star(c,0,0,8)}
  else{c.rotate(-.5);c.fillStyle='#f2c9a0';c.beginPath();c.roundRect(-20,-8,40,16,8);c.fill();c.fillStyle='#fff';c.fillRect(-8,-8,16,16);c.fillStyle='#e0232e';c.fillRect(-2,-5.500,4,11);c.fillRect(-5.500,-2,11,4)}
  c.restore();
}
const HALF=['...............','...............','....##......#..','....#.......#..','....#...##.....','........##.....','..#..........#.','..#...#......#.','..#...#......#.','..#..........#.','........##.....','....#...##.....','....#.......#..','....##......#..','...............','...............'];
const MAP=HALF.map(r=>r+[...r].reverse().join(''));
const wall=(x,y)=>x<0||y<0||x>=W||y>=H||MAP[y][x]==='#';
const at=(x,y)=>wall(Math.floor(x/T),Math.floor(y/T));
const hit=(x,y)=>at(x-13,y-13)||at(x+13,y-13)||at(x-13,y+13)||at(x+13,y+13);
const los=(a,b)=>{const d=Math.hypot(b.x-a.x,b.y-a.y),n=Math.ceil(d/10);for(let k=1;k<n;k++)if(at(a.x+(b.x-a.x)*k/n,a.y+(b.y-a.y)*k/n))return false;return true};
const LV={facile:{gap:1.5,err:.4,sp:95},normal:{gap:1,err:.24,sp:115},difficile:{gap:.65,err:.12,sp:135}};
const ground=document.createElement('canvas');ground.width=W*T;ground.height=H*T;
const g=ground.getContext('2d');
function clean(){
  g.fillStyle='#f6d583';g.fillRect(0,0,W*T,H*T);
  g.fillStyle='#efc767';for(let y=0;y<H;y++)for(let x=0;x<W;x++)if((x+y)%2)g.fillRect(x*T,y*T,T,T);
  g.fillStyle='#e0232e55';g.fillRect(0,0,T*2,H*T);g.fillStyle='#1558e655';g.fillRect((W-2)*T,0,T*2,H*T);
  g.strokeStyle='#fff';g.lineWidth=5;g.setLineDash([18,14]);g.beginPath();g.moveTo(W*T/2,0);g.lineTo(W*T/2,H*T);g.stroke();g.setLineDash([]);
}
function splat(x,y,t,r){g.fillStyle=PAINT[t];g.beginPath();g.arc(x,y,r,0,7);g.fill();for(let k=0;k<7;k++){const a=Math.random()*7,d=r*(1+Math.random()*.9);g.beginPath();g.arc(x+Math.cos(a)*d,y+Math.sin(a)*d,r*(.15+Math.random()*.25),0,7);g.fill()}}
// chemin le plus court vers la cible, case par case
function path(a,b){
  const s=Math.floor(a.y/T)*W+Math.floor(a.x/T),e=Math.floor(b.y/T)*W+Math.floor(b.x/T),from=new Int16Array(W*H).fill(-1),q=[e];from[e]=e;
  for(let k=0;k<q.length;k++){const n=q[k];if(n===s)break;const x=n%W,y=n/W|0;for(const[i,j]of[[1,0],[-1,0],[0,1],[0,-1]])if(!wall(x+i,y+j)){const m=(y+j)*W+x+i;if(from[m]<0){from[m]=n;q.push(m)}}}
  const n=from[s];return n<0?null:{x:(n%W+.5)*T,y:((n/W|0)+.5)*T};
}
// Les pouvoirs de l'étoile : un différent à chaque fois. d = durée en secondes
const POW={
  triple:{n:'Triple tir',c:'#ffd21f',d:8},vite:{n:'Super vitesse',c:'#ff8a1f',d:8},bouclier:{n:'Bouclier',c:'#39d3ff',d:7},geante:{n:'Peinture géante',c:'#ff5fb0',d:8},
  rapide:{n:'Tir rapide',c:'#b6f03a',d:7},invisible:{n:'Invisible',c:'#ffffff',d:7},gel:{n:'Gel',c:'#9fc4ff',d:3}};
let bag=[],lastPow='';
function nextPow(){
  if(!bag.length){bag=Object.keys(POW);for(let i=bag.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[bag[i],bag[j]]=[bag[j],bag[i]]}if(bag.at(-1)===lastPow)bag.reverse()}
  return lastPow=bag.pop();
}
const has=(u,k)=>u.pow===k&&u.powT>0;
const SH=3,SHC=12,safe=u=>has(u,'bouclier')||u.sh>0; // bouclier de l'inventaire : durée et recharge (s)
const spawn=u=>{if(!u.human)u.arm=R.botArmes(); /* un robot revient avec de nouvelles armes */u.x=u.t?W*T-T*.9:T*.9;u.y=105+u.i*108;u.hp=100;u.fx=u.t?-1:1;u.fy=0;u.inv=1.6;u.pow=null;u.powT=0;u.w=0;u.am=u.arm.map(w=>w.ammo);u.ammo=u.arm[0].ammo;u.load=0;/* le joueur garde son ULTIME quand il est éliminé */if(u.human&&u.ults?.includes(true)){u.w=u.ults.indexOf(true);u.ammo=u.arm[u.w].ammo;u.armed=false}else u.ults=[false,false];u.band=1;u.heal=0;u.sh=0;u.shc=0;u.slot=-1;u.think=0};

const G=R.games.guerre={
  title:'Bataille de peinture',pitch:'5 contre 5 ! Vide la barre de vie des adversaires avec ta peinture. La première équipe à 20 points gagne.',action:'Tirer',second:'Recharger',state:null,
  fields:[{k:'players',label:'Joueurs',o:[['1','1 joueur + robots'],['2','2 joueurs (clavier)']]},{k:'level',label:'Difficulté',o:[['facile','Facile'],['normal','Normal'],['difficile','Difficile']]}],
  short:'la guerre',
  help:[['Le but',['La première équipe à <b>20 points</b> gagne.','Chacun a <b>100 de vie</b>. Quand la barre d\'un adversaire est vide, il retourne à sa base et tu marques 1 point.','Si tu élimines quelqu\'un, ta vie redevient <b>pleine</b>.']],
    ['Les pièces',['Tu gagnes <b>5 pièces</b> à chaque victoire.','Un adversaire que <b>tu</b> élimines te donne <b>50 pièces</b> : elles viennent directement à toi !','Dépense-les dans la boutique !']],
    ['Ton inventaire',['<kbd>O</kbd> <b>Pistolet</b> : 10 tirs rapides, 34 de dégâts, puis l\'ULTIME.','<kbd>I</kbd> <b>Gros canon</b> : 4 gros tirs lents, 60 de dégâts, et il éclabousse autour. Puis l\'ULTIME aussi !','<kbd>P</kbd> <b>Bandage</b> : il te rend <b>50 de vie</b> en 1 seconde. Tu en as un à chaque retour en jeu.','<kbd>U</kbd> <b>Bouclier</b> : rien ne peut te toucher pendant <b>3 secondes</b>, même l\'ULTIME. Il se recharge en 12 secondes.','Joueur 2 : <kbd>8</kbd> pistolet, <kbd>9</kbd> canon, <kbd>0</kbd> bandage, <kbd>7</kbd> bouclier. Tu peux aussi toucher les cases à l\'écran.','Dans la <b>boutique</b>, tu peux acheter 6 autres armes. Tu les gardes toutes, et tu choisis les 2 que tu emportes (touches O et I).','Améliore tes armes jusqu\'au <b>niveau 10</b> : plus de dégâts, plus de tirs et une recharge plus rapide.','<b>Toutes les armes</b> ont un ULTIME : vide ton arme, et il est prêt. Chaque arme garde le sien, tu peux donc en avoir 2 en réserve !']],
    ['Les touches',['Joueur 1 : <kbd>Z</kbd> <kbd>Q</kbd> <kbd>S</kbd> <kbd>D</kbd> pour bouger, <kbd>Espace</kbd> pour tirer','Joueur 2 : <kbd>←</kbd> <kbd>↑</kbd> <kbd>↓</kbd> <kbd>→</kbd> pour bouger, <kbd>Entrée</kbd> pour tirer','Seul, tu peux utiliser les touches du joueur 1 ou du joueur 2.','Téléphone ou tablette : le rond à gauche pour bouger, le bouton jaune pour tirer','Recharger : <kbd>E</kbd> pour le joueur 1, <kbd>Maj</kbd> de droite pour le joueur 2, ou le bouton « Recharger » sur téléphone','Pause : <kbd>M</kbd>']],
    ['Les astuces',['Si tu es éliminé avant de tirer ton <b>ULTIME</b>, tu le gardes : il est prêt dès que tu reviens.','Tu es le personnage avec le <b>rond jaune</b> sous les pieds.','Recharger prend 1,5 seconde pour le pistolet et 2,2 secondes pour le canon. Tu ne peux pas tirer pendant ce temps.','Après le dernier tir de ton arme, tu as un tir <b>ULTIME</b> : relâche, vise et tire ! Il élimine en <b>un seul coup</b> tous ceux qu\'il touche. Le bouclier protège quand même.','Après l\'ULTIME, ton arme se recharge tout seul. Recharge plutôt à l\'abri !','Cache-toi derrière les caisses : la peinture ne passe pas.','Attrape l\'étoile : elle donne un <b>pouvoir différent à chaque fois</b> !']],['Les pouvoirs',['<b>Triple tir</b> : 3 peintures à la fois.','<b>Super vitesse</b> : tu cours beaucoup plus vite.','<b>Bouclier</b> : la peinture ne te fait rien.','<b>Peinture géante</b> : une grosse boule qui éclabousse tout autour.','<b>Tir rapide</b> : tu tires à toute vitesse, sans vider ton arme.','<b>Invisible</b> : les robots ne te voient plus.','<b>Gel</b> : toute l\'équipe adverse est bloquée 3 secondes.']]],
  init(o,s){
    clean();
    const U=[];for(const t of[0,1])for(let i=0;i<5;i++){const u={t,i,human:i===0&&(t===R.me()||o.players==='2'),dead:0,cool:i?Math.random():0,walk:0,hits:0,vx:0,vy:0};u.arm=arms(u.human);spawn(u);U.push(u)}
    this.state={U,B:[],P:[],score:s?.score||[0,0],lv:LV[o.level],two:o.players==='2',item:null,itemT:4,feed:[],coins:[],gold:0,ice:[0,0],t:0,over:null};
  },
  save(){return{score:this.state.score}},
  touch(e,b){
    const S=this.state;if(e.inv>0||safe(e)||S.over)return;
    const dmg=Math.min(e.hp,Math.max(1,Math.round((b.dmg||34)*R.force(b.u)*(e.human&&e.t===R.me()?1-R.esp('garde'):1))));e.hp-=dmg;if(e.human||b.u.human){R.tone([[200,0,.1]],'sawtooth');if(e.hp>0)S.P.push({x:e.x,y:e.y-62,s:'-'+dmg,l:.6})}
    if(e.hp>0)return;
    e.dead=3;e.by=b.u;S.feed.push({a:b.u,b:e,l:5});if(S.feed.length>4)S.feed.shift();
    // éliminé par un vrai joueur : il se transforme en pièces qui volent vers ce joueur
    if(b.u.human&&b.u.dead<=0&&b.u.hp<100){b.u.hp=100;S.P.push({x:b.u.x,y:b.u.y-85,s:'Vie pleine !',l:1.2})} // éliminer quelqu'un redonne toute la vie
    if(b.u.human)for(const k of[-1,1]){const x=e.x+k*17;S.coins.push({x:at(x,e.y)?e.x:x,y:e.y+4,age:0,u:b.u})}splat(e.x,e.y,b.t,30);S.score[b.t]++;b.u.hits++;S.P.push({x:e.x,y:e.y-20,s:'SPLASH !',l:1});
    if(S.score[b.t]>=GOAL){
      this.grab(S.coins.length*VAL);S.coins=[]; // fin du match : les pièces restantes sont pour toi
      const m=S.U.filter(u=>u.t===b.t).sort((p,q)=>q.hits-p.hits)[0];S.over={win:S.two||b.t===R.me(),title:`Les ${R.esc(R.TEAM[b.t])} gagnent !`,text:`${S.score[b.t]} à ${S.score[1-b.t]}. Meilleur joueur : ${R.esc(R.nm(m.t,m.i))} (${m.hits} points)${S.gold?`. Pièces ramassées : ${S.gold}`:''}`}}
  },
  grab(n){if(!n)return;this.state.gold+=n;R.bank.coins+=n;R.saveBank()},
  // inventaire : 0 et 1 = armes, 2 = bandage, 3 = bouclier
  pick(u,k){
    if(u.dead>0)return;const say=s=>this.state.P.push({x:u.x,y:u.y-85,s,l:1});
    if(k<2){if(u.w===k)return;u.am[u.w]=u.ammo;u.w=k;u.ammo=u.am[k];u.load=0;u.cool=Math.max(u.cool,.05);u.armed=false;say(u.arm[k].n+(u.arm[k].lvl>1?' niveau '+u.arm[k].lvl:''));R.tone([[330,0,.06],[440,.06,.08]],'triangle');return}
    if(k===3){if(u.sh>0)return;if(u.shc>0)return say(`Bouclier dans ${Math.ceil(u.shc)} s`);u.sh=SH;u.shc=SH+SHC;say('Bouclier !');R.tone([[500,0,.1],[750,.08,.1],[1000,.16,.25]],'triangle');return}
    if(u.heal>0)return;
    if(!u.band)return say('Plus de bandage');
    if(u.hp>=100)return say('Vie déjà pleine');
    u.band--;u.heal=1;R.tone([[440,0,.1],[520,.12,.1]],'triangle');
  },
  tap(x,y){const s=(this.slots||[]).find(s=>x>=s.x&&x<=s.x+s.w&&y>=s.y&&y<=s.y+s.h);if(s)this.pick(s.u,s.k)},
  swap(u){u.am[u.w]=u.ammo;u.w=1-u.w;u.ammo=u.am[u.w];u.load=0;u.cool=Math.max(u.cool,.35)}, // un robot prend son autre arme
  reload(u){
    if(ultOn(u)){if(!this.state.P.some(p=>p.k==='ult'))this.state.P.push({x:u.x,y:u.y-85,s:'Tire ton ULTIME !',l:1,k:'ult'});return}
    if(u.load>0||u.ammo>=u.arm[u.w].ammo)return;u.load=u.arm[u.w].load;if(u.human)R.tone([[260,0,.08],[200,.1,.08]])},
  shoot(u,a){
    if(u.load>0||u.heal>0)return;
    if(ultOn(u)){ // le tir ULTIME : élimine en un seul coup tous ceux qu'il touche
      const S=this.state;u.ults[u.w]=false;u.cool=.4;u.fx=Math.cos(a);u.fy=Math.sin(a);
      S.B.push({x:u.x+u.fx*18,y:u.y+u.fy*18,vx:u.fx*640,vy:u.fy*640,l:1.4,t:u.t,u,ult:true});
      R.tone([[180,0,.12],[360,.06,.14],[720,.12,.3]],'sawtooth');return;
    }
    if(u.ammo<=0)return this.reload(u);
    if(!has(u,'rapide'))u.ammo--;
    if(u.human&&u.ammo===0&&!has(u,'rapide')){u.ults[u.w]=true;u.armed=false;this.state.P.push({x:u.x,y:u.y-85,s:'ULTIME prêt !',l:1.3,k:'ult'});R.tone([[523,0,.1],[784,.1,.1],[1047,.2,.3]],'triangle')}
    const S=this.state;u.cool=u.human?u.arm[u.w].gap:S.lv.gap*(u.arm[u.w].bgap||1)*(.7+Math.random()*.6);if(has(u,'rapide'))u.cool*=.4;
    u.fx=Math.cos(a);u.fy=Math.sin(a);
    const W=u.arm[u.w],rad=Math.max(W.rad||0,has(u,'geante')?75:0);
    for(const d of has(u,'triple')?[-.2,0,.2]:[0])for(const f of W.fan||[0])for(const o of W.side||[0]){
      const q=a+d+f+(Math.random()-.5)*2*(W.spr||0);
      S.B.push({x:u.x+Math.cos(a)*16-Math.sin(a)*o,y:u.y+Math.sin(a)*16+Math.cos(a)*o,vx:Math.cos(q)*W.v,vy:Math.sin(q)*W.v,l:W.l,t:u.t,u,dmg:W.dmg,big:rad,sz:W.sz,bo:W.bo||0,home:W.home});
    }
    if(u.human)R.tone(W.rad?[[130,0,.16],[90,.05,.2]]:W.v>800?[[900,0,.05],[200,.04,.2]]:[[W.gap<.2?560:420,0,W.gap<.2?.04:.07]],W.rad||W.v>800?'sawtooth':'triangle');
  },
  step(dt,input){
    const S=this.state;S.t+=dt;S.ice[0]-=dt;S.ice[1]-=dt;
    for(const u of S.U){
      if(u.dead>0){u.dead-=dt;if(u.dead<=0)spawn(u);continue}
      u.cool-=dt;u.inv-=dt;u.powT-=dt;u.sh=Math.max(0,u.sh-dt);u.shc=Math.max(0,u.shc-dt);if(S.ice[u.t]>0)continue;
      if(u.load>0){u.load-=dt;if(u.load<=0){u.load=0;u.ammo=u.arm[u.w].ammo;if(u.human)R.tone([[500,0,.07],[760,.08,.12]],'triangle')}}else if(u.ammo<=0&&!ultOn(u)){if(!u.human&&u.am[1-u.w]>0)this.swap(u);else this.reload(u)}
      if(u.heal>0&&(u.heal-=dt)<=0){u.heal=0;const v=Math.min(50,100-u.hp);u.hp+=v;S.P.push({x:u.x,y:u.y-85,s:'+'+v+' vie',l:1.1});R.tone([[660,0,.1],[990,.1,.2]],'triangle')}
      const foes=S.U.filter(e=>e.t!==u.t&&e.dead<=0&&(u.human||!has(e,'invisible'))).map(e=>({e,d:Math.hypot(e.x-u.x,e.y-u.y)})).sort((a,b)=>a.d-b.d);
      let mx=0,my=0,sp=165;
      if(u.human){
        if(u.t===R.me())sp*=1+R.esp('vitesse');
        const n=input(u.t===R.me()?0:1);mx=n.x;my=n.y;const l=Math.hypot(mx,my);if(l>1){mx/=l;my/=l}
        if(n.r)this.reload(u);
        if(n.s!==u.slot){u.slot=n.s;if(n.s>=0)this.pick(u,n.s)}
        if(l>.1){u.fx=mx/Math.min(1,l);u.fy=my/Math.min(1,l)}
        if(!n.a)u.armed=true; // il faut relâcher puis appuyer pour lancer l'ULTIME
        if(n.a&&u.cool<=0&&(!ultOn(u)||u.armed)){let a=Math.atan2(u.fy,u.fx);const f=foes.find(({e,d})=>d<(ultOn(u)?800:Math.min(800,u.arm[u.w].v*u.arm[u.w].l))&&((e.x-u.x)*u.fx+(e.y-u.y)*u.fy>d*(l>.1?.75:-2))&&los(u,e));if(f)a=Math.atan2(f.e.y-u.y,f.e.x-u.x);this.shoot(u,a)}
      }else{
        sp=u.t===R.me()&&!S.two?LV.normal.sp:S.lv.sp;
        u.think-=dt;
        if(u.think<=0){
          u.think=.25+Math.random()*.2;u.see=null;u.go=null;
          const f=foes[0];
          const v=foes.find(({e,d})=>d<290&&los(u,e));
          if(v){u.see=v.e;const P=k=>u.arm[k].v*u.arm[k].l;if(u.load<=0&&u.am[1-u.w]>0&&(P(u.w)<v.d&&P(1-u.w)>P(u.w)||Math.random()<.04))this.swap(u);if(!u.str||Math.random()<.25)u.str=Math.random()<.5?-1:1}
          else if(S.item&&Math.hypot(S.item.x-u.x,S.item.y-u.y)<260)u.go=path(u,S.item)||null;
          else if(f)u.go=path(u,foes[u.i%Math.min(3,foes.length)].e);
        }
        if(u.see&&u.see.dead<=0&&!has(u.see,'invisible')){
          const e=u.see,a=Math.atan2(e.y-u.y,e.x-u.x),d=Math.hypot(e.x-u.x,e.y-u.y),b=d<150?-.6:d>230?.6:0;
          mx=Math.cos(a)*b-Math.sin(a)*.7*u.str;my=Math.sin(a)*b+Math.cos(a)*.7*u.str;u.fx=Math.cos(a);u.fy=Math.sin(a);
          if(u.cool<=0)this.shoot(u,a+(Math.random()-.5)*2*S.lv.err);
        }else if(u.ammo<4&&!u.see)this.reload(u);
        if(!(u.see&&u.see.dead<=0&&!has(u.see,'invisible'))&&u.go){const dx=u.go.x-u.x,dy=u.go.y-u.y,d=Math.hypot(dx,dy);if(d<4){u.think=0}else{mx=dx/d;my=dy/d;u.fx=mx;u.fy=my}}
      }
      if(has(u,'vite'))sp*=1.6;
      const nx=u.x+mx*sp*dt,ny=u.y+my*sp*dt;
      if(!hit(nx,u.y))u.x=nx;else if(u.str)u.str*=-1;
      if(!hit(u.x,ny))u.y=ny;
      u.walk=Math.hypot(mx,my)>.1?u.walk+dt*13:0;
      if(S.item&&Math.hypot(S.item.x-u.x,S.item.y-u.y)<28){const k=S.item.k;u.pow=k;u.powT=POW[k].d;if(k==='gel')S.ice[1-u.t]=POW.gel.d;S.item=null;S.itemT=7;S.P.push({x:u.x,y:u.y-70,s:POW[k].n+' !',l:1.6});R.tone([[600,0,.1],[900,.1,.2]],'triangle')}
    }
    if(!S.item&&(S.itemT-=dt)<=0)S.item={k:nextPow(),x:W*T/2,y:Math.random()<.5?H*T/2:T*1.2};
    for(const b of S.B){
      if(b.home){const f=S.U.filter(e=>e.t!==b.t&&e.dead<=0&&!has(e,'invisible')).map(e=>({e,d:Math.hypot(e.x-b.x,e.y-b.y)})).sort((p,q)=>p.d-q.d)[0];if(f&&f.d<300&&los(b,f.e)){const v=Math.hypot(b.vx,b.vy),a=Math.atan2(b.vy,b.vx);let w=Math.atan2(f.e.y-b.y,f.e.x-b.x)-a;w=Math.atan2(Math.sin(w),Math.cos(w));const q=a+Math.max(-4.5*dt,Math.min(4.5*dt,w));b.vx=Math.cos(q)*v;b.vy=Math.sin(q)*v}}
      if(b.bo>0&&at(b.x+b.vx*dt,b.y+b.vy*dt)){const h=at(b.x+b.vx*dt,b.y),v=at(b.x,b.y+b.vy*dt);if(h||!v)b.vx*=-1;if(v||!h)b.vy*=-1;b.bo--;splat(b.x,b.y,b.t,5);if(b.u.human)R.tone([[300,0,.04]],'triangle')}
      b.x+=b.vx*dt;b.y+=b.vy*dt;b.l-=dt;
      if(b.ult){
        for(const e of S.U)if(e.t!==b.t&&e.dead<=0&&Math.hypot(e.x-b.x,e.y-b.y)<36){if(e.inv<=0&&!safe(e))e.hp=1;this.touch(e,b);if(S.over)return}
        if(Math.random()<.5)splat(b.x,b.y,b.t,7);
        if(b.l<=0||at(b.x,b.y)){splat(b.x,b.y,b.t,46);b.l=0}
        continue;
      }
      const e=S.U.find(e=>e.t!==b.t&&e.dead<=0&&Math.hypot(e.x-b.x,e.y-b.y)<(b.big?28:21)),stop=b.l<=0||at(b.x,b.y);
      if(!e&&!stop)continue;
      b.l=0;splat(b.x,b.y,b.t,b.big?40:e?13:9);
      if(b.big)for(const f of S.U)if(f.t!==b.t&&f.dead<=0&&Math.hypot(f.x-b.x,f.y-b.y)<b.big)this.touch(f,b);
      if(e&&!b.big)this.touch(e,b);
      if(S.over)return;
    }
    S.B=S.B.filter(b=>b.l>0);
    for(const q of S.coins){
      q.age+=dt;
      if(q.age<.45)continue;
      // la pièce vole toute seule jusqu'au joueur, de plus en plus vite
      const u=q.u,dx=u.x-q.x,dy=u.y-q.y,far=Math.hypot(dx,dy),go=(250+(q.age-.45)*1400)*dt;
      if(far>go+14){q.x+=dx/far*go;q.y+=dy/far*go}
      else{q.age=99;this.grab(VAL);S.P.push({x:u.x,y:u.y-60,s:`+${VAL} pièces`,l:.9});R.tone([[990,0,.07],[1320,.06,.14]],'triangle')}
    }
    S.coins=S.coins.filter(q=>q.age<12);
    for(const f of S.feed)f.l-=dt;S.feed=S.feed.filter(f=>f.l>0);
    for(const p of S.P){p.l-=dt;p.y-=35*dt}S.P=S.P.filter(p=>p.l>0);
  },
  hud(){const s=this.state.score;return[`<b>${s[0]}</b><span>${R.esc(R.TEAM[0])}</span>`,`<span>${R.esc(R.TEAM[1])}</span><b>${s[1]}</b>`]},
  draw(c,w,h){
    const S=this.state,ww=W*T,hh=H*T,d=Math.min(2,devicePixelRatio||1),fit=Math.min(w/ww,h/hh),s=S.two?fit:Math.max(fit,.72*d),me=S.U[R.me()*5];
    c.fillStyle='#1c1330';c.fillRect(0,0,w,h);
    const cam=(p,v,m)=>v/s>=m?(m-v/s)/2:Math.max(0,Math.min(m-v/s,p-v/s/2));
    c.scale(s,s);c.translate(-cam(me.x,w,ww),-cam(me.y,h,hh));
    c.save();c.beginPath();c.rect(0,0,ww,hh);c.clip();
    c.drawImage(ground,0,0);
    const D=[];
    for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(MAP[y][x]==='#')D.push([y*T+T,()=>{const X=x*T,Y=y*T;c.fillStyle='#8a4f22';c.fillRect(X,Y+16,T,24);c.fillStyle='#c9833f';c.fillRect(X,Y-12,T,30);c.strokeStyle='#8a4f22';c.lineWidth=3;c.strokeRect(X+4,Y-8,T-8,22);c.beginPath();c.moveTo(X+4,Y+14);c.lineTo(X+T-4,Y-8);c.stroke();c.fillStyle='#6d3b16';c.fillRect(X,Y+26,T,3)}]);
    if(S.item)D.push([S.item.y,()=>{const{x,y}=S.item,b=Math.sin(S.t*5)*3;c.fillStyle='#0003';c.beginPath();c.ellipse(x,y+8,14,5,0,0,7);c.fill();c.fillStyle=POW[S.item.k].c;c.strokeStyle='#1c1330';c.lineWidth=3;R.star(c,x,y-10+b,18);c.stroke();R.text(c,POW[S.item.k].n,x,y-36,15)}]);
    for(const q of S.coins)D.push([q.age<.45?q.y+4:1e4,()=>{
      const z=Math.max(.15,Math.abs(Math.cos(q.age*4))),up=q.age<.45?Math.sin(q.age/.45*Math.PI)*46:Math.sin(q.age*5)*2;
      c.fillStyle='#0003';c.beginPath();c.ellipse(q.x,q.y+9,10,4,0,0,7);c.fill();
      c.fillStyle='#ffd21f';c.strokeStyle='#b87a00';c.lineWidth=3;c.beginPath();c.ellipse(q.x,q.y-5-up,11*z,11,0,0,7);c.fill();c.stroke();
    }]);
    for(const u of S.U)if(u.dead<=0)D.push([u.y+13,()=>{
      c.fillStyle='#0003';c.beginPath();c.ellipse(u.x,u.y+13,17,6,0,0,7);c.fill();
      if(u.human){c.strokeStyle='#ffd21f';c.lineWidth=4;c.beginPath();c.ellipse(u.x,u.y+13,21,9,0,0,7);c.stroke()}
      if(u.inv>0&&Math.floor(S.t*10)%2)c.globalAlpha=.45;if(has(u,'invisible'))c.globalAlpha=.3;
      const gun=()=>{c.save();c.translate(u.x,u.y-8);c.rotate(Math.atan2(u.fy,u.fx));c.translate(17,0);c.scale(.8,u.fx<0?-.8:.8);weapon(c,u.arm[u.w],u.t);c.restore()};
      if(u.fy<-.3)gun();
      R.char(c,u.t,u.i,u.x,u.y+14,56,u.walk,u.fx<0===!!u.t?1:-1);
      if(u.fy>=-.3)gun();
      c.globalAlpha=1;
      if(safe(u)){c.fillStyle='#39d3ff44';c.strokeStyle='#39d3ff';c.lineWidth=3;c.beginPath();c.arc(u.x,u.y-14,34,0,7);c.fill();c.stroke()}
      if(S.ice[u.t]>0){c.fillStyle='#cfe6ffaa';c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.roundRect(u.x-22,u.y-44,44,60,8);c.fill();c.stroke()}
      if(u.powT>0){c.fillStyle='#1c1330';c.fillRect(u.x-19,u.y+19,38,7);c.fillStyle=POW[u.pow].c;c.fillRect(u.x-17,u.y+21,34*u.powT/POW[u.pow].d,3)}
      c.fillStyle='#1c1330';c.fillRect(u.x-23,u.y-54,46,9);c.fillStyle=lifeCol(u.hp);c.fillRect(u.x-21,u.y-52,42*u.hp/100,5);
      if(u.heal>0){c.save();c.translate(u.x+26,u.y-30);c.scale(.7,.7);icon(c,2,0,Math.sin(S.t*12)*4,u.t);c.restore()}
      if(ultOn(u)){const r=33+Math.sin(S.t*10)*4;c.lineWidth=4;c.strokeStyle='#ffd21f';c.beginPath();c.arc(u.x,u.y-14,r,0,7);c.stroke();c.fillStyle='#ffd21f';for(let k=0;k<3;k++){const q=S.t*4+k*2.094;c.strokeStyle='#1c1330';c.lineWidth=2.5;R.star(c,u.x+Math.cos(q)*r,u.y-14+Math.sin(q)*r,13);c.stroke()}}
      if(u.load>0){c.lineWidth=6;c.strokeStyle='#1c1330';c.beginPath();c.arc(u.x,u.y-14,30,0,7);c.stroke();c.lineWidth=4;c.strokeStyle='#ffd21f';c.beginPath();c.arc(u.x,u.y-14,30,-Math.PI/2,-Math.PI/2+Math.PI*2*(1-u.load/u.arm[u.w].load));c.stroke()}
      if(u.human)R.text(c,R.nm(u.t,u.i),u.x,u.y-61,15);
    }]);
    D.sort((a,b)=>a[0]-b[0]).forEach(d=>d[1]());
    for(const b of S.B)if(b.ult){c.save();c.translate(b.x,b.y-8);c.fillStyle=PAINT[b.t]+'66';c.beginPath();c.arc(-b.vx*.05,-b.vy*.05,20,0,7);c.arc(0,0,28,0,7);c.fill();c.rotate(S.t*12);c.fillStyle='#ffd21f';c.strokeStyle='#1c1330';c.lineWidth=3;R.star(c,0,0,25);c.stroke();c.restore()}else{c.fillStyle=PAINT[b.t];c.strokeStyle='#fff';c.lineWidth=2;c.beginPath();c.arc(b.x,b.y-6,b.big?15:b.sz||7,0,7);c.fill();c.stroke();if(b.home){c.fillStyle='#ffd21f';c.beginPath();c.arc(b.x-b.vx*.06,b.y-6-b.vy*.06,6+Math.random()*4,0,7);c.fill()}}
    for(const p of S.P)R.text(c,p.s,Math.max(95,Math.min(ww-95,p.x)),Math.max(24,p.y),24,'#ffd21f');
    c.restore();
    // barre de vie et inventaire de chaque joueur, en bas de l'écran
    c.setTransform(1,0,0,1,0,0);const z=Math.min(d,w/(S.two?770:385));c.scale(z,z);this.slots=[];
    const pads=w>h&&matchMedia('(pointer:coarse)').matches;
    for(const u of S.U)if(u.human){
      const Wz=w/z,q=pads?Math.min(1,(Wz-400)/365):1,x=(pads?(150+Wz-248)/2:Wz*(S.two?(u.t?.75:.25):.5))-182.5*q,y=h/z-100*q;
      c.save();c.translate(x,y);c.scale(q,q);
      c.fillStyle='#1c1330e6';c.beginPath();c.roundRect(0,0,365,94,16);c.fill();
      c.fillStyle='#fff3';c.beginPath();c.roundRect(8,8,349,18,8);c.fill();const v=u.dead>0?0:u.hp;if(v>3){c.fillStyle=lifeCol(v);c.beginPath();c.roundRect(8,8,349*v/100,18,8);c.fill()}
      R.text(c,'Vie '+v,182,22.500,14);
      for(let k=0;k<4;k++){
        const X=8+k*73,sel=k<2&&u.w===k,ult=k<2&&u.ults[k],n=k===3?(u.shc>0&&u.sh<=0?0:1):k===2?u.band:k===u.w?u.ammo:u.am[k];
        this.slots.push({u,k,x:(x+X*q)*z,y:(y+32*q)*z,w:68*q*z,h:56*q*z});
        c.fillStyle=sel?'#5418a0':'#ffffff1f';c.beginPath();c.roundRect(X,32,68,56,10);c.fill();
        const f=sel&&u.load>0?1-u.load/u.arm[u.w].load:k===2&&u.heal>0?1-u.heal:k===3?(u.sh>0?u.sh/SH:u.shc>0?1-u.shc/SHC:0):0;if(f>0){c.fillStyle='#ffd21f55';c.beginPath();c.roundRect(X,32,68*f,56,10);c.fill()}
        if(sel){c.strokeStyle='#ffd21f';c.lineWidth=3;c.beginPath();c.roundRect(X,32,68,56,10);c.stroke()}
        c.globalAlpha=k>1&&!n?.35:1;icon(c,k,X+38,53,u.t,u.arm[k]);c.globalAlpha=1;
        R.text(c,u.t!==R.me()?[8,9,0,7][k]:'OIPU'[k],X+11,48,13,'#ffd21f',null);
        R.text(c,sel&&u.load>0?'Recharge':ult?'ULTIME !':k===2?(u.heal>0?'Soin…':'x'+n):k===3?(u.sh>0?'Actif !':n?'Prêt':Math.ceil(u.shc)+' s'):n+'/'+u.arm[k].ammo,X+34,82,ult?14+Math.sin(S.t*10):13,ult?'#ffd21f':'#fff',null);
      }
      c.fillStyle='#ffd21f';c.strokeStyle='#b87a00';c.lineWidth=3;c.beginPath();c.arc(329,50,10,0,7);c.fill();c.stroke();R.text(c,S.gold,329,82,18,'#fff',null);
      c.restore();
    }
    // qui a éliminé qui
    S.feed.forEach((f,k)=>{
      const A=R.nm(f.a.t,f.a.i),M=' a éliminé ',N=R.nm(f.b.t,f.b.i);c.font='900 15px Nunito,system-ui,sans-serif';c.textAlign='left';
      const wa=c.measureText(A).width,wm=c.measureText(M).width,wn=c.measureText(N).width,W0=wa+wm+wn+24,x=(w/z-W0)/2,y=8+k*30;
      c.globalAlpha=Math.min(1,f.l);c.fillStyle='#1c1330e6';c.beginPath();c.roundRect(x,y,W0,26,9);c.fill();
      if(f.a.human||f.b.human){c.strokeStyle='#ffd21f';c.lineWidth=2.5;c.stroke()}
      const col=t=>t?'#7db4ff':'#ff8a8a';
      c.fillStyle=col(f.a.t);c.fillText(A,x+12,y+18);c.fillStyle='#fff';c.fillText(M,x+12+wa,y+18);c.fillStyle=col(f.b.t);c.fillText(N,x+12+wa+wm,y+18);c.globalAlpha=1;
    });
    if(me.dead>0){c.setTransform(1,0,0,1,0,0);R.text(c,`${R.nm(me.by.t,me.by.i)} t'a éliminé !`,w/(S.two?4:2),h*.42,Math.min(w/18,38*d));R.text(c,`Retour dans ${Math.ceil(me.dead)}…`,w/(S.two?4:2),h*.42+Math.min(w/14,48*d),Math.min(w/22,28*d))}
  }
};
}
