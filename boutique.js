// La boutique : pièces, objets achetés et tenue de chaque joueur
{
const $=i=>document.getElementById(i),R=window.RVB,B=R.bank;
// Pour ajouter un objet : dessine-le dans ART (index.html), puis ajoute sa ligne ici : [identifiant, nom, prix]
// 4e valeur (50, 100 ou 200) : personnage spécial de ce coffre ; acheté directement, il coûte le prix de DIRECT
const SHOP={
  casier:['Mon casier',[]],
  passe:['Passe de combat',[]],
  cadeau:['Calendrier',[]],
  semaine:['Skins et armes limités',[]],
  coffre:['Coffres et pack',[]],
  echange:['Doubles',[]],
  favori:['Favoris',[]],
  arme:['Armes',[['double','Double jet',30],['eventail','Éventail',35],['arroseur','Arroseur',40],['rebond','Lance-balles',45],['sniper','Sniper de peinture',60],['fusee','Fusée de peinture',80],
    ['sarbacane','Sarbacane',30],['bulles','Lance-bulles',35],['etoiles','Lance-étoiles',45],['confettis','Canon à confettis',45],['abeilles','Lance-abeilles',60],['trident','Triple trident',55],['flipper','Super flipper',60],['laser','Rayon arc-en-ciel',70],['souffle','Souffle de dragon',70],['pasteque','Lance-pastèque',80],['artifice','Feu d\'artifice',90],['tornado','Tornade magique',100],
    ['popcorn','Lance-popcorn',40],['crayons','Lance-crayons',50],['jeteau','Super jet d\'eau',65],['bowling','Boule de bowling',75],['gateau','Lance-gâteau',85],['neige','Canon à neige',95],
    ['glacons','Lance-glaçons',0,'passe'],['guitare','Guitare électrique',0,'passe'],['pizza','Lance-pizza',0,'passe'],['royal','Canon royal',0,'passe'],['comete','Lance-comètes',0,'passe'],['foudre','Canon foudre',0,'passe']]],
  tenue:['Tenues',[]],
  perso:['Personnages',[['krakenroi','Kraken',500],['krakenor','Roi Kraken doré',1000],['ninja','Ninja',10],['chat','Chat',10],['robot','Robot',15],['alien','Alien',15],['panda','Panda',20],['dragon','Dragon',30],
    ['grenouille','Grenouille',10],['pingouin','Pingouin',15],['lion','Lion',15],['pirate','Pirate',20],['zombie','Zombie',20],['licorne','Licorne',30],
    ['fantome','Fantôme',0,50],['requin','Requin',0,50],['momie','Momie',0,50],['astronaute','Astronaute',0,100],['or','Champion en or',0,100],['galaxie','Galaxie',0,100],['phenix','Phénix',0,200],['yeti','Yéti',0,200],['cyborg','Cyborg',0,200],
    ['citrouille','Citrouille',0,50],['lave','Monstre de lave',0,100],['dino','Dinosaure',0,200],['vampire','Vampire',0,200],['poulpe','Poulpe géant',0,200],
    ['gorille','Gorille',0,'passe'],['sorciere','Sorcière',0,'passe'],['plante','Plante carnivore',0,'passe'],['samourai','Samouraï',0,'passe'],['cristal','Dragon de cristal',0,'passe'],['megarobot','Méga robot',0,'passe'],['loup','Loup-garou',0,'passe'],['pharaon','Pharaon',0,'passe'],['dragonor','Dragon d\'or',0,'passe']]],
  chapeau:['Chapeaux',[['redblue','Couronne RedBlue',300],['casquette','Casquette',5],['fete','Chapeau de fête',5],['noel','Bonnet de Noël',10],['viking','Casque viking',10],['sorcier','Chapeau de sorcier',15],['couronne','Couronne',25],
    ['cowboy','Chapeau de cow-boy',10],['toque','Toque de chef',10],['fleurs','Couronne de fleurs',10],['helice','Casquette à hélice',15],['hautdeforme','Haut-de-forme',15],['aureole','Auréole',20],['lapin','Oreilles de lapin',10],['pompier','Casque de pompier',15],['fusee','Chapeau fusée',25],['feu','Couronne de feu',0,'passe'],['diademe','Couronne de diamants',0,'passe']]],
  acc:['Accessoires',[['lunettes','Lunettes de soleil',5],['moustache','Moustache',5],['noeud','Nœud papillon',5],['echarpe','Écharpe',10],['masque','Masque de héros',10],['cape','Cape',15],
    ['clown','Nez de clown',5],['coeurs','Lunettes cœur',10],['barbe','Grande barbe',10],['casque','Casque audio',15],['medaille','Médaille',15],['ailes','Ailes',25],['plongee','Masque de plongée',10],['stars','Lunettes étoiles',15],['perroquet','Perroquet',25],['jetpack','Jetpack',0,'passe'],['aura','Aura dorée',0,'passe']]],
  maillot:['Maillots',[['rayures','Maillot rayé',5],['etoile','Maillot étoile',10],['eclair','Maillot éclair',10],['armure','Armure dorée',20],
    ['coeur','Maillot cœur',5],['camouflage','Camouflage',10],['flammes','Maillot flammes',15],['arcenciel','Arc-en-ciel',15],['smoking','Smoking',20],['damier','Maillot damier',10],['vagues','Maillot vagues',10],['squelette','Squelette',20],['champion','Maillot de champion',0,'passe']]],
  kart:['Karts',[['rose','Kart bonbon',10],['jungle','Kart jungle',10],['course','Kart de course',15],['nuit','Kart étoilé',15],['flammes','Kart flammes',20],['arc','Kart arc-en-ciel',20],['or','Kart en or',35],['glace','Kart de glace',15],['tigre','Kart tigre',20],['lave','Kart de lave',30],['soucoupe','Kart soucoupe',0,'passe'],['dragon','Kart dragon',0,'passe']]],
  parachute:['Parachute',[]],
  esprit:['Esprits',Object.entries(R.ESPRITS).sort((a,b)=>R.espRang(b[0])-R.espRang(a[0])).map(([id,e])=>[id,e.n,0,'esprit'])], // à trouver dans les coffres, jamais en vente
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
  const star=got[0],cards=[...got.slice(1).sort((a,b)=>a[3]-b[3]),star],left=new Set(cards.keys()),esp=got.find(g=>g[0]==='esprit');
  const box=$('pbox'),end=()=>{const z=!left.size;$('pall').hidden=z;$('pwear').hidden=$('pok').hidden=!z;$('pmsg').textContent=z?(esp?`Incroyable ! ${esp[2]} est à toi. Va le mettre dans l'onglet Esprits !`:star.dbl?`Pack ouvert ! Tu as maintenant ${s_(nbDbl())} à échanger.`:`Incroyable ! Tu as trouvé ${star[2]} !`):`Touche les cartes pour les retourner. Encore ${left.size} !`};
  const flip=q=>{if(!left.delete(q))return;const[k,id,n,pr]=cards[q],r=q===cards.length-1?3:k==='esprit'?[0,1,2,4,3][R.espRang(id)]:pr>=70?4:pr>=25?2:pr>=15?1:0,b=$('pcards').children[q];
    b.className='up r'+r;b.style.animationDelay='0s';b.removeAttribute('aria-label');b.innerHTML=`${pic(k,id,t,i,l)}<b>${n}</b><small>${cards[q].dbl?'Double !':k==='esprit'?R.ESPR[R.espRang(id)][0]:['Commun','Rare','Épique','Mythique','Légendaire'][r]}</small>${k==='arme'?'<em>Arme</em>':k==='esprit'?'<em>Esprit !</em>':''}`;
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
// tire au sort le contenu d'un coffre et le donne au joueur
function tirage(p){
  paid(); // fige les anciens achats avant d'ajouter des objets de coffre
  // le personnage est nouveau tant qu'il en reste ; chaque autre objet a 1 chance sur 2 d'être un double
  const star=pick(inChest(p).length?inChest(p):SHOP.perso[1].filter(x=>x[3]===p)),mine=g=>B.owned.includes(own_(g[0],g[1]));
  const all=Object.entries(SHOP).flatMap(([k,[,l]])=>l.filter(x=>!x[3]).map(x=>[k,...x])),A=CHEST[p].a||0,got=[['perso',...star]];
  const draw=(L,n)=>{const old=L.filter(mine),fresh=L.filter(g=>!mine(g));while(n-->0)got.push(pick(fresh.length&&(!old.length||Math.random()<.5)?fresh:old))};
  draw(A?all.filter(g=>g[0]==='arme'):[],A);draw(A?all.filter(g=>g[0]!=='arme'):all,CHEST[p].k-A);
  const es=R.tireEsprit(p,id=>B.owned.includes('esprit-'+id));if(es)got[got.length-1]=['esprit',es,'Esprit '+R.ESPRITS[es].n,99]; // il prend la place du dernier objet
  for(const g of got){const key=own_(g[0],g[1]);if(mine(g)){g.dbl=true;dbl()[key]=(dbl()[key]||0)+1}else B.owned.push(key)}
  return got;
}
function openChest(p,free){
  const got=tirage(p),star=got[0].slice(1);if(!free)B.coins-=p;R.saveBank();$('lwear').hidden=false;$('loot').className='';
  const t=R.me(),i=0,l=look();
  note='';found='Trouvé : '+got.map(g=>g[2]+(g.dbl?' (double)':'')).join(', ')+'.'; // affiché seulement après l'ouverture
  if(p===200)return openPack(got,t,i,l);
  $('lt').textContent=CHEST[p].n;$('lbox').innerHTML=chestSvg(p);
  $('lgot').innerHTML=got.map(([k,id,n],q)=>`<div>${pic(k,id,t,i,l)}<b>${n}</b><small>${got[q].dbl?'Double !':k==='esprit'?R.ESPR[R.espRang(id)][0]:q?SHOP[k][0]:p===100?'Légendaire':'Rare'}</small></div>`).join('');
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
  // les armes limitées RedBlue : lim = réservées au joueur, les robots ne les ont pas ; voir LIM pour les semaines
  rbblaster:{lim:1,n:'Blaster RedBlue',slot:0,ammo:12,load:1.4,gap:.3,dmg:22,v:560,l:.85,side:[-8,8],d:'2 tirs rapides à la fois',p:[['M-20 -9h32v8h-32z','#e0232e'],['M-20 1h32v8h-32z','#1558e6'],['M-16 9h9v9h-9z','#1c1330'],['M-15 -14h14v5h-14z','#ffd21f'],['M-8 -4a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z','#fff'],['M12 -10h7v9h-7zM12 1h7v9h-7z','#ffd21f']]},
  rbcanon:{lim:1,n:'Méga canon RedBlue',slot:1,ammo:4,load:2.2,gap:.75,dmg:85,v:480,l:.95,rad:110,d:'Une énorme explosion',p:[['M-22 -11h18v11h-18z','#e0232e'],['M-22 0h18v11h-18z','#1558e6'],['M-4 -11h16v11h-16z','#1558e6'],['M-4 0h16v11h-16z','#e0232e'],['M-7 -13h5v26h-5z','#ffd21f'],['M-17 11h9v8h-9z','#1c1330'],['M12 -15h9v30h-9z','#ffd21f'],['M-15 -4h6v8h-6z','#fff']]},
  rbarc:{lim:1,n:'Arc RedBlue',slot:0,ammo:9,load:1.5,gap:.42,dmg:60,v:780,l:.95,sz:6,d:'Des flèches rapides et très fortes',p:[['M-3 -19q17 5 17 19h-6q0 -10 -13 -14z','#e0232e'],['M-3 19q17 -5 17 -19h-6q0 10 -13 14z','#1558e6'],['M-6 -18h2.500v36h-2.500z','#fff'],['M-20 -1.500h34v3h-34z','#8a5a30'],['M-22 -5h7l3 5l-3 5h-7l3 -5z','#ffd21f'],['M13 -5l9 5l-9 5z','#ffd21f']]},
  rbfusee:{lim:1,n:'Double fusée RedBlue',slot:1,ammo:3,load:2.7,gap:.9,dmg:48,v:320,l:2.1,side:[-13,13],home:1,rad:75,d:'2 fusées qui suivent l\'adversaire',p:[['M-20 -13h28v11h-28z','#e0232e'],['M-20 2h28v11h-28z','#1558e6'],['M-20 -15h5v30h-5z','#ffd21f'],['M-9 -15h5v30h-5z','#1c1330'],['M-14 13h8v6h-8z','#1c1330'],['M8 -13h5q7 5.500 0 11h-5z','#fff'],['M8 2h5q7 5.500 0 11h-5z','#fff']]},
  rbeclair:{lim:1,n:'Éclairs RedBlue',slot:0,ammo:8,load:1.6,gap:.42,dmg:26,v:450,l:1.3,fan:[-.13,0,.13],home:1,sz:7,d:'3 éclairs qui suivent l\'adversaire',p:[['M-20 -7h26v7h-26z','#e0232e'],['M-20 0h26v7h-26z','#1558e6'],['M-16 7h8v10h-8z','#1c1330'],['M-3 -17h10l-5 9h7l-15 18l4 -12h-7z','#ffd21f'],['M6 -9h5v18h-5z','#fff'],['M11 -6l10 3l-6 3l6 3l-10 3z','#ffd21f']]},
  rblaser:{lim:1,n:'Super laser RedBlue',slot:1,ammo:9,load:2.2,gap:.32,dmg:27,v:900,l:.9,side:[-7,7],sz:6,d:'2 rayons ultra rapides',p:[['M-22 -8h20v16h-20z','#f3f5fb'],['M-18 -4h8v8h-8z','#ffd21f'],['M-2 -9h17v8h-17z','#e0232e'],['M-2 1h17v8h-17z','#1558e6'],['M-16 8h8v9h-8z','#1c1330'],['M-4 -11h5v22h-5z','#1c1330'],['M15 -8h6v6h-6zM15 2h6v6h-6z','#5df2ff']]},
  rbboomerang:{lim:1,n:'Boomerang RedBlue',slot:0,ammo:8,load:1.5,gap:.38,dmg:46,v:560,l:1.9,bo:5,sz:9,d:'Rebondit 5 fois',p:[['M-14 -17q8 -3 13 2l18 15h-13l-11 -8q-4 -3 -7 -1z','#e0232e'],['M-14 17q8 3 13 -2l18 -15h-13l-11 8q-4 3 -7 1z','#1558e6'],['M-15 -18l6 -1l2 8l-7 1zM-15 18l6 1l2 -8l-7 -1z','#ffd21f'],['M7 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z','#fff']]},
  rbsniper:{lim:1,n:'Sniper RedBlue',slot:1,ammo:4,load:2.4,gap:.9,dmg:95,v:950,l:1,sz:6,d:'Le tir le plus fort, de très loin',p:[['M-24 -2h14v10h-9v6h-5z','#1558e6'],['M-10 -2h20v7h-20z','#e0232e'],['M10 -1h9v5h-9z','#1c1330'],['M-9 -13h16v8h-16z','#ffd21f'],['M5 -13h4v8h-4z','#5df2ff'],['M-6 5h7v9h-7z','#1c1330'],['M19 -4h5v11h-5z','#ffd21f']]},
  rbetoile:{lim:1,n:'Étoiles RedBlue',slot:0,ammo:6,load:1.7,gap:.48,dmg:21,v:500,l:.75,fan:[-.24,-.12,0,.12,.24],sz:7,d:'5 étoiles à la fois',p:[['M-22 -6h18v7h-18z','#e0232e'],['M-22 1h18v7h-18z','#1558e6'],['M-19 8h8v9h-8z','#1c1330'],['M6 -17l4.500 10.500l11.500 1l-8.700 7.500l2.700 11.200l-10 -6l-10 6l2.700 -11.200l-8.700 -7.500l11.500 -1z','#ffd21f'],['M2 -2a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z','#fff']]},
  rbtornade:{lim:1,n:'Tornade RedBlue',slot:1,ammo:4,load:2.6,gap:.8,dmg:72,v:310,l:2.4,home:1,bo:3,rad:75,d:'Suit, rebondit et explose',p:[['M-22 -5h30v11h-30z','#1c1330'],['M-4 -16h25v7h-25z','#e0232e'],['M-1 -9h19v6h-19z','#1558e6'],['M3 -3h13v6h-13z','#e0232e'],['M6 3h9v6h-9z','#1558e6'],['M8 9h5v7h-5z','#ffd21f'],['M-17 6h8v10h-8z','#ffd21f']]},
  rbbulles:{lim:1,n:'Bulles RedBlue',slot:0,ammo:22,load:1.7,gap:.15,dmg:20,v:320,l:1.5,spr:.16,sz:12,d:'Une pluie de grosses bulles',p:[['M-22 -6h22v7h-22z','#1558e6'],['M-22 1h22v7h-22z','#e0232e'],['M-18 8h8v9h-8z','#1c1330'],['M0 -4h6v9h-6z','#ffd21f'],['M6 0a8 8 0 1 0 16 0a8 8 0 1 0 -16 0z','#5df2ff'],['M-14 -13a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z','#e0232e'],['M0 -14a4 4 0 1 0 8 0a4 4 0 1 0 -8 0z','#1558e6'],['M9 -4h4v3h-4z','#fff']]},
  rbdragon:{lim:1,n:'Dragon RedBlue',slot:1,ammo:44,load:2.5,gap:.07,dmg:15,v:430,l:.52,spr:.22,sz:10,d:'Un énorme nuage de peinture',p:[['M-22 -5h16v13h-16z','#1558e6'],['M-8 -11h15l14 6h-13l7 5h-23z','#e0232e'],['M-8 0h22l6 8h-28z','#1558e6'],['M-7 -11l-2 -8l8 6zM2 -11l1 -8l6 9z','#ffd21f'],['M-17 8h8v9h-8z','#1c1330'],['M0 -8h5v4h-5z','#fff'],['M9 -4l2 4l2 -4zM14 0l2 -4l2 4z','#fff']]},
  popcorn:{n:'Lance-popcorn',slot:0,ammo:16,load:1.7,gap:.18,dmg:21,v:430,l:.7,spr:.2,sz:8,d:'Des popcorns partout',p:[['M-20 -7h24l-3 17h-18z','#fff'],['M-16 -7h4l1 17h-3zM-8 -7h4v17h-4zM0 -7h4l-3 17h-3z','#e0232e'],['M-20 -10a5 5 0 1 0 10 0a5 5 0 1 0 -10 0zM-12 -13a5 5 0 1 0 10 0a5 5 0 1 0 -10 0zM-4 -10a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z','#ffe9a0'],['M2 -3h11v8h-11z','#ffb52e'],['M13 -6h7v14h-7z','T']]},
  crayons:{n:'Lance-crayons',slot:0,ammo:9,load:1.5,gap:.4,dmg:23,v:640,l:.85,side:[-9,9],sz:5,d:'2 crayons à la fois',p:[['M-20 -10h24v8h-24z','#ffd21f'],['M-20 3h24v8h-24z','#39c46b'],['M-20 -10h5v8h-5zM-20 3h5v8h-5z','#ff7cc4'],['M4 -10l8 4l-8 4zM4 3l8 4l-8 4z','#f3d3a5'],['M12 -9h7v19h-7z','T'],['M-12 -13h6v27h-6z','#6b3a00']]},
  jeteau:{n:'Super jet d\'eau',slot:0,ammo:30,load:1.9,gap:.09,dmg:13,v:560,l:.75,spr:.07,sz:6,d:'Un jet rapide et précis',p:[['M-20 -3h30v10h-30z','#12d6b0'],['M-14 -14h18v11h-18z','#39c0ff'],['M-11 -11h5v5h-5z','#fff'],['M-15 7h8v10h-8z','#0b7f86'],['M10 -1h5v6h-5z','#ffd21f'],['M15 -4h6v12h-6z','T']]},
  bowling:{n:'Boule de bowling',slot:1,ammo:4,load:2.2,gap:.75,dmg:68,v:380,l:2.4,bo:5,sz:14,d:'Une grosse boule qui rebondit',p:[['M-22 -6h18v13h-18z','#b0652f'],['M-17 7h8v9h-8z','#6b3a00'],['M-6 0a12 12 0 1 0 24 0a12 12 0 1 0 -24 0z','#4a2fa8'],['M2 -5a2 2 0 1 0 4 0a2 2 0 1 0 -4 0zM8 -6a2 2 0 1 0 4 0a2 2 0 1 0 -4 0zM6 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0z','#fff'],['M-9 -9h5v19h-5z','T']]},
  gateau:{n:'Lance-gâteau',slot:1,ammo:3,load:2.5,gap:.95,dmg:72,v:370,l:1.05,rad:105,d:'Splash ! De la crème partout',p:[['M-20 0h28v12h-28z','#d98a3d'],['M-20 -7h28v8h-28z','#ff9fd0'],['M-20 3h28v3h-28z','#fff'],['M-9 -15h4v8h-4z','#39d3ff'],['M-7 -20q4 4 0 6q-4 -2 0 -6z','#ffd21f'],['M-16 12h7v6h-7z','#8a5200'],['M8 -9h8v22h-8z','T']]},
  neige:{n:'Canon à neige',slot:1,ammo:5,load:2.4,gap:.65,dmg:30,v:450,l:.9,fan:[-.16,0,.16],rad:45,sz:10,d:'3 boules de neige qui éclatent',p:[['M-22 -8h26v17h-26z','#8fd3ff'],['M-17 -8h4v17h-4zM-7 -8h4v17h-4z','#fff'],['M-18 9h8v8h-8z','#3b78b8'],['M4 -11h8v23h-8z','T'],['M12 0a5 5 0 1 0 10 0a5 5 0 1 0 -10 0z','#fff']]},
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
const pic=(k,id,t,i,l)=>k==='kart'?kartSvg(t,i,id):k==='ballon'?ballSvg(id):k==='arme'?armeSvg(t,id):k==='esprit'?R.espSvg(id):R.sprite(t,i,1,{...l,[k]:id});
// le ballon et les armes sont les mêmes pour tout le monde ; le reste habille « mon personnage » (le numéro 1 de mon clan)
const slot=k=>k==='ballon'||k==='esprit'?B.looks.jeu||={}:look();
// armes : on garde toutes celles qu'on a ; eq() = les 2 emportées, main = la touche qu'on est en train de régler (0 = O, 1 = I)
const BASE=[['pistolet','Pistolet',0],['canon','Gros canon',0]],item=(k,id)=>(k==='arme'?[...BASE,...SHOP.arme[1]]:SHOP[k]?.[1]||[]).find(x=>x[0]===id);
let main=0;
// remboursement : paid[clé] = pièces payées. Ce qui vient d'un coffre ou d'un échange n'est pas remboursé (sinon : pièces à l'infini)
let askR='';
const paid=()=>{
  if(!B.paid){B.paid={};for(const[k,[,L]]of Object.entries(SHOP))for(const x of L)if(!x[3]&&B.owned.includes(own_(k,x[0])))B.paid[own_(k,x[0])]=x[2]}
  // B.pd[clé] = heure de l'achat : après 24 heures, on ne peut plus rembourser. Un ancien achat sans heure a 24 heures à partir de maintenant.
  const D=B.pd||={},t=Date.now();let ch=false;for(const c of Object.keys(B.paid)){if(!D[c]||D[c]>t){D[c]=t;ch=true}else if(t-D[c]>=DELAI){delete B.paid[c];delete D[c];ch=true}}
  if(ch)R.saveBank();return B.paid};
const DELAI=24*36e5,achat=(key,p)=>{paid()[key]=p;(B.pd||={})[key]=Date.now()};
const reste=L=>{const m=Math.max(1,Math.ceil(Math.min(...L.filter(([k,id])=>paid()[own_(k,id)]).map(([k,id])=>B.pd[own_(k,id)]+DELAI-Date.now()))/6e4));return m>60?`encore ${Math.floor(m/60)} h`:`encore ${m} min`};
const val=(k,id)=>{const key=own_(k,id),v=paid()[key]||0;return v&&k==='arme'&&!dbl()[key]?v+spent(id):v}; // une arme est remboursée avec ses améliorations
const back=L=>L.reduce((a,[k,id])=>a+val(k,id),0);
const rbtn=(ref,L)=>{const v=back(L);return v?`<button class="rb" data-r="${ref}">${askR===ref?'Sûr ? Touche encore':`<span style="white-space:nowrap;background:none;padding:0;color:inherit">Rembourser <i class="coin"></i>${v}</span><small>${reste(L)}</small>`}</button>`:''};
function refund(ref){
  const[k0,id0]=ref.split(':'),L=(k0==='tenue'?Object.entries(R.TENUES[id0]):[[k0,id0]]).filter(([k,id])=>paid()[own_(k,id)]),v=back(L);
  if(!v){note='Trop tard : on peut rembourser un achat seulement pendant 24 heures.';return}
  if(askR!==ref){askR=ref;note=`Touche encore « Rembourser » pour rendre ${L.map(([k,id])=>item(k,id)[1]).join(', ')} et récupérer ${v} pièces.`;return}
  askR='';
  for(const[k,id]of L){
    const key=own_(k,id);B.coins+=val(k,id);delete paid()[key];delete B.pd[key];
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
  if(ch==='semaine'&&!dispo(id)&&!mineA(id)){note=`${n} : cette arme limitée n'est pas en vente cette semaine.`;return}
  if(!mineA(id)){
    if(B.coins<p){note=`Il te manque ${p-B.coins} pièces pour : ${n}. Gagne des parties !`;R.tone([[200,0,.2]],'sawtooth');return}
    achat('arme-'+id,p);B.coins-=p;B.owned.push('arme-'+id);note=`${n} : achetée ! Elle est dans tes armes. Touche-la encore pour l'emporter.`;R.tone([[660,0,.1],[880,.1,.1],[1100,.2,.25]],'triangle');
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
  else{for(const[k,x]of lack(q))achat(own_(k,x[0]),price(x));B.coins-=p;B.owned.push(...lack(q).map(([k,x])=>own_(k,x[0])));B.looks['00']={...R.TENUES[q]};note=`Tenue de ${n} : ${p?'achetée et mise':'mise'} !`;R.tone([[660,0,.1],[880,.1,.1],[1100,.2,.25]],'triangle')}
  R.saveBank();
}
// ---------- la rareté des skins : plus un skin est rare, plus ses attaques font de dégâts ----------
const RARE=[['Commun',0,'#d9d6e8'],['Rare',10,'#7db4ff'],['Épique',20,'#c78bff'],['Légendaire',30,'#ffb52e'],['Mythique',40,'#ff7ac0'],['Suprême',50,'#ffd21f'],['Ultime',60,'#5df2ff']];
let rang=null;
const rarete=id=>{ // 0 à 6
  if(!id)return 0;
  if(!rang){rang={};for(const x of SHOP.perso[1])rang[x[0]]=['krakenroi','krakenor'].includes(x[0])?6:x[3]==='semaine'?3:x[3]?({50:1,100:2,200:3})[x[3]]||3:x[2]>=20?1:0;
    for(const s of R.SAISONS){for(const l of s.lots)if(l[0]==='perso')rang[l[1]]=3;for(const l of Object.values(s.prem))if(l[0]==='perso')rang[l[1]]=4}
    for(const[id,v]of Object.entries(R.VARI))if(v[2]&&rang[id])rang[id]=v[2]>1?6:5}
  return rang[id]||0};
R.rarete=id=>RARE[rarete(id)];R.force=u=>u?(1+RARE[rarete(R.tenue(u.t,u.i).perso)][1]/100)*(u.human&&u.t===R.me()?1+R.esp('force'):1):1;
const etiq=id=>{const[n,d,c]=R.rarete(id);return`<small class="rar" style="background:${c}">${n}${d?` : dégâts +${d} %`:''}</small>`};
// ---------- les parachutes : un motif et deux couleurs, au choix et gratuits ----------
const MOTIFS={raies:'Rayures',damier:'Damier',pois:'Pois',etoiles:'Étoiles',coeurs:'Cœurs',eclairs:'Éclairs',sourires:'Sourires',flammes:'Flammes',spirale:'Spirale',anneaux:'Anneaux',quartiers:'Quartiers',arc:'Arc-en-ciel',uni:'Tout simple'};
const TEINTES=[['#e0232e','Rouge'],['#ff8a1f','Orange'],['#ffd21f','Jaune'],['#54b948','Vert'],['#12d6b0','Turquoise'],['#39c0ff','Bleu ciel'],['#1558e6','Bleu'],['#7a2fd0','Violet'],['#ff5fb0','Rose'],['#8a5a30','Marron'],['#ffffff','Blanc'],['#1c1330','Noir']];
const chute=()=>{const j=B.looks.jeu||={};return j.chute||={m:'raies',a:R.me()?'#1558e6':'#e0232e',b:'#ffffff'}};
R.chute=u=>u.human?chute():{m:Object.keys(MOTIFS)[(u.i*3+u.t*5)%10],a:u.t?'#1558e6':'#e0232e',b:['#ffffff','#ffd21f','#1c1330'][u.i%3]}; // les robots gardent la couleur de leur clan
const FORME={etoiles:'M0 -20L6 -7L20 -6L9 3L12 17L0 9L-12 17L-9 3L-20 -6L-6 -7Z',coeurs:'M0 18L-17 1Q-22 -14 -9 -17Q-2 -17 0 -8Q2 -17 9 -17Q22 -14 17 1Z',eclairs:'M5 -22L-14 4H-2L-6 22L14 -5H2Z'};
const toiles={};
R.toile=o=>toiles[o.m+o.a+o.b]||=(()=>{ // le tissu à plat : 1024 de tour, le haut de la voile en haut
  const v=document.createElement('canvas'),W=v.width=1024,h=v.height=256,x=v.getContext('2d');x.fillStyle=o.a;x.fillRect(0,0,W,h);x.fillStyle=o.b;
  const sur=(n,ys,f)=>ys.forEach(([y,z],q)=>{for(let k=0;k<n;k++){x.save();x.translate((k+(q%2?.5:0)+.25)*W/n,y);x.scale(z,z);f(k);x.restore()}});
  if(o.m==='raies')for(let k=0;k<12;k+=2)x.fillRect(k*W/12,0,W/12,h);
  else if(o.m==='damier')for(let k=0;k<16;k++)for(let q=0;q<4;q++){if((k+q)%2)x.fillRect(k*W/16,q*h/4,W/16,h/4)}
  else if(o.m==='pois')sur(10,[[95,.9],[165,1.1],[232,1]],()=>{x.beginPath();x.arc(0,0,19,0,7);x.fill()});
  else if(FORME[o.m]){const p=new Path2D(FORME[o.m]);sur(8,[[110,1.3],[196,1.8]],()=>x.fill(p))}
  else if(o.m==='sourires')sur(5,[[165,1]],()=>{x.fillStyle=o.b;x.beginPath();x.arc(0,0,62,0,7);x.fill();x.fillStyle=o.a;for(const q of[-1,1]){x.beginPath();x.ellipse(q*22,-16,8,13,0,0,7);x.fill()}x.beginPath();x.arc(0,8,34,0,Math.PI);x.fill()});
  else if(o.m==='flammes')for(let k=0;k<12;k++){const X=k*W/12,y=k%2?70:125;x.beginPath();x.moveTo(X-8,h);x.quadraticCurveTo(X+8,190,X+43,y);x.quadraticCurveTo(X+78,190,X+94,h);x.fill()}
  else if(o.m==='spirale')for(let k=-4;k<8;k++){x.beginPath();x.moveTo(k*W/8,0);x.lineTo(k*W/8+W/16,0);x.lineTo(k*W/8+W/16+W/4,h);x.lineTo(k*W/8+W/4,h);x.fill()}
  else if(o.m==='anneaux')for(let q=1;q<6;q+=2)x.fillRect(0,q*h/6,W,h/6);
  else if(o.m==='quartiers')for(let k=0;k<4;k+=2)x.fillRect((k+.5)*W/4,0,W/4,h);
  else if(o.m==='arc')['#e0232e','#ff8a1f','#ffd21f','#54b948','#39c0ff','#1558e6','#7a2fd0'].forEach((c,q)=>{x.fillStyle=c;x.fillRect(0,q*h/7,W,h/7+1)});
  else x.fillRect(0,h*.86,W,h*.14);
  return v})();
// la voile vue de côté, calculée point par point à partir du tissu
const voile2d=(cv,o)=>{const w=cv.width,h=cv.height,x=cv.getContext('2d'),I=x.createImageData(w,h),T=R.toile(o),D=T.getContext('2d').getImageData(0,0,1024,256).data,A=Math.PI*.42,c0=Math.cos(A),rx=w/2-3;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const c=1-(j+1)/h*(1-c0),th=Math.acos(c),q=(i-w/2)/rx*Math.sin(A)/Math.sin(th);if(Math.abs(q)>1)continue;
    const u=((Math.asin(q)/TAU_+.5)*1024|0)%1024,v=Math.min(255,th/A*255|0),k=(v*1024+u)*4,n=(j*w+i)*4,l=.72+.28*Math.sqrt(1-q*q);for(let z=0;z<3;z++)I.data[n+z]=D[k+z]*l;I.data[n+3]=255}
  x.putImageData(I,0,0)},TAU_=Math.PI*2;
const showChute=(t,i)=>{const o=chute(),pal=(k,n)=>`<h3>${n}</h3><div class="pal">${TEINTES.map(([c,m])=>`<button data-h="${k}:${c}" style="background:${c}" aria-pressed="${o[k]===c}" aria-label="${n} : ${m}"></button>`).join('')}</div>`;
  return`<div class="atel"><div class="vue"><canvas id="chv" width="320" height="170"></canvas><svg class="fils" viewBox="0 0 320 90" preserveAspectRatio="none" aria-hidden="true"><path d="M4 0L160 88L58 0M112 0L160 88L208 0M262 0L160 88L316 0" fill="none" stroke="#fff" stroke-width="2.500"/></svg><div class="bon">${R.sprite(t,i,1)}</div></div>
    <div class="regl"><h2>Mon parachute</h2><p>Choisis le motif et les couleurs. C'est <b>gratuit</b>, et tu peux changer quand tu veux !</p><h3>Motif</h3><div class="mot">${Object.entries(MOTIFS).map(([m,n])=>`<button data-h="m:${m}" aria-pressed="${o.m===m}"><canvas width="90" height="48" data-mo="${m}"></canvas>${n}</button>`).join('')}</div>${o.m==='arc'?'<p>L\'arc-en-ciel a déjà toutes ses couleurs.</p>':pal('a','Couleur 1')+pal('b','Couleur 2')}<button class="has" data-h="hasard">Surprise !</button></div></div>`};
const peintChute=()=>{const o=chute();voile2d($('chv'),o);for(const c of document.querySelectorAll('[data-mo]'))voile2d(c,{...o,m:c.dataset.mo})};
function regleChute(v){
  const o=chute(),alea=L=>L[Math.random()*L.length|0];note='';
  if(v==='hasard'){o.m=alea(Object.keys(MOTIFS));o.a=alea(TEINTES)[0];o.b=alea(TEINTES.filter(c=>c[0]!==o.a))[0]}
  else{const k=v[0],x=v.slice(2);if(k!=='m'&&o[k==='a'?'b':'a']===x)o[k==='a'?'b':'a']=o[k];o[k]=x} // même couleur des deux côtés : on échange
  R.saveBank();R.tone([[520,0,.06],[780,.06,.1]],'triangle');
}
// favoris : liste de « rayon:objet »
const favs=()=>B.fav||=[];
function card(k,x,t,i,l){
  const[id,n,,ch]=x,p=price(x);
  const a=k==='arme'&&R.ARMES[id],pos=a?eq().indexOf(id):-1,key=own_(k,id),own=a?mineA(id):B.owned.includes(key),on=a?pos>=0:slot(k)[k]===id,f=k+':'+id,F=favs().includes(f),psn=(ch==='passe'||ch==='semaine'&&!dispo(id)||ch==='esprit')&&!own,lock=ch>0&&!own;
  return`<div class="it"><button data-k="${k}" data-i="${id}" class="${on?'on':own?'own':psn?'ps':B.coins<p?'poor':''}">${pic(k,id,t,i,l)}<b>${n}</b>${a?`${own?`<em>Niveau ${lvl(id)}</em>${pips(lvl(id))}`:''}<small>${a.d}<br>${a.slot?'Lourde':'Légère'}, ${stat(id).dmg} de dégâts${a.side?' x'+a.side.length:a.fan?' x'+a.fan.length:''}${own?`<br>${stat(id).ammo} tirs, recharge ${sec(stat(id).load)}`:''}</small>`:k==='esprit'?`${own?`<em>Niveau ${R.espNiv(id)}</em>${pips(R.espNiv(id))}<small>${R.espReste(id)?`Encore ${R.espReste(id)} victoire${R.espReste(id)>1?'s':''} pour le niveau ${R.espNiv(id)+1}`:'Niveau maximum !'}</small>`:''}${R.espTxt(id)}`:k==='perso'?`${etiq(id)}<small>Pouvoir : ${R.POWERS?.[id]?.n||''}${lock?`<br>ou dans le ${CHEST[ch].n.toLowerCase()} à ${ch}`:''}</small>`:lock?`<small>ou dans le ${CHEST[ch].n.toLowerCase()} à ${ch}</small>`:''}<span>${on?(a?'Touche '+'OI'[pos]:'Porté : retirer'):own?(a?'Emporter':'Mettre'):psn?ch==='esprit'?id==='redblue'?'Dans le Méga pack':['','Dans tous les coffres','Coffre légendaire ou Méga pack','Dans le Méga pack'][R.ESPRITS[id].g]:ch==='semaine'?'Reviendra un jour':palier(k,id):`<i class="coin"></i>${p}`}</span></button>
    <button class="fav" data-f="${f}" aria-pressed="${F}" aria-label="${F?'Retirer des favoris':'Mettre en favori'} : ${n}"><svg viewBox="0 0 24 22" aria-hidden="true"><path d="M12 20.500L2.500 11Q0 4.500 5 2Q10 .800 12 5.500Q14 .800 19 2Q24 4.500 21.500 11Z"/></svg></button>${a&&own?upBtn(id):''}${own?rbtn(f,[[k,id]]):''}</div>`;
}
// ---------- le passe de combat ----------
// 30 niveaux de 100 XP. Partie finie = 50 XP, victoire = 100 XP (st compte par 50 XP). L'XP compte même avant l'achat.
// Pour ajouter des niveaux, les mettre à la fin : B.pass.got garde les numéros déjà récupérés.
// Récompenses : [rayon, objet] ou un nombre de pièces. Les objets marqués 'passe' dans SHOP ne sont ni vendus ni dans les coffres.
// Le contenu de chaque saison est dans saisons.js. B.pass.s = numéro de la saison ; à la saison suivante, le niveau repart de 0.
const PASS={prix:1000,plus:5000,par:2,get lots(){return R.SAISONS[pas().s%R.SAISONS.length].lots},get prem(){return R.SAISONS[pas().s%R.SAISONS.length].prem}};
for(const s of R.SAISONS)for(let{k,id,nom,base,a,plus}of s.neuf){
  if(plus?.gem){ // recoloré en pierre précieuse
    const[g,h]=plus.gem,b=R.ARMES[base];
    if(k==='arme'){nom=`${b.n} ${g}`;a=h-R.teinteDe(b.p.map(q=>q[1]));plus={ammo:b.ammo+1,dmg:Math.round(b.dmg*1.08)}}
    else if(k==='kart')a=h-R.teinteDe([R.KART[base].c[0],...R.KART[base].p.map(q=>q[1])]);
    else if(k==='ballon')a=h-R.teinteDe([R.BALL[base].c,...R.BALL[base].p.map(q=>q[1])]);
    a=Math.round(a);
  }
  SHOP[k][1].push([id,nom,0,'passe']);const T=c=>R.teinte(c,a),P=p=>p.map(([d,f])=>[d,f==='T'?f:T(f)]);
  if(k==='arme'){const b=R.ARMES[base];R.ARMES[id]={...b,n:nom,p:P(b.p),...plus}}
  else if(k==='kart')R.KART[id]={c:R.KART[base].c.map(T),p:P(R.KART[base].p)};
  else if(k==='ballon')R.BALL[id]={c:T(R.BALL[base].c),p:P(R.BALL[base].p)};
}
// Les robots tirent 2 armes au hasard (une légère, une lourde) ; rythme et dégâts sont ajustés pour qu'aucune ne soit trop forte pour eux.
R.botArmes=()=>{
  const L=Object.values(R.ARMES).filter(a=>!a.lim),au=q=>{const l=L.filter(a=>a.slot===q);return l[Math.random()*l.length|0]},loin=a=>a.v*a.l>=290;let p;do p=[au(0),au(1)];while(!p.some(loin));
  return p.map(a=>{const n=(a.fan||[0]).length*(a.side||[0]).length,k=Math.max(.55,Math.min(1.1,121/(a.dmg*n/a.gap)));return{...a,dmg:Math.max(4,Math.round(a.dmg*k)),bgap:Math.max(.35,Math.min(2.4,a.gap/.28))}})};
const XP=50,isBox=q=>lot(q)?.[0]==='coffre',left=()=>XP*(PASS.par*(tier()+1)-pas().st);
// Premium : récompenses en plus, rangées par niveau. Dans B.pass.got, un nombre = passe normal, 'p12' = Premium niveau 12
const ALL=[...R.SAISONS[0].lots.keys(),...Object.keys(R.SAISONS[0].prem).map(n=>'p'+n)],isP=q=>typeof q==='string',lot=q=>isP(q)?PASS.prem[q.slice(1)]:PASS.lots[q],niv=q=>isP(q)?+q.slice(1):q+1,qk=v=>v[0]==='p'?v:+v;
const pas=()=>{const p=B.pass||={s:R.saisonNum()};p.st||=0;p.got||=[];p.s??=0;return p},maxi=()=>pas().prem?PLONG:PASS.lots.length,tier=()=>Math.min(maxi(),Math.floor(pas().st/PASS.par));
const OU=R.SAISONS.map(s=>{const m={};s.lots.forEach((l,q)=>{if(l[0])m[l.join()]=q});for(const[v,l]of Object.entries(s.prem))if(l[0])m[l.join()]='p'+v;return m}),ouQ=(k,id)=>OU[pas().s%OU.length][k+','+id],autre=(k,id)=>R.SAISONS.find(s=>[...s.lots,...Object.values(s.prem)].some(l=>l[0]===k&&l[1]===id))?.n;
const palier=(k,id)=>{const q=ouQ(k,id);return q===undefined?`Saison ${autre(k,id)}`:(isP(q)?'Premium':'Passe')+', niveau '+niv(q)},ou=(k,id)=>{const q=ouQ(k,id);return q===undefined?`dans le passe de la saison ${autre(k,id)}, pas en ce moment`:`au niveau ${niv(q)} du Passe ${isP(q)?'Premium':'de combat'}`};
const visible=(k,x)=>x[3]==='semaine'?dispo(x[0])||(k==='arme'?mineA(x[0]):B.owned.includes(x[0])):x[3]!=='passe'||(k==='arme'?mineA(x[0]):B.owned.includes(own_(k,x[0])))||x[3]==='passe'&&ouQ(k,x[0])!==undefined;
const ready=()=>ALL.filter(q=>(isP(q)?pas().prem:pas().own)&&niv(q)<=tier()&&!pas().got.includes(q)),premP=()=>pas().own?PASS.plus-PASS.prix:PASS.plus;
const PLONG=Math.max(...Object.keys(R.SAISONS[0].prem)),PAR=25; // dernier niveau Premium ; niveaux affichés par page
let page=null; // null : la page où se trouve le joueur
let pv=0; // 0 : récompenses du passe normal, 1 : Premium
let askP='';
R.passStars=n=>{
  const ch=R.esp('chance');if(ch){B.coins+=ch;R.saveBank()} // l'esprit de la chance donne des pièces à chaque partie finie
  return(n===2?R.espVictoire():'')+(ch?`<p class="cupline"><b>+${ch} pièces</b> grâce à ${R.ESPRITS[R.esprit()].n} !</p>`:'')+xpFin(n)};
const xpFin=n=>{
  saison();
  const p=pas(),N=maxi(),max=N*PASS.par,a=tier();if(p.st>=max)return'';n=Math.round(n*(p.prem?4:2)*(1+R.esp('xp'))*XP)/XP;p.st=Math.min(max,Math.round((p.st+n)*XP)/XP);R.saveBank();const b=tier();
  return`<p class="cupline"><b>+${Math.round(n*XP)} XP</b>${R.esp('xp')?` avec ${R.ESPRITS[R.esprit()].n}`:''}. ${b>a?`Tu passes au <b>niveau ${b}</b> !${p.own?' Va voir tes récompenses à la boutique.':''}`:`Niveau ${b}, encore ${left()} XP pour le niveau ${b+1}.`}</p>`};
R.level=()=>{saison();return tier()};R.openPass=()=>{cat='passe';page=null;note='';R.go('shop')};
function buyPass(plus){
  const p=pas(),c=plus?premP():PASS.prix,nom=plus?'Passe Premium':'Passe de combat';if(plus?p.prem:p.own)return;
  if(B.coins<c){askP='';note=`Il te manque ${c-B.coins} pièces pour le ${nom}. Gagne des parties ou une Compétition !`;R.tone([[200,0,.2]],'sawtooth');return}
  const me=plus?'plus':'buy';if(askP!==me){askP=me;note=`Touche encore pour acheter le ${nom} à ${c} pièces.`;return}
  askP='';B.coins-=c;p.own=true;if(plus)p.prem=true;R.saveBank();const n=ready().length;note=`Le ${nom} est à toi ! `+(n?`Tu as déjà ${n} récompense${n>1?'s':''} à récupérer.`:'Joue des parties pour monter de niveau.');
  R.tone([[523,0,.12],[659,.11,.12],[784,.22,.12],[1047,.33,.4]],'triangle');
}
const DEJA=100; // pièces données à la place d'un objet qu'on a déjà
function donne(q){const l=lot(q);pas().got.push(q);if(typeof l==='number'){B.coins+=l;return l+' pièces'}if(l[0]==='coffre'){B.coins+=l[1];return l[1]+' pièces'}
  const key=own_(l[0],l[1]),nom=item(l[0],l[1])[1];if(B.owned.includes(key)){B.coins+=DEJA;return`${DEJA} pièces (tu avais déjà ${nom})`}B.owned.push(key);return nom}
// nouvelle saison : on donne d'abord tout ce qui n'a pas été récupéré, puis le passe et le niveau repartent de zéro
function saison(){
  const p=pas(),n=R.saisonNum();if(n<=p.s)return;paid();
  const vieux=R.SAISONS[p.s%R.SAISONS.length].n,L=ready();L.forEach(donne);
  pv=0;B.pass={s:n,st:0,got:[],msg:`La saison ${vieux} est finie. Nouvelle saison : ${R.SAISONS[n%R.SAISONS.length].n} !${L.length?` ${L.length>1?`Tes ${L.length} récompenses oubliées sont`:'Ta récompense oubliée est'} dans ta collection.`:''} Tu gardes tous tes objets.`};R.saveBank();
}
// « Tout récupérer » : tout d'un coup, et les coffres s'ouvrent aussi. Une fenêtre montre ce qui est nouveau.
function tout(A){
  if(!A.length)return;const box=A.filter(isBox);
  bilan('Tout est récupéré !',A.length,'récompense',box.length,()=>{A.filter(q=>!isBox(q)).forEach(donne);for(const q of box){pas().got.push(q);tirage(lot(q)[1])}});
}
function bilan(titre,nb,mot,nbox,prendre){
  paid();const c0=B.coins,av=new Set(B.owned),d0=nbDbl(),t=R.me(),l=look();
  prendre();R.saveBank();
  const neuf=Object.keys(SHOP).flatMap(k=>SHOP[k][1].filter(x=>{const c=own_(k,x[0]);return B.owned.includes(c)&&!av.has(c)}).map(x=>[k,x[0],x[1]])),c=B.coins-c0,d=nbDbl()-d0,s=(n,m)=>`${n} ${m}${n>1?m==='cadeau'?'x':'s':''}`;
  $('lt').textContent=titre;
  $('lbox').innerHTML=`<p class="bil">${[nb>1?s(nb,mot):'',c?`+${c} pièces`:'',nbox?s(nbox,'coffre')+(nbox>1?' ouverts':' ouvert'):'',d?s(d,'double'):''].filter(Boolean).map(x=>`<span>${x}</span>`).join('')}</p>`;
  $('lgot').innerHTML=neuf.map(([k,id,n])=>`<div>${pic(k,id,t,0,l)}<b>${n}</b><small>${k==='perso'?'Skin':SHOP[k][0].replace(/[sx]$/,'')}</small></div>`).join('');
  $('lwear').hidden=true;$('loot').className='tt';found=neuf.length?`${s(nb,mot)} : tout est dans ton casier !`:`${s(nb,mot)} : tu as gagné ${c} pièces !`;note='';$('loot').showModal();$('loot').scrollTop=0;$('lok').focus({preventScroll:true});
  R.tone([[523,0,.12],[659,.11,.12],[784,.22,.12],[1047,.33,.15],[1319,.46,.4]],'triangle');
}
function claim(v){
  const q=v==='*'?v:qk(v),A=ready();
  if(q!=='*'&&A.includes(q)&&isBox(q)){pas().got.push(q);R.saveBank();openChest(lot(q)[1],true);return}
  if(q==='*')return tout(A);
  const L=A.includes(q)?[q]:[];if(!L.length)return;paid();
  const got=L.map(donne);
  R.saveBank();note='Récupéré : '+got.join(', ')+' !';R.tone([[660,0,.1],[880,.1,.1],[1100,.2,.25]],'triangle');
}
function wear(k,id){if(k==='arme'){if(eq().includes(id))note=`${R.ARMES[id].n} est déjà dans tes 2 armes.`;else{main=R.ARMES[id].slot;takeArm(id)}}else{slot(k)[k]=id;note=`${item(k,id)[1]} : mis !`;R.saveBank()}}
// ce que contient un passe, compté depuis ses récompenses
const contenu=v=>{const L=ALL.filter(q=>isP(q)===!!v).map(lot),n=f=>L.filter(f).length,k=x=>n(l=>l[0]===x);return`${k('perso')} skins avec leur pouvoir, ${k('arme')} armes et ${n(l=>Array.isArray(l)&&!['perso','arme','coffre'].includes(l[0]))} objets introuvables ailleurs, ${k('coffre')} coffres et ${L.reduce((a,l)=>a+(typeof l==='number'?l:0),0)} pièces.`};
const showPass=(t,i,l)=>{
  const sn=R.SAISONS,fin=R.saisonFin(pas().s),jrs=Math.max(1,Math.round((fin-new Date().setHours(0,0,0,0))/864e5)),J=fin.toLocaleDateString('fr-FR',{day:'numeric',month:'long'});
  const p=pas(),n=pv?PLONG:PASS.lots.length,T=tier(),R_=ready(),end=T>=maxi(),x=p.prem?2:1,mine=pv?p.prem:p.own,cnt=v=>R_.filter(q=>isP(q)===!!v).length,buy=pv?'plus':'buy',pg=Math.min(n/PAR-1,page??Math.floor(T/PAR));
  return`<div class="pz${pv?' prem':''}"><span class="lvb" aria-hidden="true"><small>Niveau</small>${T}</span><div><h2>${pv?'Passe Premium':'Passe de combat'}</h2><p class="sais"><b>Saison ${p.s+1} : ${sn[p.s%sn.length].n}</b> · ${jrs>1?`encore ${jrs} jours`:'dernier jour !'}</p><p>${end?`<b>Niveau ${T}, le maximum${p.prem?'':' du passe normal'}. Bravo !</b>`:`<b>${100-left()} / 100 XP</b> pour passer au niveau ${T+1}`}</p><i class="pbar"><i style="width:${end?100:100-left()}%"></i></i><p>Partie finie : ${100*x} XP. Victoire : ${200*x} XP.${p.prem?' <b>XP doublée !</b>':''}</p><p>${pv?`<b>XP doublée</b>, et ${n} récompenses en plus : ${contenu(1)} Les niveaux ${PASS.lots.length+1} à ${n} sont réservés au Premium.${p.own?'':' Le passe normal est compris dedans.'}`:`${n} niveaux : ${contenu(0)}`}</p><p>Le ${J}, une nouvelle saison commence : ${sn[(p.s+1)%sn.length].n}. Tu gardes tous tes objets, le niveau repart à 0 et il y a un nouveau passe à acheter.</p></div>
    ${mine?R_.length?`<button data-g="*" class="tout">Tout récupérer (${R_.length})</button>`:`<span class="pown">${pv?'Le Premium est à toi':'Le passe est à toi'}</span>`:`<button data-g="${buy}">${askP===buy?'Sûr ? Touche encore':`Acheter <i class="coin"></i>${pv?premP():PASS.prix}`}</button>`}
    <div class="pvs" role="group" aria-label="Quel passe">${['Passe normal','Premium'].map((h,v)=>`<button data-z="${v}" aria-pressed="${pv===v}">${h}${cnt(v)?` (${cnt(v)})`:''}</button>`).join('')}</div></div>`
  +`<div class="pgs" role="group" aria-label="Choisir les niveaux">${[...Array(n/PAR)].map((_,k)=>{const c=R_.filter(q=>isP(q)===!!pv&&Math.floor((niv(q)-1)/PAR)===k).length;return`<button data-n="${k}" aria-pressed="${k===pg}">${k*PAR+1} à ${(k+1)*PAR}${c?`<i>${c}</i>`:''}</button>`}).join('')}</div>`
  +ALL.filter(q=>isP(q)===!!pv&&Math.floor((niv(q)-1)/PAR)===pg).sort((a,b)=>niv(a)-niv(b)).map(q=>{const L=lot(q),N=niv(q),num=typeof L==='number',[k,id]=num?[]:L,bx=isBox(q),done=p.got.includes(q),can=R_.includes(q),on=!num&&!bx&&done&&(k==='arme'?eq().includes(id):slot(k)[k]===id);
    return`<button ${can?`data-g="${q}"`:done&&!num&&!bx&&!on?`data-w="${k}:${id}"`:'disabled'} class="${can?'can':done?'own':pv?'gold':''}${N===T+1&&!end?' now':''}"><em>Niveau ${N}</em>${num?'<i class="coin big"></i>':bx?chestSvg(id):pic(k,id,t,i,l)}<b>${num?L+' pièces':bx?CHEST[id].n:item(k,id)[1]}</b><small>${num?'Pièces':bx?'Gratuit à ouvrir':k==='perso'?'Skin : '+(R.POWERS?.[id]?.n||''):k==='arme'?'Arme '+(R.ARMES[id].slot?'lourde':'légère'):SHOP[k][0].replace(/[sx]$/,'')}</small><span>${can?bx?'Ouvrir':'Récupérer':done?num?'Reçu':bx?'Ouvert':on?'Porté':k==='arme'?'Emporter':'Mettre':N<=T?'Débloqué':'Niveau '+N}</span></button>`}).join('');
};
// ---------- les skins de la semaine ----------
// Chaque lundi, le thème suivant : 3 skins en vente cette semaine-là seulement. On ne montre jamais les suivants. Après le dernier thème, on recommence.
// Pour ajouter une semaine : dessiner les skins dans ART ou VARI (index.html), puis ajouter une ligne ici.
const SPE=[['Neige',['bonhomme','Bonhomme de neige'],['chatneige','Chat des neiges'],['dragonglace','Dragon de glace']],
  ['Feu',['soleil','Roi Soleil'],['ninjafeu','Ninja de feu'],['robotlave','Robot de lave']],
  ['Bonbon',['cornet','Cornet de glace'],['licornementhe','Licorne menthe'],['pandabonbon','Panda bonbon']],
  ['Océan',['tortue','Tortue'],['requinor','Requin doré'],['pingouincorail','Pingouin corail']],
  ['Espace',['lunaire','Bonhomme Lune'],['alienrose','Alien rose'],['robotneon','Robot néon']],
  ['Jungle',['tigre','Tigre'],['grenouillebleue','Grenouille bleue'],['lionblanc','Lion blanc']]];
for(const[,...L]of SPE)L.forEach(([id,n],q)=>SHOP.perso[1].push([id,n,q?250:500,'semaine']));
const jour=()=>{const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)},semaine=()=>Math.floor((jour()+3)/7)-2973; // 0 = semaine du 21 décembre 2026
const theme=()=>SPE[(semaine()%SPE.length+SPE.length)%SPE.length],dispo=id=>theme().slice(1).some(x=>x[0]===id)||armes7().includes(id);
// Les armes limitées RedBlue : 4 par semaine, légère (400 pièces) puis lourde (600), deux fois, puis on recommence
const LIM=[['rbeclair','rblaser','rbbulles','rbdragon'],['rbblaster','rbcanon','rbboomerang','rbsniper'],['rbarc','rbfusee','rbetoile','rbtornade']],armes7=()=>LIM[(semaine()%LIM.length+LIM.length)%LIM.length];
for(const L of LIM)L.forEach((id,q)=>SHOP.arme[1].push([id,R.ARMES[id].n,q%2?600:400,'semaine']));
// ---------- le calendrier : un cadeau par jour ----------
// Un jour manqué n'est pas perdu : son cadeau attend jusqu'à la fin du mois. Les jours d'avant la première visite ne comptent pas.
const CADO=[100,'obj',50,'obj',75,'obj'],moisNb=d=>new Date(d.getFullYear(),d.getMonth()+1,0).getDate(),moisK=d=>d.getFullYear()+'-'+(d.getMonth()+1);
const cal=()=>{const C=B.cal||={d:jour(),got:{}};if(jour()<C.d)C.d=jour();return C};
const calGot=()=>cal().got[moisK(new Date())]||={};
const ENORME={pieces:1000,packs:3}; // le dernier jour du mois
const cadeau=(d,n)=>d===n?['enorme']:d%14===0?['coffre',100]:d%7===0?['coffre',50]:CADO[(d-1)%7]; // d : jour du mois, n : dernier jour
const calPrets=()=>{const D=new Date(),t=D.getDate(),j0=jour()-t,g=calGot(),L=[];for(let d=1;d<=t;d++)if(j0+d>=cal().d&&!g[d])L.push(d);return L};
R.cadeaux=()=>calPrets().length;R.openCal=()=>{cat='cadeau';note='';R.go('shop')};
function prendCadeau(d){ // note ce qui a été gagné, pour l'afficher dans la case
  const c=cadeau(d,moisNb(new Date())),g=calGot();
  if(typeof c==='number'){B.coins+=c;g[d]=c}
  else if(c[0]==='coffre'){g[d]=c;return[c[1]]}
  else if(c[0]==='enorme'){g[d]=c;B.coins+=ENORME.pieces;return Array(ENORME.packs).fill(200)}
  else{const L=Object.entries(SHOP).flatMap(([k,[,l]])=>l.filter(x=>!x[3]&&x[2]>0&&!B.owned.includes(own_(k,x[0]))).map(x=>[k,x[0]]));
    if(L.length){const o=pick(L);B.owned.push(own_(...o));g[d]=o}else{B.coins+=DEJA;g[d]=DEJA}}
}
function ouvreCal(v){
  const P=calPrets(),L=v==='*'?P:P.includes(+v)?[+v]:[];if(!L.length)return;
  const D=new Date(),n=moisNb(D),boites=L.flatMap(d=>{const c=cadeau(d,n);return c[0]==='coffre'?[c[1]]:c[0]==='enorme'?Array(ENORME.packs).fill(200):[]}),fin=L.includes(n);
  if(L.length===1&&boites.length===1){paid();const[p]=prendCadeau(L[0]);R.saveBank();openChest(p,true);return}
  const mois=D.toLocaleDateString('fr-FR',{month:'long'});
  bilan(fin?'Cadeau énorme !':L.length>1?'Tes cadeaux !':`Cadeau du ${L[0]===1?'1er':L[0]} ${mois}`,L.length,'cadeau',boites.length,()=>{for(const d of L)for(const p of prendCadeau(d)||[])tirage(p)});
}
const gift=g=>{const[a,b,c]=g?['#ffd21f','#e0232e','#fff3b0']:['#ff5fb0','#ffd21f','#ffc2e0'];return`<svg viewBox="0 0 60 60" aria-hidden="true"><g stroke="#1c1330" stroke-width="2.500" stroke-linejoin="round"><rect x="9" y="26" width="42" height="29" rx="4" fill="${a}"/><rect x="26" y="26" width="8" height="29" fill="${b}"/><rect x="5" y="17" width="50" height="12" rx="4" fill="${c}"/><rect x="25" y="17" width="10" height="12" fill="${b}"/><path d="M30 17C22 2 9 6 14 14C17 18 25 17 30 17C35 17 43 18 46 14C51 6 38 2 30 17Z" fill="${b}"/></g></svg>`};
const showCal=(t,i,l)=>{
  const D=new Date(),n=moisNb(D),j=D.getDate(),g=calGot(),P=calPrets(),off=(new Date(D.getFullYear(),D.getMonth(),1).getDay()+6)%7,mois=D.toLocaleDateString('fr-FR',{month:'long',year:'numeric'}),j0=jour()-j;
  const contenu=x=>x[0]==='enorme'?chestSvg(200)+'<small>Cadeau énorme ouvert !</small>':typeof x==='number'?`<i class="coin"></i><small>+${x}</small>`:x[0]==='coffre'?chestSvg(x[1]):item(...x)?pic(x[0],x[1],t,i,l):'';
  const nom=x=>x[0]==='enorme'?'cadeau énorme':typeof x==='number'?x+' pièces':x[0]==='coffre'?CHEST[x[1]].n:item(...x)?.[1]||'objet';
  let h='',d1=1;while(d1+7-(d1===1?off:0)<=j&&![0,1,2,3,4,5,6].some(q=>d1+q<d1+7-(d1===1?off:0)&&(g[d1+q]||P.includes(d1+q))))d1+=7-(d1===1?off:0); // cache les semaines vides d'avant la première visite
  for(let d=d1;d<=n;d++){
    const gros=Array.isArray(cadeau(d,n)),pret=P.includes(d),eu=g[d],vieux=!eu&&!pret&&d<=j;
    const et=eu?'ouvert, '+nom(eu):pret?'cadeau à ouvrir':vieux?'avant ta première visite':d===n?`cadeau énorme, ${ENORME.packs} Méga packs et ${ENORME.pieces} pièces, pas encore`:gros?'gros cadeau, pas encore':'pas encore';
    h+=`<button ${d===1?`style="grid-column-start:${off+1}"`:''} data-j="${d}" class="${pret?'pret':eu?'eu':vieux?'vieux':'tard'}${gros?' gros':''}${d===n?' enorme':''}${d===j?' auj':''}" ${eu||vieux?'disabled':''} aria-label="${d} : ${et}"><em>${d}</em>${eu?contenu(eu):vieux?'':gift(gros)}${d===n&&!eu?`<span><b>Cadeau énorme</b>${ENORME.packs} Méga packs et ${ENORME.pieces} pièces</span>`:''}</button>`;
  }
  return`<div class="pz calb"><div><h2>Calendrier de ${mois}</h2><p>Un cadeau t'attend <b>chaque jour</b> : pièces, objets et coffres. Le dernier jour du mois, c'est le <b>cadeau énorme</b> !</p><p>Si tu rates un jour, son cadeau t'attend jusqu'à la fin du mois.</p></div>${P.length?`<button data-j="*" class="tout">${P.length>1?`Ouvrir mes ${P.length} cadeaux`:P[0]===j?'Ouvrir le cadeau du jour':'Ouvrir mon cadeau'}</button>`:`<span class="pown">${j<n?'Reviens demain pour le prochain cadeau':'Demain, un nouveau calendrier commence'}</span>`}</div>
    <div class="calg">${['lun','mar','mer','jeu','ven','sam','dim'].map(x=>`<i>${x}</i>`).join('')}${h}</div>`;
};
// ---------- le casier : tout ce que le joueur possède, rangé par type ----------
const showCasier=(t,i,l)=>{
  const a=(k,x)=>k==='arme'?mineA(x[0]):B.owned.includes(own_(k,x[0])),NOM={perso:'Skins'};let nb=0;
  const h=['perso','esprit','arme','chapeau','acc','maillot','kart','ballon'].map(k=>{const L=SHOP[k][1].filter(x=>a(k,x));nb+=L.length;
    return`<h2 class="sec">${NOM[k]||SHOP[k][0]} (${L.length})</h2>`+(L.length?L.map(x=>card(k,x,t,i,l)).join(''):`<p class="vide">Rien pour l'instant.</p>`)}).join('');
  return`<div class="pz cas"><div><h2>Mon casier</h2><p><b>${nb} objet${nb>1?'s':''}</b> à toi. Touche un objet pour le mettre ou l'enlever.</p></div></div>`+h;
};
const showSem=(t,i,l)=>{
  const j=7-(jour()+3)%7,all=SHOP.perso[1];
  return`<div class="pz sem"><div><h2>Semaine ${theme()[0]}</h2><p>3 skins et 4 armes RedBlue, en vente seulement cette semaine.</p><p>Ce que tu achètes reste pour toujours dans ton casier. Lundi, d'autres skins et d'autres armes arrivent : surprise !</p></div><span class="tm">${j>1?`Encore ${j} jours`:'Dernier jour !'}</span></div>`
  +'<h2 class="sec">Armes limitées RedBlue</h2>'+armes7().map(id=>card('arme',item('arme',id),t,i,l)).join('')
  +'<h2 class="sec">Skins limités</h2>'+theme().slice(1).map(([id])=>card('perso',all.find(x=>x[0]===id),t,i,l)).join('');
};
let cat='perso',note='';
// clé d'achat : les karts, ballons et armes ont un préfixe, car « or » ou « flammes » existent dans plusieurs rayons
const own_=(k,id)=>k==='esprit'||k==='kart'||k==='ballon'||k==='arme'?k+'-'+id:id;
const look=()=>B.looks['00']||={};
function show(){saison();
  const t=R.me(),i=0,l=look();
  $('purse').textContent=B.coins;
  $('sbig').innerHTML=R.sprite(t,i,1);$('sbig').className=t?'b':'';if(document.activeElement!==$('myname'))$('myname').value=R.nm(t,i);
  $('stabs').innerHTML=Object.entries(SHOP).map(([k,[n]])=>`<button data-c="${k}" aria-pressed="${k===cat}">${n}</button>`).join('');
  $('sgrid').className=cat==='coffre'?'big':'';
  if(cat==='casier')$('sgrid').innerHTML=showCasier(t,i,l);
  else if(cat==='cadeau')$('sgrid').innerHTML=showCal(t,i,l);
  else if(cat==='semaine')$('sgrid').innerHTML=showSem(t,i,l);
  else if(cat==='esprit')$('sgrid').innerHTML=[4,3,2,1].map(r=>{const L=SHOP.esprit[1].filter(x=>R.espRang(x[0])===r),h=L.filter(x=>B.owned.includes('esprit-'+x[0])).length;return`<h2 class="sec esr" style="background:${R.ESPR[r][1]}">${R.ESPR[r][0]} <small>${h} sur ${L.length}</small></h2>`+L.map(x=>card('esprit',x,t,i,l)).join('')}).join('');
  else if(cat==='parachute'){$('sgrid').innerHTML=showChute(t,i);peintChute()}
  else if(cat==='passe')$('sgrid').innerHTML=showPass(t,i,l);
  else if(cat==='echange'){
    const mine=dblL(),want=SHOP.perso[1].filter(x=>x[3]!=='passe'&&x[3]!=='semaine'&&!B.owned.includes(x[0])).sort((a,b)=>cost(a)-cost(b));
    $('sgrid').innerHTML=`<div class="dbls"><h2>Tes doubles : ${nbDbl()}</h2><div>${mine.length?mine.map(([k,id,n,...r])=>`<figure>${pic(k,id,t,i,k==='perso'?{}:l)}<figcaption>${n}<b>x${dbl()[own_(k,id)]}</b></figcaption><button class="sell" data-v="${own_(k,id)}" aria-label="Vendre un double : ${n}">Vendre <i class="coin"></i>${resale([id,n,...r])}</button></figure>`).join(''):'<p>Tu n\'as pas encore de double. Ouvre des coffres ou des Méga packs pour en trouver !</p>'}</div>${mine.length?`<button class="sell all" data-v="*">${askV?'Sûr ? Touche encore':`Tout vendre <i class="coin"></i>${dblV()}`}</button>`:''}<h2>${want.length?'Choisis le personnage que tu veux':'Bravo, tu as tous les personnages !'}</h2></div>`
      +want.map(x=>`<button data-x="${x[0]}" class="${armed===x[0]?'on':nbDbl()<cost(x)?'poor':''}">${R.sprite(t,i,1,{perso:x[0]})}<b>${x[1]}</b><span>${armed===x[0]?'Confirmer ?':s_(cost(x))}</span></button>`).join('');
  }else if(cat==='coffre')$('sgrid').innerHTML=[200,100,50].map(p=>{const left=inChest(p).length;
    return`<button data-p="${p}" class="${B.coins<p?'poor':''}">${chestSvg(p)}<b>${CHEST[p].n}</b><p>${CHEST[p].d||'9 cartes à retourner : 1 personnage mythique, 1 esprit, 3 armes et 4 autres objets'}. ${left?`Encore ${left} personnage${left>1?'s':''} à trouver ici.`:'Tu as tous ses personnages : le prochain sera un double.'} Chaque autre objet : 1 chance sur 2 d'être un double.</p><p><b class="ces">${SHOP.esprit[1].every(x=>B.owned.includes('esprit-'+x[0]))?'Tu as déjà tous les esprits !':p===200?'1 esprit garanti':`Esprit : ${R.chanceEsp(p)} % de chance`}</b></p><span><i class="coin"></i>${p}</span></button>`}).join('');
  else if(cat==='arme'){
    const L=[...BASE,...SHOP.arme[1]],have=L.filter(x=>mineA(x[0])),buy=L.filter(x=>!mineA(x[0])&&visible('arme',x)),row=(h,L)=>L.length?`<h2 class="sec">${h}</h2>`+L.map(x=>card('arme',x,t,i,l)).join(''):'';
    $('sgrid').innerHTML=kit()+row('Mes armes',have)+row('Armes limitées RedBlue : cette semaine seulement',buy.filter(x=>x[3]==='semaine'))+row('À acheter',buy.filter(x=>x[3]!=='semaine'));
  }
  else if(cat==='tenue')$('sgrid').innerHTML=Object.keys(R.TENUES).map(suit).join('');
  else if(cat==='favori'){
    const L=favs().map(f=>{const[k,id]=f.split(':');return[k,item(k,id)]}).filter(x=>x[1]);
    $('sgrid').innerHTML=L.map(([k,x])=>card(k,x,t,i,l)).join('')||'<div class="dbls"><div><p>Tu n\'as pas encore de favori. Touche le cœur d\'un objet pour le ranger ici !</p></div></div>';
  }else if(cat==='perso'){
    // tous les skins, rangés par famille
    const L=SHOP.perso[1],bloc=(h,L)=>L.length?`<h2 class="sec">${h}</h2>`+L.map(x=>card('perso',x,t,i,l)).join(''):'',par=ids=>ids.map(d=>L.find(x=>x[0]===d));
    $('sgrid').innerHTML=bloc('Personnages',L.filter(x=>typeof x[3]!=='string'))+bloc('Skins limités',L.filter(x=>x[3]==='semaine'&&dispo(x[0])))
      +R.SAISONS.map((s,n)=>bloc(`Saison ${n+1} : ${s.n}`,par([...s.lots,...Object.values(s.prem)]
        .filter(l=>l[0]==='perso').map(l=>l[1]).filter(d=>n===pas().s%R.SAISONS.length||B.owned.includes(d))))).join('');
  }else $('sgrid').innerHTML=SHOP[cat][1].filter(x=>visible(cat,x)).map(x=>card(cat,x,t,i,l)).join('');
  $('snote').textContent=note||(cat==='passe'&&pas().msg)||(cat==='casier'?'Tout ce que tu as gagné ou acheté est ici.':cat==='cadeau'?'Touche le cadeau du jour pour l\'ouvrir.':cat==='parachute'?'Ton parachute est au Battle Royale, quand tu sautes du bus.':cat==='esprit'?`Esprits trouvés : ${B.owned.filter(x=>x.startsWith('esprit-')).length} sur ${SHOP.esprit[1].length}. ${B.owned.some(x=>x.startsWith('esprit-'))?'Gagne des parties avec ton esprit : il monte de niveau !':'Trouve-les dans les coffres !'}`:cat==='perso'?'Plus un skin est rare, plus ses attaques font de dégâts !':cat==='semaine'?'De nouveaux skins et de nouvelles armes arrivent chaque lundi.':cat==='passe'?'Joue, gagne de l\'XP et monte jusqu\'au niveau 100, ou 200 avec le Premium.':cat==='tenue'?'Les tenues complètes des autres personnages. Tu ne paies que les objets qui te manquent.':cat==='favori'?'Tes objets préférés. Touche le cœur pour en enlever un.':cat==='arme'?'Choisis les 2 armes que tu emportes à la guerre, et améliore-les jusqu\'au niveau 10.':cat==='echange'?'Échange tes doubles contre un personnage que tu n\'as pas, ou vends-les pour des pièces.':cat==='coffre'?'Achète un coffre ou le Méga pack avec tes pièces et découvre ce qu\'il y a dedans !':'Touche un objet pour l\'acheter ou le mettre.');
}
$('shop').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(!d.x)armed='';if(!d.r)askR='';if(d.g!=='buy'&&d.g!=='plus')askP='';if(d.v!=='*')askV=false;
  if(d.f){const f=favs(),q=f.indexOf(d.f),n=item(...d.f.split(':'))[1];if(q<0){f.push(d.f);note=`${n} : ajouté à tes favoris !`;R.tone([[880,0,.08],[1175,.07,.14]],'triangle')}else{f.splice(q,1);note=`${n} : retiré de tes favoris.`}R.saveBank()}
  else if(d.g)d.g==='buy'||d.g==='plus'?buyPass(d.g==='plus'):claim(d.g);
  else if(d.j){if(d.j==='*'||calPrets().includes(+d.j))ouvreCal(d.j);else{const n=+d.j-new Date().getDate();note=n===1?'Ce cadeau s\'ouvre demain !':`Ce cadeau s'ouvre dans ${n} jours.`}}
  else if(d.h){regleChute(d.h);show();[...$('sgrid').querySelectorAll('[data-h]')].find(b=>b.dataset.h===d.h)?.focus({preventScroll:true});return}
  else if(d.z){pv=+d.z;page=null;note=''}
  else if(d.n){page=+d.n;note=''}
  else if(d.w)wear(...d.w.split(':'));
  else if(d.c){cat=d.c;page=null;note=''}
  else if(d.r)refund(d.r);
  else if(d.v)sell(d.v);
  else if(d.u)upgrade(d.u);
  else if(d.m){main=+d.m;note=`Choisis l'arme de la touche ${'OI'[main]}.`}
  else if(d.i&&d.k==='arme')takeArm(d.i);
  else if(d.i){
    const k=d.k,x=SHOP[k][1].find(x=>x[0]===d.i),[id,n,,ch]=x,p=price(x),l=slot(k),F=k,key=own_(k,id);
    if(l[F]===id){delete l[F];note=`${n} : retiré.`}
    else if(B.owned.includes(key)){l[F]=id;note=k==='esprit'?`${n} te suit maintenant dans tous les jeux !`:`${n} : mis !`}
    else if(ch==='esprit')note=`${n} n'est pas à vendre : cherche-le dans les coffres !`;
    else if(ch==='semaine'&&!dispo(id))note=`${n} : ce skin limité n'est pas en vente cette semaine.`;
    else if(ch==='passe')note=`${n} : ${ou(k,id)}.`;
    else if(B.coins>=p){achat(key,p);B.coins-=p;B.owned.push(key);l[F]=id;note=k==='ballon'?`${n} : acheté ! Il sera dans tes matchs de foot.`:k==='kart'?`${n} : acheté ! Tu le conduiras dans la course de karts.`:`${n} : acheté et mis ! Il est aussi sur ton personnage dans les jeux.`;R.tone([[660,0,.1],[880,.1,.1],[1100,.2,.25]],'triangle')}
    else{note=`Il te manque ${p-B.coins} pièces pour : ${n}.${ch>0?` Tu peux aussi l'échanger contre ${s_(cost(x))}.`:' Gagne des parties !'}`;R.tone([[200,0,.2]],'sawtooth')}
    R.saveBank();
  }else if(d.p){const p=+d.p;if(B.coins<p){note=`Il te manque ${p-B.coins} pièces pour l\'ouvrir. Gagne des parties !`;R.tone([[200,0,.2]],'sawtooth')}else{openChest(p);show();return}}
  else if(d.t)buySuit(d.t);
  else if(d.x)trade(d.x);
  else return;
  const f=d.n?`[data-n="${d.n}"]`:d.z?`[data-z="${d.z}"]`:d.g||d.w?d.w?`[data-c="passe"]`:`[data-g="${d.g}"]`:d.u?`[data-u="${d.u}"]`:d.v?`[data-v="${d.v}"]`:d.r?`[data-r="${d.r}"]`:d.m?`[data-m="${d.m}"]`:d.t?`[data-t="${d.t}"]`:d.f?`[data-f="${d.f}"]`:d.x?`[data-x="${d.x}"]`:d.p?`[data-p="${d.p}"]`:d.i?`[data-k="${d.k}"][data-i="${d.i}"]`:`[data-c="${d.c}"]`;
  show();$('shop').querySelector(f)?.focus({preventScroll:true});
});
$('myname').addEventListener('input',e=>R.setName(e.target.value));
$('shome').onclick=()=>R.home();
R.showShop=()=>{note='';show()};
}
