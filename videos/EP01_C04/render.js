// node render.js amostra SAIDA t1 t2 ...   |   node render.js video SAIDA.mp4 [semlegenda]
const {chromium}=require('playwright'),{spawn}=require('child_process'),fs=require('fs'),path=require('path');
(async()=>{const [modo,saida,...a]=process.argv.slice(2);const b=await chromium.launch(),p=await b.newPage();p.on('pageerror',e=>{console.error(e.message);process.exit(1)});
await p.goto('file://'+path.join(__dirname,'cena.html'));const q=(f,l)=>p.evaluate(([f,l])=>{draw(f,l);return document.getElementById('c').toDataURL('image/jpeg',.94).split(',')[1]},[f,l]);
if(modo=='amostra'){fs.mkdirSync(saida,{recursive:true});for(const t of a)fs.writeFileSync(`${saida}/${(+t).toFixed(2).padStart(5,'0')}.jpg`,Buffer.from(await q(Math.round(t*24),true),'base64'))}
else{const n=await p.evaluate(()=>TOTAL),ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate','24','-i','-','-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p',saida],{stdio:['pipe','inherit','inherit']});
for(let f=0;f<n;f++){if(!ff.stdin.write(Buffer.from(await q(f,a[0]!='semlegenda'),'base64')))await new Promise(r=>ff.stdin.once('drain',r))}ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log(n,'quadros')}
await b.close()})()
