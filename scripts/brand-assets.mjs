import { chromium } from 'playwright';
import fs from 'node:fs';
const shapes = [
  '<path fill="white" d="M12 31Q12 26 18 27Q35 28 48 37Q61 28 78 27Q84 26 84 31V66Q84 70 79 70Q61 71 48 80Q35 71 17 70Q12 70 12 66Z"/><path stroke="#153BC2" d="M33 51l11 10 19-21" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path fill="#FFDA4F" d="M48 6Q51 19 63 21Q51 24 48 35Q45 24 33 21Q45 19 48 6"/>',
  '<path fill="white" d="M12 31Q12 26 18 27Q35 28 45 35V78Q35 71 17 70Q12 70 12 66ZM51 35Q61 28 78 27Q84 26 84 31V66Q84 70 79 70Q61 71 51 78Z"/><path stroke="#153BC2" d="M22 45l7 7 10-12" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path fill="#FFDA4F" d="M48 5Q51 19 63 21Q51 24 48 35Q45 24 33 21Q45 19 48 6"/>',
  '<path fill="white" d="M13 29Q13 24 18 25Q36 25 45 34V78Q34 70 16 69Q13 69 13 65ZM51 34Q62 25 78 25Q83 24 83 29V65Q83 69 80 69Q62 70 51 78Z"/><path stroke="#1547CC" d="M23 46l6 6 10-12" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path fill="#FFCE45" d="M48 5Q51 18 64 21Q51 24 48 37Q45 24 32 21Q45 18 48 5"/>'
];
const mark = i => {
  const [top, bottom] = [['#2277FF','#2329B7'],['#3177FF','#133DB7'],['#2871FF','#281BB1']][i];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><defs><linearGradient id="blue${i}" x2=".45" y2="1"><stop stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs><rect width="96" height="96" rx="25" fill="url(#blue${i})"/>${shapes[i]}</svg>`;
};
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
