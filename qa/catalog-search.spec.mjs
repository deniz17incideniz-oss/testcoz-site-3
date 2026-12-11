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
  await expect(noScriptPage.getByText('Aramayı kullanmak için JavaScript\'i aç.', { exact:false })).toBeVisible();
  await expect(noScriptPage.getByRole('link', { name:'sınıfını seçerek' })).toHaveAttribute('href','index.html#siniflar');
  await context.close();
});
