// Les esprits : de petits compagnons qui suivent « mon personnage » dans tous les jeux et lui donnent un petit bonus
{
const R=window.RVB,O='#1c1330';
// p = pouvoir, v = force du pouvoir, g = grade (1 à 3, aussi le nombre d'indices au quiz), s = formes [tracé, couleur], y = hauteur du visage
const E=R.ESPRITS={
  souffle:{n:'Souffle',p:'vitesse',v:.05,g:1,y:32,s:[['M12 40Q2 24 18 18Q24 4 38 12Q56 10 52 28Q60 42 44 46Q30 56 12 40Z','#dff6ff'],['M16 40Q30 48 44 38Q40 48 30 48Q20 48 16 40Z','#a9dcf2']]},
  braise:{n:'Braise',p:'force',v:.1,g:1,y:38,s:[['M30 4Q34 16 44 22Q54 32 48 44Q42 56 30 56Q16 56 12 43Q9 32 18 24Q20 30 24 28Q22 14 30 4Z','#ff7a2f'],['M30 24Q40 34 40 44Q38 54 30 54Q20 53 20 44Q21 34 30 24Z','#ffd21f']]},
  goutte:{n:'Goutte',p:'garde',v:.1,g:1,y:37,s:[['M30 4Q50 28 50 39Q49 56 30 56Q11 56 10 39Q10 28 30 4Z','#39b8ff'],['M16 42Q18 52 30 53Q22 55 16 50Q13 46 16 42Z','#a5e2ff']]},
  trefle:{n:'Trèfle',p:'chance',v:5,g:1,y:30,s:[['M28 40Q30 52 22 57L30 58Q36 50 33 40Z','#23874a'],['M30 30Q12 32 10 20Q12 8 24 12Q30 2 36 12Q48 8 50 20Q48 32 30 30Z','#54c948'],['M30 28Q50 26 52 36Q50 48 38 44Q30 50 22 44Q10 48 8 36Q10 26 30 28Z','#54c948']]},
  zip:{n:'Zip l\'éclair',p:'vitesse',v:.08,g:2,y:31,s:[['M36 3L10 32H22L16 57L50 24H36L46 3Z','#ffd21f'],['M36 3L24 17L40 14L46 3Z','#fff3b0']]},
  caillou:{n:'Caillou',p:'force',v:.15,g:2,y:34,s:[['M14 20L28 8L44 14L54 32L48 50L24 55L8 44L6 30Z','#8f9ab5'],['M14 20L28 8L44 14L34 20Z','#c3ccdd'],['M22 12Q18 2 30 5Q34 -1 38 8Q34 12 28 12Z','#54b948']]},
  flocon:{n:'Flocon',p:'garde',v:.15,g:2,y:32,s:[['M30 2L36 13L48 9L46 21L58 30L46 38L48 51L36 47L30 58L24 47L12 51L14 38L2 30L14 21L12 9L24 13Z','#e4f8ff'],['M30 14L44 22V38L30 46L16 38V22Z','#8fd8ff']]},
  pepite:{n:'Pépite',p:'chance',v:10,g:2,y:33,s:[['M30 5A26 26 0 1 1 29.900 5Z','#ffc21f'],['M30 11A20 20 0 1 1 29.900 11Z','#ffe066'],['M22 6L20 -2L27 3L30 -4L33 3L40 -2L38 6Z','#ff5fb0']]},
  comete:{n:'Comète',p:'vitesse',v:.12,g:3,y:37,s:[['M58 2Q40 4 26 18L42 34Q56 20 58 2Z','#ff8a1f'],['M50 6Q36 12 28 22L38 32Q48 22 50 6Z','#ffd21f'],['M24 16A20 20 0 1 1 23.900 16Z','#7a5cff'],['M14 24Q20 18 28 20Q18 24 14 32Z','#c9bcff']]},
  magma:{n:'Magma',p:'force',v:.2,g:3,y:36,s:[['M10 26Q4 8 16 6Q18 14 24 16Q30 10 36 16Q42 14 44 6Q56 8 50 26Q58 44 44 53Q30 60 16 53Q2 44 10 26Z','#4a2a3f'],['M12 44L20 48L26 43L32 50L40 44L48 46Q40 57 30 56Q18 56 12 44ZM16 8Q14 16 20 18Q17 12 16 8ZM44 8Q46 16 40 18Q43 12 44 8Z','#ff6a1f']]},
  bulbe:{n:'Gardien des bois',p:'garde',v:.2,g:3,y:38,s:[['M30 22Q14 0 8 8Q8 22 24 26ZM30 22Q46 0 52 8Q52 22 36 26Z','#54c948'],['M30 18Q52 22 51 40Q48 57 30 57Q12 57 9 40Q8 22 30 18Z','#23874a'],['M30 48Q38 48 42 44Q40 55 30 55Q20 55 18 44Q22 48 30 48Z','#7ed957'],['M30 6Q36 10 33 17H27Q24 10 30 6Z','#ff9ad0']]},
  prisme:{n:'Prisme',p:'chance',v:20,g:3,y:34,s:[['M30 2L54 24L30 58L6 24Z','#ff7ad0'],['M30 2L54 24L30 58Z','#39c0ff'],['M30 2L42 24L30 58L18 24Z','#fff3b0'],['M6 24L18 24L30 2Z','#ff8a1f'],['M54 24H42L30 2Z','#7ed957']]},
  // les duos : 2 pouvoirs chacun, un peu moins forts (voir DUO)
  bulle:{n:'Bulle',p:'duo',d:['vitesse','garde'],g:1,y:32,o:1,s:[['M30 6A25 25 0 1 1 29.900 6Z','#bfeaff'],['M14 24Q18 12 30 11Q20 17 18 26Q15 28 14 24Z','#ffffff'],['M50 4A5 5 0 1 1 49.900 4Z','#e4f8ff']]},
  champi:{n:'Champi',p:'duo',d:['force','garde'],g:1,y:42,o:1,s:[['M18 32H42L45 50Q44 57 30 57Q16 57 15 50Z','#ffe9c7'],['M30 4Q56 6 55 28Q54 35 30 35Q6 35 5 28Q4 6 30 4Z','#12b5a0'],['M30 9A5 5 0 1 1 29.900 9Z','#ffffff'],['M15 18A4 4 0 1 1 14.900 18Z','#ffffff'],['M45 18A4 4 0 1 1 44.900 18Z','#ffffff']]},
  coco:{n:'Coco la coccinelle',p:'duo',d:['vitesse','chance'],g:1,y:41,o:1,s:[['M22 10Q16 2 12 4M38 10Q44 2 48 4','none'],['M30 6Q56 8 54 34Q52 56 30 56Q8 56 6 34Q4 8 30 6Z','#ff4b4b'],['M30 6Q44 7 50 19Q30 27 10 19Q16 7 30 6Z','#1c1330'],['M13 27A4 4 0 1 1 12.900 27Z','#1c1330'],['M47 27A4 4 0 1 1 46.900 27Z','#1c1330'],['M30 25A3.500 3.500 0 1 1 29.900 25Z','#1c1330']]},
  bonbon:{n:'Bonbon',p:'duo',d:['force','chance'],g:1,y:30,o:1,s:[['M12 30L-2 18L0 30L-2 44Z','#ffd21f'],['M48 30L62 18L60 30L62 44Z','#ffd21f'],['M30 10A21 21 0 1 1 29.900 10Z','#ff7ac0'],['M20 13Q26 9 34 10.500Q22 18 15 45Q10 40 9.500 33Q11 20 20 13Z','#ffc2e2']]},
  lune:{n:'Petite Lune',p:'duo',d:['garde','chance'],g:2,y:38,o:1,s:[['M30 12A23 23 0 1 1 29.900 12Z','#f6ecc0'],['M42 47A3.500 3.500 0 1 1 41.900 47Z','#ddcf94'],['M17 46A2.500 2.500 0 1 1 16.900 46Z','#ddcf94'],['M10 22Q14 2 34 -2Q50 0 56 12Q46 8 44 14L50 22Q30 14 10 22Z','#4a5cd8'],['M56 9A5 5 0 1 1 55.900 9Z','#ffffff']]},
  tornado:{n:'Tornado',p:'duo',d:['vitesse','force'],g:2,y:29,o:1,s:[['M26 46Q34 44 38 49Q36 57 30 60Q28 54 26 46Z','#6fa3bd'],['M18 34Q34 30 46 38Q46 48 32 50Q18 48 18 34Z','#8fc0d6'],['M10 18Q32 12 52 22Q56 36 34 40Q10 40 10 18Z','#b4dcec'],['M4 8Q30 -4 57 8Q56 20 30 21Q4 20 4 8Z','#dff4fb']]},
  piquant:{n:'Piquant',p:'duo',d:['force','garde'],g:2,y:28,o:1,s:[['M17 34H6Q2 30 4 20Q8 16 11 20V26H17Z','#3fae5a'],['M43 38H54Q58 34 56 24Q52 20 49 24V30H43Z','#3fae5a'],['M16 48V18Q18 3 30 3Q42 3 44 18V48Z','#54c968'],['M12 46H48L44 60H16Z','#d9773a'],['M30 -6L34 0L40 1L35 5H25L20 1L26 0Z','#ff5fb0']]},
  plume:{n:'Plume',p:'duo',d:['vitesse','chance'],g:2,y:31,o:1,s:[['M12 30Q-6 22 -2 40Q4 50 14 46Z','#5aa0ff'],['M48 30Q66 22 62 40Q56 50 46 46Z','#5aa0ff'],['M30 8Q52 10 51 34Q50 56 30 56Q10 56 9 34Q8 10 30 8Z','#8fc4ff'],['M30 40Q42 40 42 48Q38 56 30 56Q22 56 18 48Q18 40 30 40Z','#ffffff'],['M28 9Q22 -4 32 -7Q30 -1 38 -3Q36 4 32 9Z','#ffd21f']]},
  soleil:{n:'Soleil',p:'duo',d:['force','chance'],g:3,y:30,o:1,s:[['M30 -6L36 6L47 -1L47 12L60 13L53 24L64 32L52 37L55 50L42 49L38 61L30 51L22 61L18 49L5 50L8 37L-4 32L7 24L0 13L13 12L13 -1L24 6Z','#ff9a1f'],['M30 10A20 20 0 1 1 29.900 10Z','#ffdf3f']]},
  fantomino:{n:'Fantomino',p:'duo',d:['vitesse','garde'],g:3,y:28,o:1,s:[['M30 2Q52 4 52 28V56L44 50L37 58L30 50L23 58L16 50L8 56V28Q8 4 30 2Z','#e9e2ff'],['M16 3L22 -6L30 0L38 -6L44 3L42 9H18Z','#7a5cff']]},
  draco:{n:'Petit Dragon',p:'duo',d:['vitesse','force'],g:3,y:32,o:1,s:[['M14 34Q-6 14 -3 32L0 38L-1 46L8 44L14 48Z','#ff8a1f'],['M46 34Q66 14 63 32L60 38L61 46L52 44L46 48Z','#ff8a1f'],['M17 14L12 -4L26 8ZM43 14L48 -4L34 8Z','#ffe9a8'],['M30 8Q50 10 49 32Q48 57 30 57Q12 57 11 32Q10 10 30 8Z','#e0457a'],['M30 42Q40 42 40 49Q36 57 30 57Q24 57 20 49Q20 42 30 42Z','#ffc9a0']]},
  cristal:{n:'Roi Cristal',p:'duo',d:['garde','chance'],g:3,y:36,o:1,s:[['M12 40L2 28L8 22L16 30Z','#7fe6e0'],['M48 40L58 28L52 22L44 30Z','#7fe6e0'],['M30 8L48 22L46 46L30 59L14 46L12 22Z','#48d0d8'],['M30 8L39 22L30 28L21 22Z','#c9fbff'],['M16 10L14 -4L23 2L30 -8L37 2L46 -4L44 10Z','#ffd21f']]},
  // le plus rare : il a les 4 pouvoirs à la fois
  redblue:{n:'RedBlue',p:'tout',tout:{vitesse:.08,force:.15,garde:.15,chance:20},g:3,y:36,s:[['M14 30Q-2 16 -2 34Q2 46 14 42Z','#ffd21f'],['M46 30Q62 16 62 34Q58 46 46 42Z','#ffd21f'],['M30 14A22 22 0 0 0 30 58Z','#e0232e'],['M30 14A22 22 0 0 1 30 58Z','#1558e6'],['M30 -7L34 2L43 3L36 9.500L38 19L30 14L22 19L24 9.500L17 3L26 2Z','#ffd21f']]}
};
const DUO=[null,{vitesse:.03,force:.06,garde:.06,chance:3},{vitesse:.05,force:.1,garde:.1,chance:6},{vitesse:.08,force:.13,garde:.13,chance:13}];
for(const e of Object.values(E))if(e.d)e.tout=Object.fromEntries(e.d.map(k=>[k,DUO[e.g][k]]));
const T={vitesse:['Vitesse','#8fe0ff'],force:['Force','#ffb07a'],garde:['Protection','#a9efbd'],chance:['Chance','#ffe066'],tout:['Les 4 pouvoirs','#ffd21f'],duo:['','#ffc9ec']};
const visage=e=>{const y=e.y,noir=e===E.magma,c=noir?'#ffd21f':O;return`<g fill="${c}"><ellipse cx="23" cy="${y}" rx="3.400" ry="4.600"/><ellipse cx="37" cy="${y}" rx="3.400" ry="4.600"/></g><g fill="#fff"><circle cx="24.200" cy="${y-1.7}" r="1.300"/><circle cx="38.200" cy="${y-1.7}" r="1.300"/></g><path d="M26 ${y+6}Q30 ${y+10} 34 ${y+6}" fill="none" stroke="${c}" stroke-width="2.200" stroke-linecap="round"/><g fill="#ff6f9c" opacity=".55"><circle cx="17.500" cy="${y+5}" r="2.600"/><circle cx="42.500" cy="${y+5}" r="2.600"/></g>`};
R.espSvg=id=>{const e=E[id];return`<svg viewBox="-4 -8 68 72" aria-hidden="true"><g stroke="${O}" stroke-width="2.200" stroke-linejoin="round">${e.s.map(([d,c],k)=>`<path d="${d}" fill="${c}"${k&&!(e.o||'caillou bulbe pepite trefle comete redblue'.includes(id))?' stroke="none"':''}/>`).join('')}</g>${visage(e)}</svg>`};
R.esprit=()=>{const id=R.bank.looks.jeu?.esprit;return E[id]?id:null}; // celui qui me suit
R.espGrade=()=>E[R.esprit()]?.g||0;
// niveaux 1 à 10 : l'esprit qui me suit gagne 1 victoire à chaque partie gagnée. Il faut n victoires pour passer du niveau n au suivant (45 en tout).
const MAXE=10,vict=id=>(R.bank.espv||={})[id]||0;
R.espNiv=id=>{let v=vict(id),n=1;while(n<MAXE&&v>=n)v-=n++;return n};
R.espReste=id=>{let v=vict(id),n=1;while(n<MAXE&&v>=n)v-=n++;return n<MAXE?n-v:0};
const mul=id=>1+.1*(R.espNiv(id)-1); // +10 % de pouvoir par niveau
const val=(id,p)=>{const e=E[id],v=e.p===p?e.v:e.tout?.[p]||0;return p==='chance'?Math.round(v*mul(id)):v*mul(id)};
R.esp=p=>{const id=R.esprit();return id?val(id,p):0};
R.espVictoire=()=>{ // une partie gagnée ; renvoie la phrase à afficher
  const id=R.esprit();if(!id||R.espNiv(id)>=MAXE)return'';const a=R.espNiv(id);R.bank.espv[id]=vict(id)+1;R.saveBank();const b=R.espNiv(id),r=R.espReste(id);
  return`<p class="cupline">Ton esprit <b>${E[id].n}</b> ${b>a?`passe au <b>niveau ${b}</b> !${b===MAXE?' C\'est le maximum !':' Il est plus fort.'}`:`a gagné ! Encore ${r} victoire${r>1?'s':''} pour le niveau ${b+1}.`}</p>`};
const pc=v=>(Math.round(v*1000)/10).toString().replace('.',',')+' %';
const AIDE={vitesse:id=>`Tu vas plus vite : +${pc(val(id,'vitesse'))}`,force:id=>`Tes coups et tes tirs sont plus forts : +${pc(val(id,'force'))}. Tu sautes aussi plus haut`,garde:id=>`Tu perds moins de vie : -${pc(val(id,'garde'))}. Et ${E[id].g>2?'2 vies':'1 vie'} de plus à la plateforme`,chance:id=>`+${val(id,'chance')} pièces à chaque partie finie`,tout:id=>`Vitesse +${pc(val(id,'vitesse'))}, coups +${pc(val(id,'force'))}, dégâts reçus -${pc(val(id,'garde'))}, 2 vies de plus à la plateforme et +${val(id,'chance')} pièces par partie`};
// rareté : 1 rare, 2 épique, 3 légendaire, 4 ultime (RedBlue)
R.espRang=id=>id==='redblue'?4:E[id].g;
R.ESPR=[null,['Rare','#7db4ff'],['Épique','#c78bff'],['Légendaire','#ffb52e'],['Ultime','linear-gradient(90deg,#ff8a90,#ffd21f 50%,#7db4ff)']];
R.espTxt=id=>{const e=E[id],n=e.d?e.d.map(k=>T[k][0]).join(' + '):T[e.p][0],c=e.d?`linear-gradient(90deg,${T[e.d[0]][1]} 40%,${T[e.d[1]][1]} 60%)`:T[e.p][1],[rn,rc]=R.ESPR[R.espRang(id)];return`<small class="rar" style="background:${rc}">${rn}</small><small class="rar" style="background:${c}">${n}</small><small>${e.d?e.d.map(k=>AIDE[k](id)).join('. '):AIDE[e.p](id)}. Au quiz : ${e.g} indice${e.g>1?'s':''}.</small>`};
const im={};R.espImg=id=>im[id]??=Object.assign(new Image(),{src:'data:image/svg+xml,'+encodeURIComponent(R.espSvg(id).replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="272" height="288" '))});
// dessine l'esprit qui flotte ; x,y = son centre, h = sa taille
R.espDraw=(c,x,y,h)=>{const id=R.esprit();if(!id)return;const m=R.espImg(id);if(!m.complete||!m.naturalWidth)return;const s=performance.now()/1000;
  y+=Math.sin(s*3)*h*.12;c.save();c.translate(x,y);
  c.fillStyle=T[E[id].p][1];for(let k=0;k<3;k++){const q=(s*.8+k/3)%1;c.globalAlpha=(1-q)*.8;c.beginPath();c.arc(Math.sin(k*2.1+s*2)*h*.3,h*(.35+q*.5),h*.07*(1-q*.6),0,7);c.fill()}
  c.globalAlpha=1;c.rotate(Math.sin(s*2.1)*.1);c.drawImage(m,-h*.472,-h/2,h*.944,h);c.restore()};
// Trouver un esprit : TAUX[prix du coffre] = [grade 1, grade 2, grade 3, RedBlue] en %. Jamais en double. Le Méga pack (200) en a toujours un.
const TAUX=R.TAUX={50:[5,0,0,0],100:[6,4,0,0],200:[45,33,18,4]};
R.chanceEsp=p=>TAUX[p].reduce((a,b)=>a+b,0);
R.tireEsprit=(p,a)=>{ // a(id) = déjà trouvé ? Renvoie un identifiant, ou null
  let x=Math.random()*100,g=TAUX[p].findIndex(v=>(x-=v)<0);if(g<0)return null;
  const L=q=>Object.keys(E).filter(id=>(q===3?id==='redblue':id!=='redblue'&&E[id].g===q+1)&&!a(id));
  for(const q of[g,...[2,1,0,3].filter(q=>q!==g&&TAUX[p][q])]){const l=L(q);if(l.length)return l[Math.random()*l.length|0]} // rang complet : un esprit d'un autre rang, et RedBlue quand il ne manque que lui
  return null};
}
