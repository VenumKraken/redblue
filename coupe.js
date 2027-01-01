// La Compétition : deux tournois à 8 joueurs, les échecs et Turbo Foot (mode « foot »). Quart de finale, demi-finale, finale (ou match pour la 3e place).
// Les échecs se jouent seulement ici. Les règles, le robot et les pièces sont dans echecs.js
{
const $=i=>document.getElementById(i),R=window.RVB,{Partie,reflechis,piece,PTS}=R.echecs;
const PRIZE={facile:[3000,2000,1000],normal:[4500,3000,1500],difficile:[6000,4000,2000]},LVL={facile:'Facile',normal:'Normal',difficile:'Difficile'},PLACE=['1er','2e','3e'];
// force du robot à chaque tour ; aide = [conseils, coups à annuler] par match
const FORCE={facile:[{d:1,b:260,r:.3},{d:1,b:140,r:.12},{d:1,b:80,r:.05}],normal:[{d:1,b:80,r:.05},{d:2,b:90},{d:2,b:40}],difficile:[{d:2,b:40},{d:3,b:25},{d:4,b:5,ms:900}]},AIDE={facile:[3,3],normal:[1,1],difficile:[0,0]};
const NOM=['','Le pion','Le cavalier','Le fou','La tour','La dame','Le roi'],EXPL=['','avance tout droit, et prend en diagonale','saute en L, même par-dessus les autres','va en diagonale, aussi loin qu\'il veut','va tout droit : devant, derrière, à gauche, à droite','va partout, tout droit et en diagonale : c\'est la plus forte','avance d\'une seule case. Protège-le bien !'];
const CLE={echecs:'rvb_cup',foot:'rvb_cupf'},lit=k=>{try{const c=JSON.parse(localStorage.getItem(CLE[k])||'null');return c?.v===7?c:null}catch(e){return null}};
let mode='echecs',C=lit(mode);const foot=()=>mode==='foot';
const save=()=>{try{C?localStorage.setItem(CLE[mode],JSON.stringify(C)):localStorage.removeItem(CLE[mode])}catch(e){}};
function choisis(k){if(mode===k)return;if(C?.encore){delete C.encore;save()}jeton++;pense=false;sur=false;res='';P=null;mode=k;C=lit(k);vuTab=true}
// Turbo Foot : la taille des équipes, choisie avant le tournoi ou avant chaque match
let NB='2';try{NB=localStorage.getItem('rvb_cupn')||NB}catch(e){}if(!/^[1-5]$/.test(NB))NB='2';
const choixN=()=>`<label>Équipes<select id="cupn">${[1,2,3,4,5].map(n=>`<option value="${n}"${NB==n?' selected':''}>${n} contre ${n}</option>`).join('')}</select></label>`;
// niveau des robots du foot à chaque tour
const NIVF={facile:['facile','facile','normal'],normal:['facile','normal','difficile'],difficile:['normal','difficile','difficile']};
// « me » = toi, « rv » = le numéro 1 d'en face : le tableau reste juste même si tu changes de clan
const who=k=>k==='me'?[R.me(),0]:k==='rv'?[1-R.me(),0]:[+k[0],+k[1]],face=k=>R.sprite(...who(k),1),nm=k=>R.esc(R.nm(...who(k))),toi=k=>nm(k)+(k==='me'?' (toi)':'');
const cups=()=>R.bank.cups||=[0,0,0];
const medal=(n,s)=>{const[a,b,c]=[['#ffd21f','#c98a00','#fff3b0'],['#d5dbe8','#8b96ad','#ffffff'],['#e59a5a','#9c5a26','#ffd9b8']][n];return`<svg viewBox="0 0 60 64" width="${s}" aria-hidden="true"><path d="M13 14Q1 12 3 24Q5 34 18 34M47 14Q59 12 57 24Q55 34 42 34" fill="none" stroke="${b}" stroke-width="5"/><path d="M12 6H48V22Q48 42 30 44Q12 42 12 22Z" fill="${a}"/><path d="M38 6H48V22Q48 42 30 44Q42 34 38 6Z" fill="${b}"/><path d="M18 10V22Q18 30 22 34" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M26 43H34V52H26ZM17 52H43V60H17Z" fill="${b}"/></svg>`};
const hasard=(a,b)=>Math.random()<.5?[a,b]:[b,a]; // match entre deux robots : [gagnant, perdant]
const rival=()=>C.round===0?C.S[1]:C.round===1?C.W1[1]:C.petite?C.L2:C.W2[1];
const tour=()=>['Quart de finale','Demi-finale',C.petite?'Match pour la 3e place':'Finale'][C.round];
// ---------- le match en cours ----------
let P=null,sel=-1,leg=[],promo=null,tip=null,jeton=0,res='',pense=false,sur=false,info='',anime=false,vuTab=false;
const OR=10; // 1 point = 10 pièces
// les points de toutes les pièces que j'ai prises ; ils sont payés à la fin du match, gagné ou perdu
const butin=()=>P.U.reduce((a,u,i)=>a+(i%2===vue&&u[1]?PTS[Math.abs(u[1])]:0),0),paye=()=>{const p=butin();if(!p)return'';R.bank.coins+=p*OR;R.saveBank();return`<p class="cupline"><b>+${p*OR} pièces</b> grâce à ${p} point${p>1?'s':''} !</p>`};
const camp=()=>C.g.first?1:0; // mon camp dans le moteur : 0 commence
function ouvre(){ // retrouve la partie à partir de la liste des coups
  P=new Partie();for(const x of C.g.L)P.joue(x);sel=-1;promo=tip=null;info='';sur=false;anime=false}
function nouveau(first){const[a,b]=AIDE[C.level];C.g={first,L:[],tip:a+(R.espGrade?.()||0),undo:b};save();ouvre();R.histStart()}
function apres(){C.g.L=P.L;save();sel=-1;leg=[];promo=tip=null;info='';anime=true;const f=P.fin();if(f){fini(f);return}
  R.tone(P.echec()?[[880,0,.08],[660,.1,.15]]:[[P.L.at(-1)?360:300,0,.05]],'triangle');plateau();if(P.t!==camp())robot()}
function robot(){
  const j=++jeton;pense=true;plateau();
  setTimeout(()=>{if(j!==jeton||$('cup').hidden||!C?.g)return;const m=reflechis(P,FORCE[C.level][C.round]);pense=false;P.joue(m);apres()},650+Math.random()*500);
}
function fini(f){ // f : mat, pat, rep, 50, peu ou abandon
  const m=vue=camp(),r=rival(),pts=P.points(),or=paye();let win,t,x;const c=Math.ceil(P.L.length/2),nc=c+(c>1?' coups':' coup');
  if(f==='mat'){win=P.t!==m;t=win?'Échec et mat ! Tu gagnes !':'Échec et mat !';x=win?`Tu bats ${nm(r)} en ${nc}.`:`${nm(r)} gagne en ${nc}.`}
  else if(f==='abandon'){win=false;t='Match abandonné';x=`${nm(r)} gagne.`}
  else{const q={pat:'Pat : plus aucun coup possible',rep:'Trois fois la même position','50':'50 coups sans rien prendre',peu:'Plus assez de pièces pour gagner'}[f],a=pts[m],b=pts[1-m];
    if(a===b){const n=1-C.g.first;nouveau(n);res=`<h2>Égalité !</h2><p>${q}, et vous avez autant de points. On rejoue !</p>${or}<button class="go" data-cup="suite">Rejouer</button>`;C.encore=1;P=null;R.tone([[400,0,.2],[400,.25,.2]],'triangle');dessine();return}
    win=a>b;t=win?'Tu gagnes aux points !':'Perdu aux points';x=`${q}. Tes pièces valent ${a} points, celles de ${nm(r)} ${b}.`}
  const gain=win?R.award():'',o=tour();R.log('echecs',{w:win?1:0,t,x:`${o}. ${x}`,cup:1});const ps=R.passStars(win?2:1);
  avance(win,r);
  const go=C.done?'Voir le podium':win?`${tour()} !`:'Jouer pour la 3e place';
  res=`<h2>${t}</h2><p>${x}</p>${or}${gain}${ps}<button class="go" data-cup="suite">${go}</button>`;
  R.tone(win?[[523,0,.2],[659,.18,.2],[784,.36,.5]]:[[300,0,.2],[220,.2,.4]],'triangle');anime=true;dessine();
}
function avance(win,r){ // la suite du tableau
  if(C.round===0){C.W1=[win?'me':r,hasard(C.S[2],C.S[3])[0],hasard(C.S[4],C.S[5])[0],hasard(C.S[6],C.S[7])[0]];if(win)C.round=1;else{const[a,b]=hasard(C.W1[0],C.W1[1]),[c,d]=hasard(C.W1[2],C.W1[3]);C.W2=[a,c];const[p,q]=hasard(a,c);C.pod=[p,q,hasard(b,d)[0]];place(4)}}
  else if(C.round===1){const[c,d]=hasard(C.W1[2],C.W1[3]);C.W2=[win?'me':r,c];C.L2=d;C.L1=win?r:'me';C.petite=!win;C.round=2}
  else if(C.petite){const[p,q]=hasard(...C.W2);C.pod=[p,q,win?'me':r];place(win?2:3)}
  else{C.pod=win?['me',r]:[r,'me'];C.pod.push(hasard(C.L1,C.L2)[0]);place(win?0:1)}
  C.g=null;save();
}
function place(n){C.done=true;C.place=n;const v=C.won=PRIZE[C.level][n]||0;if(n<3){R.bank.coins+=v;cups()[n]++;R.saveBank()}
  R.log('cup',{w:n?0:1,t:n===4?'Éliminé en quart de finale':n?`Tu finis ${n+1}e sur 8`:foot()?'Champion de Turbo Foot !':'Champion d\'échecs !',x:`Tournoi ${foot()?'de Turbo Foot':"d'échecs"}, difficulté ${C.level}.`,c:v})}
// ---------- dessin ----------
let vue=0; // le camp en bas, gardé pour l'écran de fin
const perdues=t=>{const n=[0,8,2,2,2,1,0],g=t?-1:1;for(const p of P.b)if(p*g>0)n[p*g]--;return[5,4,3,2,1].flatMap(p=>Array(Math.max(0,n[p])).fill(p))};
function dessine(){ // l'échiquier et le panneau de droite
  const el=$('cupb');if(res&&!P){el.innerHTML=`<div class="efin">${res}</div>`;return}
  if(C.g)vue=camp();const m=vue,moi=R.me(),col=t=>t===m?moi:1-moi,L=P.L.at(-1),ec=P.echec()?P.k[P.t]:-1,jeu=!res&&!pense&&P.t===m;let h='';
  for(let i=0;i<64;i++){
    const r=m?i>>3:7-(i>>3),c=m?7-(i&7):i&7,s=r*16+c,p=P.b[s],t=p<0?1:0,q=Math.abs(p),mv=leg.find(x=>x[1]===s),der=L&&(L[0]===s||L[1]===s),ti=tip&&(tip[0]===s||tip[1]===s);
    let an='';if(anime&&L&&L[1]===s){const dx=(L[0]&7)-(s&7),dy=(s>>4)-(L[0]>>4),g=m?-1:1;an=` style="--x:${dx*g};--y:${dy*g}"`}
    const nom=(p?`${NOM[q].replace(/^L[ea] /,'')} ${t===m?'à toi':'adverse'}`:'case vide')+(mv?', tu peux y aller':'');
    h+=`<button data-sq="${s}" class="${(r+c)%2?'cl':'fo'}${der?' der':''}${s===sel?' sel':''}${mv?p||mv[3]===1?' pri':' pos':''}${s===ec?' ech':''}${ti?' tip':''}" aria-label="${'abcdefgh'[c]}${r+1}, ${nom}">${(i&7)===0?`<i>${r+1}</i>`:''}${i>55?`<em>${'abcdefgh'[c]}</em>`:''}${p?`<span${an}>${piece(q,col(t))}</span>`:''}</button>`}
  const r=res?C.adv:rival(),pts=P.points(),dif=pts[m]-pts[1-m],bar=(k,t,plus)=>`<div class="ejo${!res&&P.t===t?' tr':''}">${face(k)}<b>${toi(k)}</b><span class="epr">${perdues(1-t).map(p=>piece(p,col(1-t))).join('')}${plus>0?`<small>+${plus}</small>`:''}</span></div>`;
  const etat=res?'':promo?'Ton pion arrive au bout ! Il devient :':pense?`${nm(r)} réfléchit…`:info||(ec>=0?'Échec ! Protège ton roi.':sel>=0?`<b>${NOM[Math.abs(P.b[sel])]}</b> ${EXPL[Math.abs(P.b[sel])]}.`:'À toi de jouer ! Touche une de tes pièces.');
  el.innerHTML=`<div class="ech"><div class="ebo">${bar(r,1-m,-dif)}<div class="epl${jeu?'':' off'}" role="group" aria-label="Échiquier">${h}</div>${bar('me',m,dif)}</div>
    <div class="epa">${res?`<div class="efin">${res}</div>`:`<h2>${tour()}</h2><p class="eor"><i class="coin"></i><b>${butin()*OR}</b> à gagner (${butin()} point${butin()>1?'s':''})</p><p class="eet" aria-live="polite">${etat}</p>${promo?`<div class="epo">${[5,4,3,2].map(p=>`<button data-pr="${p}">${piece(p,moi)}<b>${NOM[p].replace(/^L[ea] /,'')}</b></button>`).join('')}</div>`:''}
      <button class="alt" data-cup="tip" ${jeu&&C.g.tip>0?'':'disabled'}>Conseil (${C.g.tip})</button><button class="alt" data-cup="undo" ${jeu&&C.g.undo>0&&P.L.length>1?'':'disabled'}>Annuler mon coup (${C.g.undo})</button><button class="alt" data-cup="regles">Comment jouer</button><button class="alt" data-cup="tab">Voir le tableau</button><button class="alt" data-cup="drop">${sur?'Sûr ? Touche encore':'Abandonner le match'}</button>`}</div></div>`;
  anime=false;
}
const plateau=()=>{if(!$('cup').hidden&&(C?.g||res))dessine()};
function touche(s){
  if(res||pense||!P||P.t!==camp())return;
  const mv=leg.filter(m=>m[1]===s);
  if(mv.length>1){promo=mv;dessine();document.querySelector('[data-pr]')?.focus({preventScroll:true});return}
  if(mv.length){P.joue(mv[0]);apres();return}
  promo=null;const g=camp()?-1:1;info='';
  if(P.b[s]*g>0&&s!==sel){sel=s;const ok=P.legaux().filter(m=>m[0]===s);leg=ok;if(!ok.length)info=P.echec()?'Cette pièce ne peut pas protéger ton roi.':'Cette pièce ne peut pas bouger pour l\'instant.'}
  else{sel=-1;leg=[]}
  dessine();document.querySelector(`[data-sq="${s}"]`)?.focus({preventScroll:true});
}
const REGLES=[['Le but',['Attrape le <b>roi</b> adverse ! Quand il est attaqué, c\'est <b>échec</b>. S\'il ne peut plus s\'échapper, c\'est <b>échec et mat</b> : tu gagnes.','Touche une de tes pièces : les cases où elle peut aller s\'allument. Touche une case pour y aller.','Pour prendre une pièce adverse, va sur sa case.']],
  ['Les pièces',[1,2,3,4,5,6].map(p=>`<b>${NOM[p]}</b> ${EXPL[p]}.${PTS[p]?` Il vaut ${PTS[p]} point${PTS[p]>1?'s':''}.`.replace('Il',p===4||p===5?'Elle':'Il'):''}`)],
  ['Les coups spéciaux',['Au début, un pion peut avancer de <b>2 cases</b>.','Un pion qui arrive <b>au bout</b> devient une dame, une tour, un fou ou un cavalier.','Le <b>roque</b> : si le roi et la tour n\'ont pas bougé et qu\'il n\'y a rien entre eux, avance le roi de 2 cases. La tour saute à côté de lui.','La <b>prise en passant</b> : si un pion adverse avance de 2 cases juste à côté du tien, tu peux le prendre en diagonale, tout de suite.']],
  ['Les pièces d\'or',['Chaque pièce que tu prends te donne des points, et <b>1 point = 10 pièces</b> !','Pion : <b>10</b>. Cavalier et fou : <b>30</b>. Tour : <b>50</b>. Dame : <b>90</b>.','Tu les reçois à la fin du match, même si tu perds.']],
  ['Le tournoi',['<b>8 joueurs</b> : quart de finale, demi-finale, finale. Si tu perds en demi-finale, tu joues pour la 3e place.','Match nul : celui dont les pièces valent le plus de points gagne. En cas d\'égalité, on rejoue.','<b>Conseil</b> : le jeu te montre un bon coup. Ton <b>esprit</b> te donne 1, 2 ou 3 conseils de plus à chaque match.','Tu peux quitter et revenir : ton match est gardé.']]];
const cup=R.cup={
  live:false,
  result(S){ // fin d'un match de Turbo Foot du tournoi
    choisis('foot');if(!C||C.done)return'';const r=rival(),m=R.me();avance(S.score[m]>S.score[1-m],r);
    return`<p class="cupline">${C.done?C.place===4?'Éliminé en quart de finale.':`<b>Tu finis ${PLACE[C.place]||'4e'} du tournoi${C.won?` : +${C.won} pièces`:''} !</b>`:C.petite?'Il te reste le match pour la 3e place !':`<b>Qualifié ! Prochain match : ${tour().toLowerCase()}.</b>`}</p>`},
  show(){
    jeton++;pense=false;sur=false;
    $('cupt').innerHTML=[0,1,2].map(n=>`<span>${medal(n,30)}${cups()[n]}</span>`).join('');
    if(res&&C&&!foot()){dessine();return}res='';
    if(!foot()&&C?.g&&!vuTab){if(!P||P.L!==C.g.L)ouvre();C.adv=rival();dessine();if(P.t!==camp())robot();return}
    tableau();
  }
};
function tableau(){
  const el=$('cupb'),onglets=`<div class="ctab" role="group" aria-label="Choisir le tournoi">${[['echecs','Échecs'],['foot','Turbo Foot']].map(([k,n])=>`<button data-tour="${k}" aria-pressed="${k===mode}">${n}</button>`).join('')}</div>`;
  if(!C&&foot()){el.innerHTML=onglets+`<div class="cupin"><div><h2>Le tournoi de Turbo Foot</h2><p>Le foot en voiture : roule, saute et vole avec le turbo pour envoyer le ballon géant dans le but !</p><div class="eap">${[0,1,2,3,4].map(i=>`<span>${R.sprite(R.me(),i,1)}</span>`).join('')}</div><ul><li><b>8 équipes</b>, chacune avec son capitaine. Tu conduis la tienne : gagne <b>3 matchs</b> pour soulever la coupe !</li><li><b>Quart de finale</b>, <b>demi-finale</b>, <b>finale</b> : des matchs de 2 minutes, de plus en plus durs.</li><li>Choisis la <b>taille des équipes</b> : de 1 contre 1 à 5 contre 5. Tu peux changer avant chaque match.</li><li>Chaque but de ton équipe rapporte <b>50 pièces</b>, en plus du prix.</li><li>Égalité ? C'est le <b>but en or</b>.</li></ul><div class="cte"><button class="go" data-cup="libre">S'entraîner (jeu libre)</button><button class="alt" data-cup="regles">Comment jouer</button></div></div>
    <div class="go2">${choixN()}<label>Difficulté<select id="cuplv">${Object.entries(LVL).map(([v,n])=>`<option value="${v}">${n}</option>`).join('')}</select></label><div id="cuppz"></div><button class="go" data-cup="new">Commencer</button></div></div>`}
  else if(!C)el.innerHTML=onglets+`<div class="cupin"><div><h2>Le tournoi d'échecs</h2><div class="eap">${[1,2,3,6,5,4].map((p,i)=>`<span>${piece(p,i%2?1-R.me():R.me())}</span>`).join('')}</div><ul><li><b>8 joueurs</b>, rouges contre bleus. Gagne <b>3 matchs</b> pour devenir champion !</li><li><b>Quart de finale</b>, <b>demi-finale</b>, <b>finale</b> : les robots sont de plus en plus forts.</li><li>Chaque pièce que tu prends te rapporte de l'or : <b>1 point = 10 pièces</b>.</li><li>Tu ne sais pas jouer ? Le jeu te montre <b>où chaque pièce peut aller</b>.</li><li>Ton <b>esprit</b> te donne des conseils en plus.</li></ul><button class="alt" data-cup="regles">Comment jouer aux échecs</button></div>
    <div class="go2"><label>Difficulté<select id="cuplv">${Object.entries(LVL).map(([v,n])=>`<option value="${v}">${n}</option>`).join('')}</select></label><div id="cuppz"></div><button class="go" data-cup="new">Commencer</button></div></div>`;
  if(!C){let lv='facile';try{lv=localStorage.getItem('rvb_cuplv')||lv}catch(e){}if(!LVL[lv])lv='facile';$('cuplv').value=lv;prizes();return}
  const li=(k,out)=>k?`<div class="${k==='me'?'moi':''}${out?' out':''}">${face(k)}<b>${toi(k)}</b></div>`:'<div class="vid"><b>?</b></div>',duo=(a,b,w)=>`<li>${li(a,w&&w!==a)}${li(b,w&&w!==b)}</li>`,S=C.S,A=C.W1||[],B=C.W2||[],ch=C.pod?.[0];
  const arbre=`<div class="arb"><section><h3>Quarts</h3><ol>${[0,1,2,3].map(i=>duo(S[2*i],S[2*i+1],A[i])).join('')}</ol></section><section><h3>Demi-finales</h3><ol>${[0,1].map(i=>duo(A[2*i],A[2*i+1],B[i])).join('')}</ol></section><section><h3>Finale</h3><ol>${duo(B[0],B[1],ch)}</ol>${C.petite?`<h3>3e place</h3><ol>${duo('me',C.L2,C.pod?.[2])}</ol>`:''}</section></div>`;
  if(C.done){const n=C.place;el.innerHTML=onglets+`<div class="pod">${[1,0,2].map(q=>`<div class="p${q}">${face(C.pod[q])}<b>${nm(C.pod[q])}</b><div>${medal(q,54)}<span>${PLACE[q]}</span></div></div>`).join('')}</div>
    <h2 class="ver">${n<3?`${n?'Bravo !':foot()?'Champion de Turbo Foot !':'Champion d\'échecs !'} Tu finis ${PLACE[n]} et tu gagnes ${C.won} pièces`:n===3?'Tu finis 4e, si près du podium ! Retente ta chance !':'Éliminé en quart de finale. Retente ta chance !'}</h2><div class="btns"><button class="go" data-cup="again">Nouveau tournoi</button></div>`+arbre;return}
  const r=rival();el.innerHTML=onglets+`<div class="cupin">${arbre}<div class="go2"><h2>${tour()}</h2><div class="evs">${face('me')}<b>contre</b>${face(r)}</div><p>${foot()?'L\'équipe de':'Ton adversaire :'} <b>${nm(r)}</b>. Difficulté : ${LVL[C.level]}.</p><p>Prix du podium : ${PRIZE[C.level].join(', ')} pièces.</p>${foot()?choixN():''}<button class="go" data-cup="play">${C.g?'Reprendre le match':'Jouer le match'}</button>${foot()?'<button class="alt" data-cup="libre">S\'entraîner (jeu libre)</button>':''}<button class="alt" data-cup="quit">${sur?'Sûr ? Touche encore':'Abandonner le tournoi'}</button></div></div>`;
}
const prizes=()=>{const v=$('cuplv').value;$('cuppz').innerHTML=PRIZE[v].map((p,n)=>`<p>${medal(n,34)}<span>${PLACE[n]}</span><b><i class="coin"></i>${p}</b></p>`).join('');try{localStorage.setItem('rvb_cuplv',v)}catch(e){}};
$('cup').addEventListener('change',e=>{if(e.target.id==='cuplv')prizes();if(e.target.id==='cupn'){NB=e.target.value;try{localStorage.setItem('rvb_cupn',NB)}catch(x){}}});
$('cup').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.sq){touche(+b.dataset.sq);return}
  if(b.dataset.pr){const m=promo?.find(m=>m[2]===+b.dataset.pr);if(m){P.joue(m);apres()}return}
  if(b.dataset.tour){choisis(b.dataset.tour);cup.show();document.querySelector(`[data-tour=${mode}]`)?.focus({preventScroll:true});return}
  const d=b.dataset.cup;if(!d)return;const s=sur;sur=false;
  if(d==='regles')foot()?R.how(R.games.turbo.short,R.games.turbo.help):R.how('les échecs',REGLES);
  else if(d==='new'){ // mon clan contre l'autre : 4 joueurs de chaque côté
    const o=1-R.me(),mel=a=>a.map(x=>[Math.random(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]),A=mel([1,2,3,4].map(i=>R.me()+''+i)).slice(0,3),B=mel(['rv',...[1,2,3,4].map(i=>o+''+i)]).slice(0,4);
    C={v:7,level:$('cuplv').value,round:0,S:['me',B[0],A[0],B[1],A[1],B[2],A[2],B[3]]};save();vuTab=true;cup.show();scrollTo(0,0)}
  else if(d==='play'&&foot()){R.go('turbo',null,{players:'1',level:NIVF[C.level][C.round],time:'2',n:NB});cup.live=true}
  else if(d==='libre')R.go('turbo',null,{players:'libre'});
  else if(d==='play'){vuTab=false;if(!C.g)nouveau(C.round===1?1:0);cup.show();scrollTo(0,0)}
  else if(d==='tab'){vuTab=true;cup.show()}
  else if(d==='suite'){res='';if(C.encore){delete C.encore;vuTab=false}else{vuTab=true;P=null}save();cup.show();scrollTo(0,0)}
  else if(d==='again'){C=null;P=null;save();cup.show()}
  else if(d==='quit'){if(s){C=null;P=null;save()}else sur=true;tableau()}
  else if(d==='drop'){if(s){jeton++;pense=false;fini('abandon')}else{sur=true;dessine()}}
  else if(d==='tip'&&P&&!pense&&C.g.tip>0){tip=reflechis(P,{d:3,ms:500});C.g.tip--;save();sel=tip[0];leg=P.legaux().filter(m=>m[0]===sel);info=`Conseil : ${NOM[Math.abs(P.b[sel])].toLowerCase()} peut aller sur la case verte.`;R.tone([[880,0,.08],[1175,.08,.12]],'triangle');dessine()}
  else if(d==='undo'&&P&&!pense&&C.g.undo>0&&P.L.length>1){P.annule();P.annule();C.g.L=P.L;C.g.undo--;save();sel=-1;leg=[];tip=promo=null;info='Coup annulé. À toi de rejouer !';dessine()}
});
R.coupe={get P(){return P},get C(){return C},fini,camp,choisis}; // pour les tests
$('bcup').onclick=()=>{choisis('echecs');vuTab=!C?.g;R.go('cup')};$('bcupf').onclick=()=>{choisis('foot');R.go('cup')};$('cuph').onclick=()=>R.home();
$('bcupi').innerHTML=$('bcupfi').innerHTML=medal(0,58);
}
