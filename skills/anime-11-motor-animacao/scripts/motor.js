/* Motor de animação 2D por código: esqueleto, pele, mãos 3D, cabeça 2.5D, molas, boca, câmera com profundidade, luz.
   Tudo é função do tempo em segundos: o mesmo quadro sai igual em qualquer processo e em qualquer FPS. */
const M=(()=>{
const W=1280,H=720,R=Math.PI/180,TINTA='#2c1c1a';let g,K=1.5,troca=()=>{};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,rnd=s=>{const x=Math.sin(s*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const usar=c=>{g=c;troca(c)};
// ---------- tempo ----------
const EASE={suave:u=>u*u*(3-2*u),linear:u=>u,sai:u=>1-(1-u)**3,entra:u=>u**3,fica:()=>0,
 antecipa:u=>{const c=1.5;return u<.5?((2*u)**2*((c+1)*2*u-c))/2:1-((2-2*u)**2*(2*(1-u)))/2},passa:u=>{const c=1.4;return 1+(c+1)*(u-1)**3+c*(u-1)**2}};
function curva(k,t){if(typeof k=='number')return k;if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0]){const a=k[i-1],b=k[i],u=EASE[b[2]||'suave']((t-a[0])/(b[0]-a[0]));
  return typeof a[1]=='number'?mix(a[1],b[1],u):[a[1],b[1],u]}return k[k.length-1][1]}
const ruido=(t,s=0)=>{const i=Math.floor(t),u=t-i,e=u*u*(3-2*u);return mix(rnd(i+s*57.3),rnd(i+1+s*57.3),e)*2-1};
function pisca(t,ts){let o=1;for(const x of ts){const d=(t-x)*24;if(d>-1&&d<8)o=Math.min(o,d<1.5?1-cl((d+1)/2.5):d<3?0:EASE.suave(cl((d-3)/5)))}return o}
// ---------- matrizes, esqueleto e pele ----------
const mul=(m,n)=>[m[0]*n[0]+m[2]*n[1],m[1]*n[0]+m[3]*n[1],m[0]*n[2]+m[2]*n[3],m[1]*n[2]+m[3]*n[3],m[0]*n[4]+m[2]*n[5]+m[4],m[1]*n[4]+m[3]*n[5]+m[5]];
const inv=m=>{const d=m[0]*m[3]-m[1]*m[2];return [m[3]/d,-m[1]/d,-m[2]/d,m[0]/d,(m[2]*m[5]-m[3]*m[4])/d,(m[1]*m[4]-m[0]*m[5])/d]};
const ap=(m,p)=>[m[0]*p[0]+m[2]*p[1]+m[4],m[1]*p[0]+m[3]*p[1]+m[5]];
const trs=(x,y,r,sx=1,sy=1)=>{const c=Math.cos(r),s=Math.sin(r);return [c*sx,s*sx,-s*sy,c*sy,x,y]};
// ossos: {nome:{pai,x,y (junta, no repouso), fx,fy (ponta)}}
function esqueleto(ossos){const rep={},iv={};for(const n in ossos){rep[n]=trs(ossos[n].x,ossos[n].y,0);iv[n]=inv(rep[n])}
 const dist=(p,o)=>{const dx=o.fx-o.x,dy=o.fy-o.y,u=cl(((p[0]-o.x)*dx+(p[1]-o.y)*dy)/(dx*dx+dy*dy||1));return Math.hypot(p[0]-o.x-dx*u,p[1]-o.y-dy*u)};
 return {ossos,pele(pts,nomes=Object.keys(ossos),dur=3){return pts.map(p=>{let w=nomes.map(n=>[n,1/(dist(p,ossos[n])**dur+20)]);w.sort((a,b)=>b[1]-a[1]);w=w.slice(0,3);const s=w.reduce((a,b)=>a+b[1],0);return {p,w:w.map(([n,v])=>[n,v/s])}})},
 pose(q){const m={};for(const n in ossos){const o=ossos[n],pai=o.pai,r=q[n]||{};const l=pai?[o.x-ossos[pai].x,o.y-ossos[pai].y]:[o.x,o.y];m[n]=mul(pai?m[pai]:[1,0,0,1,0,0],trs(l[0]+(r.x||0),l[1]+(r.y||0),(r.r||0)*R,r.sx||1,r.sy||1))}return m},
 deforma(sk,m,fn){return sk.map(({p,w})=>{const q=fn?fn(p):p;let x=0,y=0;for(const [n,v] of w){const a=ap(mul(m[n],iv[n]),q);x+=a[0]*v;y+=a[1]*v}return [x,y]})}}}
function ik(a,b,l1,l2,lado){let dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1;const m=(l1+l2)*.995,D=cl(d,Math.abs(l1-l2)+4,m);const A=Math.acos(cl((l1*l1+D*D-l2*l2)/(2*l1*D),-1,1)),b0=Math.atan2(dy,dx),e=[a[0]+Math.cos(b0+A*lado)*l1,a[1]+Math.sin(b0+A*lado)*l1];
 return {cot:e,mao:[a[0]+dx/d*D,a[1]+dy/d*D]}}
// ---------- física: molas e fios (passo fixo) ----------
const mola=(k=300,z=.34)=>({k,c:2*z*Math.sqrt(k),p:null,v:[0,0],anda(alvo,f,dt){if(!this.p)this.p=[...alvo];for(const i of [0,1]){this.v[i]+=((alvo[i]-this.p[i])*this.k-this.v[i]*this.c+f[i])*dt;this.p[i]+=this.v[i]*dt}}});
const fio=(n,seg,ang,o={})=>({n,seg,ang,rig:o.rig??.05,am:o.am??.982,gr:o.gr??500,vento:o.vento??1,q:null,anda(a,rot,f,dt){const dir=rot+this.ang;if(!this.q)this.q=Array.from({length:n},(_,i)=>{const p=[a[0]+Math.cos(dir)*seg*i,a[1]+Math.sin(dir)*seg*i];return {p,o:[...p]}});
  this.q[0].p=[...a];for(let i=1;i<n;i++){const b=this.q[i],vx=(b.p[0]-b.o[0])*this.am,vy=(b.p[1]-b.o[1])*this.am;b.o=[...b.p];const e=i/n;b.p[0]+=vx+f[0]*this.vento*e*dt*dt;b.p[1]+=vy+(this.gr+f[1]*this.vento*e)*dt*dt;const A=this.q[i-1].p;b.p[0]=mix(b.p[0],A[0]+Math.cos(dir)*seg,this.rig);b.p[1]=mix(b.p[1],A[1]+Math.sin(dir)*seg,this.rig)}
  for(let k=0;k<3;k++)for(let i=1;i<n;i++){const A=this.q[i-1].p,B=this.q[i].p,dx=B[0]-A[0],dy=B[1]-A[1],d=Math.hypot(dx,dy)||1;B[0]=A[0]+dx/d*seg;B[1]=A[1]+dy/d*seg}}});
// roda a física uma vez e guarda o estado de cada quadro
function simular(passo,estado,ini,fim,fps){const q={},dt=1/96;let t=ini-1.5,f=Math.round(ini*fps);const F=Math.round(fim*fps);while(f<=F){while(t<f/fps-1e-9){passo(Math.max(t,ini),dt,t);t+=dt}q[f]=JSON.parse(JSON.stringify(estado()));f++}return q}
// ---------- desenho ----------
function cam(p,fecha=true){const n=p.length,P=i=>fecha?p[(i+n)%n]:p[cl(i,0,n-1)],c=new Path2D();c.moveTo(...p[0]);for(let i=0;i<(fecha?n:n-1);i++){const a=P(i-1),b=P(i),e=P(i+1),d=P(i+2);c.bezierCurveTo(b[0]+(e[0]-a[0])/6,b[1]+(e[1]-a[1])/6,e[0]-(d[0]-b[0])/6,e[1]-(d[1]-b[1])/6,e[0],e[1])}if(fecha)c.closePath();return c}
const elip=(x,y,a,b=a,r=0)=>{const c=new Path2D();c.ellipse(x,y,Math.max(.01,a),Math.max(.01,b),r,0,Math.PI*2);return c};
const pinta=(c,f,lw=0,s=TINTA)=>{if(lw){g.strokeStyle=s;g.lineWidth=lw*2;g.lineJoin=g.lineCap='round';g.stroke(c)}if(f){g.fillStyle=f;g.fill(c)}};
const recorta=(c,fn)=>{g.save();g.clip(c);fn();g.restore()};
// sombra de cel: a parte da forma que NÃO é coberta por ela mesma deslocada na direção da luz
function sombra(c,dx,dy,cor,a=1,borra=0){recorta(c,()=>{const r=new Path2D();r.rect(-3e3,-3e3,6e3,6e3);r.addPath(c,new DOMMatrix([1,0,0,1,dx,dy]));g.globalAlpha*=a;g.fillStyle=cor;if(borra)g.filter=`blur(${borra}px)`;g.fill(r,'evenodd')})}
function amostra(p,n=6){const r=[];for(let i=0;i<p.length-1;i++){const a=p[Math.max(0,i-1)],b=p[i],c=p[i+1],d=p[Math.min(p.length-1,i+2)];for(let k=0;k<n;k++){const t=k/n,t2=t*t,t3=t2*t;r.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(3*b[j]-a[j]-3*c[j]+d[j])*t3)))}}r.push(p[p.length-1]);return r}
// traço de nanquim: largura variável ao longo da linha
function traco(p,larg,cor=TINTA,n=6){const q=amostra(p,n),L=[],D=[];q.forEach((a,i)=>{const b=q[Math.min(i+1,q.length-1)],c=q[Math.max(i-1,0)],dx=b[0]-c[0],dy=b[1]-c[1],d=Math.hypot(dx,dy)||1,u=i/(q.length-1),w=(typeof larg=='function'?larg(u):larg*Math.sin(Math.PI*mix(.08,.92,u)))/2;L.push([a[0]-dy/d*w,a[1]+dx/d*w]);D.push([a[0]+dy/d*w,a[1]-dx/d*w])});g.beginPath();[...L,...D.reverse()].forEach((a,i)=>i?g.lineTo(...a):g.moveTo(...a));g.closePath();g.fillStyle=cor;g.fill()}
// membro: cadeia de cápsulas com raio variável
function membro(p,r,ex=0,dx=0,dy=0){const c=new Path2D();for(let i=0;i<p.length;i++){const a=p[i],ra=Math.max(.5,r[i]+ex);c.moveTo(a[0]+dx+ra,a[1]+dy);c.arc(a[0]+dx,a[1]+dy,ra,0,Math.PI*2);if(i){const b=p[i-1],rb=Math.max(.5,r[i-1]+ex),X=a[0]-b[0],Y=a[1]-b[1],d=Math.hypot(X,Y)||1,nx=-Y/d,ny=X/d;c.moveTo(b[0]+dx+nx*rb,b[1]+dy+ny*rb);c.lineTo(b[0]+dx-nx*rb,b[1]+dy-ny*rb);c.lineTo(a[0]+dx-nx*ra,a[1]+dy-ny*ra);c.lineTo(a[0]+dx+nx*ra,a[1]+dy+ny*ra);c.closePath()}}return c}
function membroVivo(p,r,cor,som,luz=[-2,-2],lw=2.4){const q=amostra(p.map((a,i)=>a),5),rr=amostra(r.map(x=>[x,0]),5).map(a=>a[0]);if(lw)pinta(membro(q,rr,lw),TINTA);pinta(membro(q,rr),som);const c=membro(q,rr);recorta(c,()=>pinta(membro(q,rr.map(x=>x*.86),0,luz[0],luz[1]),cor))}
// camada fora da tela: para borrar, iluminar por cima ou criar contorno de luz
let banco=[],TELA=null;/* M.tela=[larg,alt] em px libera quadros fora de 16:9 */function tela(s=1){const c=banco.pop()||document.createElement('canvas'),w=Math.round((TELA?TELA[0]:W*K)*s),h=Math.round((TELA?TELA[1]:H*K)*s);if(c.width!=w||c.height!=h){c.width=w;c.height=h}const x=c.getContext('2d');x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.filter='none';x.globalCompositeOperation='source-over';x.clearRect(0,0,w,h);return c}
function camada(fn,o={}){const s=o.borra>1.5?.5:1,c=tela(s),v=g,m=v.getTransform();const x=c.getContext('2d');x.save();usar(x);x.setTransform(m.a*s,m.b*s,m.c*s,m.d*s,m.e*s,m.f*s);fn();
 if(o.tinge){x.setTransform(K*s,0,0,K*s,0,0);x.globalAlpha=1;x.globalCompositeOperation='source-atop';for(const [f,op,a] of o.tinge){const t=tela(s),y=t.getContext('2d');y.drawImage(c,0,0);y.globalCompositeOperation='source-in';y.setTransform(K*s,0,0,K*s,0,0);y.fillStyle=f(y);y.fillRect(0,0,W,H);x.setTransform(1,0,0,1,0,0);x.globalCompositeOperation=op;x.globalAlpha=a;x.drawImage(t,0,0);x.globalAlpha=1;banco.push(t)}}
 usar(v);
 let borda=null;if(o.borda){borda=[];for(const [dx,dy,cor,a,bl] of o.borda){const t=tela(s),y=t.getContext('2d');y.drawImage(c,0,0);y.globalCompositeOperation='destination-out';y.drawImage(c,dx*K*s,dy*K*s);y.globalCompositeOperation='source-in';y.fillStyle=cor;y.fillRect(0,0,t.width,t.height);/* corpo cortado pelo quadro não ganha luz na borda da tela */const bx=Math.ceil(Math.abs(dx*K*s)),by=Math.ceil(Math.abs(dy*K*s));if(by)y.clearRect(0,dy<0?t.height-by:0,t.width,by);if(bx)y.clearRect(dx<0?t.width-bx:0,0,bx,t.height);borda.push([t,a,bl])}}
 v.save();v.setTransform(1/s,0,0,1/s,0,0);v.globalAlpha=o.alfa??1;if(o.borra)v.filter=`blur(${o.borra*K}px)`;v.drawImage(c,0,0);if(borda)for(const [t,a,bl] of borda){v.globalCompositeOperation='screen';v.globalAlpha=a;v.filter=bl?`blur(${bl*K}px)`:'none';v.drawImage(t,0,0);banco.push(t)}v.restore();x.restore();banco.push(c)}
// ---------- câmera: cada camada tem profundidade; 1000 é o plano do personagem ----------
function plano(c,prof,fn){g.save();const s=c.zoom*prof/Math.max(60,prof-c.z);g.translate(W/2,H/2);g.rotate((c.gira||0)*R);g.scale(s,s);g.translate(-W/2-c.x*1000/prof,-H/2-c.y*1000/prof);fn();g.restore()}
function posProducao(o={}){const c=g.canvas;if(o.brilho){const t=tela(.25),x=t.getContext('2d');x.filter='brightness(.92) contrast(2.6)';x.drawImage(c,0,0,t.width,t.height);const u=tela(.25),y=u.getContext('2d');y.filter=`blur(${7*K/1.5}px)`;y.drawImage(t,0,0);g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='screen';g.globalAlpha=o.brilho;g.drawImage(u,0,0,c.width,c.height);g.restore();banco.push(t,u)}
 const U=TELA?TELA[1]/1280:K,QW=TELA?TELA[0]/U:W,QH=TELA?1280:H,e=TELA?.95:1;g.save();g.setTransform(U,0,0,U,0,0);if(o.vinheta){const v=g.createRadialGradient(QW/2,QH/2,300*e,QW/2,QH/2,820*e);v.addColorStop(0,'rgba(20,8,12,0)');v.addColorStop(1,`rgba(20,8,12,${o.vinheta})`);g.fillStyle=v;g.fillRect(0,0,QW,QH)}if(o.grao){g.globalAlpha=o.grao;for(let k=0;k<420;k++){const s=o.f*7.3+k;g.fillStyle=k%2?'#fff':'#000';g.fillRect(rnd(s)*QW,rnd(s+.3)*QH,1.6,1.6)}}g.restore()}
// ---------- boca ----------
const FORMA={X:[0,1,0,0],M:[0,.9,0,0],F:[.17,.9,1,0],A:[1,1,.6,.6],E:[.55,1.22,.8,.4],I:[.3,1.28,1,.1],O:[.78,.66,0,.3],U:[.4,.46,0,0],L:[.42,1,.7,1],S:[.2,1.1,1,0],K:[.36,1,.3,.3]};
function boca(v,t){const em=x=>{let f='X';for(const k of v){if(k[0]<=x)f=k[1];else break}return f};let r=[0,0,0,0],s=0;for(let i=-3;i<=3;i++){const w=4-Math.abs(i),p=FORMA[em(t+.02+i*.014)];s+=w;p.forEach((a,j)=>r[j]+=a*w)}r=r.map(a=>a/s);if(em(t+.02)=='M')r[0]*=.15;return r}
// ---------- mão: esqueleto 3D (4 dedos x 3 juntas + polegar), projetado e ordenado por profundidade ----------
const MAO={repouso:{f:[[18,25,15],[22,30,18],[28,34,20],[34,36,22]],a:[-7,-1,5,12],p:[50,30,18,.25]},pinca:{f:[[46,50,26],[50,60,30],[62,70,36],[68,74,36]],a:[-3,-1,2,5],p:[42,14,-6,.72]},aberta:{f:[[2,5,4],[2,4,3],[4,6,4],[7,8,5]],a:[-15,-4,8,21],p:[66,52,40,.05]},
 apoio:{f:[[8,14,10],[8,14,10],[10,16,10],[12,18,12]],a:[-10,-2,6,15],p:[60,42,30,.12]},punho:{f:[[80,95,60],[82,96,60],[84,98,60],[86,98,60]],a:[0,0,0,0],p:[42,-8,-48,.9]},aponta:{f:[[6,10,6],[70,88,55],[78,92,56],[82,94,56]],a:[-3,0,1,2],p:[40,2,-34,.85]},explica:{f:[[6,12,8],[18,24,14],[28,32,18],[32,34,18]],a:[-12,-3,6,16],p:[60,40,26,.2]}};
const mixMao=(a,b,u)=>({f:a.f.map((q,i)=>q.map((v,j)=>mix(v,b.f[i][j],cl(u*1.25-i*.08)))),a:a.a.map((v,i)=>mix(v,b.a[i],u)),p:a.p.map((v,i)=>mix(v,b.p[i],u))});
const poseMao=(k,t)=>{const r=curva(k,t);return Array.isArray(r)?mixMao(MAO[r[0]],MAO[r[1]],r[2]):MAO[r]};
// rolo: 0 = dorso para a câmera, 90 = de lado, 180 = palma
function mao(pose,o={}){const {rolo=0,lado=1,cor='#A56B48',som='#81492F',unha='#C8A083',mexe=[0,0,0,0],tinta}=o,c=Math.cos(rolo*R),s=Math.sin(rolo*R),P=(x,y,z)=>[x,(y*c+z*s)*lado,z*c-y*s];
 const base=[[43,-15],[46,-5],[43,6],[37,16]],LEN=[[25,17,13],[28,19,14],[26,17,13],[20,13,11]],dedos=base.map((b,i)=>{let th=0,p=[b[0],b[1],Math.abs(i-1.3)*1.5];const j=[P(...p)],sg=pose.a[i]*R;pose.f[i].forEach((f,k)=>{th+=(f+mexe[i]*(k?1:.6))*R;p=[p[0]+Math.cos(th)*Math.cos(sg)*LEN[i][k],p[1]+Math.sin(sg)*Math.cos(th)*LEN[i][k],p[2]+Math.sin(th)*LEN[i][k]];j.push(P(...p))});return {j,r:i==3?[6.6,5.7,5,4.2]:[7.6,6.7,5.9,4.8],m:[P(6,b[1]*.62,0),P(...[b[0],b[1],Math.abs(i-1.3)*1.5])],nu:Math.cos(th)*c,i}});
 {let p=[9,-12,3];const j=[P(...p)],oz=pose.p[3];[27,19,15].forEach((L,k)=>{const a=pose.p[k]*R,n=Math.hypot(1,oz);p=[p[0]+Math.cos(a)*L/n,p[1]-Math.sin(a)*L/n,p[2]+oz*L/n];j.push(P(...p))});dedos.push({j,r:[10.5,8.4,7,5.4],m:[P(4,-6,0),j[0]],nu:Math.abs(s)*.8+c*.5,i:4})}
 const palma=[...dedos.slice(0,4).map(d=>membro([...d.m,],[13,10])),membro([P(2,-6,0),P(2,7,0)],[13,12])],prof=d=>(d.j[1][2]+d.j[2][2]+d.j[3][2])/3;
 for(const d of dedos)pinta(membro(d.j,d.r,2.5),TINTA);for(const d of dedos.slice(0,4))pinta(membro(d.m,[13,10],2.5),TINTA);pinta(membro([P(2,-6,0),P(2,7,0)],[13,12],2.5),TINTA);
 const desPalma=()=>{for(const p of palma)pinta(p,som);for(const d of dedos.slice(0,4))pinta(membro(d.m,[11.5,8.6],0,-1.2,-1.6),cor);pinta(membro([P(2,-6,0),P(2,7,0)],[11,10],0,-1,-1.5),cor);if(c>.3)for(const d of dedos.slice(0,3)){const a=d.m[1];traco([[a[0]-15,mix(d.m[0][1],a[1],.7)+2],[a[0]-5,a[1]+3]],1.5,som)}else if(c<-.3){traco([[14,-10*lado],[24,0],[20,12*lado]],1.8,som);traco([[36,-14*lado],[33,0],[36,12*lado]],1.6,som)}};
 let feita=false;for(const d of [...dedos].sort((a,b)=>prof(b)-prof(a))){if(!feita&&prof(d)<2){desPalma();feita=true}
  pinta(membro(d.j,d.r,1.5),TINTA);pinta(membro(d.j,d.r),som);recorta(membro(d.j,d.r),()=>pinta(membro(d.j,d.r.map(x=>x*.84),0,-1.1,-1.5),cor));
  const q=d.j[0],q1=d.j[1];if(prof(d)<14||c<0){pinta(membro([d.m[0],q,[mix(q[0],q1[0],.35),mix(q[1],q1[1],.35)]],[8,d.r[0]*.9,d.r[0]*.82],0,-.8,-1),cor)}
  for(const k of [1,2]){const a=d.j[k],b=d.j[k+1],ang=Math.atan2(b[1]-a[1],b[0]-a[0]);if(Math.hypot(b[0]-a[0],b[1]-a[1])>6)traco([[a[0]-Math.sin(ang)*d.r[k]*.5,a[1]+Math.cos(ang)*d.r[k]*.5],[a[0]+1,a[1]],[a[0]+Math.sin(ang)*d.r[k]*.4,a[1]-Math.cos(ang)*d.r[k]*.4]],1.1,som)}
  const a=d.j[2],b=d.j[3],ang=Math.atan2(b[1]-a[1],b[0]-a[0]);if(d.nu>.15){const e=elip(b[0]+Math.cos(ang)*1.2,b[1]+Math.sin(ang)*1.2,4.6*Math.max(.55,Math.min(1,Math.hypot(b[0]-a[0],b[1]-a[1])/12)),d.r[3]*.66,ang);pinta(e,unha,.8,som)}
  if(tinta&&d.i==4)pinta(elip(b[0]+1,b[1],5.4,4.6,ang),tinta)}
 if(!feita)desPalma();return {dedos,pinca:[(dedos[0].j[3][0]+dedos[4].j[3][0])/2,(dedos[0].j[3][1]+dedos[4].j[3][1])/2]}}
return {W,H,R,TINTA,get g(){return g},get K(){return K},set K(v){K=v},set tela(v){TELA=v},set aoTrocar(f){troca=f},usar,cl,mix,rnd,curva,ruido,pisca,esqueleto,ap,mul,trs,ik,mola,fio,simular,cam,elip,pinta,recorta,sombra,amostra,traco,membro,membroVivo,camada,plano,posProducao,boca,FORMA,MAO,poseMao,mao,EASE}})();
