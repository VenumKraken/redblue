// Cadre commun aux jeux d'action : écran, clavier, manette tactile, pause, menus
{
const $=i=>document.getElementById(i),R=window.RVB;
const cv=$('cv'),c=cv.getContext('2d'),keys=new Set(),touch={x:0,y:0,a:false,r:false};
let G=null,id='',opt={},paused=false,running=false,last=0,acc=0,prev=[false,false],hud=['',''];

const imgs={};
const img=(t,i)=>imgs[t+''+i+JSON.stringify(R.tenue(t,i))]??=Object.assign(new Image(),{src:'data:image/svg+xml,'+encodeURIComponent(R.sprite(t,i,1).replace('viewBox="0 0 100 130"','xmlns="http://www.w3.org/2000/svg" width="240" height="320" viewBox="-10 -30 120 160"'))});
R.img=img;
for(const t of[0,1])for(let i=0;i<5;i++)img(t,i);
// x,y = position des pieds ; h = taille
R.char=(c,t,i,x,y,h,walk,face=1)=>{
  const s=Math.sin(walk)*h*.12;
  c.fillStyle=t?'#082a7a':'#7d0d17';
  for(const k of[-1,1]){c.beginPath();c.roundRect(x+k*h*.11-h*.07+s*k*.6,y-h*.24-Math.max(0,s*k)*.5,h*.15,h*.24,h*.05);c.fill()}
  if(i===0&&t===R.me())R.espDraw(c,x-h*.62,y-h*.98,h*.5); // mon esprit me suit
  const m=img(t,i);if(!m.complete)return;
  c.save();c.translate(x,y-h*.16-Math.abs(s)*.25);c.scale(face,1);c.drawImage(m,-h*.396,-h*1.0585,h*.792,h*1.0585);c.restore();
};
R.text=(c,s,x,y,size,fill='#fff',line='#1c1330')=>{c.font=size+'px "Lilita One",Impact,sans-serif';c.textAlign='center';c.lineJoin='round';if(line){c.lineWidth=size/5;c.strokeStyle=line;c.strokeText(s,x,y)}c.fillStyle=fill;c.fillText(s,x,y)};
R.star=(c,x,y,r)=>{c.beginPath();for(let k=0;k<10;k++){const a=k*Math.PI/5-Math.PI/2,q=k%2?r*.48:r;c.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}c.closePath();c.fill()};

const on=(...k)=>k.some(x=>keys.has(x));
function input(n){ // n = 0 (joueur 1) ou 1 (joueur 2)
  const solo=opt.players!=='2',A=n===0,B=n===1||solo;
  let x=(A&&on('KeyD')||B&&on('ArrowRight')?1:0)-(A&&on('KeyA')||B&&on('ArrowLeft')?1:0);
  let y=(A&&on('KeyS')||B&&on('ArrowDown')?1:0)-(A&&on('KeyW')||B&&on('ArrowUp')?1:0);
  let a=A&&on('Space')||B&&on('Enter','NumpadEnter','ControlRight');
  const h=A&&(on('KeyH')||touch.a)||B&&on('Enter','NumpadEnter','ControlRight'); // tacle (foot)
  let r=A&&on(...(G.secondKeys||['KeyE']))||B&&on('ShiftRight');
  if(A){r=r||touch.r;if(touch.x||touch.y){x=touch.x;y=touch.y}a=a||touch.a}
  const s=[0,1,2,3].findIndex(k=>A&&on(['KeyO','KeyI','KeyP','KeyU'][k],'Digit'+(k+1))||n===0&&solo&&on('Numpad'+(k+1))||n===1&&on(['Digit8','Digit9','Digit0','Digit7'][k])); // case de l'inventaire (guerre)
  return{x,y,a:!!a,r:!!r,h:!!h,s};
}
function size(){const r=$('box').getBoundingClientRect(),d=Math.min(2,devicePixelRatio||1);const w=Math.max(1,Math.round(r.width*d)),h=Math.max(1,Math.round(r.height*d));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}}
function frame(now){
  requestAnimationFrame(frame);
  if(!G||$('arcade').hidden)return;
  size();
  acc+=Math.min(.1,(now-last)/1000);last=now;
  while(acc>=1/60){acc-=1/60;if(running&&!paused&&G.state){G.step(1/60,input);if(G.state.over){running=false;end(G.state.over)}}}
  c.setTransform(1,0,0,1,0,0);
  if(G.state){G.draw(c,cv.width,cv.height);const h=G.hud();h.forEach((v,i)=>{if(v!==hud[i])$(i?'hr':'hl').innerHTML=hud[i]=v})}
}
requestAnimationFrame(frame);

function overlay(html){$('ov').innerHTML='<div>'+html+'</div>';$('ov').hidden=false}
function labels(){$('apause').textContent=(paused?'Reprendre':'Pause')+' (M)';$('asnd').textContent='Son : '+(R.sound()?'oui':'non')}
function begin(saved){
  R.histStart();running=true;leaving=false;paused=!!saved;acc=0;last=performance.now();G.init(opt,saved);labels();
  document.activeElement?.blur();
  if(saved)pauseCard();else{$('ov').hidden=true;G.focus?.(true)}
}
const pauseCard=()=>overlay('<h2>Pause</h2><button class="go" data-do="resume">Reprendre (M)</button><button class="alt" data-do="how">Comment jouer</button>'+(R.cup.live?'<button class="alt" data-do="cup">Quitter la manche</button>':G.cupOnly?'<button class="alt" data-do="cup">Retour à la compétition</button>':'<button class="alt" data-do="setup">Changer les réglages</button>'));
let leaving=false; // carte « Quitter ? » ouverte
function askQuit(){if(!running||leaving)return R.home();if(!paused)pause(true);leaving=true;overlay('<h2>Quitter la partie ?</h2><p>Appuie encore sur Z pour revenir au menu.</p><button class="go" data-do="resume">Continuer (M)</button><button class="alt" data-do="quit">Quitter (Z)</button>')}
function pause(v=!paused){if(!running)return;leaving=false;paused=v;labels();if(v){pauseCard();G.focus?.(false)}else{$('ov').hidden=true;document.activeElement?.blur();G.focus?.(true)}}
function setup(){
  running=false;paused=false;labels();G.init(opt);
  overlay(`<h2>${G.title}</h2><p>${G.pitch}</p><div class="fields">${G.fields.map(f=>`<label>${f.label}<select id="o_${id}_${f.k}" data-k="${f.k}">${f.o.map(([v,l])=>`<option value="${v}" ${opt[f.k]===v?'selected':''}>${R.esc(l)}</option>`).join('')}</select></label>`).join('')}</div>
  <div class="fields"><button class="go" data-do="go">Jouer</button><button class="alt" data-do="how">Comment jouer</button></div>`);
}
function end(o){const gain=o.win?R.award():'',live=R.cup.live,lg=R.log(id,{w:G.state.two?2:o.win?1:0,t:o.title,x:o.text,cup:live}),cl=live?R.cup.result(G.state):'',ps=R.passStars(o.win&&!G.state.two?2:1);R.tone(o.win?[[523,0,.2],[659,.18,.2],[784,.36,.5]]:[[300,0,.2],[220,.2,.4]],'triangle');
  if(live){overlay(`<h2>${o.title}</h2><p>${o.text}</p>${cl}${gain}${ps}<button class="go" data-do="cup">Voir le tournoi</button>`);return}
  overlay(`<h2>${o.title}</h2><p>${o.text}</p>${gain}${ps}${o.next?'<button class="go" data-do="next">'+(o.nextLabel||'Niveau suivant')+'</button>':''}<button class="${o.next?'alt':'go'}" data-do="go">Rejouer</button><button class="alt" data-do="setup">Changer les réglages</button>`)}
R.openArcade=(name,saved,preset)=>{
  id=name;G=R.games[name];hud=['',''];
  opt=Object.fromEntries(G.fields.map(f=>[f.k,f.o[0][0]]));
  try{Object.assign(opt,JSON.parse(localStorage.getItem('rvb_'+name)||'{}'))}catch(e){}
  for(const f of G.fields)if(!f.o.some(o=>o[0]===opt[f.k]))opt[f.k]=f.o[0][0];
  $('act').textContent=G.action;$('rel').hidden=!G.second;$('rel').textContent=G.second||'';
  if(preset){Object.assign(opt,preset);begin();return}
  if(saved?.on){R.cup.live=!!saved.cup;opt=saved.opt;begin(saved.data)}else if(G.cupOnly){opt.players='libre';begin()}else setup(); // Turbo Foot : seulement en compétition, ou en jeu libre pour s'entraîner
};
R.closeArcade=()=>{running=false;G?.focus?.(false);G=null;keys.clear()};
R.arcadeSnap=()=>G&&running?{on:true,opt,cup:R.cup.live,data:G.save()}:null;
R.arcade={get G(){return G},get running(){return running},get paused(){return paused},pause:v=>pause(v),keys};
R.touch=touch;

$('ov').addEventListener('change',e=>{const k=e.target.dataset.k;if(k){opt[k]=e.target.value;try{localStorage.setItem('rvb_'+id,JSON.stringify(opt))}catch(x){}G.init(opt)}});
$('ov').addEventListener('click',e=>{const d=e.target.dataset.do;if(d==='go')begin();else if(d==='resume')pause(false);else if(d==='quit')R.home();else if(d==='cup'){if(G.cupOnly)R.coupe.choisis('foot');R.go('cup')}else if(d==='setup')setup();else if(d==='how')R.how(G.short,G.help);else if(d==='next'){G.next(opt);begin()}});
$('apause').onclick=()=>pause();$('ahome').onclick=()=>R.home();
$('asnd').onclick=()=>{R.toggleSound();labels()};
$('afull').onclick=()=>R.full();
addEventListener('keydown',e=>{
  if(!G||e.ctrlKey&&e.code!=='ControlRight'||e.metaKey)return;
  if($('how').open)return;
  if(e.key.toLowerCase()===G.quitKey){if(!e.repeat)askQuit();return}
  if(e.key.toLowerCase()==='m'){if(!e.repeat)pause();return}
  if(e.code==='Escape'){if(!paused)pause(true);return}
  if(!running||paused)return;
  keys.add(e.code);if(/^(Arrow|Space|Enter|Numpad)/.test(e.code))e.preventDefault();
});
addEventListener('keyup',e=>keys.delete(e.code));
addEventListener('blur',()=>keys.clear());
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G)pause(true)});
cv.addEventListener('pointerdown',e=>{if(!running||paused||!G?.tap)return;const r=cv.getBoundingClientRect();G.tap((e.clientX-r.left)*cv.width/r.width,(e.clientY-r.top)*cv.height/r.height)});
const st=$('stick');
const mv=e=>{const r=st.getBoundingClientRect();let x=(e.clientX-r.left-r.width/2)/(r.width/2),y=(e.clientY-r.top-r.height/2)/(r.height/2);const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}st.firstElementChild.style.transform=`translate(${x*34}px,${y*34}px)`;if(l<.22)x=y=0;touch.x=x;touch.y=y};
const up=()=>{touch.x=touch.y=0;st.firstElementChild.style.transform=''};
st.addEventListener('pointerdown',e=>{st.setPointerCapture(e.pointerId);mv(e)});
st.addEventListener('pointermove',e=>{if(st.hasPointerCapture(e.pointerId))mv(e)});
st.addEventListener('pointerup',up);st.addEventListener('pointercancel',up);
$('act').addEventListener('pointerdown',e=>{$('act').setPointerCapture(e.pointerId);touch.a=true});
for(const n of['pointerup','pointercancel'])$('act').addEventListener(n,()=>touch.a=false);
$('rel').addEventListener('pointerdown',e=>{$('rel').setPointerCapture(e.pointerId);touch.r=true});
for(const n of['pointerup','pointercancel'])$('rel').addEventListener(n,()=>touch.r=false);
}
