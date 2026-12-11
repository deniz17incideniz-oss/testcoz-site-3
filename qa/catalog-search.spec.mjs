import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs';
import { tests } from '../scripts/load-bank.mjs';

test('the manifest can address every real landing page without changing the bank', () => {
  expect(tests).toHaveLength(520);
  for (const item of tests) {
    const expected = `tests/${item.classLevel}-sinif-${item.subject}-${item.topic}-${item.difficulty}-test-${item.testNumber}.html`;
    expect(item.pageUrl).toBe(expected);
    expect(fs.existsSync(expected)).toBeTruthy();
  }
});

test('Turkish, ASCII, aliases and a minor typo find only matching real tests', async ({ page }) => {
  const external = [];
  page.on('request', request => { if (!request.url().startsWith('http://127.0.0.1:')) external.push(request.url()); });
  await page.goto('/arama.html');
  const q = page.locator('#query');
  await expect(page.locator('#result-count')).toHaveText('520 test bulundu');
  await q.fill('KESIRLER');
  await expect(page.locator('#result-count')).toHaveText('4 test bulundu');
  await expect(page.locator('#results-list li')).toHaveCount(4);
  await expect(page.locator('#tool-suggestions')).toContainText('kesirler');
  await q.fill('3. sınıf fen');
  await expect(page.locator('#results-list li').first()).toContainText('3. Sınıf Fen Bilimleri');
  await q.fill('4. sinif zor matematk');
  await expect(page.locator('#results-list li').first()).toContainText('4. Sınıf Matematik');
  await expect(page.locator('#results-list li').first()).toContainText('Zor');
  await q.fill('İngilizce aile');
  await expect(page.locator('#results-list li').first()).toContainText('İngilizce');
  await expect(page.locator('#results-list li').first()).toContainText('Family');
  await q.fill('böylebirtestyok');
  await expect(page.locator('#result-count')).toHaveText('0 test bulundu');
  await expect(page.locator('#results-list')).toContainText('eşleşen test bulunamadı');
  expect(external).toEqual([]);
});

test('filters select an existing test and its identical worksheet', async ({ page }) => {
  await page.goto('/arama.html');
  await page.locator('#grade').selectOption('4');
  await page.locator('#subject').selectOption('matematik');
  await page.locator('#topic').selectOption('kesirler');
  await page.locator('#difficulty').selectOption('zor');
  await expect(page.locator('#result-count')).toHaveText('2 test bulundu');
  const first = page.locator('#results-list li').first();
  await expect(first.getByRole('link', { name:'Teste git' })).toHaveAttribute('href', 'tests/4-sinif-matematik-kesirler-zor-test-1.html');
  const href = await first.getByRole('link', { name:'Çalışma kâğıdı' }).getAttribute('href');
  const params = new URL(href, 'http://127.0.0.1:4173/').searchParams;
  expect(Object.fromEntries(params)).toEqual({ sinif:'4', ders:'matematik', konu:'kesirler', zorluk:'zor', test:'1' });
  await first.getByRole('link', { name:'Çalışma kâğıdı' }).click();
  await expect(page.locator('#testTitle')).toContainText('Kesirler');
  await expect(page.locator('#printButton')).toBeEnabled();
});

test('grade, test and topic numbers are interpreted in their own context', async ({ page }) => {
  await page.goto('/arama.html');
  const q = page.locator('#query');
  const count = page.locator('#result-count');
  for (const level of [1, 2, 3, 4]) {
    const expected = tests.filter(item => item.classLevel === level && item.subject === 'matematik').length;
    for (const query of [`${level}. sınıf matematik`, `${level} sinif matematik`]) {
      await q.fill(query);
      await expect(count).toHaveText(`${expected} test bulundu`);
      for (const title of await page.locator('#results-list h3').allTextContents()) expect(title).toContain(`${level}. Sınıf Matematik`);
    }
  }
  for (const number of [1, 2]) {
    await q.fill(`test ${number}`);
    await expect(count).toHaveText(`${tests.filter(item => item.testNumber === number).length} test bulundu`);
    for (const text of await page.locator('#results-list .result-meta').allTextContents()) expect(text).toContain(`Test ${number}`);
    await q.fill(`4. sınıf matematik test ${number}`);
    const expected = tests.filter(item => item.classLevel === 4 && item.subject === 'matematik' && item.testNumber === number).length;
    await expect(count).toHaveText(`${expected} test bulundu`);
  }
  await q.fill('2. sınıf matematik sayılar ve nicelikler 1');
  await expect(count).toHaveText(`${tests.filter(item => item.classLevel === 2 && item.subject === 'matematik' && item.topic === 'sayilar-ve-nicelikler-1').length} test bulundu`);
  await q.fill('2. sinif matematik sayilar ve nicelikler 2 test 1');
  await expect(count).toHaveText(`${tests.filter(item => item.classLevel === 2 && item.subject === 'matematik' && item.topic === 'sayilar-ve-nicelikler-2' && item.testNumber === 1).length} test bulundu`);
  await page.locator('#grade').selectOption('3');
  await q.fill('2. sınıf matematik');
  await expect(count).toHaveText('0 test bulundu');
  await q.fill('3. sınıf matematik sayılar ve nicelikler 1');
  await expect(count).toHaveText(`${tests.filter(item => item.classLevel === 3 && item.subject === 'matematik' && item.topic === 'sayilar-ve-nicelikler-1').length} test bulundu`);
});

for (const asset of ['data/catalog.js', 'data/quick-test-manifest.js', 'js/catalog-search.js']) {
  test(`search displays a useful fallback if ${asset} fails to load`, async ({ page }) => {
    await page.route(`**/${asset}`, route => route.abort());
    await page.goto('/arama.html');
    await expect(page.locator('#search-app')).toBeHidden();
    await expect(page.locator('#search-fallback')).toBeVisible();
    await expect(page.locator('#search-fallback').getByRole('link', { name:'sınıfını seçerek testlere ulaşabilirsin' })).toHaveAttribute('href', 'index.html#siniflar');
  });
}

test('pagination, filter reset and accessible layout work on mobile', async ({ page }) => {
  await page.setViewportSize({ width:320, height:700 });
  await page.goto('/arama.html');
  await expect(page.locator('#results-list li')).toHaveCount(12);
  await page.getByRole('button', { name:'Daha fazla sonuç göster' }).click();
  await expect(page.locator('#results-list li')).toHaveCount(24);
  await expect(page.locator('#results-list li').nth(12).getByRole('link', { name:'Teste git' })).toBeFocused();
  await page.locator('#grade').selectOption('3');
  await page.locator('#subject').selectOption('fen-bilimleri');
  await page.getByRole('button', { name:'Aramayı temizle' }).click();
  await expect(page.locator('#grade')).toHaveValue('');
  await expect(page.locator('#subject')).toHaveValue('');
  await expect(page.locator('#result-count')).toHaveText('520 test bulundu');
  await expect(page.locator('#query')).toBeFocused();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
  const audit = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
  expect(audit.violations).toEqual([]);
});

test('search is reachable from quick selection and has a JavaScript-free fallback', async ({ page, browser, baseURL }) => {
  await page.goto('/');
  const shortcut = page.getByRole('link', { name:'Test ara' });
  await expect(shortcut).toBeVisible();
  await shortcut.focus();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/arama\.html$/);
  await expect(page.locator('#result-count')).toHaveText('520 test bulundu');
  const context = await browser.newContext({ javaScriptEnabled:false });
  const noScriptPage = await context.newPage();
  await noScriptPage.goto(new URL('/arama.html', baseURL).href);
  await expect(noScriptPage.locator('#search-fallback')).toBeVisible();
  await expect(noScriptPage.getByRole('link', { name:'sınıfını seçerek testlere ulaşabilirsin' })).toHaveAttribute('href','index.html#siniflar');
  await context.close();
});
