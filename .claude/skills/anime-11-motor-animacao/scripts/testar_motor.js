#!/usr/bin/env node
// Testes do motor: node testar_motor.js cena.html   (a cena precisa seguir o contrato de render.js)
const {chromium}=require('playwright'),path=require('path'),crypto=require('crypto');
(async()=>{const b=await chromium.launch();let ok=0,n=0;const T=(nome,v,x='')=>{n++;ok+=!!v;console.log(v?'ok   ':'FALHA',nome,x)};
const abre=async f=>{const p=await b.newPage();p.on('pageerror',e=>console.log('ERRO',e.message));await p.goto('file://'+path.resolve(process.argv[2]));await p.evaluate(f=>preparar({altura:360,fps:f}),f);return p};
const [a,c]=await Promise.all([abre(24),abre(24)]),h=(p,f)=>p.evaluate(f=>{desenhar(f);return document.querySelector('canvas').toDataURL()},f).then(s=>crypto.createHash('md5').update(s).digest('hex'));
const dur=await a.evaluate(()=>DURACAO),q=[.1,.4,.55,.8].map(u=>Math.round(u*dur*24)),r1=[],r2=[];for(const f of q)r1.push(await h(a,f));for(const f of [...q].reverse())r2.unshift(await h(c,f));T('mesmo quadro sai idêntico em outro processo e em outra ordem',r1.join()==r2.join());
const m=await a.evaluate(()=>{const r={};const k=M.ik([0,0],[90,60],100,100,1);r.ik=Math.abs(Math.hypot(...k.cot)-100)<.01&&Math.abs(Math.hypot(k.mao[0]-k.cot[0],k.mao[1]-k.cot[1])-100)<.01&&Math.abs(k.mao[0]-90)<.01;const l=M.ik([0,0],[900,0],100,100,1);r.longe=Math.hypot(...l.mao)<200;
const f=M.fio(6,20,Math.PI/2);for(let i=0;i<900;i++)f.anda([Math.sin(i/20)*60,0],0,[2000*Math.sin(i/30),0],1/96);r.fio=Math.max(...f.q.slice(1).map((x,i)=>Math.abs(Math.hypot(x.p[0]-f.q[i].p[0],x.p[1]-f.q[i].p[1])-20)));
const s=M.mola(300,.3);s.anda([0,0],[0,0],1/96);let mx=0;for(let i=0;i<600;i++){s.anda([100,0],[0,0],1/96);mx=Math.max(mx,s.p[0])}r.passa=mx;r.para=Math.abs(s.p[0]-100);
const bo=[[0,'A'],[.3,'M'],[.42,'A'],[.8,'X']];r.m=M.boca(bo,.35)[0];r.a=M.boca(bo,.15)[0];r.nan=!Object.values(M.MAO).some(p=>[0,45,90,135,180].some(x=>M.mao(p,{rolo:x}).pinca.some(isNaN)));return r});
T('braço (IK) mantém o comprimento e alcança o alvo',m.ik);T('alvo longe demais não estica o braço',m.longe);T('fio de cabelo não estica com vento forte',m.fio<.5,'erro '+m.fio.toFixed(3)+' px');T('mola passa do ponto e assenta',m.passa>110&&m.para<.5,`pico ${m.passa.toFixed(0)}, sobra ${m.para.toFixed(3)}`);T('boca fecha no M e abre no A',m.m<.1&&m.a>.9,`M=${m.m.toFixed(2)} A=${m.a.toFixed(2)}`);T('mãos válidas em todas as poses e giros',m.nan);
await b.close();console.log(`${ok}/${n}`);process.exit(ok==n?0:1)})()
