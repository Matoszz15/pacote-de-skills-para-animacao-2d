// "A Sexta Pessoa" EP01_C04: 13 planos desenhados por código. draw(f) é determinístico.
const W=1280,H=720,K=1.5,FPS=24;
const cv=document.getElementById('c');cv.width=W*K;cv.height=H*K;
let g=cv.getContext('2d');
const OUT='#3B2A24',SK='#A56B48',SKS='#81492F',SC='#7D4B34',SCS='#5E3426',AZUL='#2E63B8',AZ2='#1E4488';
const DUR=[4,5,3,6,4,6,8,5,8,5,5,7,4,4];
const INI=[];DUR.reduce((a,d,i)=>(INI[i]=a,a+d),0);const TOTAL=DUR.reduce((a,b)=>a+b)*FPS;
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t;
const ez=(t,a,b)=>{t=cl((t-a)/(b-a));return t*t*(3-2*t)};
const out=(t,a,b)=>{t=cl((t-a)/(b-a));return 1-Math.pow(1-t,3)};
const rnd=s=>{let x=Math.sin(s*127.1+11.7)*43758.5453;return x-Math.floor(x)};
const step=(t,n)=>Math.floor(t*FPS/n+1e-6)*n/FPS;
function sm(p,closed=true){g.beginPath();const n=p.length,P=i=>closed?p[(i+n)%n]:p[cl(i,0,n-1)];g.moveTo(...p[0]);
 for(let i=0;i<(closed?n:n-1);i++){const a=P(i-1),b=P(i),c=P(i+1),d=P(i+2);
 g.bezierCurveTo(b[0]+(c[0]-a[0])/6,b[1]+(c[1]-a[1])/6,c[0]-(d[0]-b[0])/6,c[1]-(d[1]-b[1])/6,c[0],c[1]);}if(closed)g.closePath();}
function poly(p){g.beginPath();p.forEach((a,i)=>i?g.lineTo(...a):g.moveTo(...a));g.closePath()}
function fs(f,lw=3,s=OUT){if(f){g.fillStyle=f;g.fill()}if(lw){g.strokeStyle=s;g.lineWidth=lw;g.lineJoin='round';g.lineCap='round';g.stroke()}}
function line(p,lw=3,s=OUT){sm(p,false);g.strokeStyle=s;g.lineWidth=lw;g.lineCap='round';g.lineJoin='round';g.stroke()}
function el(x,y,a,b=a,r=0){g.beginPath();g.ellipse(x,y,Math.max(.01,a),Math.max(.01,b),r,0,7)}
function caps(list,fill,lw=3){for(const [p,w] of list)line(p,w+lw*2);for(const [p,w] of list)line(p,w,fill)}
function cloud(c,fill,lw=3){for(const [x,y,r] of c){el(x,y,r+lw);g.fillStyle=OUT;g.fill()}for(const [x,y,r] of c){el(x,y,r);g.fillStyle=fill;g.fill()}}
function at(x,y,s,r,fn,sx=1){g.save();g.translate(x,y);g.rotate(r||0);g.scale(s*sx,s);fn();g.restore()}
function clipDo(fn){g.save();g.clip();fn();g.restore()}
function layer(fn,blur=0,alpha=1){const c=document.createElement('canvas');c.width=cv.width;c.height=cv.height;const o=g;g=c.getContext('2d');g.setTransform(o.getTransform());fn();g=o;g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=alpha;if(blur)g.filter=`blur(${blur*K}px)`;g.drawImage(c,0,0);g.restore()}
function lg(x0,y0,x1,y1,...s){const q=g.createLinearGradient(x0,y0,x1,y1);s.forEach(([o,c])=>q.addColorStop(o,c));return q}
function rg(x,y,r0,r,...s){const q=g.createRadialGradient(x,y,r0,x,y,r);s.forEach(([o,c])=>q.addColorStop(o,c));return q}
function full(f,op='source-over'){g.save();g.setTransform(K,0,0,K,0,0);g.globalCompositeOperation=op;g.fillStyle=f;g.fillRect(0,0,W,H);g.restore()}
function brush(x,y,w,h,n,cols,seed,len=80,th=14,al=.12){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.globalAlpha=al;g.lineCap='round';for(let i=0;i<n;i++){const a=x+rnd(seed+i)*w,b=y+rnd(seed+i+.37)*h,l=len*(.4+rnd(seed+i+.71));g.strokeStyle=cols[i%cols.length];g.lineWidth=th*(.3+rnd(seed+i+.13));g.beginPath();g.moveTo(a,b);g.quadraticCurveTo(a+l/2,b+(rnd(i+seed+.5)-.5)*12,a+l,b+(rnd(i+seed+.9)-.5)*10);g.stroke()}g.restore()}

// ---------- rostos ----------
function eye(x,y,w,h,o,dx,dy,iris,lash=5){
 if(o<.12){line([[x-w,y+2],[x,y+6],[x+w,y+2]],lash);return}
 const top=()=>{g.moveTo(x-w,y+2);g.quadraticCurveTo(x-w*.2,y-h*1.9*o,x+w,y)};
 g.beginPath();top();g.quadraticCurveTo(x+w*.3,y+h*1.25,x-w,y+2);g.closePath();g.fillStyle='#F6EEDF';g.fill();
 clipDo(()=>{el(x+dx,y+dy-1,w*.62,h*.86);g.fillStyle=lg(0,y-h,0,y+h,[0,'#24130d'],[1,iris]);g.fill();el(x+dx,y+dy,w*.27,h*.4);g.fillStyle='#160b08';g.fill();
  g.beginPath();top();g.strokeStyle='rgba(70,40,35,.45)';g.lineWidth=9;g.stroke();
  el(x+dx+w*.22,y+dy-h*.34,w*.17,h*.2);g.fillStyle='#fff';g.fill();el(x+dx-w*.2,y+dy+h*.35,w*.09);g.fillStyle='rgba(255,230,190,.8)';g.fill()});
 g.beginPath();top();g.strokeStyle='#22130f';g.lineWidth=lash;g.lineCap='round';g.stroke();
 line([[x-w*.5,y+h*.55],[x+w*.1,y+h*.68],[x+w*.6,y+h*.45]],1.4)}
function mouth(x,y,m,s=1){const M={fechada:()=>line([[x-12*s,y],[x,y+1.5],[x+11*s,y-1]],3),
 riso:()=>{line([[x-13*s,y+2],[x,y+4],[x+14*s,y-6]],3);line([[x+15*s,y-9],[x+17*s,y-4]],2)},
 lingua:()=>{line([[x-11*s,y],[x,y+2],[x+11*s,y-1]],3);el(x+10*s,y+3,5,6,-.4);fs('#C4635A',2)},
 tenso:()=>line([[x-8*s,y-1],[x,y],[x+8*s,y+2]],3.4),
 a:()=>{el(x,y+3,10*s,9);fs('#5a1f1c',2.6);clipDo(()=>{el(x,y+10,8*s,5);g.fillStyle='#C4635A';g.fill()})},
 e:()=>{el(x,y+1,12*s,5);fs('#5a1f1c',2.6)},o:()=>{el(x,y+2,6*s,7);fs('#5a1f1c',2.6)},entre:()=>{el(x,y,8*s,2.6);fs('#5a1f1c',2.4)}};(M[m]||M.fechada)()}
const FALA=['a','e','fechada','o','a','entre','e','a','fechada'];
const boca=(t,a,b,rest)=>t>=a&&t<b?FALA[Math.floor((t-a)*8)%FALA.length]:rest;
const pisca=(t,ts)=>{let o=1;for(const x of ts){const d=(t-x)*24;if(d>=0&&d<7)o=Math.min(o,d<2?.4:d<4?0:.6)}return o};

function headDora(e={}){const {o=1,dx=3,dy=0,b=0,ba=0,m='fechada',sway=0}=e;
 cloud([[-52,-52,50],[-5,-82,52],[42,-68,40],[-76,-8,38],[-70,34,28],[-72,-104,38],[-100,-84,28],[-92,-122,24]],'#2A1C1D');
 for(let i=0;i<14;i++){const x=-105+rnd(i)*110,y=-125+rnd(i+.4)*120;line([[x,y],[x+8,y-7],[x+15,y+1],[x+8,y+6]],2,'#4a3331')}
 line([[-138,-138],[-20,-86]],9);line([[-138,-138],[-20,-86]],4,'#C28A4B');cloud([[-146,-142,7],[-154,-146,5]],'#B5533C',2);
 poly([[-34,50],[-38,140],[28,140],[20,84]]);fs(SK);poly([[-34,50],[-38,140],[-4,140],[22,86]]);g.fillStyle=SKS;g.fill();
 el(-48,14,13,19,-.15);fs(SK);line([[-52,6],[-44,12],[-49,22]],2,SKS);
 const F=[[-46,-58],[8,-80],[58,-54],[66,-12],[62,24],[54,56],[34,84],[12,88],[-20,66],[-43,26]];sm(F);fs(SK,3.4);
 sm(F);clipDo(()=>{sm([[-70,-90],[80,-90],[74,-42],[10,-46],[-22,-30],[-20,30],[4,74],[20,100],[-60,90]]);g.fillStyle=SKS;g.globalAlpha=.75;g.fill();g.globalAlpha=.28;el(8,42,17,9);g.fillStyle='#D0563F';g.fill();el(56,40,9,8);g.fill()});
 eye(2,10,18,19,o,dx,dy,'#8a4f2a');eye(47,9,12,18,o,dx*.8,dy,'#8a4f2a');
 line([[-19,-20-b+ba],[0,-28-b],[20,-23-b-ba]],6,'#22130f');line([[37,-23-b-ba],[48,-27-b],[60,-20-b+ba]],5.4,'#22130f');
 line([[35,24],[41,38],[33,41]],2.6);mouth(26,60,m);
 cloud([[-46,-46,22],[-26,-66,24],[4,-80,25],[34,-76,22],[56,-58,15]],'#2A1C1D',2.6);
 for(const [x,y] of [[-34,-70],[-4,-86],[26,-82],[-52,-48]])line([[x,y],[x+9,y-6],[x+16,y+2]],2,'#5a4038');
 line([[-40,-32],[-45+sway*3,-8],[-37+sway*6,10],[-44+sway*8,22]],3.4,'#2A1C1D')}
function headCel(e={}){const {o=.8,dx=2,dy=0,b=0,ba=0,m='riso',tilt=0}=e;
 cloud([[-30,-104,34],[-48,-116,20],[-10,-118,20]],'#E9E2D6');
 sm([[-72,10],[-70,-50],[-30,-92],[25,-92],[60,-58],[50,-20],[-20,-10],[-46,40]]);fs('#E9E2D6');
 poly([[-38,50],[-44,135],[34,135],[26,80]]);fs(SC);poly([[-38,50],[-44,135],[0,135],[30,86]]);g.fillStyle=SCS;g.fill();
 el(-50,16,13,20,-.1);fs(SC);el(-52,37,4);fs('#C99A2E',2);
 const F=[[-50,-48],[0,-66],[50,-50],[64,-14],[65,26],[62,56],[42,82],[10,88],[-28,74],[-48,34]];sm(F);fs(SC,3.4);
 sm(F);clipDo(()=>{sm([[-70,-80],[80,-80],[68,-44],[0,-48],[-24,-26],[-22,30],[0,74],[20,100],[-70,90]]);g.fillStyle=SCS;g.globalAlpha=.75;g.fill()});
 eye(2,8,16,13,o,dx,dy,'#5b3a28',4.6);eye(46,7,11,12.5,o,dx*.8,dy,'#5b3a28',4.4);
 line([[-16,22],[0,29],[17,22]],1.8,SCS);line([[36,21],[47,26],[58,19]],1.8,SCS);
 for(const k of [0,7])line([[-24,6+k],[-33,3+k*1.8]],1.8,SCS);
 line([[-6,-42],[22,-46],[48,-40]],1.6,SCS);line([[2,-35],[24,-38],[44,-34]],1.6,SCS);
 line([[-17,-14-b+ba],[1,-22-b],[19,-17-b-ba]],5,'#CFC6B8');line([[35,-17-b],[47,-22-b],[59,-15-b]],4.6,'#CFC6B8');
 line([[33,18],[42,35],[31,39]],2.8);line([[15,38],[8,50],[9,62]],2,SCS);line([[54,36],[58,48],[55,58]],2,SCS);mouth(32,60,m);
 sm([[-62,2],[-60,-56],[-24,-88],[28,-88],[58,-56],[30,-66],[-20,-52],[-46,-22]]);fs('#F1EBDF',3);
 line([[-52,-30],[-28,-66],[14,-80]],2,'#B9AFA0');line([[-44,-36],[-18,-62],[26,-76]],2,'#B9AFA0')}

// ---------- mãos ----------
function hand(c,sh,pose='pega',extra={}){const Fg={
 pega:[[[[8,-10],[30,-20],[46,-8]],15],[[[10,-2],[34,-8],[47,2]],15],[[[10,8],[32,8],[42,14]],14],[[[8,16],[26,20],[34,24]],13],[[[0,-14],[16,-30],[40,-16]],14]],
 aberta:[[[[8,-12],[34,-20],[58,-22]],14],[[[10,-3],[38,-7],[64,-6]],14],[[[10,6],[36,8],[60,9]],14],[[[8,14],[28,20],[48,23]],12],[[[-2,-14],[10,-32],[28,-42]],14]],
 punho:[[[[8,-12],[28,-14],[24,-4]],16],[[[10,-2],[31,-3],[26,5]],16],[[[10,8],[29,8],[24,14]],15],[[[8,16],[24,18],[20,21]],14],[[[0,-12],[6,-34],[8,-54]],16]]}[pose];
 caps([[[[-14,2],[10,2]],36],...Fg],c,2.6);for(const [p,w] of Fg.slice(0,4)){line([[p[0][0]+4,p[0][1]+w/2],[p[1][0],p[1][1]+w/2],[p[2][0]-2,p[2][1]+w/2]],1.6,sh)}
 if(extra.unha){for(const [p] of Fg){const q=p[2];el(q[0]+2,q[1]-1,4.4,3.6);g.fillStyle=extra.unha;g.fill()}}
 if(extra.azul){const q=Fg[4][0][2];el(q[0],q[1],7.4,9);g.fillStyle=AZUL;g.fill();el(q[0]-2,q[1]-3,2,3);g.fillStyle='#8fb4f0';g.fill()}
 if(extra.anel){const q=Fg[1][0][0];line([[q[0]+9,q[1]-9],[q[0]+11,q[1]+6]],4,'#D9A93A')}}
function arm(sx,sy,ex,ey,hx,hy,sleeve,skin,sh,pose,extra={},ha=null){caps([[[[ex,ey],[hx,hy]],29]],skin);caps([[[[sx,sy],[ex,ey]],42],[[[ex,ey],[mix(ex,hx,.18),mix(ey,hy,.18)]],40]],sleeve);
 if(extra.relogio){const x=mix(ex,hx,.72),y=mix(ey,hy,.72);line([[x-3,y-15],[x+3,y+15]],10);line([[x-3,y-15],[x+3,y+15]],6,'#6b4630');el(x,y,9);fs('#EDE3C8',2.4)}
 at(hx,hy,.86,ha??Math.atan2(hy-ey,hx-ex),()=>hand(skin,sh,pose,extra))}

// ---------- personagens no palco (origem = centro da cabeça) ----------
function dora(p={}){const {tilt=0,lean=0,hr=[95,205],hl=[10,250],er,el:elb,poseR='pega',poseL='aberta',br=0,exR={},hra=null,hla=null,backL=true}=p;
 g.save();const L=()=>arm(-62,178,...(elb||[-40,262]),...hl,'#7d7f83',SKS,'#5d3423',poseL,{relogio:1},hla);
 sm([[-34,124],[24,126],[70,150],[90,200],[92,380],[-104,380],[-100,210],[-82,152]]);fs('#92949A');
 sm([[-34,124],[-10,140],[-30,240],[-40,380],[-104,380],[-100,210],[-82,152]]);g.fillStyle='rgba(60,60,75,.45)';g.fill();
 poly([[-36,186],[56,186],[78,250],[82,380],[-70,380],[-66,250]]);fs('#D9CDB4');poly([[-36,186],[-8,186],[-30,380],[-70,380],[-66,250]]);g.fillStyle='rgba(120,98,70,.45)';g.fill();
 line([[-34,188],[-28,134]],11);line([[-34,188],[-28,134]],6,'#B5533C');line([[54,188],[30,132]],11);line([[54,188],[30,132]],6,'#B5533C');
 if(hl&&backL)L();
 at(0,br,1,tilt,()=>at(lean,0,1,0,()=>headDora(p)));
 if(hl&&!backL)L();
 if(hr)arm(66,180,...(er||[88,262]),...hr,'#92949A',SK,SKS,poseR,exR,hra);g.restore()}
function celeste(p={}){const {tilt=0,hr=[70,235],hl=[-10,270],er,ell,poseR='pega',poseL='aberta',br=0,cup=false,hra=null,hla=null,steam=0,t=0}=p;
 g.save();sm([[-40,118],[36,118],[92,158],[112,260],[150,620],[-160,620],[-122,260],[-98,158]]);fs('#6F8494');
 sm([[-40,118],[-20,150],[-50,280],[-80,620],[-160,620],[-122,260],[-98,158]]);g.fillStyle='#4C5C69';g.globalAlpha=.7;g.fill();g.globalAlpha=1;
 at(0,br,1,tilt,()=>headCel(p));
 if(hl)arm(-70,190,...(ell||[-86,270]),...hl,'#5c7080',SCS,'#43241a',poseL,{},hla);
 sm([[-52,112],[0,146],[48,112],[104,160],[116,236],[60,226],[6,262],[-60,232],[-128,250],[-108,164]]);fs('#C99A2E');
 sm([[-52,112],[-20,140],[-50,230],[-60,232],[-128,250],[-108,164]]);g.fillStyle='rgba(110,70,20,.5)';g.fill();
 for(let i=0;i<15;i++){const x=-124+i*16.5,y=240-Math.abs(i-7)*1.5+(i>5&&i<10?14:0);line([[x,y-4],[x-2,y+14]],2.6,'#8E6717')}
 line([[-26,120],[-6,176],[16,206],[34,170],[36,118]],1.8,'#E8D9A8');el(8,210,12,9);fs('rgba(220,235,240,.35)',2.4);el(34,209,12,9);fs('rgba(220,235,240,.35)',2.4);
 if(hr){if(cup)at(hr[0]+42,hr[1]-10,1,0,()=>xicara(t,steam));arm(76,192,...(er||[104,272]),...hr,'#6F8494',SC,SCS,poseR,{anel:1},hra)}g.restore()}
function vapor(x,y,t,a=.35,s=1){g.save();g.lineCap='round';for(let j=0;j<3;j++){g.beginPath();for(let i=0;i<=14;i++){const u=i/14,X=x+(j-1)*11*s+Math.sin(u*5+t*2+j*.8)*(3+10*u)*s,Y=y-u*95*s;i?g.lineTo(X,Y):g.moveTo(X,Y)}g.strokeStyle=`rgba(255,246,230,${a*.5})`;g.lineWidth=7*s;g.filter=`blur(${4*s}px)`;g.stroke()}g.restore()}
function xicara(t,st=1){if(st)vapor(0,-24,t,.6*st,.7);line([[-24,-10],[-40,-4],[-38,14],[-20,14]],10);line([[-24,-10],[-40,-4],[-38,14],[-20,14]],5,'#D8DDD6');
 sm([[-27,-22],[27,-22],[24,10],[13,24],[-13,24],[-24,10]]);fs('#E9EDE4');sm([[-27,-22],[-8,-22],[-10,24],[-24,10]]);g.fillStyle='rgba(110,125,130,.4)';g.fill();el(0,-22,27,6);fs('#4a2a1a',2.6);line([[-26,-22],[-14,-18],[0,-16],[14,-18],[26,-22]],3.4,'#365a7a');el(17,4,4,3);g.fillStyle='#40302c';g.fill()}

// ---------- cenário ----------
const POTES=['#A83A2C','#C9602E','#D99A35','#D8C262','#6F8C4A','#3E7A68',null,AZUL,'#51406E'];
function pote(x,y,c,s=1,wet=0){at(x,y,s,0,()=>{poly([[-17,-40],[17,-40],[19,0],[-19,0]]);fs('#B9A78C',2.6);poly([[-16,-28],[16,-28],[18,-1],[-18,-1]]);g.fillStyle=c;g.fill();g.fillStyle='rgba(255,255,255,.22)';g.fillRect(-12,-36,5,32);el(0,-40,17,4.5);fs(c,2.6);if(wet){line([[-13,-41],[0,-37],[13,-41]],2.4,'#A9C6FF')}})}
function sala(sun=1,o={}){
 g.fillStyle=lg(0,0,0,560,[0,'#7b5444'],[1,'#a2705253'.slice(0,7)]);g.fillRect(-200,-100,1700,1000);
 brush(-200,-100,1700,700,420,['#c08a63','#5e3c33','#8f5f4a','#b37a58'],3,130,24,.13);
 g.fillStyle='#5b3a30';g.fillRect(-200,470,1700,14);
 // janela
 g.fillStyle='#4a2f28';g.fillRect(22,72,236,316);const sk=lg(0,80,0,380,[0,mixc('#5b6478','#E9A15B',sun)],[1,mixc('#8a7a80','#FFD592',sun)]);g.fillStyle=sk;g.fillRect(36,86,208,288);
 g.fillStyle=mixc('#3c4250','#9b5a3c',sun);poly([[36,330],[80,296],[120,300],[150,270],[196,300],[244,290],[244,374],[36,374]]);g.fill();
 g.fillStyle='#4a2f28';g.fillRect(134,86,12,288);g.fillRect(36,222,208,10);
 for(const s of [0,1])at(s?248:32,80,1,0,()=>{sm([[-22,-6],[22,-6],[26,150],[16,316],[-14,316],[-24,150]]);fs(mixc('#9a9590','#EAD9B8',sun),2.4);for(const x of [-10,2,13])line([[x,0],[x+3,150],[x-1,306]],1.8,'rgba(110,80,60,.5)')});
 // faixa de sol que sobe
 if(sun>.02&&!o.nosun){g.save();g.globalCompositeOperation='screen';g.globalAlpha=.55*Math.min(1,sun*1.4);const y=mix(60,300,sun);poly([[330,y+20],[860,y-60],[860,y+30+70*sun],[330,y+110+70*sun]]);g.fillStyle='#E9A15B';g.filter='blur(5px)';g.fill();g.restore()}
 // calendário
 at(372,170,1,.015,()=>{poly([[-38,-52],[38,-52],[38,60],[-38,60]]);fs('#E9DDC2',2.6);g.fillStyle='#A83A2C';g.fillRect(-36,-50,72,24);for(let i=0;i<35;i++){g.fillStyle='#6d5548';g.fillRect(-31+(i%7)*9.6,-16+Math.floor(i/7)*14,4.6,5)}el(-10,14.5,9,8);g.strokeStyle='#2b2b33';g.lineWidth=2.2;g.stroke()});
 // prateleira
 poly([[470,232],[860,232],[868,248],[462,248]]);fs('#6d432f',3);for(const x of [500,830])line([[x,248],[x,276],[x-14,250]],4);
 POTES.forEach((c,i)=>c&&pote(502+i*40,230,c,1,i==7));
 // porta da cozinha
 g.fillStyle='#4a2f28';g.fillRect(950,84,236,560);g.fillStyle=lg(970,0,1170,0,[0,'#1c1416'],[.6,'#35221d'],[1,'#5a3826']);g.fillRect(968,100,200,544);
 g.fillStyle='rgba(222,150,80,.18)';g.fillRect(1096,150,56,300);
 // molduras
 for(const [x,y,w,h] of [[886,150,44,60],[1212,170,60,80],[1206,300,70,54]]){g.fillStyle='#4b2d22';g.fillRect(x,y,w,h);g.fillStyle='#bfa37c';g.fillRect(x+6,y+6,w-12,h-12);g.fillStyle='#77583f';el(x+w/2,y+h*.45,w*.13);g.fill();el(x+w/2,y+h*.86,w*.24,h*.22);g.fill()}}
function mixc(a,b,t){const h=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),A=h(a),B=h(b);return '#'+A.map((v,i)=>Math.round(mix(v,B[i],cl(t))).toString(16).padStart(2,'0')).join('')}
function mesa(){poly([[180,532],[930,532],[1010,626],[100,626]]);fs(lg(0,532,0,626,[0,'#8f5d3c'],[1,'#a56c46']),3.4);g.save();poly([[180,532],[930,532],[1010,626],[100,626]]);g.clip();brush(100,532,920,94,80,['#5e3826','#c98d5d'],50,220,5,.25);g.restore();
 g.fillStyle='#5e3826';g.fillRect(100,626,910,26);g.strokeStyle=OUT;g.lineWidth=3.4;g.strokeRect(100,626,910,26);g.fillStyle='#38231c';g.fillRect(130,652,850,250)}
function fotoMesa(ring=0){poly([[498,556],[640,556],[656,600],[486,600]]);fs('#D8BE93',2.6);poly([[504,560],[592,560],[596,596],[494,596]]);g.fillStyle='#8f7050';g.fill();poly([[592,560],[634,560],[648,596],[596,596]]);g.fillStyle=ring?'#4d3a34':AZUL;g.fill();if(ring){el(618,579,17,8);g.strokeStyle='#3a1f14';g.lineWidth=3;g.stroke()}}
function lupa(on=1){line([[300,540],[330,430],[470,410],[556,470]],10);line([[300,540],[330,430],[470,410],[556,470]],5,'#5b6468');el(300,545,34,9);fs('#4a5256');el(566,482,62,15);fs('#5b6468');el(566,485,50,10);fs('#F3F1E4',2.4);}
function luzLupa(a=1){g.save();g.globalCompositeOperation='screen';poly([[516,488],[616,488],[690,618],[440,618]]);g.fillStyle=lg(0,488,0,618,[0,`rgba(243,241,228,${.42*a})`],[1,`rgba(243,241,228,${.12*a})`]);g.filter='blur(7px)';g.fill();g.fillStyle=rg(566,570,10,330,[0,`rgba(255,240,205,${.42*a})`],[1,'rgba(255,240,205,0)']);g.fillRect(200,200,760,520);g.restore()}
function copo(x,y,az,t,sw=0,rip=0){at(x,y,1,0,()=>{poly([[-22,-62],[22,-62],[18,0],[-18,0]]);g.fillStyle='rgba(225,235,235,.22)';g.fill();poly([[-20,-40],[20,-40],[17,-2],[-17,-2]]);g.fillStyle=mixc('#9b9484','#2F66BE',az);g.globalAlpha=.88;g.fill();g.globalAlpha=1;
 if(az>0&&az<.95){clipDo(()=>{for(let i=0;i<7;i++){el(6+Math.sin(i*2+t)*9*az,-8-i*3,4+13*az,3+9*az);g.fillStyle='rgba(30,75,175,.35)';g.fill()}})}
 if(sw){line([[8,-8],[22,-84]],5);line([[8,-8],[22,-84]],2.4,'#EFE8DA');el(8,-9,6,8);fs(AZUL,2)}
 el(0,-40,20,4.5);g.strokeStyle='rgba(255,255,255,.6)';g.lineWidth=2;g.stroke();if(rip>0){el(0,-40,20*rip,4.5*rip);g.stroke()}poly([[-22,-62],[22,-62],[18,0],[-18,0]]);g.strokeStyle=OUT;g.lineWidth=2.6;g.stroke();line([[-14,-54],[-12,-10]],3,'rgba(255,255,255,.5)')})}
function poeira(t,n=36,a=.5){g.save();g.globalCompositeOperation='screen';for(let i=0;i<n;i++){const x=(rnd(i)*1300+t*(8+rnd(i+.2)*14))%1300,y=(rnd(i+.6)*640+Math.sin(t*.6+i)*16);el(x,y,.8+rnd(i+.8)*1.8);g.fillStyle=`rgba(255,220,165,${a*(.3+.7*Math.abs(Math.sin(t*.7+i)))})`;g.fill()}g.restore()}
function cam(cx,cy,z){g.translate(W/2,H/2);g.scale(z,z);g.translate(-cx,-cy)}
function clima(sun){full(mixc('#7c7898','#fff0dc',sun),'multiply')}
function vinheta(a=.5){full(rg(W/2,H/2,300,820,[0,'rgba(20,8,8,0)'],[1,`rgba(20,8,8,${a})`]))}
const DX=440,DY=338,DS=.72;
// palco(estado): tudo no mesmo espaço, para manter posições entre planos
function palco(s){const sun=s.sun??1;g.save();cam(...s.cam);
 if(s.blur)layer(()=>sala(sun,s),s.blur);else sala(sun,s);
 if(s.c&&!s.cFront)at(s.cx??900,(s.cy??322),.72,0,()=>celeste(s.c),-1);
 if(s.d)at(DX,DY,DS,s.drot||0,()=>dora(s.d));
 mesa();fotoMesa(s.ring);copo(748,592,s.az||0,s.t,s.sw,s.rip||0);if(s.xic)at(618,562,.95,0,()=>xicara(s.t,1));
 lupa();if(s.over)s.over();if(s.c&&s.cFront)at(s.cx,(s.cy??322),.72,0,()=>celeste(s.c),-1);
 g.restore();clima(mix(.12,1,sun)*(s.esc??1));g.save();cam(...s.cam);luzLupa(s.lz??mix(1.15,.65,sun));g.restore();poeira(s.t,30,.5*sun+.12);vinheta(s.vin??.5)}

// ---------- foto ampliada ----------
const PES=[[-262,38,1.0,'#5b4633',0],[-164,8,1.14,'#6b523b',1],[-62,64,.84,'#8a6d50',0],[24,16,1.08,'#4c3a2b',2],[112,54,.9,'#77593f',1],[206,2,1.16,'#594330',2]];
function fotoGrande(rev,o={}){ // rev 0..1 = quanto da tinta saiu
 g.save();g.shadowColor='rgba(0,0,0,.5)';g.shadowBlur=22;g.shadowOffsetY=10;g.fillStyle='#EADBB9';g.fillRect(-350,-225,700,450);g.restore();
 g.save();g.beginPath();g.rect(-326,-201,652,402);g.clip();g.fillStyle=lg(0,-200,0,200,[0,'#C9A777'],[1,'#94714C']);g.fillRect(-326,-201,652,402);brush(-326,-201,652,402,160,['#e3c696','#7b5a3b'],90,110,20,.14);
 g.fillStyle='#7d5e40';g.fillRect(-326,120,652,90);
 PES.forEach(([x,y,s,c,k],i)=>at(x,y,s,0,()=>{ // roupa e cabeça de época
  sm([[-20,-46],[20,-46],[48,-22],[54,60],[58,220],[-58,220],[-54,60],[-48,-22]]);fs(c,2.6,'#3a2919');
  if(k==2){poly([[-12,-46],[12,-46],[0,-4]]);fs('#D9BE92',2,'#3a2919');line([[0,-34],[0,-8]],5,'#3a2919')}else if(k==1){sm([[-22,-46],[0,-26],[22,-46]]);fs('#D9BE92',2,'#3a2919')}else for(const b of [-20,4,28]){el(0,b,3);g.fillStyle='#d9be92';g.fill()}
  g.fillStyle='#A98058';g.fillRect(-10,-66,20,24);el(-31,-88,6,10);fs('#B88F66',2,'#3a2919');el(31,-88,6,10);fs('#B88F66',2,'#3a2919');el(0,-90,30,36);fs('#BF966B',2.6,'#3a2919');
  g.beginPath();g.ellipse(0,-98,33,33,0,Math.PI*.98,Math.PI*2.02);g.quadraticCurveTo(10,-114,0,-108);g.quadraticCurveTo(-16,-104,-33,-96);g.closePath();fs('#3b2819',2,'#3a2919');if(k==1){el(0,-134,15,12);fs('#3b2819',2,'#3a2919')}
  for(const e of [-11,11]){el(e,-88,3.4,4);g.fillStyle='#2d1d12';g.fill();line([[e-7,-98],[e,-101],[e+7,-98]],2.4,'#3a2919')}line([[0,-84],[3,-76],[-1,-75]],1.8,'#6b4a2d');line([[-8,-66],[0,-65],[8,-66]],2.2,'#4b2d1c')}));
 g.fillStyle='rgba(255,225,170,.10)';g.fillRect(-326,-201,652,402);g.restore();
 if(!o.semTinta)layer(()=>{sm([[160,-206],[250,-203],[330,-206],[332,0],[330,206],[240,203],[150,206],[158,120],[148,30],[160,-70],[152,-140]]);g.fillStyle=lg(150,0,330,0,[0,'#2F66BE'],[1,'#234E9C']);g.fill();
  g.save();g.clip();brush(140,-206,200,420,90,['#6f9ce4','#163a7c','#3f79d6'],200,20,9,.3);for(let i=0;i<6;i++){line([[172+i*28,-200],[166+i*28,-40],[176+i*28,200]],5,'rgba(18,48,110,.5)');line([[182+i*28,-200],[178+i*28,-20],[186+i*28,200]],3,'rgba(140,180,245,.4)')}g.restore();
  g.globalCompositeOperation='destination-out';g.filter='blur(3px)';const hol=[[160,-100,20],[162,-82,19],[156,-56,24],[168,-34,28],[182,-12,24],[158,-6,24]];hol.forEach(([x,y,r],i)=>{const k=cl(rev*hol.length-i);if(k>0){el(x,y,r*k,r*k*.95);g.fillStyle='#000';g.fill()}});g.filter='none'});
 if(o.agua>0){g.save();g.globalAlpha=.4*o.agua;for(const [x,y,r] of [[172,-70,46],[170,-24,48]]){el(x,y,r,r*.9);g.fillStyle='rgba(190,215,255,.45)';g.fill();el(x-14,y-16,12,6,-.5);g.fillStyle='#fff';g.fill()}g.restore()}
 line([[-326,140],[-240,120],[-200,160]],1.3,'rgba(90,60,35,.5)');line([[60,-201],[78,-150],[70,-120]],1.3,'rgba(90,60,35,.5)')}
function madeira(){g.fillStyle='#7d4f34';g.fillRect(0,0,W,H);brush(0,0,W,H,220,['#4f2f20','#a8714a','#6a412b','#94613f'],400,460,9,.22);for(const [x,y,r] of [[130,600,56],[1180,110,48],[1120,640,40]]){el(x,y,r);g.strokeStyle='rgba(50,25,15,.35)';g.lineWidth=5;g.stroke()}}
function lente(t,r=316){ // círculo de luz e aro
 g.save();g.beginPath();g.rect(0,0,W,H);g.moveTo(W/2+r,H/2+4);g.arc(W/2,H/2+4,r,0,Math.PI*2,true);g.closePath();g.fillStyle='rgba(38,18,16,.70)';g.fill('evenodd');g.restore();
 el(W/2,H/2+4,r);g.strokeStyle='#2a2322';g.lineWidth=22;g.stroke();el(W/2,H/2+4,r);g.strokeStyle='#626c70';g.lineWidth=13;g.stroke();el(W/2,H/2+4,r-4);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=2;g.stroke();
 g.save();g.globalCompositeOperation='screen';g.fillStyle=rg(W/2,H/2,40,r,[0,'rgba(255,250,230,.17)'],[1,'rgba(255,250,230,.02)']);el(W/2,H/2+4,r);g.fill();g.beginPath();g.arc(W/2,H/2+4,r-26,3.6,4.5);g.strokeStyle='rgba(255,255,255,.22)';g.lineWidth=12;g.lineCap='round';g.stroke();g.restore()}
function cotonete(x,y,ang,az,s=1){at(x,y,s,ang,()=>{line([[0,0],[230,0]],11);line([[0,0],[230,0]],6,'#EFE8DA');cloud([[-2,0,11],[-12,-2,11],[-20,1,9]],az>.05?mixc('#F4F0E6','#2F66BE',az):'#F4F0E6',2.6);if(az>.4){el(-14,-4,5,2.5);g.fillStyle='rgba(190,215,255,.8)';g.fill()}})}

// ---------- planos ----------
const P=[
t=>{ // P01
 madeira();const q=step(t,3),a=q*Math.PI*2;g.save();g.translate(W/2-40,H/2);g.scale(1.02,1.02);fotoGrande(cl((t-.6)/3.4)*.28,{agua:.8});g.restore();
 const x=W/2-40+176+Math.cos(a)*15,y=H/2-88+Math.sin(a)*12+q*3;cotonete(x+10,y,.72,cl(t/3),1);at(x+150,y+142,2.5,-2.42,()=>{hand(SK,SKS,'pega',{unha:'#C8A083'})});caps([[[[x+190,y+176],[x+480,y+440]],84]],SK);lente(t);poeira(t,22,.6)},
t=>{ // P02
 const q=step(t,2),k=ez(q,1.25,1.8)-ez(q,2.6,3.2),c=q>3.2||q<1.2?Math.sin(q*6)*3:0;const tap=q>1.9&&q<2.6?Math.abs(Math.sin((q-1.9)*9))*10:0;
 palco({t,cam:[590,372,1.38],sun:1-.1*t/5,rip:cl((t-1.7)/.8)*(t<2.6?1:0),d:{tilt:.24,o:.42*pisca(q,[4.1]),dy:6,dx:6,m:'lingua',sway:Math.sin(q*3)*.5,br:Math.sin(t*2)*1.2,hr:[mix(150,398,k)+c,mix(258,232-tap,k)+c],er:[mix(108,190,k),mix(262,250,k)],hl:[70,302],hla:.2,exR:{unha:'#C8A083'}},
 over:()=>{const hx=DX+DS*(mix(150,398,k)+c)+26,hy=DY+DS*(mix(258,232-tap,k)+c)+8;line([[hx,hy-6],[hx+18,hy+26]],5);line([[hx,hy-6],[hx+18,hy+26]],2.4,'#EFE8DA');el(hx+19,hy+28,5,6);fs(mixc('#F4F0E6','#2F66BE',.6),2)}})},
t=>{ // P03
 full(lg(0,0,W,H,[0,'#F6B66A'],[.5,'#DC8148'],[1,'#6b3627']));layer(()=>{for(let i=0;i<9;i++){el(rnd(i+60)*W,rnd(i+.4)*H,40+rnd(i+.8)*90);g.fillStyle=`rgba(255,215,140,${.12+.12*rnd(i)})`;g.fill()}poly([[880,250],[1120,250],[1090,740],[910,740]]);g.fillStyle='rgba(170,150,130,.6)';g.fill()},16);
 const y=mix(300,0,out(step(t,2),0,.85)),q=step(t,3),gi=ez(q,.85,1.8)*.5;at(610,300+y,2.0,.95+gi*.12,()=>{cotonete(0,0,0,1,1.5)});at(610+232,300+y+326,4.0,-2.2,()=>hand(SK,SKS,'pega',{unha:'#C8A083'}));caps([[[[930,730+y],[1200,1060+y]],150]],SK);
 const d=ez(t,1.8,2.9);sm([[575,322+y],[590,322+y],[594+3*d,340+18*d+y],[583,354+30*d+y],[572-3*d,340+18*d+y]]);fs('#2F66BE',3);el(579,342+20*d+y,3,6);g.fillStyle='#cfe0ff';g.fill();
 g.save();g.globalCompositeOperation='screen';g.fillStyle=rg(580,280+y,10,300,[0,'rgba(255,215,150,.5)'],[1,'rgba(255,215,150,0)']);g.fillRect(0,0,W,H);g.restore();poeira(t,26,.8);vinheta(.45)},
t=>{ // P04
 full('#2c1c1a');layer(()=>{brush(0,0,W,H,120,['#4b2f27','#6b4334','#1d1212'],700,200,60,.4)},14);
 const q=step(t,3);const n=q<.6?0:q<1.45?1:q<2.3?2:q<2.85?3:4;const dx=[-7,-4,0,4,7.5][n],stop=t>3.5;const m=q>=.6&&q<2.8?['e','e','a','fechada','a','o','fechada','e','o'][Math.floor((q-.6)*4)%9]:(stop?'entre':'fechada');
 const cara=()=>headDora({o:stop?1.12:.9*pisca(q,[.25]),dx,dy:3,b:stop?8:3,ba:stop?0:2,m,sway:0});const nod=[0,3,0,3,0][n];
 at(610,382+nod-(stop?5*out(t,3.5,3.8):0),2.55,stop?-.05:-.02,()=>{poly([[-200,170],[-60,120],[60,122],[190,170],[200,300],[-200,300]]);fs('#92949A');line([[-60,170],[-32,124]],16);line([[-60,170],[-32,124]],10,'#B5533C');line([[70,170],[34,124]],16);line([[70,170],[34,124]],10,'#B5533C');cara()});
 const lx=640,ly=404,r=196;g.save();el(lx,ly,r);g.clip();g.fillStyle='#2c1c1a';g.fillRect(0,0,W,H);at(610-8,382-18+nod,4.0,stop?-.05:-.02,cara);g.fillStyle='rgba(255,252,235,.10)';g.fillRect(0,0,W,H);g.restore();
 el(lx,ly,r);g.strokeStyle='#2a2322';g.lineWidth=26;g.stroke();el(lx,ly,r);g.strokeStyle='#626c70';g.lineWidth=17;g.stroke();g.beginPath();g.arc(lx,ly,r-24,3.5,4.4);g.strokeStyle='rgba(255,255,255,.35)';g.lineWidth=10;g.lineCap='round';g.stroke();
 g.save();g.globalCompositeOperation='screen';g.fillStyle=rg(640,720,20,640,[0,'rgba(243,241,228,.42)'],[1,'rgba(243,241,228,0)']);g.fillRect(0,0,W,H);g.restore();vinheta(.6)},
t=>{ // P05
 madeira();const z=2.05*mix(1,1.08,out(t,0,4));g.save();g.translate(W/2-160*z,H/2+58*z);g.scale(z,z);fotoGrande(mix(.62,1,ez(step(t,4),1.6,3.6)),{agua:1-ez(t,.4,3.2)});g.restore();
 const d=ez(t,2.2,4);line([[W/2+10,H/2+100],[W/2+16,H/2+100+90*d]],5*(1-d*.4),'rgba(47,102,190,.75)');lente(t,330)},
t=>{ // P06
 const w=out(step(t,2),.1,2.4),b=Math.abs(Math.sin(w*Math.PI*3))*7;const q=step(t,3),k=ez(step(t,2),.7,1.4);
 palco({t,cam:[650,372,1.06],sun:.72-.06*t/6,cx:mix(1085,965,w),cy:326-b,az:ez(t,1.8,6)*.85,sw:t>1.35,rip:(t*1.6%1)*(t<2.4?1:0),
 c:{m:boca(q,1.8,4.4,'riso'),o:.8*pisca(q,[.9,5.1]),dx:4,b:4,ba:-2,cup:true,steam:1,t,hr:[62,232],hra:-.1,er:[108,276],hl:[-40,300],tilt:Math.sin(q*3)*.02},
 d:{tilt:mix(.24,.02,ez(q,.5,1.3)),o:mix(.45,1,ez(q,.5,1.1))*pisca(q,[3]),dy:mix(6,-2,ez(q,.5,1.1)),dx:7,b:mix(0,3,k),m:'fechada',hr:t<1.4?[mix(150,400,k),mix(258,226,k)]:[mix(400,130,ez(step(t,2),1.4,2.2)),mix(226,300,ez(step(t,2),1.4,2.2))],er:[mix(190,112,ez(t,1.4,2.2)),256],hl:[70,302],hla:.2}})},
t=>{ // P07
 const q=step(t,3),esf=t<2.6?Math.sin(q*13)*7:0;
 palco({t,cam:[505,372,1.95],sun:.62-.08*t/8,blur:2.2,az:.9,sw:1,d:{tilt:.05+(q>3.4?-.03:0),o:.95*pisca(q,[1.1,4.6]),dy:t<2.8?3:-2,dx:8,b:3,ba:t>6.4?3:0,m:boca(q,.6,2.6,'fechada'),br:Math.sin(t*1.7)*1.2,hr:[36+esf,258],er:[104,276],hra:Math.PI*.96,poseR:'punho',hl:[20,304],hla:.1}});
 const r=q>3.2&&q<6.4?Math.abs(Math.sin(q*7))*8:0;layer(()=>at(1230,300-r,2.3,0,()=>celeste({hr:null,hl:null,o:0,m:'fechada',tilt:-.05}),-1),7);full('rgba(60,25,15,.10)');vinheta(.45)},
t=>{ // P08
 const q=step(t,3),dn=ez(step(t,2),1.25,1.65)-ez(step(t,2),4.15,4.6),f=ez(t,1.3,1.9);
 palco({t,cam:[930,352,2.75],sun:.5,blur:3,lz:.35,cx:965,az:1,sw:1,c:{o:mix(.8,.68,f)*pisca(q,[4.05]),dx:mix(4,1,dn),dy:mix(0,7,dn),b:mix(4,0,f),ba:-2*(1-f),m:t<.5?'e':'riso',br:mix(Math.sin(t*9)*2*(t<1.1),t>4.1&&t<4.4?2:0,.5),cup:true,steam:1,t,hr:[62,232],hra:-.1,er:[108,276],hl:null}});
 full(lg(500,0,W,0,[0,'rgba(20,10,20,0)'],[1,'rgba(20,10,20,.45)']))},
t=>{ // P09
 const w=out(step(t,2),0,1.7),b=Math.abs(Math.sin(w*Math.PI*2))*5,q=step(t,3),a=ez(step(t,3),3.0,3.6),al=t>3.5&&t<5?Math.sin(q*8)*5:0,cx=mix(965,768,w),hx=DX+DS*68,hy=DY+DS*160;
 palco({t,cam:[660,368,1.45],sun:.42-.14*t/8,cx,cy:326-b,cFront:true,az:1,sw:1,blur:1.2,
 c:{m:boca(q,4.9,7.7,a>.5?'fechada':'riso'),o:mix(.68,.5,a)*pisca(q,[2.6]),dy:mix(0,4,a),dx:5,b:mix(0,3,a),tilt:mix(0,.13,a),cup:true,steam:1,t,hr:[62,262],hra:-.1,er:[118,290],poseL:'pega',hl:[mix(-30,(cx-hx)/.72-34,a)+al,mix(300,(hy-326)/.72+4,a)],ell:[mix(-86,76,a),mix(270,262,a)],hla:mix(1.2,-.35,a)},
 d:{tilt:mix(.06,-.02,ez(q,.8,1.4)),o:pisca(q,[1.2,6.1]),dx:8,dy:-3,b:2,ba:mix(0,4,ez(q,3.6,4.4)),m:boca(q,1.4,3.6,'fechada'),br:Math.sin(t*1.4),hr:[112,304],er:[116,262],hl:[mix(20,96,ez(q,1.4,2.8)),304],hla:.15}})},
t=>{ // P10
 madeira();g.save();g.translate(W/2-40,H/2);g.scale(1.02,1.02);fotoGrande(1);const an=ez(t,3.2,5);if(t>1.7){el(182,-52,82+16*an,80+13*an);g.fillStyle=`rgba(74,38,20,${.25+.35*an})`;g.fill()}g.restore();
 at(W/2-150,H/2+212,2.2,-1.5,()=>hand(SKS,'#5d3423','aberta',{}));caps([[[[W/2-152,H/2+256],[W/2-190,H/2+480]],72]],SKS);
 const k=out(step(t,2),.1,1.68),x=mix(1080,782,k),y=mix(80,306,k),s=mix(1.35,1,k);el(x+mix(60,10,k),y+mix(90,12,k),82*s,82*s);g.save();g.filter=`blur(${mix(18,5,k)}px)`;g.fillStyle='rgba(20,8,6,.5)';g.fill();g.restore();
 at(x,y,s,0,()=>{line([[60,38],[116,66],[128,40],[80,12]],24);line([[60,38],[116,66],[128,40],[80,12]],15,'#D8DDD6');el(0,0,80);fs('#E9EDE4',4);el(0,0,78);g.strokeStyle='#365a7a';g.lineWidth=5;g.stroke();const os=t>1.7?Math.sin((t-1.7)*14)*4*Math.exp(-(t-1.7)*2):0;el(os,0,67);fs('#4a2816',3);el(-20+os,-22,26,12,-.6);g.fillStyle='rgba(255,220,170,.22)';g.fill();el(62,-46,7,5);g.fillStyle='#40302c';g.fill()});
 const sai=ez(step(t,3),2.3,3.5),hx=x+122+sai*330,hy=y+62+sai*150;at(hx,hy,2.5,-2.62,()=>hand(SC,SCS,sai>.15?'aberta':'pega',{anel:1}));caps([[[[hx+58,hy+34],[hx+420,hy+250]],84]],SC);if(k>.98)vapor(x,y-20,t,.6,2);lente(t)},
t=>{ // P11
 const q=step(t,2),r=out(q,.1,.5);palco({t,cam:[505,330,2.65],sun:mix(.24,.1,t/5),blur:3,az:1,sw:1,lz:.95,d:{tilt:mix(.05,.12,r),lean:-5*r,o:mix(.95,.72,r)*pisca(step(t,3),[4.2]),dx:7,dy:mix(0,7,r),b:mix(2,7,r),ba:5*r,m:'tenso',hr:null,hl:[60,304]}});vapor(690,720,t,.75,4.2);vapor(600,740,t+2,.45,4.6);vinheta(.5)},
t=>{ // P12
 const q=step(t,2),up=ez(q,1,2.4),rub=ez(q,2.5,2.8)-ez(q,3.6,3.9),ver=ez(q,3.8,4.3),ol=ez(q,5.6,6.7);
 palco({t,cam:[590,372,mix(1.2,1.26,t/7)],sun:.05,ring:1,az:1,sw:1,lz:1.25,vin:.8,xic:up<.08,esc:1,
 d:{tilt:mix(mix(.12,.2,rub),-.16,ol),br:-14*ol,o:mix(.7,1,ol)*pisca(q,[3,5.2]),dx:mix(5,8,ol),dy:mix(6,-6,ez(q,5.3,6)),b:mix(2,6,ol),m:'fechada',hl:[mix(180,-10,up),mix(290,236,up)],elb:0,hla:mix(.1,-.6,up),poseL:'pega',
 hr:[mix(mix(120,214,rub),122,ver)+(rub>.8?Math.sin(q*12)*7:0),mix(mix(300,262,rub),84,ver)],er:[118,268],poseR:ver>.4?'pega':'aberta',hra:ver>.4?-1.35:.3,exR:{azul:ver>.4}},
 over:()=>{if(up>=.08)at(DX+DS*(mix(180,-10,up)+46),DY+DS*(mix(290,236,up)-6),.75,0,()=>xicara(t,.5))}})},
t=>{ // P13
 const f=ez(t,1.65,2.35),b1=f*9,b2=(1-f)*13+.01;full('#2b2026');layer(()=>{brush(0,0,W,H,120,['#4a3538','#221a22','#5b4038'],900,220,50,.4);g.fillStyle=rg(860,640,20,480,[0,'rgba(243,232,205,.75)'],[1,'rgba(243,232,205,0)']);g.fillRect(0,0,W,H)},10);
 const s=out(step(t,2),.4,1.5);layer(()=>{at(800,250,1.75,0,()=>dora({o:.95*pisca(t,[1.2]),dx:mix(5,-6,f),dy:mix(4,-1,f),b:5,ba:2,m:'fechada',hr:null,hl:null}));},mix(12,5,f));
 layer(()=>{const x=1050,y=mix(860,420,s);caps([[[[x+10,y+30],[x+60,y+420]],92]],SK);at(x,y,3.3,-1.2,()=>hand(SK,SKS,'pega',{azul:1}))},mix(12,.01,f));
 layer(()=>{poly([[0,612],[W,612],[W,760],[0,760]]);fs('#5b3828',5);brush(0,616,W,120,60,['#8a5a3e','#3b231a'],950,300,8,.35);at(400,612,1,0,()=>{poly([[-150,-330],[150,-330],[166,0],[-166,0]]);g.fillStyle='rgba(190,185,175,.5)';g.fill();poly([[-146,-235],[146,-235],[160,-6],[-160,-6]]);g.fillStyle=lg(-150,0,150,0,[0,'#1E4488'],[.55,'#2F66BE'],[1,'#1b3d7c']);g.fill();brush(-140,-220,280,200,30,['#5d8de0','#163a7c'],980,60,14,.25);g.fillStyle='rgba(255,255,255,.20)';g.fillRect(-118,-300,26,270);
  poly([[-150,-330],[150,-330],[166,0],[-166,0]]);fs(null,6);el(0,-330,150,34);fs('#2F66BE',6);el(0,-326,118,22);fs('#16356f',4);const br=.55+.35*Math.sin(t*2.4);line([[-134,-326],[-60,-304],[30,-300]],9,`rgba(200,220,255,${br})`);
  const d=ez(step(t,2),2.3,3.6);sm([[96,-306],[118,-308],[116,-290+130*d],[108,-276+136*d],[99,-290+130*d]]);fs('#3f79d6',3);el(108,-292+130*d,3.6,7);g.fillStyle='#dbe8ff';g.fill()});
  pote(90,612,'#3E7A68',4.4);},b1+.01);vinheta(.6)},
t=>{full('#000');const a=ez(t,.8,1.8)*(1-ez(t,3.4,3.95));g.save();g.globalAlpha=a;g.textAlign='center';g.fillStyle='#EADBB9';g.font='600 58px Georgia,"DejaVu Serif",serif';if('letterSpacing' in g)g.letterSpacing='10px';g.fillText('A SEXTA PESSOA',W/2+5,H/2+8);g.restore();g.save();g.globalAlpha=a;for(let i=0;i<6;i++){el(W/2-75+i*30,H/2+62,5);g.fillStyle=i==5?AZUL:'#8f7050';g.fill()}g.restore()}];
const LEG=[[12.6,15.2,'Três, quatro, cinco…'],[23.8,26.8,'Café. Sem açúcar, que tu não merece.'],[28.6,31,'Quem foi que bateu essa aqui?'],[31.4,34.8,'Teu avô. Cortou o pé de todo mundo.'],[42.4,45,'Atrás tá escrito que são cinco.'],[45.9,49,'E eu não sei contar os meus?'],[55.6,57.8,'Bebe enquanto tá quente.']];
function legenda(T){const l=LEG.find(a=>T>=a[0]&&T<a[1]);if(!l)return;g.save();g.textAlign='center';g.font='600 32px "DejaVu Sans","Liberation Sans",sans-serif';g.lineWidth=7;g.lineJoin='round';g.strokeStyle='rgba(20,10,8,.85)';g.strokeText(l[2],W/2,664);g.fillStyle='#FFF6E3';g.fillText(l[2],W/2,664);g.restore()}
window.TOTAL=TOTAL;
window.draw=function(f,leg=true){const T=f/FPS;let i=INI.length-1;while(INI[i]>T+1e-9)i--;g.setTransform(K,0,0,K,0,0);g.globalAlpha=1;g.filter='none';g.globalCompositeOperation='source-over';g.clearRect(0,0,W,H);g.save();P[i](T-INI[i]);g.restore();
 if(i<13){g.save();g.globalAlpha=.05;for(let k=0;k<260;k++){const s=f*7.3+k;g.fillStyle=k%2?'#fff':'#000';g.fillRect(rnd(s)*W,rnd(s+.3)*H,2.2,2.2)}g.restore()}if(leg)legenda(T);return i+1}
