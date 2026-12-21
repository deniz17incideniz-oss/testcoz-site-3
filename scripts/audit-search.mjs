import fs from 'node:fs';
import assert from 'node:assert/strict';
import {load} from 'cheerio';
import {tests} from './load-bank.mjs';
import {getTopicMeta} from '../data/topic-meta.mjs';

const root = 'https://testcoz.pro/';
const urls = load(fs.readFileSync('sitemap.xml'), {xml:true})('loc').toArray().map(e=>e.children[0].data);
const publicUrls = new Set(urls);
assert.equal(publicUrls.size,urls.length);
const titles = new Set(), descriptions = new Set();
const bank = new Map(tests.map(t=>[t.pageUrl,t]));
const files = ['.','ders','tests','ogren','rehber'].flatMap(dir=>fs.readdirSync(dir)
  .filter(f=>f.endsWith('.html')).map(f=>dir==='.'?f:dir+'/'+f));
let published = 0;
for (const file of files) {
  const $ = load(fs.readFileSync(file));
  const url = file==='index.html'?root:root+file;
  function single(selector,attribute) {
    const el = $(selector);
    assert.equal(el.length,1,file+' '+selector);
    const value = attribute?el.attr(attribute):el.text().trim();
    assert(value,file+' '+selector);
    return value;
  }
  assert.equal(single('link[rel="icon"][sizes="96x96"]','href'),'/favicon-96x96.png');
  assert.equal(single('link[rel="apple-touch-icon"]','href'),'/apple-touch-icon.png');
  assert.equal(single('link[rel="icon"][href$=".ico"]','href'),'/favicon.ico');
  if (url===root) single('meta[name="google-adsense-account"]','content');
  const links = $('a[href]').toArray().map(e=>new URL($(e).attr('href'),url));
  assert(!links.some(u=>u.origin+'/'===root && u.pathname==='/index.html'),file);
  const hidden = /noindex/i.test($('meta[name="robots"]').attr('content')||'');
  assert.equal(hidden,!publicUrls.has(url),file);
  if (hidden) continue;
  published++;
  const title = single('title'), description = single('meta[name="description"]','content');
  const heading = single('h1');
  assert.equal(single('link[rel="canonical"]','href'),url);
  assert(!titles.has(title) && !descriptions.has(description),file+' duplicate title or description');
  titles.add(title);
  descriptions.add(description);
  for (const [key,value] of Object.entries({site_name:'TestÇöz',title,description,url,image:root+'images/testcoz-share.png'})) {
    assert.equal(single('meta[property="og:'+key+'"]','content'),value,file);
  }
  const schema = $('script[type="application/ld+json"]').toArray().map(e=>JSON.parse($(e).text()));
  if (url===root) {
    assert.equal(title,'Ücretsiz İlkokul Testleri – 1, 2, 3 ve 4. Sınıf | TestÇöz');
    assert.equal(heading,'1–4. Sınıf Ücretsiz İlkokul Testleri');
    assert.equal($('h1').next().text(),'Sınıfını seç, ilk soruyla başla. Üyelik gerekmez.');
    const sites = schema.filter(s=>s['@type']==='WebSite');
    assert.equal(sites.length,1);
    for (const [k,v] of Object.entries({name:'TestÇöz',alternateName:'testcoz.pro',url,inLanguage:'tr',description})) assert.equal(sites[0][k],v);
    for (const path of ['sinif-1.html','sinif-2.html','sinif-3.html','sinif-4.html','ogren/index.html','calisma-kagitlari.html']) {
      assert(links.some(u=>u.href===root+path),path);
    }
  } else {
    const crumbs = schema.filter(s=>s['@type']==='BreadcrumbList');
    assert.equal(crumbs.length,1,file);
    const list = crumbs[0].itemListElement;
    assert.equal(list[0].item,root,file);
    assert.equal(list.at(-1).item,url,file);
    list.forEach((e,i)=>assert(e.name && e.position===i+1 && publicUrls.has(e.item),file+' '+e.item));
  }
  const t = bank.get(file);
  if (t) {
    assert(description.includes(t.questions.length+' soruluk '+t.difficulty+' test'),file);
    assert(description.includes(getTopicMeta(t,t.questions).skills[0]),file);
    bank.delete(file);
  }
}
assert.equal(bank.size,0);
assert.equal(published,urls.length);
for (const [name,w,h=w] of [['favicon-96x96',96],['apple-touch-icon',180],['icon-192x192',192],['icon-512x512',512],['images/testcoz-share',1200,630]]) {
  const data = fs.readFileSync(name+'.png');
  assert.equal(data.readUInt32BE(0),0x89504e47);
  assert.deepEqual([data.readUInt32BE(16),data.readUInt32BE(20)],[w,h]);
}
assert.equal(fs.readFileSync('favicon.ico').readUInt16LE(4),3);
console.log('SEO:',published,'public pages,',files.length-published,'excluded,',tests.length,'tests verified.');
