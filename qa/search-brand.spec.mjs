import {test, expect} from '@playwright/test';
import fs from 'node:fs';
import {load} from 'cheerio';

test('Search and sharing metadata on every sitemap URL', () => {
  const urls = [...fs.readFileSync('sitemap.xml','utf8').matchAll(/<loc>(.*?)<\/loc>/g)].map(m => m[1]);
  expect(urls.length).toBeGreaterThanOrEqual(561);
  for (const url of urls) {
    const file = new URL(url).pathname.slice(1) || 'index.html';
    const $ = load(fs.readFileSync(file,'utf8'));
    expect($('link[rel=canonical]').attr('href'),file).toBe(url);
    expect($('meta[property="og:title"]').attr('content'),file).toBe($('title').text());
    expect($('meta[property="og:description"]').attr('content'),file).toBe($('meta[name=description]').attr('content'));
    expect($('meta[property="og:image"]').attr('content'),file).toBe('https://testcoz.pro/paylasim.png');
    expect($('link[href="/favicon.png"]').length,file).toBe(1);
    expect($('h1').length,file).toBe(1);
  }
});

test('Mobile entry points and site identity', async ({page}) => {
  await page.setViewportSize({width:320,height:800});
  await page.goto('/');
  await expect(page).toHaveTitle('Ücretsiz İlkokul Testleri – 1, 2, 3 ve 4. Sınıf | TestÇöz');
  await expect(page.locator('h1')).toHaveText('1–4. Sınıf Ücretsiz İlkokul Testleri');
  const schema = await page.locator('script[type="application/ld+json"]').evaluateAll(nodes => nodes.map(n => JSON.parse(n.textContent)));
  expect(schema).toContainEqual(expect.objectContaining({'@type':'WebSite',name:'TestÇöz',alternateName:'testcoz.pro',inLanguage:'tr',url:'https://testcoz.pro/'}));
  await expect(page.locator('#siniflar a.class-card')).toHaveCount(4);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});
