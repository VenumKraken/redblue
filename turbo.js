// Turbo Foot : le foot en voiture, vu de côté. Saut, double saut et turbo pour voler.
{
const R=window.RVB,WW=1640,HH=800,X0=120,X1=1520,TOP=70,SOL=660,BAR=430,MX=820,BR=42; // BAR = haut du but, BR = rayon du ballon
const LV={facile:{sp:330,t:.5,air:.15,bo:.25,err:60},normal:{sp:410,t:.3,air:.5,bo:.6,err:34},difficile:{sp:480,t:.16,air:.9,bo:1,err:14}};
const dir=t=>t?-1:1,len=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),ETOILES=[250,480,710,930,1160,1390];
const fond=document.createElement('canvas');fond.width=WW;fond.height=HH;
{
  const g=fond.getContext('2d'),sky=g.createLinearGradient(0,0,0,SOL);sky.addColorStop(0,'#3aa7f0');sky.addColorStop(1,'#c9efff');g.fillStyle=sky;g.fillRect(0,0,WW,HH);
  g.fillStyle='#ffe27a';g.beginPath();g.arc(MX,210,120,0,7);g.fill();
  g.fillStyle='#fff';for(const[x,y,s]of[[280,150,1],[520,235,.7],[1120,140,.9],[1380,225,1.1]]){g.beginPath();g.arc(x,y,34*s,0,7);g.arc(x+40*s,y-16*s,42*s,0,7);g.arc(x+86*s,y,32*s,0,7);g.fill();g.fillRect(x,y,86*s,33*s)}
  // les tribunes : le clan rouge à gauche, le clan bleu à droite
  g.fillStyle='#2b2146';g.beginPath();g.moveTo(0,330);g.quadraticCurveTo(MX,440,WW,330);g.lineTo(WW,SOL);g.lineTo(0,SOL);g.fill();
  const col=['#ff4a4a','#3f8cff','#ffd21f','#fff'],skin=['#f7c9a0','#8d5534','#e0a673','#5f3823'];
  for(let r=0;r<6;r++)for(let k=0;k<48;k++){const x=k*35+(r%2?17:0)+6,y=362+r*46+56*(1-((x-MX)/MX)**2),s=x<MX?0:1;g.fillStyle=col[(k*7+r*3)%4?s:2+(k+r)%2];g.beginPath();g.arc(x,y+21,16,Math.PI,0);g.fill();g.fillStyle=skin[(k*3+r)%4];g.beginPath();g.arc(x,y,10,0,7);g.fill()}
  g.fillStyle='#1c133055';g.fillRect(0,330,WW,SOL-330);
  for(let k=0;k<14;k++){g.fillStyle=k%2?'#35983f':'#3fa94b';g.fillRect(k*120-20,SOL,120,HH-SOL)}
  g.fillStyle='#57c763';g.fillRect(0,SOL,WW,10);g.fillStyle='#fff';g.fillRect(MX-4,SOL,8,HH-SOL);g.globalAlpha=.25;g.fillRect(MX-3,TOP,6,SOL-TOP);g.beginPath();g.arc(MX,SOL,150,Math.PI,0);g.lineWidth=6;g.strokeStyle='#fff';g.stroke();g.globalAlpha=1;
  for(const s of[0,1]){ // les murs et les buts
    const x=s?X1:X0,o=s?1:-1,c=s?'#1558e6':'#e0232e';
    g.fillStyle=c;g.globalAlpha=.5;g.fillRect(s?X1:0,0,X0,BAR);g.globalAlpha=1;g.fillStyle='#1c1330';g.fillRect(x-5,0,10,BAR);
    g.fillStyle='#ffffff38';g.fillRect(s?X1:X0-92,BAR,92,SOL-BAR);g.strokeStyle='#ffffffb0';g.lineWidth=3;
    for(let k=0;k<=92;k+=23){g.beginPath();g.moveTo(x+o*k,BAR);g.lineTo(x+o*k,SOL);g.stroke()}for(let y=BAR;y<=SOL;y+=23){g.beginPath();g.moveTo(x,y);g.lineTo(x+o*92,y);g.stroke()}
    g.lineJoin='round';g.beginPath();g.moveTo(x,BAR);g.lineTo(x+o*92,BAR);g.lineTo(x+o*92,SOL);g.lineWidth=24;g.strokeStyle='#1c1330';g.stroke();g.lineWidth=14;g.strokeStyle=c;g.stroke();
    g.fillStyle='#1c1330';g.beginPath();g.arc(x,BAR,15,0,7);g.fill();g.fillStyle='#ffd21f';g.beginPath();g.arc(x,BAR,10,0,7);g.fill();
  }
  g.fillStyle='#1c1330';g.fillRect(0,0,WW,TOP-10);g.fillStyle='#ffd21f';for(let k=0;k<33;k++){g.beginPath();g.arc(k*50+20,TOP-10,7,0,7);g.fill()}
}
const COR={0:['#ff4a4a','#a3121c'],1:['#3f8cff','#0c3fae']};
// la voiture, centrée, qui regarde vers la droite
function auto(c,u){
  const[a,b]=COR[u.t];c.lineJoin='round';c.strokeStyle='#1c1330';c.lineWidth=5;
  if(u.feu>0){c.fillStyle='#ff8a1f';c.beginPath();c.moveTo(-54,-4);c.lineTo(-92-Math.random()*26,6);c.lineTo(-54,16);c.fill();c.fillStyle='#ffe45c';c.beginPath();c.moveTo(-54,0);c.lineTo(-74-Math.random()*14,6);c.lineTo(-54,12);c.fill()}
  const m=R.img(u.t,u.i);if(m.complete)c.drawImage(m,-43,-92,72,96); // le pilote
  c.fillStyle='#ffd21f';c.beginPath();c.roundRect(-64,-30,26,10,3);c.fill();c.stroke();c.beginPath();c.moveTo(-52,-20);c.lineTo(-50,-6);c.stroke();
  c.fillStyle=a;c.beginPath();c.moveTo(-58,16);c.lineTo(-58,-8);c.quadraticCurveTo(-50,-18,-36,-14);c.lineTo(22,-14);c.quadraticCurveTo(54,-10,60,4);c.lineTo(60,16);c.closePath();c.fill();c.stroke();
  c.fillStyle=b;c.fillRect(-55,6,112,8);c.fillStyle='#fff';c.fillRect(-55,0,108,5);c.fillStyle='#bfe7ff';c.beginPath();c.moveTo(22,-14);c.lineTo(14,-32);c.lineTo(20,-32);c.lineTo(36,-12);c.closePath();c.fill();c.stroke();
  c.fillStyle='#ffe45c';c.beginPath();c.arc(53,2,5,0,7);c.fill();
  for(const x of[-35,35]){c.fillStyle='#1c1330';c.beginPath();c.arc(x,18,17,0,7);c.fill();c.fillStyle='#ffd21f';c.beginPath();c.arc(x,18,8,0,7);c.fill();c.strokeStyle='#1c1330';c.lineWidth=3;c.beginPath();c.moveTo(x+Math.cos(u.roue)*8,18+Math.sin(u.roue)*8);c.lineTo(x-Math.cos(u.roue)*8,18-Math.sin(u.roue)*8);c.stroke()}
}
const Y0=SOL-35; // hauteur du centre de la voiture posée au sol
const G=R.games.turbo={
  title:'Turbo Foot',short:'Turbo Foot',pitch:'Le foot en voiture ! Roule, saute et vole avec le turbo pour envoyer le ballon géant dans le but.',action:'Sauter',second:'Turbo',cupOnly:true,secondKeys:['Digit0','Numpad0','KeyE','ShiftLeft'],state:null,
  get fields(){return[{k:'players',label:'Joueurs',o:[['1','1 joueur + robots'],['2','2 joueurs (clavier)']]},{k:'level',label:'Difficulté',o:[['facile','Facile'],['normal','Normal'],['difficile','Difficile']]},{k:'n',label:'Équipes',o:[['2','2 contre 2'],['1','1 contre 1'],['3','3 contre 3'],['4','4 contre 4'],['5','5 contre 5']]},{k:'time',label:'Durée',o:[['2','2 minutes'],['3','3 minutes'],['5','5 minutes']]}]},
  help:[['Le but',['Pousse le ballon géant dans le but de l\'autre clan. Les Rouges attaquent vers la droite, les Bleus vers la gauche.','En cas d\'égalité, c\'est le <b>but en or</b> : le prochain but gagne !']],
    ['Les pièces',['Chaque but de ton équipe rapporte <b>50 pièces</b>.','Tu gagnes encore <b>5 pièces</b> si tu gagnes le match.']],
    ['Les touches',['Joueur 1 : <kbd>Q</kbd> <kbd>D</kbd> (ou <kbd>←</kbd> <kbd>→</kbd> quand tu joues seul) pour rouler, <kbd>Espace</kbd> pour sauter, <kbd>0</kbd> (ou <kbd>E</kbd>) pour le turbo','Joueur 2 : <kbd>←</kbd> <kbd>→</kbd> pour rouler, <kbd>Entrée</kbd> pour sauter, <kbd>Maj</kbd> de droite pour le turbo','Téléphone ou tablette : le rond à gauche pour rouler, les boutons « Sauter » et « Turbo »','Pause : <kbd>M</kbd>']],
    ['L\'entraînement',['Dans le <b>jeu libre</b>, tu es <b>tout seul</b> sur le terrain, avec un <b>turbo sans fin</b> et pas de chrono. Parfait pour apprendre à voler !','Clique ou touche le terrain pour <b>poser le ballon</b> où tu veux, ou appuie sur <kbd>R</kbd> pour l\'avoir devant toi.','Tu peux marquer dans les deux buts. Les buts de l\'entraînement ne donnent pas de pièces.']],
    ['Les astuces',['Appuie <b>deux fois</b> sur Sauter pour faire un double saut.','<b>Pour voler :</b> garde le turbo appuyé avec <kbd>Z</kbd> ou <kbd>↑</kbd> (ou le rond vers le haut).','Roule sur les <b>étoiles</b> du terrain pour remplir ton turbo.','Plus tu vas vite, plus tu tires fort !','Fonce avec le turbo sur un adversaire pour le faire décoller.']]],
  init(o,s){
    const libre=o.players==='libre',n=libre?1:+o.n,U=[];for(const t of libre?[R.me()]:[0,1])for(let i=0;i<n;i++)U.push({t,i,x:0,y:Y0,vx:0,vy:0,f:dir(t),a:0,roue:0,tb:60,feu:0,saut:0,sol:true,think:0,goals:0,bx:0,by:0,bump:0,cible:0,veut:{}});
    this.state={U,n,libre,two:o.players==='2',lv:LV[o.level],score:s?.score||[0,0],time:s?.time??+o.time*60,gold:s?.gold||false,won:s?.won||0,was:[{},{}],ball:{},E:ETOILES.map(()=>0),msg:null,wait:0,C:[],t:0,over:null,end:false};
    this.kickoff();
  },
  save(){const S=this.state;return{score:S.score,time:S.time,gold:S.gold,won:S.won}},
  kickoff(){
    const S=this.state;for(const u of S.U){u.x=MX-dir(u.t)*(300+u.i*(S.n>3?84:150));u.y=Y0;u.vx=u.vy=u.a=u.saut=u.feu=u.bump=0;u.f=dir(u.t);u.sol=true;u.tb=Math.max(u.tb,60)}
    if(S.libre)S.wait=.01;
    S.ball={x:MX,y:330,vx:(Math.random()-.5)*60,vy:0,spin:0,last:null};S.E.fill(0);S.wait=S.libre?.3:1.4;S.msg=null;S.after=false;
  },
  human(u){return u.i===0&&(u.t===R.me()||this.state.two)},
  goal(t){
    const S=this.state,b=S.ball,w=b.tir?.[t],u=b.last&&b.last.t!==t&&w&&S.t-w.t<3?w.u:b.last;S.score[t]++;const own=!u||u.t!==t;if(!own)u.goals++;
    S.msg=['BUT !',own?'Contre son camp !':`${R.nm(u.t,u.i)} a marqué !`];
    if(S.libre)S.msg=['BUT !',['Beau tir !','Quel boulet de canon !','Magnifique !','Champion !'][S.score[0]+S.score[1]&3]];
    else if(t===R.me()||S.two){S.won+=50;R.bank.coins+=50;R.saveBank();S.msg.push('+50 pièces')}
    S.after=true;S.wait=S.libre?1.5:2.4;const x=t?X0:X1;
    for(let k=0;k<90;k++)S.C.push({x,y:BAR+120,vx:-dir(t)*Math.random()*760,vy:-Math.random()*760+120,l:1+Math.random()*1.4,c:['#ffd21f','#fff',t?'#3f8cff':'#ff4a4a'][k%3]});
    for(const e of S.U){const dx=e.x-x,d=Math.abs(dx)||1;if(d<420){e.vx+=dx/d*(520-d*.8);e.vy=-430;e.sol=false}} // l'explosion du but
    R.tone([[90,0,.3],[523,.05,.14],[659,.18,.14],[784,.31,.14],[1047,.44,.4]],'triangle');
    if(S.gold)S.end=true;
  },
  finish(){
    const S=this.state,w=S.score[0]>S.score[1]?0:1,b=S.U.filter(u=>u.t===w).sort((a,b)=>b.goals-a.goals)[0];
    S.over={win:S.two||w===R.me(),title:`Les ${R.esc(R.TEAM[w])} gagnent !`,text:`${S.score[w]} à ${S.score[1-w]}${b.goals?`. Meilleur buteur : ${R.esc(R.nm(b.t,b.i))} (${b.goals} but${b.goals>1?'s':''})`:''}${S.won?`. Pièces des buts : ${S.won}`:''}`};
  },
  pose(x,y){const S=this.state,b=S.ball;if(!S.libre||S.after)return;b.x=clamp(x,X0+BR+4,X1-BR-4);b.y=clamp(y,TOP+BR,SOL-BR);b.vx=b.vy=0;b.tir=null;R.tone([[700,0,.06]],'triangle')},
  tap(x,y){const S=this.state,c=S.cam;if(c)this.pose(x/c.s+c.x,y/c.s+c.y)}, // jeu libre : poser le ballon
  robot(u,dt){ // ce que veut faire un robot
    const S=this.state,b=S.ball,L=u.t===R.me()&&!S.two?LV.normal:S.lv,D=dir(u.t),v=u.veut;u.think-=dt;
    if(u.think<=0){
      u.think=L.t*(.7+Math.random()*.6);
      const am=S.U.filter(e=>e.t===u.t&&e!==u),d=e=>Math.abs(e.x-b.x)+(D*(b.x-e.x)<0?260:0),att=!am.some(e=>d(e)<d(u)),t=clamp(Math.abs(b.x-u.x)/560,0,.7);
      const px=clamp(b.x+b.vx*t,X0+40,X1-40),derr=(Math.random()-.5)*L.err;v.bo=false;
      if(D*(b.x-u.x)<(Math.abs(b.y-u.y)>150?-30:24)){v.x=px-D*190;v.dos=true} // il est du mauvais côté : il revient derrière le ballon
      else{v.dos=false;v.x=att?px-D*22+derr:clamp((b.x+(u.t?X1:X0)*1.3)/2.3+D*am.length*20,X0+70,X1-70)}
      if(att&&!v.dos&&Math.abs(px-u.x)>230&&u.tb>25&&Math.random()<L.bo)v.bo=true;
      if(v.dos&&D*(b.vx)<-200&&u.tb>15&&Math.random()<L.bo)v.bo=true;
      v.att=att;v.air=Math.random()<L.air;
    }
    const dx=v.x-u.x,bx=b.x-u.x,haut=u.y-b.y;let x=Math.abs(dx)>14?Math.sign(dx)*clamp(Math.abs(dx)/50,.25,1):0,y=0,a=false,r=v.bo&&Math.abs(dx)>120;
    if(v.att&&!v.dos&&Math.abs(bx)<150&&haut>95&&haut<(v.air?400:250)&&b.vy>-120){if(u.sol)a=true;else if(u.saut===1&&u.vy>-120&&haut>90)a=true;if(!u.sol&&v.air&&haut>70&&u.tb>5){r=true;y=-1;x=Math.sign(bx)*.5}}
    if(v.dos&&D*bx<0&&Math.abs(bx)<118+Math.max(0,Math.sign(bx)*(u.vx-b.vx))*.24&&haut<190){if(u.sol)a=Math.abs(u.vx)>150;else if(haut>20&&u.saut===1&&u.vy>-150)a=true;if(u.sol&&Math.abs(bx)<108&&haut<150)x=-Math.sign(bx)*.4} // il saute par-dessus le ballon
    return{x,y,a,r};
  },
  step(dt,input){
    const S=this.state,b=S.ball;S.t+=dt;
    for(const c of S.C){c.l-=dt;c.x+=c.vx*dt;c.y+=c.vy*dt;if(!c.p){c.vx*=.985;c.vy+=900*dt;if(c.y>SOL){c.y=SOL;c.vy*=-.4}}}S.C=S.C.filter(c=>c.l>0);
    if(S.libre){const r=R.arcade.keys.has('KeyR'),u=S.U[0];if(r&&!S.r)this.pose(u.x+u.f*190,SOL-180);S.r=r;u.tb=100}
    const fige=S.wait>0;
    if(fige){S.wait-=dt;if(S.wait<=0){if(S.end)return this.finish();if(S.after)this.kickoff();else R.tone([[1500,0,.09],[1500,.13,.2]])}}
    if(!fige&&!S.gold&&!S.libre){S.time-=dt;if(S.time<=0){S.time=0;R.tone([[1500,0,.12],[1500,.18,.12],[1500,.36,.4]]);if(S.score[0]!==S.score[1])return this.finish();S.gold=true;this.kickoff();S.msg=['But en or !','Le prochain but gagne'];S.wait=2.2;return}}
    S.E.forEach((v,k)=>{if(v>0)S.E[k]=v-dt});
    for(const u of S.U){
      const hum=this.human(u),moi=hum&&u.t===R.me(),L=u.t===R.me()&&!S.two?LV.normal:S.lv;let n={x:0,y:0,a:false,r:false},A=false;
      if(hum){const w=S.was[u.t];n=input(u.t===R.me()?0:1);A=n.a&&!w.a;S.was[u.t]={a:n.a}}
      else if(!fige){n=this.robot(u,dt);A=n.a&&!u.was;u.was=n.a}
      if(fige&&!S.after){n={x:0,y:0};A=false}
      const vmax=(hum?470:L.sp)*(moi?1+R.esp('vitesse'):1),k=u.sol?2300:1250;
      if(Math.abs(n.x)>.15){u.f=Math.sign(n.x);if(u.vx*Math.sign(n.x)<vmax)u.vx=clamp(u.vx+n.x*k*dt,-Math.max(vmax,Math.abs(u.vx)),Math.max(vmax,Math.abs(u.vx)))}
      else if(u.sol)u.vx*=Math.exp(-5*dt);
      if(Math.abs(u.vx)>vmax&&!n.r)u.vx*=Math.exp(-(u.sol?2.2:.5)*dt);
      if(A){if(u.sol){u.vy=-640;u.saut=1;u.sol=false;if(hum)R.tone([[300,0,.06],[460,.05,.08]],'triangle')}else if(u.saut<2){u.vy=-600;u.saut=2;u.vx+=n.x*120;for(let q=0;q<8;q++)S.C.push({p:1,x:u.x+(q-4)*9,y:u.y+26,vx:(q-4)*30,vy:90,l:.3,c:'#fff'});if(hum)R.tone([[420,0,.06],[640,.05,.09]],'triangle')}}
      u.feu-=dt;
      if(n.r&&u.tb>0){let X=Math.abs(n.x)>.3?Math.sign(n.x):0,Y=n.y<-.3?-1:n.y>.4&&!u.sol?1:0;if(!X&&!Y)X=u.f;const l=len(X,Y);u.vx+=X/l*1750*dt;u.vy+=Y/l*(Y<0?3300:1500)*dt;if(Y<0)u.sol=false;u.tb=Math.max(0,u.tb-38*dt);u.feu=.08;const q=len(u.vx,u.vy),m=820;if(q>m){u.vx*=m/q;u.vy*=m/q}
        if(Math.random()<.6)S.C.push({p:1,x:u.x-X/l*60-(X?0:u.f*50),y:u.y+8-Y/l*26,vx:-X*120,vy:-Y*120+(Math.random()-.5)*60,l:.28,c:['#ff8a1f','#ffe45c','#fff'][Math.random()*3|0]});
        if(hum&&(S.bip=(S.bip||0)-dt)<=0){S.bip=.11;R.tone([[95,0,.12]],'sawtooth')}}
      else u.tb=Math.min(100,u.tb+(moi?11*(1+R.esp('chance')/60):11)*dt);
      u.bump-=dt;u.vy+=1750*dt;u.x+=u.vx*dt;u.y+=u.vy*dt;u.roue+=u.vx*dt/17*u.f;
      if(u.y>=Y0){u.y=Y0;u.vy=0;u.sol=true;u.saut=0}else if(u.vy>30||u.y<Y0-3){if(u.sol)u.saut=Math.max(u.saut,1);u.sol=false}
      if(u.y<TOP+60){u.y=TOP+60;u.vy=Math.max(0,u.vy)}if(u.x<X0+52){u.x=X0+52;u.vx=Math.max(0,u.vx)}if(u.x>X1-52){u.x=X1-52;u.vx=Math.min(0,u.vx)}
      const av=u.sol?0:clamp(Math.atan2(u.vy,Math.abs(u.vx)+260),-.75,.6);u.a+=(av-u.a)*Math.min(1,dt*10);
      if(u.sol)ETOILES.forEach((x,k)=>{if(S.E[k]<=0&&Math.abs(u.x-x)<46&&u.tb<99){S.E[k]=5;u.tb=Math.min(100,u.tb+45);if(hum)R.tone([[880,0,.07],[1320,.07,.12]],'triangle')}});
    }
    // les voitures se poussent
    for(let i=0;i<S.U.length;i++)for(let j=i+1;j<S.U.length;j++){const p=S.U[i],q=S.U[j],dx=q.x-p.x,dy=(q.y-p.y)*1.5;if(Math.abs(dx)<98&&Math.abs(dy)<80){
      const s=Math.sign(dx)||1,k=(98-Math.abs(dx))/2,rel=(p.vx-q.vx)*s;p.x=clamp(p.x-s*k*.35,X0+52,X1-52);q.x=clamp(q.x+s*k*.35,X0+52,X1-52);
      if(rel>0){const m=rel*.55;p.vx-=s*m;q.vx+=s*m;const[f,g]=Math.abs(p.vx+s*m)>Math.abs(q.vx-s*m)?[p,q]:[q,p];
        if(rel>560&&f.feu>0&&f.t!==g.t&&g.bump<=0){const gd=this.human(g)&&g.t===R.me()?1-Math.min(.5,R.esp('garde')):1;g.vy=-480*gd;g.vx+=Math.sign(g.x-f.x)*260*gd;g.sol=false;g.saut=1;g.bump=1.2;R.tone([[120,0,.14],[70,.06,.2]],'sawtooth')}}}}
    // le ballon
    if(!fige||S.after){b.vy+=640*dt;const f=Math.exp(-.22*dt);b.vx*=f;b.vy*=f;const q=len(b.vx,b.vy);if(q>1150){b.vx*=1150/q;b.vy*=1150/q}b.x+=b.vx*dt;b.y+=b.vy*dt;b.spin+=b.vx*dt/BR}
    if(S.after){if(b.y>SOL-BR){b.y=SOL-BR;b.vy*=-.5}b.x=clamp(b.x,X0-60,X1+60);return}
    if(fige)return;
    for(const u of S.U)for(const o of[-30,0,30]){ // la voiture = trois ronds
      const cx=u.x+Math.cos(u.a)*o*u.f,cy=u.y+Math.sin(u.a)*o-(o?0:16),dx=b.x-cx,dy=b.y-cy,d=len(dx,dy)||1,r=BR+28;if(d>=r)continue;
      const nx=dx/d,ny=dy/d;b.x+=nx*(r-d);b.y+=ny*(r-d);const rel=(b.vx-u.vx)*nx+(b.vy-u.vy)*ny;
      if(rel<0){const fo=this.human(u)&&u.t===R.me()?1+R.esp('force'):1,j=-rel*1.72*fo;b.vx+=nx*j;b.vy+=ny*j-Math.min(170,j*.28);u.vx-=nx*Math.min(90,-rel*.14);if(-rel>120){R.tone([[clamp(150-rel*.18,150,330),0,.09]],'triangle');for(let q=0;q<6;q++)S.C.push({p:1,x:b.x-nx*BR,y:b.y-ny*BR,vx:(Math.random()-.5)*340,vy:(Math.random()-.5)*340,l:.25,c:'#fff'})}}
      b.last=u;(b.tir||=[])[u.t]={u,t:S.t};
    }
    if(b.y>SOL-BR){b.y=SOL-BR;if(b.vy>0)b.vy=b.vy>70?-b.vy*.74:0;b.vx*=Math.exp(-.5*dt)}
    if(b.y<TOP+BR){b.y=TOP+BR;b.vy=Math.abs(b.vy)*.75}
    for(const s of[0,1]){const x=s?X1:X0,o=s?1:-1;
      if(b.y<BAR){if((b.x-x)*o>-BR){b.x=x-o*BR;b.vx=-o*Math.abs(b.vx)*.8}}
      else{const dx=b.x-x,dy=b.y-BAR,d=len(dx,dy)||1;if(d<BR){b.x+=dx/d*(BR-d);b.y+=dy/d*(BR-d);const v=(b.vx*dx+b.vy*dy)/d;if(v<0){b.vx-=1.75*v*dx/d;b.vy-=1.75*v*dy/d;R.tone([[620,0,.12]],'triangle')}}
        if((b.x-x)*o>BR*.45)return this.goal(s?0:1)}}
  },
  hud(){const s=this.state.score;return[`<b>${s[0]}</b><span>${R.esc(R.TEAM[0])}</span>`,`<span>${R.esc(R.TEAM[1])}</span><b>${s[1]}</b>`]},
  draw(c,w,h){
    const S=this.state,b=S.ball,d=Math.min(2,devicePixelRatio||1),fit=Math.min(w/WW,h/HH),s=S.two?fit:Math.max(fit,Math.min(h/HH,Math.max(.52*d,w/1150)));
    c.fillStyle='#1c1330';c.fillRect(0,0,w,h);c.save();c.scale(s,s);
    const me=S.libre?S.U[0]:S.U[R.me()*S.n],V=w/s,H=h/s,lim=Math.max(0,V/2-110),f=S.two?MX:me.x+clamp(b.x-me.x,-lim,lim),cx=V>=WW?(WW-V)/2:clamp(f-V/2,0,WW-V),cy=H>=HH?(HH-H)/2:HH-H;c.translate(-cx,-cy);S.cam={s,x:cx,y:cy};
    if(cy<0){c.fillStyle='#2f8a39';c.fillRect(cx,HH-1,V,H)}c.drawImage(fond,0,0);
    ETOILES.forEach((x,k)=>{const on=S.E[k]<=0;c.fillStyle='#1c133055';c.beginPath();c.ellipse(x,SOL+14,34,9,0,0,7);c.fill();if(on){c.fillStyle='#1c1330';const y=SOL-16+Math.sin(S.t*4+k)*4;R.star(c,x,y,23);c.fillStyle='#ffd21f';R.star(c,x,y,16)}});
    c.fillStyle='#0004';const om=clamp(1-(SOL-b.y)/900,.35,1);c.beginPath();c.ellipse(b.x,SOL+10,BR*om,10*om,0,0,7);c.fill();
    for(const u of S.U){c.fillStyle='#0004';c.beginPath();c.ellipse(u.x,SOL+6,56*clamp(1-(Y0-u.y)/900,.4,1),9,0,0,7);c.fill()}
    for(const p of S.C)if(p.p){c.globalAlpha=clamp(p.l*4,0,1);c.fillStyle=p.c;c.beginPath();c.arc(p.x,p.y,9,0,7);c.fill()}c.globalAlpha=1;
    const mine=u=>this.human(u);
    for(const u of[...S.U].sort((p,q)=>mine(p)-mine(q))){c.save();c.translate(u.x,u.y);c.scale(u.f,1);c.rotate(u.a);auto(c,u);c.restore();
      if(u.i===0&&u.t===R.me())R.espDraw(c,u.x-u.f*74,u.y-96,40);
      if(mine(u)){const y=u.y-118;c.fillStyle='#ffd21f';c.strokeStyle='#1c1330';c.lineWidth=4;c.beginPath();c.moveTo(u.x-13,y);c.lineTo(u.x+13,y);c.lineTo(u.x,y+16);c.closePath();c.stroke();c.fill();R.text(c,R.nm(u.t,u.i),u.x,y-9,24)
        c.fillStyle='#1c1330';c.beginPath();c.roundRect(u.x-46,u.y+44,92,15,7);c.fill();c.fillStyle=u.tb>25?'#ff8a1f':'#ff4a4a';c.beginPath();c.roundRect(u.x-43,u.y+47,Math.max(1,86*u.tb/100),9,4);c.fill()}}
    c.save();c.translate(b.x,b.y);c.rotate(b.spin);c.scale(BR/10,BR/10);const sk=R.BALL[(R.bank.looks.jeu||{}).ballon];c.beginPath();c.arc(0,0,10,0,7);c.fillStyle=sk?sk.c:'#fff';c.fill();
    if(sk)for(const q of sk.p){c.fillStyle=q[1];c.fill(q[2]||=new Path2D(q[0]))}else{c.strokeStyle='#1c1330';c.lineWidth=1;for(let k=0;k<5;k++){const a=k*Math.PI*.4-Math.PI/2;c.beginPath();c.moveTo(Math.cos(a)*5,Math.sin(a)*5);c.lineTo(Math.cos(a)*10,Math.sin(a)*10);c.stroke()}c.fillStyle='#ffd21f';R.star(c,0,0,6);c.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5-Math.PI/2,q=k%2?2.9:6;c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.closePath();c.stroke()}
    c.strokeStyle='#1c1330';c.lineWidth=1.3;c.beginPath();c.arc(0,0,10,0,7);c.stroke();c.restore();
    for(const p of S.C)if(!p.p){c.fillStyle=p.c;c.fillRect(p.x,p.y,12,17)}
    if(b.x+BR<cx||b.x-BR>cx+V){const r=b.x>cx,x=r?cx+V-34:cx+34,y=clamp(b.y,cy+90,SOL-20);c.save();c.translate(x,y);if(!r)c.scale(-1,1);c.fillStyle='#ffd21f';c.strokeStyle='#1c1330';c.lineWidth=5;c.beginPath();c.moveTo(24,0);c.lineTo(-14,-22);c.lineTo(-14,22);c.closePath();c.fill();c.stroke();c.restore()}
    c.restore();
    const z=Math.min(d,w/340),W=w/z,m=Math.ceil(S.time),T=S.libre?'Jeu libre':S.gold?'But en or':`${m/60|0}:${String(m%60).padStart(2,'0')}`;
    c.save();c.scale(z,z);c.fillStyle='#1c1330e6';c.beginPath();c.roundRect(W/2-62,8,124,38,12);c.fill();R.text(c,T,W/2,35,S.gold||S.libre?20:25,S.gold||S.libre||m<=10?'#ffd21f':'#fff',null);
    if(S.msg){R.text(c,S.msg[0],W/2,h/z*.36,Math.min(86,W/6),'#ffd21f');R.text(c,S.msg[1],W/2,h/z*.36+Math.min(52,W/9),Math.min(32,W/14));if(S.msg[2])R.text(c,S.msg[2],W/2,h/z*.36+Math.min(100,W/5),Math.min(36,W/12),'#ffd21f')}
    else if(S.wait>0)R.text(c,'Prêts ?',W/2,h/z*.36,Math.min(60,W/8));
    c.restore();
  }
};
}
