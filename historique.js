// L'historique : les 100 dernières parties, et les totaux par jeu. Enregistré dans ce navigateur (rvb_hist)
{
const $=i=>document.getElementById(i),R=window.RVB,KEEP=100;
const GAMES={quiz:['Quiz','#7a2fd0'],foot:['Foot','#1f7a34'],karts:['Karts','#b3470f'],plateforme:['Plateforme','#1b6fa8'],guerre:['Guerre','#b01822'],ile:['Battle Royale','#1c1330'],cup:['Compétition','#8a5a00']};
const plain=h=>new DOMParser().parseFromString(h||'','text/html').body.textContent.trim();
let H={L:[],T:{}},f='',ask=false,from=0;
try{const s=JSON.parse(localStorage.getItem('rvb_hist'));if(Array.isArray(s?.L)&&s.T)H=s}catch(e){}
const save=()=>{try{localStorage.setItem('rvb_hist',JSON.stringify(H))}catch(e){}};
R.histStart=()=>{from=R.bank.coins};
// w : 1 gagné, 0 perdu, 2 partie entre amis · c : pièces gagnées pendant la partie
R.log=(g,{w,t,x,c,cup})=>{
  if(!GAMES[g])return;c=c??Math.max(0,R.bank.coins-from);
  H.L.unshift({g,d:Date.now(),w,t:plain(t),x:plain(x),c,cup:cup?1:0});H.L.length=Math.min(H.L.length,KEEP);
  const T=H.T[g]||=[0,0,0];T[0]++;if(w===1)T[1]++;T[2]+=c;save();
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
  else if(b.id==='hclr'){if(ask){H={L:[],T:{}};save()}ask=!ask;R.showHist();$('hclr')?.focus()}
  else if(b.id==='hish')R.home()});
$('bhist').onclick=()=>{f='';ask=false;R.go('histo')};
}
