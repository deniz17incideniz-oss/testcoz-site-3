import { chromium } from 'playwright';
import fs from 'node:fs';
const shapes=[
  '<path fill="white" d="M17 19H82V35H55V79H37V35H17Z"/><path stroke="#4AF6CD" d="M52 57L62 67L83 44" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  '<path fill="white" d="M15 19H81V36H54V56L44 46L36 54V36H15Z"/><path stroke="white" d="M32 60L48 76L78 44" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/>',
  '<path fill="white" d="M16 17H80V33H51V60L39 73H33V33H16Z"/><path stroke="white" d="M51 68L60 77L82 51" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
];
const mark=i=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><rect width="96" height="96" rx="23" fill="${['#153FAD','#174FCE','#2444AB'][i]}"/>${shapes[i]}</svg>`;
const browser=await chromium.launch();
try {
 const page=await browser.newPage();
 const sizes=[16,24,32,48];
 if(process.argv.includes('--compare')){
  await page.setViewportSize({width:620,height:350});
  await page.setContent('<style>body{font:600 16px system-ui;background:#eef3fa}section{background:white;border-radius:12px;display:flex;align-items:center;justify-content:space-around;margin:10px;padding:10px}div{width:94px;text-align:center}small{display:block}</style>'+shapes.map((_,i)=>'<section>'+['A','B','C'][i]+sizes.map(n=>'<div><div style="width:'+n+'px;margin:auto">'+mark(i)+'</div><small>'+n+' px</small></div>').join('')+'</section>').join(''));
  await page.screenshot({path:process.argv.at(-1)});
 }else{
 const icon=mark(0);
 fs.writeFileSync('images/testcoz.svg',icon+'\n');
 const icons=[];
 for(const size of [16,32,48,96,180,192,512]){
  await page.setViewportSize({width:size,height:size});
  await page.setContent('<style>body{margin:0}svg{display:block}</style>'+icon);
  const png=await page.screenshot({omitBackground:true});
  if(size<96)icons.push({size,png});
  else fs.writeFileSync(size===180?'apple-touch-icon.png':size===96?'favicon-96x96.png':`icon-${size}x${size}.png`,png);
 }
 const header=Buffer.alloc(6+16*icons.length);
 header.writeUInt16LE(1,2);header.writeUInt16LE(icons.length,4);
 let pos=header.length;
 icons.forEach(({size,png},i)=>{
  const offset=6+i*16;
  header[offset]=header[offset+1]=size;
  header.writeUInt16LE(1,offset+4);header.writeUInt16LE(32,offset+6);
  header.writeUInt32LE(png.length,offset+8);header.writeUInt32LE(pos,offset+12);pos+=png.length;
 });
 fs.writeFileSync('favicon.ico',Buffer.concat([header,...icons.map(x=>x.png)]));
 await page.setViewportSize({width:1200,height:630});
 await page.setContent(`<!doctype html><html lang="tr"><meta charset="utf-8"><style>
 body{background:#092658;color:white;margin:0;font:600 34px "Segoe UI",system-ui}
 main{padding:65px 74px}header{display:flex;align-items:center;gap:18px;font-size:45px;font-weight:800}
 header svg{width:73px}h1{font-size:82px;line-height:1.06;letter-spacing:-3px;margin:49px 0 27px}
 p{margin:0;color:#c0dcff;font-size:30px}footer{display:flex;gap:16px;margin-top:42px}
 footer span{border-radius:17px;background:#153c79;padding:11px 25px;font-size:26px}
 aside{position:absolute;right:93px;top:95px;width:263px;height:360px;padding:36px;background:white;border-radius:32px;box-shadow:19px 20px #2a61df;transform:rotate(8deg);color:#153FAD}
 aside svg{display:block;width:208px;margin:30px auto}
 aside div{display:flex;justify-content:space-evenly;align-items:center}
 aside b{display:grid;place-items:center;width:66px;height:66px;border-radius:50%;background:#e7efff;font-size:26px}
 aside b:last-child{background:#57ebc1;color:#082d43}
 </style><main><header>${icon} TestÇöz</header><h1>Ücretsiz<br>İlkokul Testleri</h1><p>Üye olmadan çöz, açıklamalarla öğren.</p><footer>${[1,2,3,4].map(i=>'<span>'+i+'. Sınıf</span>').join('')}</footer></main>
 <aside>Kesri bul<svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="98" fill="#2561dd"/><path d="M100 100 V2 A98 98 0 0 1 198 100Z" fill="#e7efff"/><path d="M100 0V200 M0 100H200" stroke="white" stroke-width="8"/></svg><div><b>1/4</b><b>2/4</b><b>3/4</b></div></aside></html>`);
 await page.screenshot({path:'images/testcoz-share.png'});
 }
}finally{await browser.close()}
