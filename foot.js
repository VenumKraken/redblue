// Jeu de foot : 5 contre 5 vu de dessus. Le ballon rebondit sur les bords.
{
const R=window.RVB,WW=1240,HH=720,L=80,RR=1160,TOP=90,BOT=660,CY=375,GH=62,MX=620;
const LV={facile:{sp:118,gk:150,steal:1.1,err:.34,think:.7},normal:{sp:142,gk:185,steal:2,err:.2,think:.45},difficile:{sp:166,gk:225,steal:3,err:.1,think:.28}};
// postes : [avancée vers le but adverse, largeur]. Le joueur 5 est le gardien
const POST=[[.66,.24],[.66,.76],[.46,.5],[.24,.5]];
const dir=t=>t?-1:1,goalX=t=>t?L:RR,len=Math.hypot,clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const pitch=document.createElement('canvas');pitch.width=WW;pitch.height=HH;
{
  const g=pitch.getContext('2d');g.fillStyle='#2b2146';g.fillRect(0,0,WW,HH);
  const col=['#ff4a4a','#3f8cff','#ffd21f','#fff','#ff8a1f'],skin=['#f7c9a0','#8d5534','#e0a673','#5f3823'];
  for(let r=0;r<2;r++)for(let k=0;k<45;k++){const x=k*28+(r?14:0)+4,y=22+r*27;g.fillStyle=k<22?col[(k*7+r)%3?0:3]:col[(k*5+r)%3?1:3];g.beginPath();g.arc(x,y+15,12,Math.PI,0);g.fill();g.fillStyle=skin[(k*3+r)%4];g.beginPath();g.arc(x,y,8,0,7);g.fill()}
  g.fillStyle='#fff';g.fillRect(0,66,WW,8);g.fillRect(0,BOT+22,WW,6);
  for(let k=0;k<12;k++){g.fillStyle=k%2?'#3fa34d':'#48b157';g.fillRect(L-30+k*95,74,95,BOT+22-74)}
  g.fillStyle='#3fa34d';g.fillRect(0,74,L-30,BOT-52);g.fillRect(L-30+1140,74,WW,BOT-52);
  g.strokeStyle='#fff';g.lineWidth=5;g.strokeRect(L,TOP,RR-L,BOT-TOP);g.beginPath();g.moveTo(MX,TOP);g.lineTo(MX,BOT);g.stroke();g.beginPath();g.arc(MX,CY,78,0,7);g.stroke();
  g.strokeRect(L,CY-150,150,300);g.strokeRect(RR-150,CY-150,150,300);g.fillStyle='#fff';for(const x of[MX,L+110,RR-110]){g.beginPath();g.arc(x,CY,6,0,7);g.fill()}
  for(const s of[0,1]){const x=s?RR:L-46;g.fillStyle='#ffffff40';g.fillRect(x,CY-GH,46,GH*2);g.strokeStyle='#ffffff90';g.lineWidth=1.5;for(let k=0;k<=46;k+=11){g.beginPath();g.moveTo(x+k,CY-GH);g.lineTo(x+k,CY+GH);g.stroke()}for(let k=-GH;k<=GH;k+=11){g.beginPath();g.moveTo(x,CY+k);g.lineTo(x+46,CY+k);g.stroke()}g.strokeStyle=s?'#1558e6':'#e0232e';g.lineWidth=8;g.beginPath();g.moveTo(s?RR:L,CY-GH);g.lineTo(s?RR+46:L-46,CY-GH);g.lineTo(s?RR+46:L-46,CY+GH);g.lineTo(s?RR:L,CY+GH);g.stroke()}
}
const G=R.games.foot={
  title:'Le grand match',short:'le foot',pitch:'5 contre 5 ! Passe, dribble et tire. L\'équipe qui a le plus de buts à la fin gagne.',action:'Tirer',second:'Passe',secondKeys:['Digit0','Numpad0','KeyO'],state:null,
  get fields(){return[{k:'players',label:'Joueurs',o:[['1','1 joueur + robots'],['2','2 joueurs (clavier)']]},{k:'level',label:'Difficulté',o:[['facile','Facile'],['normal','Normal'],['difficile','Difficile']]},{k:'time',label:'Durée',o:[['2','2 minutes'],['3','3 minutes'],['5','5 minutes']]},{k:'post',label:'Ton poste',o:[['0','Attaquant du haut'],['1','Attaquant du bas'],['2','Milieu'],['3','Défenseur']]}]},
  help:[['Le but',['Marque plus de buts que l\'autre équipe avant la fin du temps.','En cas d\'égalité, c\'est le <b>but en or</b> : le prochain but gagne le match !']],
    ['Les pièces',['Chaque but de ton équipe rapporte <b>50 pièces</b>.','Tu gagnes encore <b>5 pièces</b> si tu gagnes le match. Dépense-les dans la boutique !']],
    ['Les touches',['Joueur 1 : <kbd>Z</kbd> <kbd>Q</kbd> <kbd>S</kbd> <kbd>D</kbd> pour bouger, <kbd>Espace</kbd> pour tirer, <kbd>0</kbd> (ou <kbd>O</kbd>) pour passer, <kbd>H</kbd> pour tacler','Joueur 2 : <kbd>←</kbd> <kbd>↑</kbd> <kbd>↓</kbd> <kbd>→</kbd> pour bouger, <kbd>Entrée</kbd> pour tirer (et pour tacler sans le ballon), <kbd>Maj</kbd> de droite pour passer','Quand un coéquipier a le ballon : la touche de passe <b>demande la passe</b> à ton coéquipier.','Téléphone ou tablette : le rond à gauche pour bouger, les boutons « Tirer » et « Passe ». Sans le ballon, « Tirer » fait un tacle','Pause : <kbd>M</kbd>']],
    ['Les astuces',['Tu joues <b>un seul joueur</b>, celui avec le <b>rond jaune</b>, pendant tout le match. Tu choisis ton poste avant de jouer.','Le joueur 2 a le même poste dans l\'autre clan.','Tes coéquipiers jouent tout seuls : démarque-toi et demande la passe !','En tirant, appuie vers le haut ou vers le bas pour viser un coin du but.','Le ballon rebondit sur les bords : il n\'y a pas de touche ni de corner.','Le gardien joue tout seul.']]],
  init(o,s){
    const U=[];for(const t of[0,1])for(let i=0;i<5;i++)U.push({t,i,gk:i===4,post:t===R.me()||o.players==='2'?(i===0?+o.post||0:i===(+o.post||0)?0:i):i,x:0,y:0,fx:dir(t),fy:0,walk:0,think:0,goals:0,dash:0,cool:0,slow:0,safe:0,hold:0});
    this.state={U,two:o.players==='2',lv:LV[o.level],score:s?.score||[0,0],time:s?.time??+o.time*60,gold:s?.gold||false,late:0,won:s?.won||0,act:[0,0],was:[{},{}],ball:{},msg:null,wait:0,C:[],t:0,over:null};
    this.kickoff(Math.random()<.5?0:1);
  },
  save(){const S=this.state;return{score:S.score,time:S.time,gold:S.gold,won:S.won}},
  kickoff(t){
    const S=this.state;
    for(const u of S.U){const p=u.gk?[.02,.5]:POST[u.post];u.x=u.t?RR-(RR-L)*p[0]*.7:L+(RR-L)*p[0]*.7;u.y=TOP+(BOT-TOP)*p[1];u.fx=dir(u.t);u.fy=0;u.dash=u.slow=u.cool=u.hold=0}
    const k=S.U[t*5+(t===R.me()||S.two?S.act[t]:2)];k.x=MX-dir(t)*26;k.y=CY;
    S.ball={x:MX,y:CY,vx:0,vy:0,own:null,free:0,last:k,spin:0};S.wait=1.3;S.msg=null;S.after=null;
  },
  human(u){const S=this.state;return(u.t===R.me()||S.two)&&S.act[u.t]===u.i},
  take(u){const b=this.state.ball;b.own=u;b.last=u;b.to=null;u.safe=.55;u.think=.25;u.hold=u.gk?.8:0},
  kick(u,a,v){const b=this.state.ball;b.own=null;b.last=u;b.vx=Math.cos(a)*v;b.vy=Math.sin(a)*v;b.x=u.x+Math.cos(a)*24;b.y=clamp(u.y+Math.sin(a)*24,TOP+10,BOT-10);b.free=.22;b.by=u;u.fx=Math.cos(a);u.fy=Math.sin(a);R.tone([[v>500?170:240,0,.09]],'triangle')},
  shoot(u,ny=0,err=0){
    const gx=goalX(u.t),k=this.state.U[(1-u.t)*5+4];
    if(this.human(u)&&u.fx*dir(u.t)<-.3)return this.kick(u,Math.atan2(u.fy,u.fx),560);
    const y=CY+(Math.abs(ny)>.3?Math.sign(ny)*44:k.y>CY?-42:42);
    this.kick(u,Math.atan2(y-u.y,gx-u.x)+(Math.random()-.5)*err,this.human(u)&&u.t===R.me()?560*(1+R.esp('force')):560);
  },
  pass(u,want){
    const S=this.state,m=S.U.filter(m=>m.t===u.t&&m!==u&&!m.gk).map(m=>{const dx=m.x-u.x,dy=m.y-u.y,d=len(dx,dy)||1,near=Math.min(...S.U.filter(e=>e.t!==u.t).map(e=>len(e.x-m.x,e.y-m.y)));
      return{m,d,v:(dx*u.fx+dy*u.fy)/d*(this.human(u)?2.2:.3)+Math.min(near,140)/140+dx*dir(u.t)/900-Math.abs(d-220)/600+(this.human(m)?.35:0)+(m===want?99:0)}}).sort((a,b)=>b.v-a.v)[0];
    this.kick(u,Math.atan2(m.m.y-u.y,m.m.x+dir(u.t)*18-u.x),clamp(210+m.d*1.15,300,640));
    S.ball.to=m.m;
  },
  goal(t){
    const S=this.state,u=S.ball.last;S.score[t]++;const own=u.t!==t;if(!own)u.goals++;
    S.msg=[`BUT !`,own?'Contre son camp !':`${R.nm(u.t,u.i)} a marqué !`];
    if(t===R.me()||S.two){S.won+=50;R.bank.coins+=50;R.saveBank();S.msg.push('+50 pièces')} /* chaque but de ton équipe rapporte 50 pièces */S.after=1-t;S.wait=2.4;S.ball.own=null;S.ball.vx*=.15;S.ball.vy*=.15;
    for(let k=0;k<70;k++)S.C.push({x:goalX(t),y:CY,vx:-dir(t)*Math.random()*420,vy:(Math.random()-.5)*560,l:1+Math.random()*1.4,c:['#ffd21f','#fff',t?'#3f8cff':'#ff4a4a'][k%3]});
    R.tone([[523,0,.14],[659,.13,.14],[784,.26,.14],[1047,.39,.4]],'triangle');
    if(S.gold)S.end=true;
  },
  finish(){
    const S=this.state,w=S.score[0]>S.score[1]?0:1,b=S.U.filter(u=>u.t===w).sort((a,b)=>b.goals-a.goals)[0];
    S.over={win:S.two||w===R.me(),title:`Les ${R.esc(R.TEAM[w])} gagnent !`,text:`${S.score[w]} à ${S.score[1-w]}${b.goals?`. Meilleur buteur : ${R.esc(R.nm(b.t,b.i))} (${b.goals} but${b.goals>1?'s':''})`:''}${S.won?`. Pièces des buts : ${S.won}`:''}`};
  },
  step(dt,input){
    const S=this.state,b=S.ball;S.t+=dt;
    for(const c of S.C){c.l-=dt;c.x+=c.vx*dt;c.y+=c.vy*dt;c.vx*=.98;c.vy=c.vy*.98+90*dt}S.C=S.C.filter(c=>c.l>0);
    if(S.wait>0){
      S.wait-=dt;if(S.after!==null){b.x=clamp(b.x+b.vx*dt,L-34,RR+34);b.y+=b.vy*dt*.2}
      for(const t of[0,1])if(t===R.me()||S.two){const n=input(t===R.me()?0:1);S.was[t]={a:n.a,r:n.r,h:n.h}}
      if(S.wait<=0){if(S.end)return this.finish();if(S.after!==null)this.kickoff(S.after);else R.tone([[1500,0,.09],[1500,.13,.2]])}
      return;
    }
    if(!S.gold){S.time-=dt;if(S.time<=0){S.time=0;R.tone([[1500,0,.12],[1500,.18,.12],[1500,.36,.4]]);if(S.score[0]!==S.score[1])return this.finish();S.gold=true;this.kickoff(0);S.msg=['But en or !','Le prochain but gagne'];S.wait=2.2;return}}
    if(S.gold)S.late+=dt;
    const field=t=>S.U.filter(u=>u.t===t&&!u.gk),dist=u=>len(u.x-b.x,u.y-b.y);
    const chase=[0,1].map(t=>field(t).filter(u=>!this.human(u)).sort((p,q)=>dist(p)-dist(q))[0]);
    for(const u of S.U){
      u.cool-=dt;u.slow-=dt*(this.human(u)&&u.t===R.me()?1+R.esp('garde')*4:1);u.safe-=dt;u.think-=dt;
      const mine=b.own===u,hum=this.human(u),bot=u.t===R.me()&&!S.two?LV.normal:S.lv;let mx=0,my=0,sp=bot.sp;
      const to=(x,y,stop=6)=>{const dx=x-u.x,dy=y-u.y,d=len(dx,dy);if(d>stop){const k=Math.min(1,d/22);mx=dx/d*k;my=dy/d*k}};
      if(hum){
        const n=input(u.t===R.me()?0:1),w=S.was[u.t],A=n.a&&!w.a,P=n.r&&!w.r,H=n.h&&!w.h;S.was[u.t]={a:n.a,r:n.r,h:n.h};
        mx=n.x;my=n.y;const l=len(mx,my);if(l>1){mx/=l;my/=l}if(l>.15){u.fx=mx/Math.min(1,l);u.fy=my/Math.min(1,l)}
        sp=(mine?172:190)*(u.t===R.me()?1+R.esp('vitesse'):1);
        if(mine){if(A)this.shoot(u,n.y,.1);else if(P)this.pass(u)}
        else if(H&&u.cool<=0){u.dash=.24;u.cool=.8;if(dist(u)<110){const d=dist(u)||1;u.fx=(b.x-u.x)/d;u.fy=(b.y-u.y)/d}R.tone([[130,0,.1]],'sawtooth')}
        else if(P&&b.own?.t===u.t){S.C.push({x:u.x,y:u.y-90,vx:0,vy:-60,l:.8,s:'Ici !'});this.pass(b.own,u)} // demander la passe
      }else if(u.gk){
        const hx=u.t?RR-22:L+22;sp=bot.gk*(S.gold?Math.max(.25,1-S.late/60):1); // but en or : les gardiens se fatiguent
        if(mine){u.hold-=dt;if(u.hold<=0)this.pass(u)}
        else if(!b.own&&dist(u)<95&&len(b.vx,b.vy)<220){to(b.x,b.y);sp=bot.sp}
        else{ // il anticipe la trajectoire du tir
          const t=!b.own&&b.vx*dir(u.t)<-150?clamp((hx-b.x)/b.vx,0,.6):0;to(hx,clamp(b.y+b.vy*t,CY-GH+12,CY+GH-12),2)}
        u.fx=dir(u.t);u.fy=0;
      }else if(mine){
        const gx=goalX(u.t),d=len(gx-u.x,CY-u.y),foes=S.U.filter(e=>e.t!==u.t&&!e.gk).map(e=>({e,d:len(e.x-u.x,e.y-u.y)})).sort((p,q)=>p.d-q.d)[0];
        to(gx-dir(u.t)*90,CY+(u.y-CY)*.55);
        if(foes.d<95&&(foes.e.x-u.x)*dir(u.t)>-10)my+=foes.e.y>u.y?-.8:.8;
        sp*=.93;
        if(u.think<=0){u.think=bot.think;
          if(d<300&&Math.random()<.5){this.shoot(u,0,bot.err);continue}
          if(foes.d<70&&Math.random()<.55){this.pass(u);continue}}
      }else if(b.to===u||(!b.own&&b.to?.t!==u.t&&dist(u)<120))to(b.x+b.vx*.18,b.y+b.vy*.18,2);
      else if(u===chase[u.t]&&b.to?.t!==u.t&&b.own?.t!==u.t&&!(b.own?.gk)&&!(S.U.some(m=>m.t===u.t&&this.human(m)&&dist(m)<90&&dist(m)<dist(u))))to(b.x,b.y,2);
      else{
        const p=POST[u.post],bu=((b.x-L)/(RR-L)-.5)*(u.t?-1:1),k=clamp(p[0]+bu*.55,.1,.88);
        to(u.t?RR-(RR-L)*k:L+(RR-L)*k,TOP+(BOT-TOP)*p[1]+(b.y-CY)*.3+Math.sin(S.t+u.i*2)*14,10);
      }
      if(!hum&&!u.gk&&len(mx,my)>.2){const l=len(mx,my);u.fx=mx/l;u.fy=my/l;if(l>1){mx/=l;my/=l}}
      if(u.dash>0){u.dash-=dt;mx=u.fx;my=u.fy;sp=430;if(u.dash<=0)u.slow=.25}else if(u.slow>0)sp*=.35;
      u.x=clamp(u.x+mx*sp*dt,L+8,RR-8);u.y=clamp(u.y+my*sp*dt,TOP+6,BOT-8);
      u.walk=len(mx,my)>.12?u.walk+dt*13:0;
      // prendre le ballon à l'adversaire
      const o=b.own;
      if(o&&o.t!==u.t&&!o.gk&&o.safe<=0&&dist(u)<27&&(u.dash>0||Math.random()<(hum?1.6:bot.steal)*dt)){o.slow=.45;this.take(u)}
    }
    for(let i=0;i<10;i++)for(let j=i+1;j<10;j++){const p=S.U[i],q=S.U[j],dx=q.x-p.x,dy=q.y-p.y,d=len(dx,dy)||1;if(d<26){const k=(26-d)/2/d;p.x-=dx*k;p.y-=dy*k;q.x+=dx*k;q.y+=dy*k}}
    if(b.own){const u=b.own;b.x+=(u.x+u.fx*21-b.x)*Math.min(1,dt*18);b.y+=(u.y+u.fy*17-b.y)*Math.min(1,dt*18);b.vx=b.vy=0;b.x=clamp(b.x,L+6,RR-6);b.y=clamp(b.y,TOP+8,BOT-8);if(u.walk)b.spin+=dt*9;return}
    b.free-=dt;const f=Math.exp(-.75*dt);b.vx*=f;b.vy*=f;b.x+=b.vx*dt;b.y+=b.vy*dt;b.spin+=len(b.vx,b.vy)*dt*.04;
    if(b.to&&len(b.vx,b.vy)<90)b.to=null;
    if(b.y<TOP+10){b.y=TOP+10;b.vy=Math.abs(b.vy)*.8}if(b.y>BOT-10){b.y=BOT-10;b.vy=-Math.abs(b.vy)*.8}
    // le ballon touche-t-il un joueur ?
    const v=len(b.vx,b.vy);
    for(const u of S.U){if(u===b.by&&b.free>0||b.to&&b.to!==u&&b.to.t===u.t)continue; // les coéquipiers laissent passer le ballon
      const d=dist(u);
      if(d<(u.gk?31:22)){
        if(u.gk&&v>430&&Math.random()<.3){b.vx*=-.45;b.vy+=(Math.random()-.5)*380;b.by=u;b.free=.25;b.to=null;R.tone([[210,0,.08]],'triangle');break} // repoussé des poings
        this.take(u);break}}
    if(b.own)return;
    const inn=Math.abs(b.y-CY)<GH-6;
    if(b.x<L-6&&inn)return this.goal(1);if(b.x>RR+6&&inn)return this.goal(0);
    if(!inn){if(b.x<L+10){b.x=L+10;b.vx=Math.abs(b.vx)*.75}if(b.x>RR-10){b.x=RR-10;b.vx=-Math.abs(b.vx)*.75}}
  },
  hud(){const s=this.state.score;return[`<b>${s[0]}</b><span>${R.esc(R.TEAM[0])}</span>`,`<span>${R.esc(R.TEAM[1])}</span><b>${s[1]}</b>`]},
  draw(c,w,h){
    const S=this.state,b=S.ball,d=Math.min(2,devicePixelRatio||1),fit=Math.min(w/WW,h/HH),s=S.two?fit:Math.max(fit,.62*d);
    c.fillStyle='#1c1330';c.fillRect(0,0,w,h);
    const cam=(p,v,m)=>v/s>=m?(m-v/s)/2:clamp(p-v/s/2,0,m-v/s);
    c.save();c.scale(s,s);const me=S.U[R.me()*5+S.act[R.me()]],fol=(p,q,v)=>S.two?q:p+clamp(q-p,-Math.max(0,v/s/2-70),Math.max(0,v/s/2-70)); // la caméra garde toujours ton joueur à l'écran
    const cx=cam(fol(me.x,b.x,w),w,WW),cy=cam(fol(me.y,b.y,h),h,HH);c.translate(-cx,-cy);c.drawImage(pitch,0,0);
    const D=S.U.map(u=>[u.y,()=>{
      c.fillStyle='#0004';c.beginPath();c.ellipse(u.x,u.y+1,18,6,0,0,7);c.fill();
      const hum=this.human(u);if(hum){c.strokeStyle='#ffd21f';c.lineWidth=5;c.beginPath();c.ellipse(u.x,u.y+1,24,10,0,0,7);c.stroke()}
      c.save();c.translate(u.x,u.y);if(u.dash>0)c.rotate(u.fx*.6);
      R.char(c,u.t,u.i,0,2,62,u.walk,u.fx<0===!!u.t?1:-1);c.restore();
      if(u.gk){c.fillStyle='#ffd21f';for(const k of[-1,1]){c.beginPath();c.arc(u.x+k*19,u.y-17,7,0,7);c.fill()}}
      if(hum)R.text(c,R.nm(u.t,u.i),u.x,u.y-68,17);
    }]);
    D.push([b.y+(b.own?.fy<-.4?-6:4),()=>{
      c.fillStyle='#0004';c.beginPath();c.ellipse(b.x,b.y+4,10,4,0,0,7);c.fill();
      c.save();c.translate(b.x,b.y-5);c.rotate(b.spin);const sk=R.BALL[(R.bank.looks.jeu||{}).ballon];if(sk){c.fillStyle=sk.c;c.beginPath();c.arc(0,0,10,0,7);c.fill();for(const q of sk.p){c.fillStyle=q[1];c.fill(q[2]||=new Path2D(q[0]))}c.strokeStyle='#1c1330';c.lineWidth=2;c.beginPath();c.arc(0,0,10,0,7);c.stroke();c.restore();return}
      c.fillStyle='#fff';c.strokeStyle='#1c1330';c.lineWidth=2.5;c.beginPath();c.arc(0,0,10,0,7);c.fill();c.stroke();c.fillStyle='#1c1330';c.beginPath();c.arc(0,0,3.4,0,7);c.fill();for(let k=0;k<5;k++){const a=k*Math.PI*.4;c.beginPath();c.arc(Math.cos(a)*8,Math.sin(a)*8,1.9,0,7);c.fill()}c.restore();
    }]);
    D.sort((p,q)=>p[0]-q[0]).forEach(x=>x[1]());
    if(b.x<cx||b.x>cx+w/s||b.y<cy||b.y>cy+h/s){const a=Math.atan2(b.y-me.y,b.x-me.x);c.save();c.translate(me.x+Math.cos(a)*52,me.y-26+Math.sin(a)*52);c.rotate(a);c.fillStyle='#ffd21f';c.strokeStyle='#1c1330';c.lineWidth=3;c.beginPath();c.moveTo(14,0);c.lineTo(-8,-11);c.lineTo(-8,11);c.closePath();c.fill();c.stroke();c.restore()}
    for(const p of S.C)if(p.s)R.text(c,p.s,p.x,p.y,24,'#ffd21f');else{c.fillStyle=p.c;c.fillRect(p.x,p.y,9,13)}
    c.restore();
    const z=Math.min(d,w/340),W=w/z,m=Math.ceil(S.time),T=S.gold?'But en or':`${m/60|0}:${String(m%60).padStart(2,'0')}`;
    c.save();c.scale(z,z);c.fillStyle='#1c1330e6';c.beginPath();c.roundRect(W/2-62,8,124,38,12);c.fill();R.text(c,T,W/2,35,S.gold?20:25,S.gold||m<=10?'#ffd21f':'#fff',null);
    if(S.msg){R.text(c,S.msg[0],W/2,h/z*.42,Math.min(86,W/6),'#ffd21f');R.text(c,S.msg[1],W/2,h/z*.42+Math.min(52,W/9),Math.min(32,W/14));if(S.msg[2])R.text(c,S.msg[2],W/2,h/z*.42+Math.min(100,W/5),Math.min(36,W/12),'#ffd21f')}
    else if(S.wait>0)R.text(c,'Prêts ?',W/2,h/z*.4,Math.min(60,W/8));
    c.restore();
  }
};
}
