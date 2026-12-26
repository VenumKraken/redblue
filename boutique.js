// La boutique : pièces, objets achetés et tenue de chaque joueur
{
const $=i=>document.getElementById(i),R=window.RVB,B=R.bank;
// Pour ajouter un objet : dessine-le dans ART (index.html), puis ajoute sa ligne ici : [identifiant, nom, prix]
// 4e valeur (50, 100 ou 200) : personnage spécial de ce coffre ; acheté directement, il coûte le prix de DIRECT
const SHOP={
  passe:['Passe de combat',[]],
  semaine:['Skins de la semaine',[]],
  coffre:['Coffres et pack',[]],
  echange:['Doubles',[]],
  favori:['Favoris',[]],
  arme:['Armes',[['double','Double jet',30],['eventail','Éventail',35],['arroseur','Arroseur',40],['rebond','Lance-balles',45],['sniper','Sniper de peinture',60],['fusee','Fusée de peinture',80],
    ['sarbacane','Sarbacane',30],['bulles','Lance-bulles',35],['etoiles','Lance-étoiles',45],['confettis','Canon à confettis',45],['abeilles','Lance-abeilles',60],['trident','Triple trident',55],['flipper','Super flipper',60],['laser','Rayon arc-en-ciel',70],['souffle','Souffle de dragon',70],['pasteque','Lance-pastèque',80],['artifice','Feu d\'artifice',90],['tornado','Tornade magique',100],
    ['glacons','Lance-glaçons',0,'passe'],['guitare','Guitare électrique',0,'passe'],['pizza','Lance-pizza',0,'passe'],['royal','Canon royal',0,'passe'],['comete','Lance-comètes',0,'passe'],['foudre','Canon foudre',0,'passe']]],
  tenue:['Tenues',[]],
  perso:['Personnages',[['ninja','Ninja',10],['chat','Chat',10],['robot','Robot',15],['alien','Alien',15],['panda','Panda',20],['dragon','Dragon',30],
    ['grenouille','Grenouille',10],['pingouin','Pingouin',15],['lion','Lion',15],['pirate','Pirate',20],['zombie','Zombie',20],['licorne','Licorne',30],
    ['fantome','Fantôme',0,50],['requin','Requin',0,50],['momie','Momie',0,50],['astronaute','Astronaute',0,100],['or','Champion en or',0,100],['galaxie','Galaxie',0,100],['phenix','Phénix',0,200],['yeti','Yéti',0,200],['cyborg','Cyborg',0,200],
    ['citrouille','Citrouille',0,50],['lave','Monstre de lave',0,100],['dino','Dinosaure',0,200],['vampire','Vampire',0,200],['poulpe','Poulpe géant',0,200],
    ['gorille','Gorille',0,'passe'],['sorciere','Sorcière',0,'passe'],['plante','Plante carnivore',0,'passe'],['samourai','Samouraï',0,'passe'],['cristal','Dragon de cristal',0,'passe'],['megarobot','Méga robot',0,'passe'],['loup','Loup-garou',0,'passe'],['pharaon','Pharaon',0,'passe'],['dragonor','Dragon d\'or',0,'passe']]],
  chapeau:['Chapeaux',[['casquette','Casquette',5],['fete','Chapeau de fête',5],['noel','Bonnet de Noël',10],['viking','Casque viking',10],['sorcier','Chapeau de sorcier',15],['couronne','Couronne',25],
    ['cowboy','Chapeau de cow-boy',10],['toque','Toque de chef',10],['fleurs','Couronne de fleurs',10],['helice','Casquette à hélice',15],['hautdeforme','Haut-de-forme',15],['aureole','Auréole',20],['lapin','Oreilles de lapin',10],['pompier','Casque de pompier',15],['fusee','Chapeau fusée',25],['feu','Couronne de feu',0,'passe'],['diademe','Couronne de diamants',0,'passe']]],
  acc:['Accessoires',[['lunettes','Lunettes de soleil',5],['moustache','Moustache',5],['noeud','Nœud papillon',5],['echarpe','Écharpe',10],['masque','Masque de héros',10],['cape','Cape',15],
    ['clown','Nez de clown',5],['coeurs','Lunettes cœur',10],['barbe','Grande barbe',10],['casque','Casque audio',15],['medaille','Médaille',15],['ailes','Ailes',25],['plongee','Masque de plongée',10],['stars','Lunettes étoiles',15],['perroquet','Perroquet',25],['jetpack','Jetpack',0,'passe'],['aura','Aura dorée',0,'passe']]],
  maillot:['Maillots',[['rayures','Maillot rayé',5],['etoile','Maillot étoile',10],['eclair','Maillot éclair',10],['armure','Armure dorée',20],
    ['coeur','Maillot cœur',5],['camouflage','Camouflage',10],['flammes','Maillot flammes',15],['arcenciel','Arc-en-ciel',15],['smoking','Smoking',20],['damier','Maillot damier',10],['vagues','Maillot vagues',10],['squelette','Squelette',20],['champion','Maillot de champion',0,'passe']]],
  kart:['Karts',[['rose','Kart bonbon',10],['jungle','Kart jungle',10],['course','Kart de course',15],['nuit','Kart étoilé',15],['flammes','Kart flammes',20],['arc','Kart arc-en-ciel',20],['or','Kart en or',35],['glace','Kart de glace',15],['tigre','Kart tigre',20],['lave','Kart de lave',30],['soucoupe','Kart soucoupe',0,'passe'],['dragon','Kart dragon',0,'passe']]],
  ballon:['Ballons',[['plage','Ballon de plage',10],['sourire','Ballon sourire',10],['pasteque','Pastèque',15],['terre','Planète Terre',15],['boss','Ballon du Boss',20],['or','Ballon en or',35],['basket','Ballon de basket',10],['oeil','Gros œil',15],['bonbon','Ballon bonbon',15],['lune','La Lune',25],['diamant','Ballon diamant',0,'passe'],['feu','Ballon de feu',0,'passe']]]
};
const CHEST={50:{n:'Coffre rare',c:['#8fa3c7','#5f739b','#dfe8fa'],k:1,d:'1 personnage rare + 1 autre objet'},100:{n:'Coffre légendaire',c:['#ffb52e','#c97f00','#fff0a8'],k:2,d:'1 personnage légendaire + 2 autres objets'},200:{n:'Méga pack',k:8,a:3}};
const packSvg=()=>`<svg viewBox="0 0 200 270" aria-hidden="true"><g class="bag"><path d="M14 44H186V262L176 256L166 262L156 256L146 262L136 256L126 262L116 256L106 262L96 256L86 262L76 256L66 262L56 256L46 262L36 256L26 262L14 256Z" fill="#7a2fd0"/><path d="M130 44H186V262L176 256L166 262L156 256L146 262L136 256Q160 150 130 44Z" fill="#5418a0"/><path d="M14 120L186 60V104L14 170Z" fill="#ff5fb0" opacity=".55"/><g transform="translate(58 78) scale(.84)">${document.querySelector('.boss').innerHTML}</g><text x="100" y="196" text-anchor="middle" font-family="Lilita One,Impact,sans-serif" font-size="43" fill="#ffd21f" stroke="#1c1330" stroke-width="7" paint-order="stroke">MÉGA</text><text x="100" y="236" text-anchor="middle" font-family="Lilita One,Impact,sans-serif" font-size="39" fill="#fff" stroke="#1c1330" stroke-width="7" paint-order="stroke">PACK</text><path d="M24 52H36V244L24 250Z" fill="#fff" opacity=".28"/></g><g class="rip"><path d="M14 44V14L24 8L34 14L44 8L54 14L64 8L74 14L84 8L94 14L104 8L114 14L124 8L134 14L144 8L154 14L164 8L174 14L186 8V44Z" fill="#ffd21f"/><path d="M14 34H186V44H14Z" fill="#c97f00"/></g></svg>`;
const chestSvg=p=>{if(p===200)return packSvg();const[a,b,l]=CHEST[p].c;return`<svg viewBox="0 -14 200 174" aria-hidden="true"><ellipse cx="100" cy="150" rx="86" ry="9" fill="#0003"/><path d="M26 62H174V92H26Z" fill="#2a1408"/><path d="M40 84L70 66L100 80L130 64L160 84Z" fill="#ffd21f"/><g class="lid"><path d="M20 80V58Q20 22 58 22H142Q180 22 180 58V80Z" fill="#8f4b22"/><path d="M142 22Q180 22 180 58V80H150Q160 46 142 22Z" fill="#6d3413"/><path d="M20 80V58Q20 40 30 31V80ZM170 80V31Q180 40 180 58V80ZM20 68H180V80H20Z" fill="${a}"/><path d="M85 22H115V80H85Z" fill="${a}"/></g><path d="M20 80H180V146H20Z" fill="#a85a2a"/><path d="M150 80H180V146H150Z" fill="#8f4b22"/><path d="M20 80H180V91H20ZM20 135H180V146H20ZM20 80H32V146H20ZM168 80H180V146H168Z" fill="${a}"/><path d="M20 87H180V91H20ZM20 142H180V146H20Z" fill="${b}"/><rect x="82" y="72" width="36" height="40" rx="8" fill="${l}" stroke="${b}" stroke-width="4"/><circle cx="100" cy="88" r="6" fill="#1c1330"/><path d="M97 90H103L105 103H95Z" fill="#1c1330"/></svg>`};
const inChest=p=>SHOP.perso[1].filter(x=>x[3]===p&&!B.owned.includes(x[0]));
const pick=a=>a.splice(Math.floor(Math.random()*a.length),1)[0];
// les doubles : clé de l'objet -> nombre en trop. On les échange contre un personnage au choix
const dbl=()=>B.dbl||={},nbDbl=()=>Object.values(dbl()).reduce((a,b)=>a+b,0);
const cost=x=>({50:3,100:5,200:8})[x[3]]||2,s_=n=>n+' double'+(n>1?'s':'');
let armed='';
function trade(id){
  const x=SHOP.perso[1].find(x=>x[0]===id),c=cost(x);if(B.owned.includes(id))return;
  if(nbDbl()<c){armed='';note=`Il te faut ${s_(c)} pour : ${x[1]}. Tu en as ${nbDbl()}. Ouvre des coffres pour en trouver !`;R.tone([[200,0,.2]],'sawtooth');return}
  if(armed!==id){armed=id;note=`Touche encore ${x[1]} pour l'échanger contre ${s_(c)}.`;return}
  paid();armed='';for(let n=c;n>0;n--){const k=Object.keys(dbl()).sort((a,b)=>dbl()[b]-dbl()[a])[0];if(!--dbl()[k])delete dbl()[k]}
  B.owned.push(id);look().perso=id;R.saveBank();note=`Échange réussi ! ${x[1]} est à toi.`;R.tone([[523,0,.12],[659,.11,.12],[784,.22,.12],[1047,.33,.4]],'triangle');
}
// revente d'un double : 40 % du prix (ou un prix fixe pour les spéciaux), pour qu'un coffre rapporte en moyenne moins qu'il ne coûte
const resale=x=>x[3]?{50:15,100:30,200:60}[x[3]]:Math.max(2,Math.min(30,Math.round(x[2]*.4)));
const dblL=()=>Object.entries(SHOP).flatMap(([k,[,l]])=>l.map(x=>[k,...x])).filter(g=>dbl()[own_(g[0],g[1])]);
const dblV=()=>dblL().reduce((a,g)=>a+resale(g.slice(1))*dbl()[own_(g[0],g[1])],0);
let askV=false;
function sell(ref){
  if(ref==='*'){
    const v=dblV(),n=nbDbl();if(!n)return;
    if(!askV){askV=true;note=`Touche encore pour vendre tes ${s_(n)} et gagner ${v} pièces. Tu ne pourras plus les échanger.`;return}
    askV=false;B.coins+=v;B.dbl={};note=`Vendu ! ${s_(n)} contre ${v} pièces.`;
  }else{
    const g=dblL().find(g=>own_(g[0],g[1])===ref);if(!g)return;const v=resale(g.slice(1));
    B.coins+=v;if(!--dbl()[ref])delete dbl()[ref];note=`${g[2]} : 1 double vendu, +${v} pièces.`;
  }
  R.saveBank();R.tone([[784,0,.08],[988,.07,.08],[1319,.14,.2]],'triangle');
}
let flips=null,found='';
function openPack(got,t,i,l){
  const star=got[0],cards=[...got.slice(1).sort((a,b)=>a[3]-b[3]),star],left=new Set(cards.keys());
  const box=$('pbox'),end=()=>{const z=!left.size;$('pall').hidden=z;$('pwear').hidden=$('pok').hidden=!z;$('pmsg').textContent=z?(star.dbl?`Pack ouvert ! Tu as maintenant ${s_(nbDbl())} à échanger.`:`Incroyable ! Tu as trouvé ${star[2]} !`):`Touche les cartes pour les retourner. Encore ${left.size} !`};
  const flip=q=>{if(!left.delete(q))return;const[k,id,n,pr]=cards[q],r=q===cards.length-1?3:pr>=70?4:pr>=25?2:pr>=15?1:0,b=$('pcards').children[q];
    b.className='up r'+r;b.style.animationDelay='0s';b.removeAttribute('aria-label');b.innerHTML=`${pic(k,id,t,i,l)}<b>${n}</b><small>${cards[q].dbl?'Double !':['Commun','Rare','Épique','Mythique','Légendaire'][r]}</small>${k==='arme'?'<em>Arme</em>':''}`;
    R.tone(r===3?[[523,0,.12],[659,.11,.12],[784,.22,.12],[1047,.33,.15],[1319,.46,.5]]:r?[[660,0,.1],[880,.09,.1],[1100,.18,.2]]:[[520,0,.08],[660,.07,.12]],'triangle');end()};
  flips=flip;
  $('pmsg').textContent='Touche le pack pour l\'ouvrir !';box.hidden=false;box.className='';box.innerHTML=packSvg();$('pcards').innerHTML='';for(const b of['pall','pwear','pok'])$(b).hidden=true;
  box.onclick=()=>{if(box.className)return;box.className='open';$('pmsg').textContent='Ça s\'ouvre…';R.tone([[130,0,.1],[150,.15,.1],[170,.3,.1],[200,.45,.1],[240,.6,.25]],'sawtooth');
    setTimeout(()=>{if(!$('packd').open)return;box.hidden=true;$('pcards').innerHTML=cards.map((_,q)=>`<button style="animation-delay:${q*.09}s" data-q="${q}" aria-label="Carte mystère ${q+1}"><svg viewBox="-14 -14 28 28" aria-hidden="true"><circle r="12" fill="#5418a0"/><path d="M0 -10L2.700 -3.500L10 -3L4.300 1.500L6 8.500L0 4.700L-6 8.500L-4.300 1.500L-10 -3L-2.700 -3.500Z" fill="${q===cards.length-1?'#ffd21f':'#fff'}"/></svg></button>`).join('');end();$('pcards').firstElementChild.focus()},1350)};
  $('pall').onclick=()=>{[...left].forEach((q,n)=>setTimeout(()=>{if(flips===flip&&$('packd').open)flip(q)},n*380));$('pall').hidden=true};
  $('pwear').textContent='Mettre : '+star[2];$('pwear').onclick=()=>{look().perso=star[1];R.saveBank();$('packd').close()};
  $('packd').showModal();
}
$('pcards').onclick=e=>{const b=e.target.closest('button');if(b&&!b.classList.contains('up'))flips(+b.dataset.q)};
$('pok').onclick=()=>$('packd').close();$('packd').addEventListener('close',()=>{note=found;show()});
function openChest(p,free){
  paid(); // fige les anciens achats avant d'ajouter des objets de coffre
  // le personnage est nouveau tant qu'il en reste ; chaque autre objet a 1 chance sur 2 d'être un double
  const star=pick(inChest(p).length?inChest(p):SHOP.perso[1].filter(x=>x[3]===p)),mine=g=>B.owned.includes(own_(g[0],g[1]));
  const all=Object.entries(SHOP).flatMap(([k,[,l]])=>l.filter(x=>!x[3]).map(x=>[k,...x])),A=CHEST[p].a||0,got=[['perso',...star]];
  const draw=(L,n)=>{const old=L.filter(mine),fresh=L.filter(g=>!mine(g));while(n-->0)got.push(pick(fresh.length&&(!old.length||Math.random()<.5)?fresh:old))};
  draw(A?all.filter(g=>g[0]==='arme'):[],A);draw(A?all.filter(g=>g[0]!=='arme'):all,CHEST[p].k-A);
  if(!free)B.coins-=p;for(const g of got){const key=own_(g[0],g[1]);if(mine(g)){g.dbl=true;dbl()[key]=(dbl()[key]||0)+1}else B.owned.push(key)}R.saveBank();
  const t=R.me(),i=0,l=look();
  note='';found='Trouvé : '+got.map(g=>g[2]+(g.dbl?' (double)':'')).join(', ')+'.'; // affiché seulement après l'ouverture
  if(p===200)return openPack(got,t,i,l);
  $('lt').textContent=CHEST[p].n;$('lbox').innerHTML=chestSvg(p);
  $('lgot').innerHTML=got.map(([k,id,n],q)=>`<div>${pic(k,id,t,i,l)}<b>${n}</b><small>${got[q].dbl?'Double !':q?SHOP[k][0]:p===100?'Légendaire':'Rare'}</small></div>`).join('');
  $('lwear').textContent='Mettre : '+star[1];$('lwear').onclick=()=>{look().perso=star[0];R.saveBank();$('loot').close()};
  $('loot').showModal();
  R.tone([[140,0,.1],[150,.3,.1],[160,.6,.1],[170,.9,.1],[523,1.2,.15],[659,1.35,.15],[784,1.5,.15],[1047,1.65,.5]],'triangle');
}
$('lok').onclick=()=>$('loot').close();$('loot').addEventListener('close',()=>{note=found;show()});
// Karts et ballons : couleurs + formes [tracé, couleur], dessinées ici et dans les jeux
const STAR='l1 2h2.200l-1.800 1.400l.7 2.200l-2.100 -1.300l-2.100 1.300l.7 -2.200l-1.800 -1.400h2.200z';
R.KART={
  rose:{c:['#ff7cc4','#b83a82'],p:[['M-9 -13h3v8h-3zM6 -13h3v8h-3z','#fff']]},
  jungle:{c:['#3dbb6a','#1c6b38'],p:[['M-10 -12q5 0 4 3q-3 2 -5 0zM5 -9q5 -1 5 2q-3 2 -5 0zM5 -14q4 0 3 2q-3 1 -4 0z','#1c6b38']]},
  course:{c:['#f3f5fb','#98a4bb'],p:[['M-10 -14h3v3h-3zM-7 -11h3v3h-3zM-10 -8h3v3h-3zM7 -14h3v3h-3zM4 -11h3v3h-3zM7 -8h3v3h-3z','#1c1330']]},
  nuit:{c:['#33246b','#150c33'],p:[['M-7.500 -13.500'+STAR+'M7.500 -11.500'+STAR,'#ffd21f']]},
  flammes:{c:['#2a2540','#110a26'],p:[['M-11 -5v-5q2 -4 3 0q1 -4 3 0q1 -3 2 1q3 -5 6 0q1 -4 3 -1q1 -4 3 0q1 -3 2 1v4z','#ff8a1f'],['M-10 -5q1 -3 3 0q2 -4 4 0zM3 -5q2 -4 4 0q2 -3 3 0z','#ffd21f']]},
  arc:{c:['#e0232e','#7a2fd0'],p:[['M-11 -12.500h22v2h-22z','#ff8a1f'],['M-11 -10.500h22v2h-22z','#ffd21f'],['M-11 -8.500h22v2h-22z','#54b948'],['M-11 -6.500h22v1.500h-22z','#39d3ff']]},
  glace:{c:['#bfeaff','#5aa9d6'],p:[['M-9 -13l3 3l3 -3l3 4l3 -4l3 3l3 -3v4h-18z','#fff'],['M-8 -7h4v1.500h-4zM3 -7h5v1.500h-5z','#5aa9d6']]},
  tigre:{c:['#ff9a2e','#b85a00'],p:[['M-10 -14l3 5l1 -5zM-4 -14l2 6l1.500 -6zM2 -14l2 6l1.500 -6zM8 -14l1 5l2 -5zM-9 -5l2 -4l1 4zM5 -5l2 -4l1 4z','#1c1330']]},
  dragon:{c:['#e0232e','#7a0c16'],p:[['M-11 -14l3 -5l3 5l3 -5l2 5zM11 -14l-3 -5l-3 5l-3 -5l-2 5z','#ffcf33'],['M-10 -11l5 2l-1 2.500l-4 -1zM10 -11l-5 2l1 2.500l4 -1z','#ffd21f'],['M-9 -5.500l1.500 -2.500l1.500 2.500zM6 -5.500l1.500 -2.500l1.500 2.500z','#fff']]},
  soucoupe:{c:['#7ed957','#5b2bb5'],p:[['M-11 -9h22v3h-22z','#5b2bb5'],['M-9 -13a1.500 1.500 0 1 0 3 0a1.500 1.500 0 1 0 -3 0zM6 -13a1.500 1.500 0 1 0 3 0a1.500 1.500 0 1 0 -3 0z','#ffd21f'],['M-9 -8.200h2v1.500h-2zM-5 -8.200h2v1.500h-2zM3 -8.200h2v1.500h-2zM7 -8.200h2v1.500h-2z','#8ffcff']]},
  lave:{c:['#3a2030','#1c0f18'],p:[['M-11 -11l5 2l3 -3l4 4l4 -3l6 2v2l-6 -1l-4 3l-4 -4l-3 3l-5 -2z','#ff5a1f'],['M-4 -9l2 1l-1 1zM5 -8l2 -1l0 1.500z','#ffd21f']]},
  or:{c:['#ffcf33','#b87a00'],p:[['M-9 -13.500h8l-3 8h-5z','#fff3b0'],['M5 -13.500h3l-2 8h-3z','#fff3b0']]}
};
R.BALL={
  plage:{c:'#fff',p:[['M0 0L0 -10A10 10 0 0 1 8.700 -5ZM0 0L8.700 5A10 10 0 0 1 0 10ZM0 0L-8.700 5A10 10 0 0 1 -8.700 -5Z','#e0232e'],['M0 0L8.700 -5A10 10 0 0 1 8.700 5ZM0 0L-8.700 -5A10 10 0 0 1 0 -10Z','#39d3ff']]},
  sourire:{c:'#ffd21f',p:[['M-5 -4a1.700 2.300 0 1 0 3.400 0a1.700 2.300 0 1 0 -3.400 0zM1.600 -4a1.700 2.300 0 1 0 3.400 0a1.700 2.300 0 1 0 -3.400 0zM-6 2h12q-1 6 -6 6q-5 0 -6 -6z','#1c1330']]},
  pasteque:{c:'#3f9e3c',p:[['M-8 0a8 8 0 1 0 16 0a8 8 0 1 0 -16 0z','#ff4a5a'],['M-4 -4l1.500 0l-.7 2.500zM2.500 -4l1.500 0l-.7 2.500zM-.7 0l1.500 0l-.7 2.500zM-4 3l1.500 0l-.7 2.500zM3 3l1.500 0l-.7 2.500z','#1c1330']]},
  terre:{c:'#2f7de0',p:[['M-8 -5q3 -4 7 -3q1 3 -2 4q-1 4 -3 3q-3 -1 -2 -4zM1 1q4 -3 7 0q0 5 -4 7q-3 -2 -3 -7zM-5 4q3 0 3 3l-1 2q-3 -2 -2 -5z','#54b948']]},
  boss:{c:'#7a2fd0',p:[['M-6 -2a2.400 2.400 0 1 0 4.800 0a2.400 2.400 0 1 0 -4.800 0zM1.200 -2a2.400 2.400 0 1 0 4.800 0a2.400 2.400 0 1 0 -4.800 0z','#fff'],['M-4.500 -2a1 1 0 1 0 2 0a1 1 0 1 0 -2 0zM2.500 -2a1 1 0 1 0 2 0a1 1 0 1 0 -2 0zM-8 -6.500l7 3l-.5 1.200l-7 -3zM8 -6.500l-7 3l.5 1.200l7 -3zM-4 4h8v1.500h-8z','#1c1330']]},
  basket:{c:'#ff8a1f',p:[['M-10 -.7h20v1.400h-20zM-.7 -10h1.400v20h-1.400zM-7.600 -6.500q6 6.500 0 13l-1 -1.200q4.500 -5.300 0 -10.600zM7.600 -6.500q-6 6.500 0 13l1 -1.200q-4.500 -5.300 0 -10.600z','#1c1330']]},
  oeil:{c:'#fff',p:[['M-6 0a6 6 0 1 0 12 0a6 6 0 1 0 -12 0z','#3dbb6a'],['M-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z','#1c1330'],['M-3 -2.500a1.300 1.300 0 1 0 2.600 0a1.300 1.300 0 1 0 -2.600 0z','#fff']]},
  bonbon:{c:'#ff7cc4',p:[['M0 0Q2 -6 0 -10A10 10 0 0 1 7 -7Q5 -3 0 0ZM0 0Q6 2 10 0A10 10 0 0 1 7 7Q3 5 0 0ZM0 0Q-2 6 0 10A10 10 0 0 1 -7 7Q-5 3 0 0ZM0 0Q-6 -2 -10 0A10 10 0 0 1 -7 -7Q-3 -5 0 0Z','#fff']]},
  feu:{c:'#ff8a1f',p:[['M-9 4Q-9 -4 -4 -9Q-4 -4 0 -3Q0 -7 3 -9.500Q9 -3 9 4Q5 10 0 10Q-5 10 -9 4Z','#e0232e'],['M-5 5Q-5 0 -2 -2Q0 1 2 0Q3 -2 3 -4Q6 1 5 5Q3 9 0 9Q-3 9 -5 5Z','#ffd21f']]},
  diamant:{c:'#5df2ff',p:[['M-8 -3L-4 -8H4L8 -3L0 9Z','#fff'],['M-8 -3L-4 -8L-3 -3ZM8 -3L4 -8L3 -3ZM-3 -3H3L0 9Z','#8fdcff'],['M-3 -3L0 -8L3 -3Z','#39b8f0']]},
  lune:{c:'#d9d6e8',p:[['M-6 -3a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0 -5 0zM1 3a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM2 -5a1.500 1.500 0 1 0 3 0a1.500 1.500 0 1 0 -3 0zM-4 5a1.500 1.500 0 1 0 3 0a1.500 1.500 0 1 0 -3 0z','#a9a4c4']]},
  or:{c:'#ffcf33',p:[['M0 -6'+'l1.800 3.800h4l-3.200 2.600l1.200 4l-3.800 -2.400l-3.800 2.400l1.200 -4l-3.200 -2.600h4z','#fff'],['M-7 -5q2 -3 5 -4l.5 1q-3 1 -4.500 3.500z','#fff3b0']]}
};
// Armes de la guerre. slot 0 = légère (donne l'ULTIME), slot 1 = lourde · ammo tirs, load recharge (s), gap entre deux tirs (s), dmg dégâts sur 100
// v vitesse, l durée du tir (s), fan angles, side décalages, spr imprécision, rad rayon d'éclaboussure, bo rebonds, home tête chercheuse, sz taille
// p = dessin ; la couleur T devient celle de l'équipe
R.ARMES={
  pistolet:{n:'Pistolet',d:'Simple et sûr',slot:0,ammo:10,load:1.5,gap:.28,dmg:34,v:430,l:.78,p:[['M-18 -2h32v10h-32zM-14 6h8v10h-8z','#ffd21f'],['M-13 -7a9 9 0 1 0 18 0a9 9 0 1 0 -18 0z','#b26bff'],['M13 -2h6v10h-6z','T']]},
  canon:{n:'Gros canon',d:'Éclabousse autour',slot:1,ammo:4,load:2.2,gap:.75,dmg:60,v:430,l:.78,rad:75,p:[['M-20 -10h36v18h-36z','#98a4bb'],['M-10 -10h6v18h-6z','#ff8a1f'],['M-10 8h8v8h-8z','#6b7690'],['M12 -13h9v24h-9z','T']]},
  double:{n:'Double jet',slot:0,ammo:8,load:1.6,gap:.34,dmg:24,v:450,l:.78,side:[-8,8],d:'2 tirs à la fois',p:[['M-18 -9h30v7h-30zM-18 2h30v7h-30z','#39d3ff'],['M-18 -9h9v26h-9z','#1f7fa8'],['M12 -10h7v9h-7zM12 1h7v9h-7z','T']]},
  eventail:{n:'Éventail',slot:0,ammo:5,load:1.8,gap:.6,dmg:20,v:430,l:.45,fan:[-.3,-.15,0,.15,.3],d:'5 tirs, terrible de près',p:[['M-20 -4h14v9h-14zM-18 5h7v10h-7z','#b0652f'],['M-6 -6h12l12 -8v28l-12 -8h-12z','#ff8a1f'],['M18 -14h3v28h-3z','T']]},
  arroseur:{n:'Arroseur',slot:0,ammo:24,load:2,gap:.1,dmg:12,v:470,l:.65,spr:.13,sz:5,d:'Petits tirs très rapides',p:[['M-20 -5h30v11h-30z','#39c46b'],['M10 -3h9v3h-9zM10 2h9v3h-9z','#6b7690'],['M-9 8a8 8 0 1 0 16 0a8 8 0 1 0 -16 0z','#1c6b38'],['M-4 8a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z','#fff'],['M18 -4h3v10h-3z','T']]},
  rebond:{n:'Lance-balles',slot:1,ammo:6,load:2,gap:.5,dmg:45,v:400,l:2.2,bo:3,sz:10,d:'Rebondit sur les murs',p:[['M-20 -7h28v14h-28z','#ff5fb0'],['M-14 7h8v9h-8z','#b83a82'],['M4 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0z','T'],['M8 -4a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0 -5 0z','#fff']]},
  sniper:{n:'Sniper de peinture',slot:1,ammo:3,load:2.5,gap:1,dmg:80,v:900,l:1,sz:6,d:'Tire très loin et très fort',p:[['M-20 -2h14v9h-10v6h-4z','#9450e6'],['M-8 -1h24v5h-24z','#6b7690'],['M-6 -11h14v7h-14z','#1c1330'],['M6 -11h3v7h-3z','#8ffcff'],['M16 -2h5v7h-5z','T']]},
  sarbacane:{n:'Sarbacane',slot:0,ammo:12,load:1.4,gap:.4,dmg:42,v:620,l:.95,sz:5,d:'Petite, précise et rapide',p:[['M-22 -3h34v7h-34z','#54b948'],['M-14 -3h4v7h-4zM-2 -3h4v7h-4z','#1c6b38'],['M-8 4h5v8h-5z','#ffd21f'],['M12 -5h8v11h-8z','T']]},
  bulles:{n:'Lance-bulles',slot:0,ammo:18,load:1.8,gap:.17,dmg:19,v:270,l:1.5,spr:.18,sz:11,d:'Plein de grosses bulles',p:[['M-20 -5h22v11h-22zM-16 6h8v10h-8z','#ff7cc4'],['M2 -3h6v7h-6z','#fff'],['M8 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0z','T'],['M-14 -13a5 5 0 1 0 10 0a5 5 0 1 0 -10 0zM0 -14a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z','#8ffcff']]},
  etoiles:{n:'Lance-étoiles',slot:0,ammo:7,load:1.7,gap:.45,dmg:24,v:500,l:.75,fan:[-.1,0,.1],sz:6,d:'3 étoiles à la fois',p:[['M-20 -4h28v9h-28zM-18 5h8v10h-8z','#7a2fd0'],['M-2 -17l2.500 5.500l6 .6l-4.500 4l1.300 5.900l-5.300 -3l-5.300 3l1.300 -5.900l-4.500 -4l6 -.6z','#ffd21f'],['M8 -7h5v15h-5z','#5418a0'],['M13 -5h7v11h-7z','T']]},
  confettis:{n:'Canon à confettis',slot:0,ammo:4,load:1.9,gap:.75,dmg:17,v:420,l:.42,fan:[-.45,-.3,-.15,0,.15,.3,.45],spr:.06,sz:5,d:'7 tirs, énorme de près',p:[['M-20 -5l26 -8v26l-26 -8z','#ff8a1f'],['M-8 -9l5 -1.500v21l-5 -1.500z','#39d3ff'],['M-18 4h6v10h-6z','#b0520a'],['M6 -14h4v28h-4z','T'],['M13 -12h4v4h-4zM17 -3h4v4h-4zM13 6h4v4h-4z','#ff5fb0']]},
  abeilles:{n:'Lance-abeilles',slot:0,ammo:8,load:2,gap:.42,dmg:26,v:330,l:1.5,home:1,sz:6,d:'Des abeilles qui suivent l\'adversaire',p:[['M-18 2a13 11 0 1 0 26 0a13 11 0 1 0 -26 0z','#ffb52e'],['M-16 -3h22v3h-22zM-17 4h24v3h-24z','#8a5200'],['M6 -3h8v9h-8z','#6b3a00'],['M14 -4h6v11h-6z','T'],['M-12 -17h10v5h-10z','#fff6c9']]},
  pasteque:{n:'Lance-pastèque',slot:1,ammo:3,load:2.6,gap:1,dmg:75,v:340,l:1.1,rad:115,d:'La plus grande explosion',p:[['M-20 -9h26v18h-26z','#3f9e3c'],['M-15 -9h4v18h-4zM-5 -9h4v18h-4z','#1f5c1a'],['M-12 9h8v7h-8z','#6b3a00'],['M6 -11h6v22h-6z','T'],['M12 -8q12 8 0 16z','#ff4a5a']]},
  laser:{n:'Rayon arc-en-ciel',slot:1,ammo:8,load:2.3,gap:.3,dmg:40,v:880,l:.85,sz:5,d:'Très rapide, tout droit',p:[['M-20 -7h18v14h-18z','#f3f5fb'],['M-2 -7h16v4.500h-16z','#ff5fb0'],['M-2 -2.500h16v4.500h-16z','#ffd21f'],['M-2 2h16v5h-16z','#39d3ff'],['M-16 7h7v9h-7z','#98a4bb'],['M14 -8h6v16h-6z','T']]},
  flipper:{n:'Super flipper',slot:1,ammo:5,load:2.1,gap:.6,dmg:38,v:460,l:2.6,bo:7,side:[-9,9],sz:8,d:'2 billes, 7 rebonds',p:[['M-20 -9h28v18h-28z','#1558e6'],['M-16 -5h6v10h-6zM-6 -5h6v10h-6z','#ffd21f'],['M-14 9h8v7h-8z','#0b3a9e'],['M8 -10h7v9h-7zM8 1h7v9h-7z','T'],['M16 -5.500a3 3 0 1 0 6 0a3 3 0 1 0 -6 0zM16 5.500a3 3 0 1 0 6 0a3 3 0 1 0 -6 0z','#c3ccdd']]},
  trident:{n:'Triple trident',slot:1,ammo:5,load:2.2,gap:.7,dmg:34,v:600,l:.9,side:[-15,0,15],d:'3 tirs côte à côte',p:[['M-22 -2h26v5h-26z','#1f7fa8'],['M4 -12h5v25h-5z','#39d3ff'],['M9 -12h10v5h-10zM9 -2h12v5h-12zM9 8h10v5h-10z','T'],['M-14 3h6v9h-6z','#0f5674']]},
  artifice:{n:'Feu d\'artifice',slot:1,ammo:3,load:2.8,gap:1,dmg:32,v:380,l:.95,fan:[-.22,0,.22],rad:55,d:'3 fusées qui explosent',p:[['M-18 -10h20v20h-20z','#c42b7d'],['M-18 -4h20v3h-20zM-18 3h20v3h-20z','#ffd21f'],['M-12 10h7v7h-7z','#7a1a4d'],['M2 -11h5v22h-5z','T'],['M7 -10l9 3.500l-9 3.500zM7 -3.500l11 3.500l-11 3.500zM7 3l9 3.500l-9 3.500z','#ff8a1f']]},
  souffle:{n:'Souffle de dragon',slot:1,ammo:40,load:2.6,gap:.07,dmg:13,v:400,l:.5,spr:.24,sz:9,d:'Un nuage de peinture',p:[['M-20 -5h16v12h-16z','#23874a'],['M-6 -10h14l8 5h-10l10 5l-10 0l8 6h-20z','#3dbb6a'],['M-4 -15l4 5h-7zM4 -15l3 5h-7z','#ffd21f'],['M-14 7h7v9h-7z','#145c30'],['M14 -4h7v9h-7z','T'],['M0 -7h4v4h-4z','#1c1330']]},
  tornado:{n:'Tornade magique',slot:1,ammo:4,load:2.7,gap:.85,dmg:62,v:280,l:2.4,home:1,bo:2,rad:60,d:'Suit, rebondit et explose',p:[['M-20 -4h18v9h-18z','#9a7bff'],['M-2 -13h20v5h-20zM1 -6h14v5h-14zM4 1h9v5h-9zM6 8h5v5h-5z','#8ffcff'],['M-15 5h7v10h-7z','#5b2bb5'],['M-6 -9h4v18h-4z','T']]},
  glacons:{n:'Lance-glaçons',slot:0,ammo:10,load:1.5,gap:.3,dmg:39,v:540,l:.85,sz:7,d:'Rapide et précis',p:[['M-20 -5h26v11h-26zM-17 6h8v10h-8z','#bfeaff'],['M-14 -5l4 -9l4 9zM-5 -5l3 -7l3 7z','#fff'],['M6 -7h6v15h-6z','#5aa9d6'],['M12 -5h8v11h-8z','T']]},
  guitare:{n:'Guitare électrique',slot:0,ammo:8,load:1.7,gap:.42,dmg:27,v:440,l:1.3,fan:[-.14,0,.14],bo:2,sz:6,d:'3 notes qui rebondissent',p:[['M-22 -4q0 -9 8 -8q5 1 8 5q5 -1 5 7q0 8 -5 7q-3 4 -8 5q-8 1 -8 -8z','#ff5fb0'],['M-14 -2h8v4h-8z','#1c1330'],['M-1 -2h16v5h-16z','#8a5a30'],['M15 -5h7v11h-7z','T']]},
  pizza:{n:'Lance-pizza',slot:1,ammo:4,load:2.3,gap:.8,dmg:29,v:430,l:.8,fan:[-.3,-.15,0,.15,.3],sz:9,d:'5 parts en éventail',p:[['M-20 -5h18v11h-18zM-16 6h8v10h-8z','#b0651f'],['M-4 -14l22 14l-22 14z','#ffd21f'],['M-7 -15h5v30h-5z','#d98a3d'],['M0 -6a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0 -5 0zM1 5a2.500 2.500 0 1 0 5 0a2.500 2.500 0 1 0 -5 0z','#e0232e'],['M13 -4h8v8h-8z','T']]},
  royal:{n:'Canon royal',slot:1,ammo:4,load:2.3,gap:.7,dmg:78,v:470,l:.95,rad:95,d:'Le canon des champions',p:[['M-20 -8h32v17h-32z','#ffcf33'],['M-14 9h9v7h-9z','#7a2fd0'],['M-12 -8v-9l4 4l4 -5l4 5l4 -4v9z','#fff3b0'],['M-16 -2h22v5h-22z','#7a2fd0'],['M12 -11h8v23h-8z','T']]},
  comete:{n:'Lance-comètes',slot:0,ammo:8,load:1.7,gap:.42,dmg:36,v:430,l:1.2,home:1,sz:8,d:'Des comètes qui suivent l\'adversaire',p:[['M-20 -5h28v11h-28zM-17 6h8v10h-8z','#2b1a78'],['M-20 -13l14 2l-10 3zM-8 -16l14 3l-11 3z','#ff8a1f'],['M-6 -11a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z','#ffd21f'],['M8 -8h5v17h-5z','#ffcf33'],['M13 -5h7v11h-7z','T']]},
  foudre:{n:'Canon foudre',slot:1,ammo:5,load:2.3,gap:.5,dmg:36,v:880,l:.85,side:[-7,7],sz:6,d:'2 éclairs ultra rapides',p:[['M-20 -8h30v16h-30zM-15 8h8v8h-8z','#1c1330'],['M-6 -15l9 0l-4 8h6l-13 16l3 -11h-6z','#ffd21f'],['M10 -11h5v22h-5z','#ffcf33'],['M15 -8h6v6h-6zM15 2h6v6h-6z','T']]},
  fusee:{n:'Fusée de peinture',slot:1,ammo:2,load:3,gap:.9,dmg:75,v:300,l:2.2,rad:90,home:1,d:'Suit l\'adversaire et explose',p:[['M-20 -8h28v16h-28z','#4a3d70'],['M-20 -11h5v22h-5z','#ffd21f'],['M-8 8h7v8h-7z','#2b2146'],['M8 -7h6q8 7 0 14h-6z','T'],['M2 -11h4v22h-4z','#ffd21f']]}
};
// niveaux 1 à 10 : par niveau, +6 % de dégâts, -4 % de temps de recharge et un peu plus de tirs
const MAXL=10,lvl=id=>B.lvl?.[id]||1,upCost=n=>5*(n+1),spent=id=>{let v=0;for(let n=1;n<lvl(id);n++)v+=upCost(n);return v};
const stat=(id,n=lvl(id))=>{const a=R.ARMES[id],q=n-1;return{...a,lvl:n,dmg:Math.round(a.dmg*(1+.06*q)),load:+(a.load*(1-.04*q)).toFixed(2),ammo:a.ammo+Math.round(a.ammo*.05*q)}};
R.armeStat=stat;
function upgrade(id){
  const n=lvl(id),c=upCost(n),name=R.ARMES[id].n;if(n>=MAXL||!mineA(id))return;
  if(B.coins<c){note=`Il te manque ${c-B.coins} pièces pour passer ${name} au niveau ${n+1}. Gagne des parties !`;R.tone([[200,0,.2]],'sawtooth');return}
  const a=stat(id),b=stat(id,n+1);B.coins-=c;(B.lvl||={})[id]=n+1;R.saveBank();
  note=`${name} : niveau ${n+1}${n+1===MAXL?', le maximum':''} ! Dégâts ${a.dmg} → ${b.dmg}, recharge ${sec(a.load)} → ${sec(b.load)}${b.ammo>a.ammo?`, tirs ${a.ammo} → ${b.ammo}`:''}.`;
  R.tone(n+1===MAXL?[[523,0,.12],[659,.11,.12],[784,.22,.12],[1047,.33,.4]]:[[440,0,.08],[660,.08,.08],[880,.16,.18]],'triangle');
}
const sec=v=>String(v).replace('.',',')+' s';
const pips=n=>`<i class="pips" aria-hidden="true">${Array.from({length:MAXL},(_,k)=>`<i class="${k<n?'on':''}"></i>`).join('')}</i>`;
const upBtn=id=>{const n=lvl(id);return n>=MAXL?'<p class="max">Niveau maximum</p>':`<button class="up" data-u="${id}" aria-label="Améliorer ${R.ARMES[id].n} au niveau ${n+1}, ${upCost(n)} pièces">Améliorer <i class="coin"></i>${upCost(n)}</button>`};
const armeSvg=(t,id)=>`<svg viewBox="-26 -21 52 42" aria-hidden="true">${R.ARMES[id].p.map(([d,f])=>`<path d="${d}" fill="${f==='T'?(t?'#1558e6':'#e0232e'):f}" stroke="#1c1330" stroke-width="1.300" stroke-linejoin="round"/>`).join('')}</svg>`;
const paths=p=>p.map(([d,f])=>`<path d="${d}" fill="${f}"/>`).join('');
const kartSvg=(t,i,id)=>{const k=R.KART[id];return`<svg viewBox="-19 -37 38 38" style="overflow:visible" aria-hidden="true"><ellipse rx="18" ry="3" fill="#0002"/><path d="M-17 -10h7v10h-7zM10 -10h7v10h-7z" fill="#1c1330"/><rect x="-12" y="-11" width="24" height="8.500" rx="3" fill="${k.c[1]}"/>${R.sprite(t,i,1).replace('<svg ','<svg x="-13" y="-37.200" width="26" height="33.800" ')}<rect x="-11" y="-14" width="22" height="9" rx="3" fill="${k.c[0]}"/>${paths(k.p)}<circle cy="-9.500" r="3.700" fill="#fff"/><text y="-7.400" font-size="6" text-anchor="middle" fill="#1c1330" font-family="Lilita One,Impact,sans-serif">${i+1}</text><rect x="-13" y="-5" width="26" height="2.400" fill="#c3ccdd"/></svg>`};
const ballSvg=id=>`<svg viewBox="-14 -15 28 30" aria-hidden="true"><ellipse cy="12" rx="9" ry="2" fill="#0002"/><circle r="10" fill="${R.BALL[id].c}"/>${paths(R.BALL[id].p)}<circle r="10" fill="none" stroke="#1c1330" stroke-width="1.500"/></svg>`;
const pic=(k,id,t,i,l)=>k==='kart'?kartSvg(t,i,id):k==='ballon'?ballSvg(id):k==='arme'?armeSvg(t,id):R.sprite(t,i,1,{...l,[k]:id});
// le ballon et les armes sont les mêmes pour tout le monde ; le reste habille « mon personnage » (le numéro 1 de mon clan)
const slot=k=>k==='ballon'?B.looks.jeu||={}:look();
// armes : on garde toutes celles qu'on a ; eq() = les 2 emportées, main = la touche qu'on est en train de régler (0 = O, 1 = I)
const BASE=[['pistolet','Pistolet',0],['canon','Gros canon',0]],item=(k,id)=>(k==='arme'?[...BASE,...SHOP.arme[1]]:SHOP[k]?.[1]||[]).find(x=>x[0]===id);
let main=0;
// remboursement : paid[clé] = pièces payées. Ce qui vient d'un coffre ou d'un échange n'est pas remboursé (sinon : pièces à l'infini)
let askR='';
const paid=()=>{
  if(!B.paid){B.paid={};for(const[k,[,L]]of Object.entries(SHOP))for(const x of L)if(!x[3]&&B.owned.includes(own_(k,x[0])))B.paid[own_(k,x[0])]=x[2]}
  return B.paid};
const val=(k,id)=>{const key=own_(k,id),v=paid()[key]||0;return v&&k==='arme'&&!dbl()[key]?v+spent(id):v}; // une arme est remboursée avec ses améliorations
const back=L=>L.reduce((a,[k,id])=>a+val(k,id),0);
const rbtn=(ref,L)=>{const v=back(L);return v?`<button class="rb" data-r="${ref}">${askR===ref?'Sûr ? Touche encore':`Rembourser <i class="coin"></i>${v}`}</button>`:''};
function refund(ref){
  const[k0,id0]=ref.split(':'),L=(k0==='tenue'?Object.entries(R.TENUES[id0]):[[k0,id0]]).filter(([k,id])=>paid()[own_(k,id)]),v=back(L);
  if(!v)return;
  if(askR!==ref){askR=ref;note=`Touche encore « Rembourser » pour rendre ${L.map(([k,id])=>item(k,id)[1]).join(', ')} et récupérer ${v} pièces.`;return}
  askR='';
  for(const[k,id]of L){
    const key=own_(k,id);B.coins+=val(k,id);delete paid()[key];
    if(dbl()[key]){if(!--dbl()[key])delete dbl()[key];continue} // tu avais un double : tu gardes un exemplaire
    B.owned.splice(B.owned.indexOf(key),1);
    if(k==='arme'){if(B.lvl)delete B.lvl[id];const e=eq(),q=e.indexOf(id);if(q>=0){e[q]=e[1-q]==='pistolet'?'canon':e[1-q]==='canon'?'pistolet':q?'canon':'pistolet';[B.looks.jeu.arme0,B.looks.jeu.arme1]=e}}
    else if(slot(k)[k]===id)delete slot(k)[k];
  }
  R.saveBank();note=`Remboursé ! Tu récupères ${v} pièces.`;R.tone([[784,0,.1],[659,.1,.1],[988,.2,.25]],'triangle');
}
const eq=()=>{const j=B.looks.jeu||={};return[j.arme0||'pistolet',j.arme1||'canon']},mineA=id=>BASE.some(x=>x[0]===id)||B.owned.includes('arme-'+id);
function takeArm(id){
  const[n,p,ch]=item('arme',id).slice(1),e=eq(),at=e.indexOf(id);if(ch==='passe'&&!mineA(id)){note=`${n} : ${ou('arme',id)}.`;return}
  if(!mineA(id)){
    if(B.coins<p){note=`Il te manque ${p-B.coins} pièces pour : ${n}. Gagne des parties !`;R.tone([[200,0,.2]],'sawtooth');return}
    paid()['arme-'+id]=p;B.coins-=p;B.owned.push('arme-'+id);note=`${n} : achetée ! Elle est dans tes armes. Touche-la encore pour l'emporter.`;R.tone([[660,0,.1],[880,.1,.1],[1100,.2,.25]],'triangle');
  }else if(at===main){note=`${n} est déjà sur la touche ${'OI'[main]}.`;return}
  else{if(at>=0)e[at]=e[main];e[main]=id;[B.looks.jeu.arme0,B.looks.jeu.arme1]=e;note=`${n} : sur la touche ${'OI'[main]} !`;R.tone([[330,0,.06],[440,.06,.1]],'triangle')}
  R.saveBank();
}
const kit=()=>`<div class="kit"><h2>J'emporte à la guerre</h2><div>${eq().map((id,q)=>`<button data-m="${q}" aria-pressed="${main===q}"><kbd>${'OI'[q]}</kbd>${armeSvg(R.me(),id)}<b>${R.ARMES[id].n}<br>niveau ${lvl(id)}</b></button>`).join('')}</div><p>Touche O ou I ci-dessus, puis l'arme que tu veux y mettre.</p></div>`;
const ownr=q=>q==='10'?R.nm(1-R.me(),0):R.nm(+q[0],+q[1]); // à qui est la tenue
R.shopName=id=>SHOP.perso[1].find(x=>x[0]===id)?.[1];
const DIRECT={50:80,100:150,200:300},price=x=>x[2]||DIRECT[x[3]];
// tenues complètes des 9 autres personnages : on ne paie que les objets qui manquent
const parts=q=>Object.entries(R.TENUES[q]).map(([k,id])=>[k,SHOP[k][1].find(x=>x[0]===id)]);
const lack=q=>parts(q).filter(([k,x])=>!B.owned.includes(own_(k,x[0]))),sum=q=>lack(q).reduce((a,[,x])=>a+price(x),0);
const worn=q=>{const a=R.TENUES[q],l=look();return['perso','chapeau','acc','maillot','kart'].every(k=>a[k]===l[k])};
function suit(q){const on=worn(q),p=sum(q),n=R.esc(ownr(q));return`<div class="it"><button data-t="${q}" class="${on?'on':!p?'own':B.coins<p?'poor':''}">${R.sprite(R.me(),0,1,R.TENUES[q])}<b>Tenue de ${n}</b><small>${parts(q).map(([,x])=>x[1]).join(', ')}</small><span>${on?'Portée : retirer':!p?'Mettre':`<i class="coin"></i>${p}`}</span></button>${rbtn('tenue:'+q,Object.entries(R.TENUES[q]))}</div>`}
function buySuit(q){
  const n=ownr(q),p=sum(q);
  if(worn(q)){B.looks['00']={};note=`Tenue de ${n} : retirée.`}
  else if(B.coins<p){note=`Il te manque ${p-B.coins} pièces pour la tenue de ${n}. Gagne des parties !`;R.tone([[200,0,.2]],'sawtooth');return}
  else{for(const[k,x]of lack(q))paid()[own_(k,x[0])]=price(x);B.coins-=p;B.owned.push(...lack(q).map(([k,x])=>own_(k,x[0])));B.looks['00']={...R.TENUES[q]};note=`Tenue de ${n} : ${p?'achetée et mise':'mise'} !`;R.tone([[660,0,.1],[880,.1,.1],[1100,.2,.25]],'triangle')}
  R.saveBank();
}
// favoris : liste de « rayon:objet »
const favs=()=>B.fav||=[];
function card(k,x,t,i,l){
  const[id,n,,ch]=x,p=price(x);
  const a=k==='arme'&&R.ARMES[id],pos=a?eq().indexOf(id):-1,key=own_(k,id),own=a?mineA(id):B.owned.includes(key),on=a?pos>=0:slot(k)[k]===id,f=k+':'+id,F=favs().includes(f),sem=ch==='semaine',psn=(ch==='passe'||sem&&!dispo(id))&&!own,lock=ch&&!own&&!psn&&!sem;
  return`<div class="it"><button data-k="${k}" data-i="${id}" class="${on?'on':own?'own':psn?'ps':B.coins<p?'poor':''}">${pic(k,id,t,i,l)}<b>${n}</b>${a?`${own?`<em>Niveau ${lvl(id)}</em>${pips(lvl(id))}`:''}<small>${a.d}<br>${a.slot?'Lourde':'Légère'}, ${stat(id).dmg} de dégâts${a.side?' x'+a.side.length:a.fan?' x'+a.fan.length:''}${own?`<br>${stat(id).ammo} tirs, recharge ${sec(stat(id).load)}`:''}</small>`:k==='perso'?`<small>Pouvoir : ${R.POWERS?.[id]?.n||''}${lock?`<br>ou dans le ${CHEST[ch].n.toLowerCase()} à ${ch}`:''}</small>`:lock?`<small>ou dans le ${CHEST[ch].n.toLowerCase()} à ${ch}</small>`:''}<span>${on?(a?'Touche '+'OI'[pos]:'Porté : retirer'):own?(a?'Emporter':'Mettre'):psn?sem?'Reviendra bientôt':palier(k,id):`<i class="coin"></i>${p}`}</span></button>
    <button class="fav" data-f="${f}" aria-pressed="${F}" aria-label="${F?'Retirer des favoris':'Mettre en favori'} : ${n}"><svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 20.500L2.500 11Q0 4.500 5 2Q10 .800 12 5.500Q14 .800 19 2Q24 4.500 21.500 11Z"/></svg></button>${a&&own?upBtn(id):''}${own?rbtn(f,[[k,id]]):''}</div>`;
}
// ---------- le passe de combat ----------
// 30 niveaux de 100 XP. Partie finie = 50 XP, victoire = 100 XP (st compte par 50 XP). L'XP compte même avant l'achat.
// Pour ajouter des niveaux, les mettre à la fin : B.pass.got garde les numéros déjà récupérés.
// Récompenses : [rayon, objet] ou un nombre de pièces. Les objets marqués 'passe' dans SHOP ne sont ni vendus ni dans les coffres.
const PASS={prix:1000,par:2,lots:[['ballon','diamant'],50,['arme','glacons'],['perso','gorille'],50,['chapeau','feu'],['maillot','champion'],['arme','guitare'],75,['perso','sorciere'],['kart','soucoupe'],75,['arme','pizza'],['perso','plante'],100,['acc','jetpack'],['perso','samourai'],['arme','royal'],150,['perso','cristal'],
  100,['coffre',50],100,['coffre',100],['coffre',200],125,['coffre',100],150,['coffre',200],['perso','megarobot']]};
const XP=50,isBox=q=>lot(q)?.[0]==='coffre',left=()=>XP*(PASS.par*(tier()+1)-pas().st);
// Premium : récompenses en plus, rangées par niveau. Dans B.pass.got, un nombre = passe normal, 'p12' = Premium niveau 12
PASS.plus=5000;PASS.prem={2:100,4:['acc','aura'],6:['arme','comete'],8:['coffre',100],10:['perso','loup'],12:['kart','dragon'],14:200,16:['arme','foudre'],18:['ballon','feu'],20:['perso','pharaon'],22:['coffre',200],24:['chapeau','diademe'],26:300,28:['coffre',200],30:['perso','dragonor']};
const ALL=[...PASS.lots.keys(),...Object.keys(PASS.prem).map(n=>'p'+n)],isP=q=>typeof q==='string',lot=q=>isP(q)?PASS.prem[q.slice(1)]:PASS.lots[q],niv=q=>isP(q)?+q.slice(1):q+1,qk=v=>v[0]==='p'?v:+v;
const pas=()=>{const p=B.pass||={};p.st||=0;p.got||=[];return p},tier=()=>Math.min(PASS.lots.length,Math.floor(pas().st/PASS.par));
const palier=(k,id)=>{const q=ALL.find(q=>lot(q)[0]===k&&lot(q)[1]===id);return(isP(q)?'Premium':'Passe')+', niveau '+niv(q)},ou=(k,id)=>{const q=ALL.find(q=>lot(q)[0]===k&&lot(q)[1]===id);return`au niveau ${niv(q)} du Passe ${isP(q)?'Premium':'de combat'}`};
const ready=()=>ALL.filter(q=>(isP(q)?pas().prem:pas().own)&&niv(q)<=tier()&&!pas().got.includes(q)),premP=()=>pas().own?PASS.plus-PASS.prix:PASS.plus;
let pv=0; // 0 : récompenses du passe normal, 1 : Premium
let askP='';
R.passStars=n=>{
  const p=pas(),N=PASS.lots.length,max=N*PASS.par,a=tier();if(p.st>=max)return'';if(p.prem)n*=2;p.st=Math.min(max,p.st+n);R.saveBank();const b=tier();
  return`<p class="cupline"><b>+${n*XP} XP</b>. ${b>a?`Tu passes au <b>niveau ${b}</b> !${p.own?' Va voir tes récompenses à la boutique.':''}`:`Niveau ${b}, encore ${left()} XP pour le niveau ${b+1}.`}</p>`};
R.level=()=>tier();R.openPass=()=>{cat='passe';note='';R.go('shop')};
function buyPass(plus){
  const p=pas(),c=plus?premP():PASS.prix,nom=plus?'Passe Premium':'Passe de combat';if(plus?p.prem:p.own)return;
  if(B.coins<c){askP='';note=`Il te manque ${c-B.coins} pièces pour le ${nom}. Gagne des parties ou une Compétition !`;R.tone([[200,0,.2]],'sawtooth');return}
  const me=plus?'plus':'buy';if(askP!==me){askP=me;note=`Touche encore pour acheter le ${nom} à ${c} pièces.`;return}
  askP='';B.coins-=c;p.own=true;if(plus)p.prem=true;R.saveBank();const n=ready().length;note=`Le ${nom} est à toi ! `+(n?`Tu as déjà ${n} récompense${n>1?'s':''} à récupérer.`:'Joue des parties pour monter de niveau.');
  R.tone([[523,0,.12],[659,.11,.12],[784,.22,.12],[1047,.33,.4]],'triangle');
}
function claim(v){
  const q=v==='*'?v:qk(v),A=ready();
  if(q!=='*'&&A.includes(q)&&isBox(q)){pas().got.push(q);R.saveBank();openChest(lot(q)[1],true);return}
  const L=q==='*'?A.filter(q=>!isBox(q)):A.includes(q)?[q]:[];if(!L.length)return;paid();
  const got=L.map(q=>{const l=lot(q);pas().got.push(q);if(typeof l==='number'){B.coins+=l;return l+' pièces'}const key=own_(l[0],l[1]);if(!B.owned.includes(key))B.owned.push(key);return item(l[0],l[1])[1]});
  R.saveBank();note='Récupéré : '+got.join(', ')+' !';R.tone([[660,0,.1],[880,.1,.1],[1100,.2,.25]],'triangle');
}
function wear(k,id){if(k==='arme'){if(eq().includes(id))note=`${R.ARMES[id].n} est déjà dans tes 2 armes.`;else{main=R.ARMES[id].slot;takeArm(id)}}else{slot(k)[k]=id;note=`${item(k,id)[1]} : mis !`;R.saveBank()}}
const showPass=(t,i,l)=>{
  const p=pas(),n=PASS.lots.length,T=tier(),R_=ready(),easy=R_.filter(q=>!isBox(q)).length,end=T>=n,x=p.prem?2:1,mine=pv?p.prem:p.own,cnt=v=>R_.filter(q=>isP(q)===!!v).length,buy=pv?'plus':'buy';
  return`<div class="pz${pv?' prem':''}"><span class="lvb" aria-hidden="true"><small>Niveau</small>${T}</span><div><h2>${pv?'Passe Premium':'Passe de combat'}</h2><p>${end?`<b>Niveau ${n}, le maximum. Bravo !</b>`:`<b>${100-left()} / 100 XP</b> pour passer au niveau ${T+1}`}</p><i class="pbar"><i style="width:${end?100:100-left()}%"></i></i><p>Partie finie : ${50*x} XP. Victoire : ${100*x} XP.${p.prem?' <b>XP doublée !</b>':''}</p><p>${pv?`<b>XP doublée</b>, et 15 récompenses en plus : 3 skins, 2 armes et 4 objets introuvables ailleurs, 3 coffres et 600 pièces.${p.own?'':' Le passe normal est compris dedans.'}`:`${n} niveaux : 6 skins avec leur pouvoir, 4 armes et 5 objets introuvables ailleurs, 5 coffres et 975 pièces. Pas de date de fin.`}</p></div>
    ${mine?easy?`<button data-g="*">Tout récupérer (${easy})</button>`:`<span class="pown">${R_.length?'Ouvre tes coffres en bas':pv?'Le Premium est à toi':'Le passe est à toi'}</span>`:`<button data-g="${buy}">${askP===buy?'Sûr ? Touche encore':`Acheter <i class="coin"></i>${pv?premP():PASS.prix}`}</button>`}
    <div class="pvs" role="group" aria-label="Quel passe">${['Passe normal','Premium'].map((h,v)=>`<button data-z="${v}" aria-pressed="${pv===v}">${h}${cnt(v)?` (${cnt(v)})`:''}</button>`).join('')}</div></div>`
  +ALL.filter(q=>isP(q)===!!pv).map(q=>{const L=lot(q),N=niv(q),num=typeof L==='number',[k,id]=num?[]:L,bx=isBox(q),done=p.got.includes(q),can=R_.includes(q),on=!num&&!bx&&done&&(k==='arme'?eq().includes(id):slot(k)[k]===id);
    return`<button ${can?`data-g="${q}"`:done&&!num&&!bx&&!on?`data-w="${k}:${id}"`:'disabled'} class="${can?'can':done?'own':pv?'gold':''}${N===T+1&&!end?' now':''}"><em>Niveau ${N}</em>${num?'<i class="coin big"></i>':bx?chestSvg(id):pic(k,id,t,i,l)}<b>${num?L+' pièces':bx?CHEST[id].n:item(k,id)[1]}</b><small>${num?'Pièces':bx?'Gratuit à ouvrir':k==='perso'?'Skin : '+(R.POWERS?.[id]?.n||''):k==='arme'?'Arme '+(R.ARMES[id].slot?'lourde':'légère'):SHOP[k][0].replace(/[sx]$/,'')}</small><span>${can?bx?'Ouvrir':'Récupérer':done?num?'Reçu':bx?'Ouvert':on?'Porté':k==='arme'?'Emporter':'Mettre':N<=T?'Débloqué':'Niveau '+N}</span></button>`}).join('');
};
// ---------- les skins de la semaine ----------
// Chaque lundi, un nouveau thème : 1 skin vedette et 2 skins spéciaux. Après le dernier thème, on recommence au premier.
// Pour ajouter une semaine : dessine les skins dans ART ou VARI (index.html), puis ajoute une ligne ici.
const SEM=[['Neige',['bonhomme','Bonhomme de neige'],['chatneige','Chat des neiges'],['dragonglace','Dragon de glace']],
  ['Feu',['soleil','Roi Soleil'],['ninjafeu','Ninja de feu'],['robotlave','Robot de lave']],
  ['Bonbon',['cornet','Cornet de glace'],['licornementhe','Licorne menthe'],['pandabonbon','Panda bonbon']],
  ['Océan',['tortue','Tortue'],['requinor','Requin doré'],['pingouincorail','Pingouin corail']],
  ['Espace',['lunaire','Bonhomme Lune'],['alienrose','Alien rose'],['robotneon','Robot néon']],
  ['Jungle',['tigre','Tigre'],['grenouillebleue','Grenouille bleue'],['lionblanc','Lion blanc']]];
for(const[,...L]of SEM)L.forEach(([id,n],q)=>SHOP.perso[1].push([id,n,q?250:500,'semaine']));
const jour=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)},lundi=()=>Math.floor((jour()+3)/7)-2973; // 0 = semaine du 21 décembre 2026
const theme=(k=0)=>SEM[((lundi()+k)%SEM.length+SEM.length)%SEM.length],dispo=id=>theme().slice(1).some(x=>x[0]===id);
const showSem=(t,i,l)=>{
  const r=7-(jour()+3)%7,all=SHOP.perso[1],now=theme().slice(1).map(([id])=>all.find(x=>x[0]===id)),old=all.filter(x=>x[3]==='semaine'&&B.owned.includes(x[0])&&!dispo(x[0]));
  return`<div class="pz sem"><div><h2>Semaine ${theme()[0]}</h2><p>3 skins limités, en vente seulement cette semaine. Chacun a un pouvoir au Battle Royale.</p><p>Quand tu en achètes un, tu le gardes pour toujours. Si tu en rates un, il reviendra dans quelques semaines.</p></div><span class="tm">${r>1?`Encore ${r} jours`:'Dernier jour !'}</span></div>`
  +now.map(x=>card('perso',x,t,i,l)).join('')+`<h2 class="sec">Lundi prochain : semaine ${theme(1)[0]}</h2>`+(old.length?'<h2 class="sec">Mes autres skins limités</h2>'+old.map(x=>card('perso',x,t,i,l)).join(''):'');
};
let cat='perso',note='';
// clé d'achat : les karts, ballons et armes ont un préfixe, car « or » ou « flammes » existent dans plusieurs rayons
const own_=(k,id)=>k==='kart'||k==='ballon'||k==='arme'?k+'-'+id:id;
const look=()=>B.looks['00']||={};
function show(){
  const t=R.me(),i=0,l=look();
  $('purse').textContent=B.coins;
  $('sbig').innerHTML=R.sprite(t,i,1);$('sbig').className=t?'b':'';if(document.activeElement!==$('myname'))$('myname').value=R.nm(t,i);
  $('stabs').innerHTML=Object.entries(SHOP).map(([k,[n]])=>`<button data-c="${k}" aria-pressed="${k===cat}">${n}</button>`).join('');
  $('sgrid').className=cat==='coffre'?'big':'';
  if(cat==='semaine')$('sgrid').innerHTML=showSem(t,i,l);
  else if(cat==='passe')$('sgrid').innerHTML=showPass(t,i,l);
  else if(cat==='echange'){
    const mine=dblL(),want=SHOP.perso[1].filter(x=>x[3]!=='passe'&&x[3]!=='semaine'&&!B.owned.includes(x[0])).sort((a,b)=>cost(a)-cost(b));
    $('sgrid').innerHTML=`<div class="dbls"><h2>Tes doubles : ${nbDbl()}</h2><div>${mine.length?mine.map(([k,id,n,...r])=>`<figure>${pic(k,id,t,i,k==='perso'?{}:l)}<figcaption>${n}<b>x${dbl()[own_(k,id)]}</b></figcaption><button class="sell" data-v="${own_(k,id)}" aria-label="Vendre un double : ${n}">Vendre <i class="coin"></i>${resale([id,n,...r])}</button></figure>`).join(''):'<p>Tu n\'as pas encore de double. Ouvre des coffres ou des Méga packs pour en trouver !</p>'}</div>${mine.length?`<button class="sell all" data-v="*">${askV?'Sûr ? Touche encore':`Tout vendre <i class="coin"></i>${dblV()}`}</button>`:''}<h2>${want.length?'Choisis le personnage que tu veux':'Bravo, tu as tous les personnages !'}</h2></div>`
      +want.map(x=>`<button data-x="${x[0]}" class="${armed===x[0]?'on':nbDbl()<cost(x)?'poor':''}">${R.sprite(t,i,1,{perso:x[0]})}<b>${x[1]}</b><span>${armed===x[0]?'Confirmer ?':s_(cost(x))}</span></button>`).join('');
  }else if(cat==='coffre')$('sgrid').innerHTML=[200,100,50].map(p=>{const left=inChest(p).length;
    return`<button data-p="${p}" class="${B.coins<p?'poor':''}">${chestSvg(p)}<b>${CHEST[p].n}</b><p>${CHEST[p].d||'9 cartes à retourner : 1 personnage mythique, 3 armes et 5 autres objets'}. ${left?`Encore ${left} personnage${left>1?'s':''} à trouver ici.`:'Tu as tous ses personnages : le prochain sera un double.'} Chaque autre objet : 1 chance sur 2 d'être un double.</p><span><i class="coin"></i>${p}</span></button>`}).join('');
  else if(cat==='arme'){
    const L=[...BASE,...SHOP.arme[1]],have=L.filter(x=>mineA(x[0])),buy=L.filter(x=>!mineA(x[0])),row=(h,L)=>L.length?`<h2 class="sec">${h}</h2>`+L.map(x=>card('arme',x,t,i,l)).join(''):'';
    $('sgrid').innerHTML=kit()+row('Mes armes',have)+row('À acheter',buy);
  }
  else if(cat==='tenue')$('sgrid').innerHTML=Object.keys(R.TENUES).map(suit).join('');
  else if(cat==='favori'){
    const L=favs().map(f=>{const[k,id]=f.split(':');return[k,item(k,id)]}).filter(x=>x[1]);
    $('sgrid').innerHTML=L.map(([k,x])=>card(k,x,t,i,l)).join('')||'<div class="dbls"><div><p>Tu n\'as pas encore de favori. Touche le cœur d\'un objet pour le ranger ici !</p></div></div>';
  }else $('sgrid').innerHTML=SHOP[cat][1].filter(x=>x[3]!=='semaine'||B.owned.includes(x[0])).map(x=>card(cat,x,t,i,l)).join('');
  $('snote').textContent=note||(cat==='semaine'?'De nouveaux skins arrivent chaque lundi.':cat==='passe'?'Joue, gagne de l\'XP et monte jusqu\'au niveau 30.':cat==='tenue'?'Les tenues complètes des autres personnages. Tu ne paies que les objets qui te manquent.':cat==='favori'?'Tes objets préférés. Touche le cœur pour en enlever un.':cat==='arme'?'Choisis les 2 armes que tu emportes à la guerre, et améliore-les jusqu\'au niveau 10.':cat==='echange'?'Échange tes doubles contre un personnage que tu n\'as pas, ou vends-les pour des pièces.':cat==='coffre'?'Achète un coffre ou le Méga pack avec tes pièces et découvre ce qu\'il y a dedans !':'Touche un objet pour l\'acheter ou le mettre.');
}
$('shop').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(!d.x)armed='';if(!d.r)askR='';if(d.g!=='buy'&&d.g!=='plus')askP='';if(d.v!=='*')askV=false;
  if(d.f){const f=favs(),q=f.indexOf(d.f),n=item(...d.f.split(':'))[1];if(q<0){f.push(d.f);note=`${n} : ajouté à tes favoris !`;R.tone([[880,0,.08],[1175,.07,.14]],'triangle')}else{f.splice(q,1);note=`${n} : retiré de tes favoris.`}R.saveBank()}
  else if(d.g)d.g==='buy'||d.g==='plus'?buyPass(d.g==='plus'):claim(d.g);
  else if(d.z){pv=+d.z;note=''}
  else if(d.w)wear(...d.w.split(':'));
  else if(d.c){cat=d.c;note=''}
  else if(d.r)refund(d.r);
  else if(d.v)sell(d.v);
  else if(d.u)upgrade(d.u);
  else if(d.m){main=+d.m;note=`Choisis l'arme de la touche ${'OI'[main]}.`}
  else if(d.i&&d.k==='arme')takeArm(d.i);
  else if(d.i){
    const k=d.k,x=SHOP[k][1].find(x=>x[0]===d.i),[id,n,,ch]=x,p=price(x),l=slot(k),F=k,key=own_(k,id);
    if(l[F]===id){delete l[F];note=`${n} : retiré.`}
    else if(B.owned.includes(key)){l[F]=id;note=`${n} : mis !`}
    else if(ch==='semaine'&&!dispo(id))note=`${n} : ce skin limité n'est pas en vente cette semaine. Il reviendra !`;
    else if(ch==='passe')note=`${n} : ${ou(k,id)}.`;
    else if(B.coins>=p){paid()[key]=p;B.coins-=p;B.owned.push(key);l[F]=id;note=k==='ballon'?`${n} : acheté ! Il sera dans tes matchs de foot.`:k==='kart'?`${n} : acheté ! Tu le conduiras dans la course de karts.`:`${n} : acheté et mis ! Il est aussi sur ton personnage dans les jeux.`;R.tone([[660,0,.1],[880,.1,.1],[1100,.2,.25]],'triangle')}
    else{note=`Il te manque ${p-B.coins} pièces pour : ${n}.${ch>0?` Tu peux aussi l'échanger contre ${s_(cost(x))}.`:' Gagne des parties !'}`;R.tone([[200,0,.2]],'sawtooth')}
    R.saveBank();
  }else if(d.p){const p=+d.p;if(B.coins<p){note=`Il te manque ${p-B.coins} pièces pour l\'ouvrir. Gagne des parties !`;R.tone([[200,0,.2]],'sawtooth')}else{openChest(p);show();return}}
  else if(d.t)buySuit(d.t);
  else if(d.x)trade(d.x);
  else return;
  const f=d.z?`[data-z="${d.z}"]`:d.g||d.w?d.w?`[data-c="passe"]`:`[data-g="${d.g}"]`:d.u?`[data-u="${d.u}"]`:d.v?`[data-v="${d.v}"]`:d.r?`[data-r="${d.r}"]`:d.m?`[data-m="${d.m}"]`:d.t?`[data-t="${d.t}"]`:d.f?`[data-f="${d.f}"]`:d.x?`[data-x="${d.x}"]`:d.p?`[data-p="${d.p}"]`:d.i?`[data-k="${d.k}"][data-i="${d.i}"]`:`[data-c="${d.c}"]`;
  show();$('shop').querySelector(f)?.focus({preventScroll:true});
});
$('myname').addEventListener('input',e=>R.setName(e.target.value));
$('shome').onclick=()=>R.home();
R.showShop=()=>{note='';show()};
}
