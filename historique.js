// L'historique : les 100 dernières parties, et les totaux par jeu. Enregistré dans ce navigateur (rvb_hist)
{
const $=i=>document.getElementById(i),R=window.RVB,KEEP=100;
const GAMES={quiz:['Quiz','#7a2fd0'],foot:['Foot','#1f7a34'],turbo:['Turbo Foot','#0f7d86'],karts:['Karts','#b3470f'],plateforme:['Plateforme','#1b6fa8'],guerre:['Guerre','#b01822'],ile:['Battle Royale','#1c1330'],echecs:['Échecs','#0b6b5c'],cup:['Compétition','#8a5a00']};
const plain=h=>new DOMParser().parseFromString(h||'','text/html').body.textContent.trim();
let H={L:[],T:{}},f='',ask=false,from=0;
try{const s=JSON.parse(localStorage.getItem('rvb_hist'));if(Array.isArray(s?.L)&&s.T)H=s}catch(e){}
// pour les classements : G = [parties, victoires] depuis toujours, J = [dernier jour joué, nombre de jours joués]. Effacer l'historique n'y touche pas.
const jourDe=d=>{const a=new Date(d);return Math.round(Date.UTC(a.getFullYear(),a.getMonth(),a.getDate())/864e5)};
if(!H.G){H.G=[0,0];for(const[g,v]of Object.entries(H.T))if(g!=='cup'){H.G[0]+=v[0];H.G[1]+=v[1]}}
if(!H.J){const j=new Set(H.L.map(p=>jourDe(p.d)));H.J=[H.L[0]?jourDe(H.L[0].d):0,j.size]}
const save=()=>{try{localStorage.setItem('rvb_hist',JSON.stringify(H))}catch(e){}};
R.histStart=()=>{from=R.bank.coins};
// w : 1 gagné, 0 perdu, 2 partie entre amis · c : pièces gagnées pendant la partie
R.log=(g,{w,t,x,c,cup})=>{
  if(!GAMES[g])return;c=c??Math.max(0,R.bank.coins-from);
  H.L.unshift({g,d:Date.now(),w,t:plain(t),x:plain(x),c,cup:cup?1:0});H.L.length=Math.min(H.L.length,KEEP);
  const T=H.T[g]||=[0,0,0];T[0]++;if(w===1)T[1]++;T[2]+=c;if(g!=='cup'){H.G[0]++;if(w===1)H.G[1]++}const j=jourDe(Date.now());if(H.J[0]!==j){H.J[0]=j;H.J[1]++}save();
};
const when=d=>{const a=new Date(d),n=new Date(),day=x=>new Date(x.getFullYear(),x.getMonth(),x.getDate()).getTime(),k=Math.round((day(n)-day(a))/864e5);
  return(k===0?'Aujourd\'hui':k===1?'Hier':a.toLocaleDateString('fr-FR',{day:'numeric',month:'long'}))+' à '+a.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})};
R.showHist=()=>{
  const e=R.esc,T=Object.entries(H.T).filter(([g])=>f?g===f:g!=='cup').reduce((a,[,v])=>a.map((n,i)=>n+v[i]),[0,0,0]),L=H.L.filter(p=>!f||p.g===f);
  // les prix de la Compétition comptent dans les pièces du total
  if(!f&&H.T.cup)T[2]+=H.T.cup[2];
  $('hisb').innerHTML=`<div class="hst"><div><b>${T[0]}</b>${f==='cup'?'compétition':'partie'}${T[0]>1?'s':''}</div><div><b>${T[1]}</b>gagnée${T[1]>1?'s':''}</div><div><b><i class="coin"></i>${T[2]}</b>pièce${T[2]>1?'s':''}</div></div>
    <div class="hsf" role="group" aria-label="Choisir un jeu">${[['','Tous les jeux'],...Object.entries(GAMES).map(([k,v])=>[k,v[0]])].map(([k,n])=>`<button data-hf="${k}" aria-pressed="${k===f}">${n}</button>`).join('')}</div>`
    +(L.length?`<ol class="hsl">${L.map(p=>`<li><span class="hsg" style="background:${GAMES[p.g][1]}">${GAMES[p.g][0]}</span><div><b>${e(p.t)}</b><p>${e(p.x)}</p><small>${when(p.d)}${p.cup?', pendant la Compétition':''}</small></div><span class="hsr r${p.w}">${p.g==='cup'?p.w===1?'Champion':p.c?'Podium':'Terminée':['Perdu','Gagné','Entre amis'][p.w]}</span><span class="hsc">${p.c?`<i class="coin"></i>+${p.c}`:''}</span></li>`).join('')}</ol>${f?'':`<div class="hse"><button class="alt" id="hclr">${ask?'Sûr ? Touche encore pour tout effacer':'Effacer l\'historique'}</button></div>`}`
      :`<p class="hs0">${H.L.length?'Pas encore de partie de ce jeu.':'Pas encore de partie. Joue, et chaque partie finie arrive ici !'}</p>`);
};
$('histo').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;
  if(b.dataset.hf!==undefined){f=b.dataset.hf;ask=false;R.showHist();document.querySelector(`[data-hf="${f}"]`).focus()}
  else if(b.id==='hclr'){if(ask){H={L:[],T:{},G:H.G,J:H.J};save()}ask=!ask;R.showHist();$('hclr')?.focus()}
  else if(b.id==='hish')R.home()});
// ---------- les classements : toi contre 19 robots ----------
// Un robot : [nom, skin, pièces, activité, talent, collection] (de 0 à 1). Ils avancent seulement les jours où le joueur joue.
const BOTS=[['Turbo','robot',.5,1,.55,.4],['Croquette','chat',.35,.8,.4,.6],['Kapow','ninja',.6,.7,.95,.5],['Bambou','panda',.2,.5,.3,.3],['Flamme','phenix',.9,.85,.8,.8],['Glagla','yeti',.45,.3,.6,.35],['Zorp','alien',.7,.6,.5,.95],['Coquillage','tortue',.8,.2,.45,.45],['Rugibus','lion',.4,.65,.75,.25],['Boulet','pirate',1,.4,.35,.55],
  ['Pépite','or',.95,.55,.65,.7],['Crocs','requin',.3,.9,.7,.2],['Bouh','fantome',.15,.45,.2,.5],['Cosmo','astronaute',.55,.75,.85,.65],['Banane','gorille',.25,.95,.25,.15],['Tentacule','poulpe',.65,.35,.9,.85],['Paillette','licorne',.75,.5,.5,1],['Grognon','zombie',.1,.15,.15,.1],['Capitaine','samourai',.85,.7,1,.75]];
const CL={
  pieces:['Pièces','Qui a le plus de pièces dans sa bourse ?',()=>R.bank.coins,(b,j)=>60+b[2]*(900+j*260),'<i class="coin"></i>'],
  actifs:['Plus actifs','Qui a fini le plus de parties ?',()=>H.G[0],(b,j)=>2+b[3]*(18+j*7),'parties'],
  victoires:['Victoires','Qui a gagné le plus de parties ?',()=>H.G[1],(b,j)=>(2+b[3]*(18+j*7))*(.25+b[4]*.5),'victoires'],
  skins:['Skins','Qui a la plus grande collection de skins ?',()=>new Set(R.bank.owned.filter(k=>R.ART.perso[k])).size,(b,j)=>Math.min(115,1+b[5]*(12+j*1.3)),'skins']
};
let cq='pieces';
const rang=q=>{const[,,moi,bot]=CL[q],L=BOTS.map((b,i)=>({n:b[0],s:b[1],v:Math.round(bot(b,H.J[1]+((i*7+H.J[1]*3)%5)/5))}));L.push({n:R.nm(R.me(),0),me:1,v:moi()});return L.sort((a,b)=>b.v-a.v||(b.me||0)-(a.me||0))};
R.showClas=()=>{
  const[,quoi,,,u]=CL[cq],L=rang(cq),k=L.findIndex(p=>p.me),un=v=>u[0]==='<'?u+v:`${v} ${v>1?u:u.replace(/s$/,'')}`,img=p=>p.me?R.sprite(R.me(),0,1):R.sprite(1-R.me(),0,1,{perso:p.s}),nom=p=>R.esc(p.n)+(p.me?' (toi)':''),place=q=>q?q+1+'e':'1er';
  $('clab').innerHTML=`<p class="clr"><b>Les autres joueurs sont des robots.</b> Ils jouent seulement les jours où tu joues.</p>
    <div class="hsf" role="group" aria-label="Choisir un classement">${Object.entries(CL).map(([q,c])=>`<button data-cq="${q}" aria-pressed="${q===cq}">${c[0]}</button>`).join('')}</div>
    <div class="clm"><b>${place(k)}</b><div><p>${quoi}</p><p>${k?`Encore <b>${un(L[k-1].v-L[k].v+(L[k-1].v===L[k].v?1:0))}</b> pour rattraper ${R.esc(L[k-1].n)}.`:'Tu es le premier. Bravo, champion !'}</p></div></div>
    <ol class="clp">${[1,0,2].map(q=>`<li class="p${q}${L[q].me?' moi':''}">${img(L[q])}<b>${nom(L[q])}</b><span>${un(L[q].v)}</span><em>${place(q)}</em></li>`).join('')}</ol>
    <ol class="cll" start="4">${L.slice(3).map((p,q)=>`<li${p.me?' class="moi"':''}><em>${place(q+3)}</em>${img(p)}<b>${nom(p)}</b><span>${un(p.v)}</span></li>`).join('')}</ol>`;
};
$('clas').addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;if(b.id==='clah')R.home();else if(b.dataset.cq){cq=b.dataset.cq;R.showClas();document.querySelector(`[data-cq="${cq}"]`).focus()}});
$('bclas').onclick=()=>R.go('clas');
$('bhist').onclick=()=>{f='';ask=false;R.go('histo')};
}
