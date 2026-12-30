// Les échecs de La Compétition : le moteur (règles complètes et robot), et les pièces.
// Plateau 0x88 : case = rang*16 + colonne, rang 0 en bas pour le camp 0 (celui qui commence). Pièces : 1 pion, 2 cavalier, 3 fou, 4 tour, 5 dame, 6 roi ; négatif = camp 1.
{
const R=window.RVB;
const KN=[33,31,18,14,-33,-31,-18,-14],DI=[17,15,-17,-15],OR=[16,1,-16,-1],AL=[...DI,...OR],VAL=[0,100,320,330,500,900,0],PTS=[0,1,3,3,5,9,0];
class Partie{
  constructor(){this.b=new Int8Array(128);[4,2,3,5,6,3,2,4].forEach((p,c)=>{this.b[c]=p;this.b[16+c]=1;this.b[96+c]=-1;this.b[112+c]=-p});this.t=0;this.c=15;this.e=-1;this.h=0;this.k=[4,116];this.U=[];this.L=[];this.n={};this.vu()}
  cle(){return this.b.join('')+this.t+this.c+this.e}
  vu(){const k=this.cle();return this.n[k]=(this.n[k]||0)+1}
  // la case s est-elle attaquée par le camp q ?
  att(s,q){
    const b=this.b,g=q?-1:1;
    for(const d of q?[15,17]:[-15,-17]){const x=s+d;if(!(x&136)&&b[x]===g)return true}
    for(const d of KN){const x=s+d;if(!(x&136)&&b[x]===2*g)return true}
    for(const d of AL){const x=s+d;if(!(x&136)&&b[x]===6*g)return true}
    for(let i=0;i<8;i++){const d=AL[i];for(let x=s+d;!(x&136);x+=d){const p=b[x]*g;if(p){if(p===5||p===(i<4?3:4))return true;break}}}
    return false}
  echec(q=this.t){return this.att(this.k[q],1-q)}
  // coups : [de, vers, promotion, genre] ; genre 1 = en passant, 2 = roque
  gen(cap){
    const b=this.b,t=this.t,g=t?-1:1,M=[];
    for(let s=0;s<120;s++){if(s&136){s+=7;continue}const p=b[s]*g;if(p<=0)continue;
      if(p===1){const f=16*g,x=s+f,last=t?0:7,add=(y,k)=>{if(y>>4===last)for(const q of[5,2,4,3])M.push([s,y,q,0]);else M.push([s,y,0,k])};
        if(!b[x]&&(!cap||x>>4===last)){add(x,0);if(!cap&&s>>4===(t?6:1)&&!b[x+f])M.push([s,x+f,0,0])}
        for(const d of[f-1,f+1]){const y=s+d;if(y&136)continue;if(b[y]*g<0)add(y,0);else if(y===this.e)M.push([s,y,0,1])}
      }else if(p===2||p===6){for(const d of p===2?KN:AL){const y=s+d;if(!(y&136)&&b[y]*g<=0&&(!cap||b[y]))M.push([s,y,0,0])}
        if(p===6&&!cap){const c=t?this.c>>2:this.c;if(c&1&&!b[s+1]&&!b[s+2]&&!this.att(s,1-t)&&!this.att(s+1,1-t)&&!this.att(s+2,1-t))M.push([s,s+2,0,2]);
          if(c&2&&!b[s-1]&&!b[s-2]&&!b[s-3]&&!this.att(s,1-t)&&!this.att(s-1,1-t)&&!this.att(s-2,1-t))M.push([s,s-2,0,2])}
      }else for(const d of p===3?DI:p===4?OR:AL)for(let y=s+d;!(y&136);y+=d){if(b[y]*g>0)break;if(!cap||b[y])M.push([s,y,0,0]);if(b[y])break}
    }return M}
  fais(m){
    const b=this.b,t=this.t,g=t?-1:1,[s,y,q,k]=m,p=b[s],x=k===1?y-16*g:y;this.U.push([m,b[x],this.c,this.e,this.h]);
    const pris=b[x];this.h=pris||p*g===1?0:this.h+1;b[x]=0;b[y]=q?q*g:p;b[s]=0;
    if(p*g===6){this.k[t]=y;this.c&=t?3:12;if(k===2){const[a,z]=y>s?[y+1,y-1]:[y-2,y+1];b[z]=b[a];b[a]=0}}
    for(const z of[s,y]){if(z===7)this.c&=~1;if(z===0)this.c&=~2;if(z===119)this.c&=~4;if(z===112)this.c&=~8}
    this.e=p*g===1&&Math.abs(y-s)===32?(s+y)/2:-1;this.t=1-t}
  defais(){
    const[m,pris,c,e,h]=this.U.pop(),[s,y,q,k]=m,b=this.b,t=this.t=1-this.t,g=t?-1:1;b[s]=q?g:b[y];b[y]=0;b[k===1?y-16*g:y]=pris;if(b[s]*g===6){this.k[t]=s;if(k===2){const[a,z]=y>s?[y+1,y-1]:[y-2,y+1];b[a]=b[z];b[z]=0}}this.c=c;this.e=e;this.h=h}
  legaux(){return this.gen().filter(m=>{const t=this.t;this.fais(m);const ok=!this.att(this.k[t],1-t);this.defais();return ok})}
  joue(m){this.fais(m);this.L.push(m);this.vu()} // un vrai coup
  annule(){const k=this.cle();this.n[k]--;this.defais();this.L.pop()}
  points(){const r=[0,0];for(const p of this.b)if(p)r[p<0?1:0]+=PTS[Math.abs(p)];return r}
  // '' si la partie continue, sinon 'mat', 'pat', 'rep', '50' ou 'peu'
  fin(){
    if(!this.legaux().length)return this.echec()?'mat':'pat';
    if(this.n[this.cle()]>=3)return'rep';if(this.h>=100)return'50';
    const L=[];for(const p of this.b)if(p&&Math.abs(p)!==6)L.push(Math.abs(p));return!L.length||L.length===1&&(L[0]===2||L[0]===3)?'peu':''}
}
// ---------- le robot ----------
const note=P=>{ // du point de vue de celui qui joue
  let v=0,mat=0;const b=P.b;for(let s=0;s<120;s++){if(s&136){s+=7;continue}const a=b[s];if(!a)continue;const p=Math.abs(a),r=a>0?s>>4:7-(s>>4),c=s&7,ce=3.5-Math.abs(c-3.5);let q=VAL[p];if(p!==1&&p!==6)mat+=q;
    if(p===1)q+=r*r*2+(ce>2?r*5:0);else if(p===2||p===3)q+=ce*7+(3.5-Math.abs(r-3.5))*6-(r?0:12);else if(p===4)q+=r===6?18:0;else if(p===5)q+=ce*2;else q+=0;v+=a>0?q:-q}
  for(const t of[0,1]){const s=P.k[t],r=t?7-(s>>4):s>>4,c=s&7,ce=3.5-Math.abs(c-3.5);const q=mat>2400?-r*18-(ce>2?22:0)+(r===0&&(c===6||c===2)?28:0):ce*8+(3.5-Math.abs(r-3.5))*8;v+=t?-q:q}
  return P.t?-v:v};
let limite=0,noeuds=0;
const trie=(P,M)=>M.map(m=>[m,(P.b[m[1]]?10*Math.abs(P.b[m[1]])-Math.abs(P.b[m[0]])+10:0)+(m[2]===5?80:0)]).sort((a,b)=>b[1]-a[1]).map(x=>x[0]);
const calme=(P,a,z,n)=>{const v=note(P);if(v>=z||n<=0)return v;if(v>a)a=v;for(const m of trie(P,P.gen(true))){const t=P.t;P.fais(m);if(P.att(P.k[t],1-t)){P.defais();continue}const x=-calme(P,-z,-a,n-1);P.defais();if(x>=z)return x;if(x>a)a=x}return a};
const cherche=(P,d,a,z,ply)=>{
  if(!(++noeuds&511)&&performance.now()>limite)throw 0;
  const ec=P.echec();if(d<=0&&!ec)return calme(P,a,z,5);if(ply>8)return note(P);
  let n=0;for(const m of trie(P,P.gen())){const t=P.t;P.fais(m);if(P.att(P.k[t],1-t)){P.defais();continue}n++;let x;try{x=-cherche(P,d-1,-z,-a,ply+1)}finally{P.defais()}if(x>=z)return x;if(x>a)a=x}
  return n?a:ec?-30000+ply:0};
// force = {d: coups d'avance, b: bruit, r: chance de jouer au hasard, ms: temps}
const reflechis=(P,{d=2,b=0,r=0,ms=700}={})=>{
  const M=trie(P,P.legaux());if(M.length<2||Math.random()<r)return M[Math.random()*M.length|0];
  limite=performance.now()+ms;let S=M.map(m=>[m,0]);
  for(let k=1;k<=d;k++){const N=[];let best=-1e6,ok=true;for(const[m]of S){P.fais(m);try{let x;if(P.n[P.cle()]>=2)x=0;else x=-cherche(P,k-1,-1e6,b?1e6:-best+1,1);N.push([m,x]);best=Math.max(best,x)}catch(e){if(e!==0)throw e;ok=false}P.defais();if(!ok)break}if(!ok)break;S=N.sort((p,q)=>q[1]-p[1])}
  return S.map(([m,x])=>[m,x+(Math.abs(x)>20000?0:(Math.random()-.5)*2*b)]).sort((p,q)=>q[1]-p[1])[0][0]};
// ---------- les pièces, rouges ou bleues ----------
const FORM={
  1:'M22.500 9a6 6 0 0 1 4 10.500c4 2 5.500 6 5.500 12.500H13c0-6.500 1.500-10.500 5.500-12.500A6 6 0 0 1 22.500 9ZM11 33h23v6H11Z',
  2:'M14 32c-1-8 6-11 6.500-16l-6 3.500c-2 1.500-4.500-.5-5-3L18 8l1-4 4.500 3.500C32 9 35 17 34 32ZM11 33h25v6H11Z',
  3:'M22.500 4a3 3 0 0 1 2.200 5C31 13 32 20 28.500 25L31 32H14l2.500-7C13 20 14 13 20.300 9a3 3 0 0 1 2.200-5ZM11 33h23v6H11Z',
  4:'M11 7h5v4h4V7h5v4h4V7h5v9l-4 3 1 13H14l1-13-4-3ZM9.500 33h26v6h-26Z',
  5:'M13 32L7 13l8 7 1.500-13L22.500 18 28.500 7 30 20l8-7-6 19ZM10 33h25v6H10Z',
  6:'M20.500 3h4v3.500H28v4h-3.500V15c7-3 13 1 12 7-1 4-4 6-5.500 10H14c-1.500-4-4.500-6-5.500-10-1-6 5-10 12-7v-4.500H17v-4h3.500ZM10 33h25v6H10Z'};
const DET={1:'M20 13.500a3 3 0 0 1 3-2',2:'M21 13.500a.8.8 0 1 0 .1 0M31 28c0-7-1-12-5-15',3:'M22.500 14v7M19.500 17.500h6',4:'M16 20h13M18.500 24v4M26.500 24v4',5:'M15 28h15M22.500 22a1.300 1.300 0 1 0 .1 0',6:'M15 28h15M22.500 18v6'};
const TON=[['#ff4b55','#8f0f1c'],['#4a86ff','#0b2f86']];
const piece=(p,t)=>`<svg viewBox="4 1 37 40" aria-hidden="true"><path d="${FORM[p]}" fill="${TON[t][0]}" stroke="#1c1330" stroke-width="2.200" stroke-linejoin="round"/><path d="${DET[p]}" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".9"/><path d="M12.500 37.500h${p===4?21:20}" stroke="${TON[t][1]}" stroke-width="2" stroke-linecap="round"/></svg>`;
R.echecs={Partie,reflechis,piece,PTS};
}
