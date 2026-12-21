import {applySearchBrand} from './search-brand.mjs';
import fs from 'node:fs';
import path from 'node:path';
import {load} from 'cheerio';
const excluded = new Set(['giris.html','kayit.html','panel.html','favoriler.html','test.html','kisisel-test.html','sinif.html','konu.html','dogal-sayilar-zor.html','matematik-test.html','404.html','tests/4-matematik-zaman-olcme-test-1-zor.html']);
const isExcluded = key => excluded.has(key);
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?(['node_modules','.git','automation','outputs','work'].includes(e.name)?[]:walk(path.join(dir,e.name))):e.name.endsWith('.html')?[path.join(dir,e.name)]:[]);
for(const file of walk('.')) {
 const key=file.replaceAll('\\','/');const source=fs.readFileSync(file,'utf8');const $=load(source.trim());
 // Describe the service without asserting a curriculum certification.
 $('.footer-brand p').each((_,e)=>{if(/Türkiye Yüzyılı Maarif Modeli.ne uygun/.test($(e).text()))$(e).text('1–4. sınıflar için seviyeli ve açıklamalı ilkokul konu testleri.');});
 $('footer p').each((_,e)=>{if(/Türk müfredatına uygun/.test($(e).text()))$(e).text('1–4. sınıf öğrencileri için ücretsiz konu testleri.');});
 $('meta[name="twitter:description"]').each((_,e)=>{const value=$(e).attr('content')||'';if(/Türkiye Yüzyılı Maarif Modeli.ne uygun/.test(value))$(e).attr('content','1–4. sınıflar için açıklamalı ilkokul testleri. Kolay, orta ve zor seviyelerde konu çalışmaları.');});
 // Pre-approval: verify ownership without initiating advertising requests.
 $('script[src*="adsbygoogle.js"]').remove();
 if(key==='index.html' && !$('meta[name="google-adsense-account"]').length)
  $('head').append('<meta name="google-adsense-account" content="ca-pub-1287455375559097">');
 if(isExcluded(key)) {
  $('meta[name="robots"]').remove();$('head').append('<meta name="robots" content="noindex, follow">');
  $('script[src*="adsbygoogle.js"]').remove();
 }
 if($('main').length) {
  const id=$('main').first().attr('id')||'main-content';$('main').first().attr('id',id);
  if(!$('.skip-link').length)$('body').prepend(`<a class="skip-link" href="#${id}">İçeriğe geç</a>`);
 }
 if($('.site-footer').length&&!$('.footer-note').length)$('.site-footer .container').first().append('<p class="footer-note">1–4. sınıf öğrencileri için seviyeli ve açıklamalı ilkokul testleri. testcoz.pro, Millî Eğitim Bakanlığı’nın resmî sitesi değildir.</p>');
 $('.main-nav, .mobile-nav').each((_,e)=>{if(!$(e).find('a[href$="giris.html"]').length)$(e).append('<a class="nav-account" href="/giris.html">Giriş Yap</a>');});
 // Keep the main learning destinations consistent on pages with a mobile menu.
 if ($('#mobileMenuBtn').length && $('#mobileMenu').length && $('.main-nav').length) {
  const primary=[['/index.html#siniflar','Test Çöz'],['/ogren/index.html','Öğrenme Atölyesi'],['/calisma-kagitlari.html','Çalışma Kâğıtları'],['/panel.html','Gelişimim'],['/rehber/index.html','Rehberler'],['/giris.html','Giriş Yap']];
  const navHtml=primary.map(([href,label])=>`<a href="${href}"${href==='/giris.html'?' class="nav-account"':''}>${label}</a>`).join('');
  $('.main-nav').attr('aria-label','Ana menü').html(navHtml);
  $('#mobileMenu').find('a').each((_,e)=>{
   const href=$(e).attr('href');
   if (!href) return;
   const resolved=new URL(href,'https://testcoz.pro/'+key);
   if (primary.some(([target])=>new URL(target,'https://testcoz.pro').href===resolved.href)) $(e).remove();
  });
  $('#mobileMenu').attr('aria-label','Mobil menü').prepend(navHtml);
 }
 $('.logo[aria-label]').removeAttr('aria-label');
 $('.footer-col h4').each((_,e)=>$(e).replaceWith(`<h2>${$(e).html()}</h2>`));
 $('script[src]').each((_,e)=>{if(/(?:^|\/)js\/main\.js(?:\?|$)/.test($(e).attr('src')))$(e).attr('defer','');});
 $('.mobile-menu-btn').attr('aria-controls','mobileMenu');$('.breadcrumb').attr('aria-label','Sayfa yolu');
 const hubNames = {'ogren/index.html':'Öğrenme Atölyesi','calisma-kagitlari.html':'Çalışma Kâğıtları','rehber/index.html':'Rehberler'};
 if (hubNames[key] && !$('.breadcrumb').length) {
  $('main').prepend(`<nav aria-label="Sayfa yolu" class="breadcrumb" style="max-width:1120px;margin:8px auto;padding:0 16px;font-size:0.9rem"><a href="/">Ana Sayfa</a> <span>›</span> <span>${hubNames[key]}</span></nav>`);
 }
 const crumbs=[];$('.breadcrumb').first().find('a').each((_,e)=>crumbs.push({name:$(e).text().trim(),item:new URL($(e).attr('href'),'https://testcoz.pro/'+key).href}));
 const canonical=$('link[rel="canonical"]').attr('href');
 if(key==='kisisel-test.html' && !$('script[src="data/runtime/image-dimensions.js"]').length) $('script[src^="js/kisisel-test.js"]').before('<script src="data/runtime/image-dimensions.js"></script>');
 // Reserve the actual SVG aspect ratio before lazy images are downloaded.
 $('img[src$=".svg"]').each((_, e) => {
  const src=$(e).attr('src');
  if (/^https?:/.test(src)) return;
  const asset=path.resolve(path.dirname(file), src);
  if (!fs.existsSync(asset)) return;
  const dimensions=fs.readFileSync(asset,'utf8').match(/viewBox="0 0 (\d+) (\d+)"/);
  if (dimensions) $(e).attr('width',dimensions[1]).attr('height',dimensions[2]);
 });
 const current=$('.breadcrumb').first().find('span').last().text().trim();
 if(crumbs.length&&canonical&&current)crumbs.push({name:current,item:canonical});
 $('script[data-site-schema]').remove();
 if(crumbs.length>1&&!isExcluded(key))$('head').append(`<script type="application/ld+json" data-site-schema="breadcrumb">${JSON.stringify({'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:crumbs.map((x,i)=>({'@type':'ListItem',position:i+1,...x}))}).replaceAll('<','\\u003c')}</script>`);
 if(key.startsWith('rehber/')&&key!=='rehber/index.html'&&canonical&&!isExcluded(key))$('head').append(`<script type="application/ld+json" data-site-schema="article">${JSON.stringify({'@context':'https://schema.org','@type':'Article',headline:$('h1').text(),url:canonical,inLanguage:'tr',publisher:{'@type':'Organization',name:'TestÇöz',url:'https://testcoz.pro/'}}).replaceAll('<','\\u003c')}</script>`);
 applySearchBrand($,key,canonical);
 // System fonts avoid external font requests and a blocking stylesheet.
 $('link[href*="fonts.googleapis.com"],link[href*="fonts.gstatic.com"]').remove();
 fs.writeFileSync(file,$.html().replace(/[ \t]+$/gm,'').trimEnd()+'\n');
}
console.log('Shared accessibility, breadcrumbs and indexing rules applied.');
