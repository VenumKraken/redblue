// La Compétition : 6 manches, une par jeu, classement des 10 joueurs, podium et prix
{
const $=i=>document.getElementById(i),R=window.RVB;
const ROUNDS=[['quiz','Le grand quiz'],['foot','Jeu de foot'],['karts','Course de karts'],['plateforme','Jeu de plateforme'],['guerre','Jeu de guerre'],['ile','Battle Royale']];
const RACE=[15,12,10,8,7,6,5,4,3,2],BOT={facile:[2,9],normal:[4,11],difficile:[6,13]};
// points de chaque joueur pour une manche : give(t, i, points)
const SCORE={
  quiz(S,give){const w=S.score[0]>S.score[1]?0:1;for(const t of[0,1])for(let i=0;i<5;i++)give(t,i,2*S.pts[t][i]+(t===w?5:0))},
  foot(S,give){const w=S.score[0]>S.score[1]?0:1;for(const u of S.U)give(u.t,u.i,u.goals*5+(u.t===w?5:0))},
  karts(S,give){for(const u of S.U)give(u.t,u.i,RACE[u.pos-1])},
  // les robots ne jouent pas à la plateforme : leur score est tiré au hasard
  plateforme(S,give){const[a,b]=BOT[C.level];for(const t of[0,1])for(let i=0;i<5;i++)give(t,i,t===R.me()&&!i?Math.round(S.pl[0].stars/2)+(S.over?.win?5:0):a+Math.floor(Math.random()*(b-a+1)))},
  guerre(S,give){const w=S.score[0]>S.score[1]?0:1;for(const u of S.U)give(u.t,u.i,u.hits+(u.t===w?5:0))},
  ile(S,give){for(const u of S.U)give(u.t,u.i,u.hits*3+(u.t===S.wt?5+(u.dead<=0?3:0):0))}
};
const SET={foot:l=>({players:'1',level:l,time:'2',post:'0'}),karts:l=>({players:'1',level:l,track:String(Math.floor(Math.random()*3))}),plateforme:l=>({players:'1',level:{facile:'0',normal:'1',difficile:'2'}[l]}),guerre:l=>({players:'1',level:l}),ile:l=>({m:'clan5',level:l})};
const PRIZE={facile:[3000,2000,1000],normal:[4500,3000,1500],difficile:[6000,4000,2000]},LVL={facile:'Facile',normal:'Normal',difficile:'Difficile'},PLACE=['1er','2e','3e'];
let C=null;try{C=JSON.parse(localStorage.getItem('rvb_cup')||'null');if(C?.v!==6)C=null}catch(e){}
const save=()=>{try{C?localStorage.setItem('rvb_cup',JSON.stringify(C)):localStorage.removeItem('rvb_cup')}catch(e){}};
// « me » = toi, « rv » = ton rival (le numéro 1 d'en face) : le classement reste juste même si tu changes de clan
const key=(t,i)=>i?t+''+i:t===R.me()?'me':'rv',who=k=>k==='me'?[R.me(),0]:k==='rv'?[1-R.me(),0]:[+k[0],+k[1]];
const KEYS=['me','rv',...[0,1].flatMap(t=>[1,2,3,4].map(i=>t+''+i))];
const rank=()=>KEYS.map(k=>({k,p:C.pts[k]||0,g:C.last?.[k]||0})).sort((a,b)=>b.p-a.p||(b.k==='me')-(a.k==='me'));
const cups=()=>R.bank.cups||=[0,0,0];
const medal=(n,s)=>{const[a,b,c]=[['#ffd21f','#c98a00','#fff3b0'],['#d5dbe8','#8b96ad','#ffffff'],['#e59a5a','#9c5a26','#ffd9b8']][n];return`<svg viewBox="0 0 60 64" width="${s}" aria-hidden="true"><path d="M13 14Q1 12 3 24Q5 34 18 34M47 14Q59 12 57 24Q55 34 42 34" fill="none" stroke="${b}" stroke-width="5"/><path d="M12 6H48V22Q48 42 30 44Q12 42 12 22Z" fill="${a}"/><path d="M38 6H48V22Q48 42 30 44Q42 34 38 6Z" fill="${b}"/><path d="M18 10V22Q18 30 22 34" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M26 43H34V52H26ZM17 52H43V60H17Z" fill="${b}"/></svg>`};

const cup=R.cup={
  live:false,
  play(){
    const[g]=ROUNDS[C.round];
    if(g==='quiz'){R.go('quiz');R.startQuiz({mode:'1',cat:'',cup:true,acc:{facile:.4,normal:.6,difficile:.8}[C.level]});return}
    R.go(g,null,SET[g](C.level));cup.live=true;
  },
  // appelé à la fin d'une manche ; rend le texte à afficher
  result(S){
    if(!C||C.done)return'';
    C.last={};SCORE[ROUNDS[C.round][0]](S,(t,i,p)=>{const k=key(t,i);C.last[k]=p;C.pts[k]=(C.pts[k]||0)+p});
    C.round++;const L=rank(),n=L.findIndex(x=>x.k==='me');
    if(C.round>=ROUNDS.length&&!C.done){C.done=true;C.place=n;const v=PRIZE[C.level][n]||0;C.won=v;if(n<3){R.bank.coins+=v;cups()[n]++;R.saveBank()}R.log('cup',{w:n?0:1,t:n?`Tu finis ${n+1}e sur 10`:'Champion ! Tu finis 1er',x:`${C.pts.me} points en ${ROUNDS.length} manches, difficulté ${C.level}.`,c:v})}
    save();return`<p class="cupline">Manche ${C.round} sur ${ROUNDS.length} : <b>+${C.last.me} points</b>. Tu es ${n?n+1+'e':'1er'} au classement.</p>`;
  },
  show(){
    const el=$('cupb'),tot=t=>KEYS.reduce((a,k)=>a+(who(k)[0]===t?C.pts[k]||0:0),0);
    $('cupt').innerHTML=[0,1,2].map(n=>`<span>${medal(n,30)}${cups()[n]}</span>`).join('');
    const steps=`<ol class="steps">${ROUNDS.map(([g,n],k)=>{const s=!C?'':k<C.round?'ok':k===C.round?'now':'';return`<li class="${s}"><b>${k+1}</b><span>${n}</span><small>${s==='ok'?'Terminé':s==='now'?'À jouer':'Bientôt'}</small></li>`}).join('')}</ol>`;
    if(!C){el.innerHTML=steps+`<div class="cupin"><div><h2>Comment gagner</h2><ul><li><b>6 manches</b>, une par jeu. Le Battle Royale est la finale !</li><li><b>Quiz</b> (premier à 10, chacun son tour) : 2 points par bonne réponse que <b>tu</b> donnes.</li><li><b>Foot</b> : 5 points par but que <b>tu</b> marques.</li><li><b>Karts</b> : 15 points pour le 1er, 12 pour le 2e, 10 pour le 3e… et 2 pour le dernier.</li><li><b>Plateforme</b> : 1 point pour 2 étoiles, et 5 points si tu finis le niveau. Les robots reçoivent un score au hasard.</li><li><b>Guerre</b> : 1 point par élimination.</li><li><b>Battle Royale</b> : 3 points par élimination, et 3 points si tu es en vie quand ton clan gagne.</li><li>Quiz, foot, guerre et Battle Royale : <b>5 points</b> pour chaque joueur du clan gagnant.</li></ul></div>
      <div class="go2"><label>Difficulté<select id="cuplv">${Object.entries(LVL).map(([v,n])=>`<option value="${v}">${n}</option>`).join('')}</select></label><div id="cuppz"></div><button class="go" data-cup="new">Commencer</button></div></div>`;
      let lv='facile';try{lv=localStorage.getItem('rvb_cuplv')||lv}catch(e){}if(!LVL[lv])lv='facile';$('cuplv').value=lv;prizes();return}
    const L=rank(),max=Math.max(1,L[0].p),face=k=>R.sprite(...who(k),1),nm=k=>R.esc(R.nm(...who(k)));
    const table=`<div class="tab"><div class="clans">${[0,1].map(t=>`<div class="t${t}"><span>${R.esc(R.TEAM[t])}</span><b>${tot(t)}</b></div>`).join('')}</div><ol class="lad">${L.map((x,n)=>`<li class="${x.k==='me'?'me':''}"><b>${n+1}</b>${face(x.k)}<span class="n">${nm(x.k)}${x.k==='me'?' (toi)':''}<i><i class="t${who(x.k)[0]}" style="width:${Math.max(2,x.p/max*100)}%"></i></i></span>${C.last?`<small>+${x.g}</small>`:''}<strong>${x.p}</strong></li>`).join('')}</ol></div>`;
    if(C.done){const n=C.place,O=[1,0,2];el.innerHTML=`<div class="pod">${O.map(q=>`<div class="p${q}">${face(L[q].k)}<b>${nm(L[q].k)}</b><div>${medal(q,54)}<span>${PLACE[q]}</span></div></div>`).join('')}</div>
      <h2 class="ver">${n<3?`${n?'Bravo !':'Champion !'} Tu finis ${PLACE[n]} et tu gagnes ${C.won} pièces`:`Tu finis ${n+1}e. Retente ta chance !`}</h2><div class="btns"><button class="go" data-cup="again">Nouvelle compétition</button></div>`+table;return}
    el.innerHTML=steps+`<div class="cupin">${table}<div class="go2"><h2>Manche ${C.round+1} : ${ROUNDS[C.round][1]}</h2><p>Difficulté : ${LVL[C.level]}. Prix du podium : ${PRIZE[C.level].join(', ')} pièces.</p><button class="go" data-cup="play">Jouer la manche ${C.round+1}</button><button class="alt" data-cup="drop">${cup.sure?'Sûr ? Touche encore':'Abandonner la compétition'}</button></div></div>`;
  }
};
const prizes=()=>{const v=$('cuplv').value;$('cuppz').innerHTML=PRIZE[v].map((p,n)=>`<p>${medal(n,34)}<span>${PLACE[n]}</span><b><i class="coin"></i>${p}</b></p>`).join('');try{localStorage.setItem('rvb_cuplv',v)}catch(e){}};
$('cup').addEventListener('change',e=>{if(e.target.id==='cuplv')prizes()});
$('cup').addEventListener('click',e=>{
  const d=e.target.closest('[data-cup]')?.dataset.cup;if(!d)return;const s=cup.sure;cup.sure=false;
  if(d==='new'){C={v:6,level:$('cuplv').value,round:0,pts:{}};save();cup.play()}
  else if(d==='play')cup.play();
  else if(d==='again'){C=null;save();cup.show()}
  else if(d==='drop'){if(s){C=null;save()}else cup.sure=true;cup.show()}
});
$('bcup').onclick=()=>R.go('cup');$('cuph').onclick=()=>R.home();
$('bcupi').innerHTML=medal(0,58);
}
