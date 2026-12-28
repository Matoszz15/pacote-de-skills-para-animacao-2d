#!/usr/bin/env node
/* Renderiza uma cena em paralelo. A página precisa definir: async preparar({altura,fps}), desenhar(quadro) e DURACAO (s).
   node render.js cena.html saida.mp4 [--fps 24] [--altura 1080] [--de 0] [--ate 16] [--proc 4]
   node render.js cena.html pasta --fotos 1.5,3,7.25        quadros soltos, para conferir antes */
const {chromium}=require('playwright'),{spawn,execFileSync}=require('child_process'),fs=require('fs'),path=require('path'),os=require('os');
const [pag,saida,...r]=process.argv.slice(2),op=(n,d)=>{const i=r.indexOf('--'+n);return i<0?d:r[i+1]};
const fps=+op('fps',24),altura=+op('altura',1080),fotos=op('fotos',''),N=+op('proc',Math.min(4,os.cpus().length));
(async()=>{const t0=Date.now(),nav=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--allow-file-access-from-files']}),abre=async()=>{const p=await(await nav.newContext()).newPage();p.on('pageerror',e=>{console.error('ERRO',e.stack);process.exit(1)});await p.goto('file://'+path.resolve(pag));await p.evaluate(o=>preparar(o),{altura,fps});return p};
const q=(p,f,k=.95)=>p.evaluate(([f,k])=>{desenhar(f);return document.querySelector('canvas').toDataURL('image/jpeg',k).split(',')[1]},[f,k]).then(s=>Buffer.from(s,'base64'));
if(fotos){fs.mkdirSync(saida,{recursive:true});const l=fotos.split(',').map(Number);await Promise.all([...Array(Math.min(N,l.length)).keys()].map(async w=>{const p=await abre();await p.evaluate(()=>{window.RAPIDO=true});for(let i=w;i<l.length;i+=N)fs.writeFileSync(path.join(saida,l[i].toFixed(2).padStart(6,'0')+'.jpg'),await q(p,Math.round(l[i]*fps)))}));await nav.close();return}
const p0=await abre(),dur=await p0.evaluate(()=>DURACAO),a=Math.round(+op('de',0)*fps),b=Math.round(+op('ate',dur)*fps),dir=fs.mkdtempSync(path.join(os.tmpdir(),'render-')),partes=[];
await Promise.all([...Array(N).keys()].map(async w=>{const p=w?await abre():p0,i=a+Math.round((b-a)*w/N),j=a+Math.round((b-a)*(w+1)/N),arq=path.join(dir,w+'.mp4');partes[w]=arq;
const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate',fps,'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv','-c:v','libx264','-crf','16','-preset','medium','-threads','1','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',arq].map(String),{stdio:['pipe','inherit','inherit']});const fim=new Promise((ok,ruim)=>ff.on('close',c=>c?ruim(Error('ffmpeg '+c)):ok()));
for(let f=i;f<j;f++)if(!ff.stdin.write(await q(p,f)))await new Promise(r=>ff.stdin.once('drain',r));ff.stdin.end();await fim}));
fs.writeFileSync(path.join(dir,'l.txt'),partes.map(x=>`file '${x}'`).join('\n'));execFileSync('ffmpeg',['-y','-loglevel','error','-f','concat','-safe','0','-i',path.join(dir,'l.txt'),'-c','copy','-movflags','+faststart',saida]);fs.rmSync(dir,{recursive:true});await nav.close();
const s=(Date.now()-t0)/1000;console.log(`${b-a} quadros, ${fps} fps, ${altura}p, ${N} processos: ${s.toFixed(0)} s (${((b-a)/s).toFixed(1)} quadros/s)`)})().catch(e=>{console.error(e);process.exit(1)});
