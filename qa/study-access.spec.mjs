import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import vm from 'node:vm';
const linksContext = {window:{}, URLSearchParams};
vm.runInNewContext(fs.readFileSync('js/learning-links.js','utf8'), linksContext);
import { load } from 'cheerio';
import { tests } from '../scripts/load-bank.mjs';

test('every test landing links to the corresponding learning mode and worksheet', () => {
  expect(tests).toHaveLength(520);
  for (const item of tests) {
    const $ = load(fs.readFileSync(item.pageUrl, 'utf8'));
    const links = $('.study-access-links a').toArray();
    const tool = linksContext.window.TestCozLearningLinks.workshop(item.classLevel, item.subject, item.topic);
    expect(links, item.pageUrl).toHaveLength(tool ? 3 : 2);
    if (tool) {
      const destination = new URL($(links[2]).attr('href'), 'https://testcoz.pro/' + item.pageUrl);
      expect(destination.href).toBe('https://testcoz.pro' + tool);
      expect(destination.pathname).toBe('/ogren/index.html');
      expect(destination.searchParams.get('konu')).toBe(item.topic);
      expect(destination.searchParams.get('ders')).toBe(item.subject);
      expect(destination.searchParams.get('sinif')).toBe(String(item.classLevel));
      expect(destination.searchParams.get('arac')).toBeTruthy();
    }
    const learning = new URL($(links[0]).attr('href'), 'https://testcoz.pro/' + item.pageUrl);
    const worksheet = new URL($(links[1]).attr('href'), 'https://testcoz.pro/' + item.pageUrl);
    expect(learning.pathname).toBe('/test.html');
    expect(learning.searchParams.get('mod')).toBe('ogrenme');
    expect(worksheet.pathname).toBe('/calisma-kagidi.html');
    for (const [key, value] of Object.entries({sinif:item.classLevel, ders:item.subject, konu:item.topic, zorluk:item.difficulty, test:item.testNumber})) {
      expect(learning.searchParams.get(key), item.pageUrl + ' learning ' + key).toBe(String(value));
      expect(worksheet.searchParams.get(key), item.pageUrl + ' worksheet ' + key).toBe(String(value));
    }
  }
});

test('mobile test landing opens its worksheet and leaves the main start button visible', async ({ page }) => {
  await page.setViewportSize({ width:375, height:667 });
  await page.goto('/tests/4-sinif-matematik-kesirler-zor-test-1.html');
  const start = page.getByRole('link', { name:'Teste Başla', exact:true });
  expect((await start.boundingBox()).y + (await start.boundingBox()).height).toBeLessThanOrEqual(667);
  await page.getByRole('link', { name:'Çalışma kâğıdını hazırla' }).click();
  await expect(page.locator('#testTitle')).toContainText('Kesirler');
  await expect(page.locator('#printButton')).toBeEnabled();
  await expect(page.locator('#questions > li')).toHaveCount(10);
});

test('learning link opens the same test in learning mode', async ({ page }) => {
  await page.goto('/tests/4-sinif-matematik-kesirler-zor-test-1.html');
  await page.getByRole('link', { name:'Öğrenme modunda çöz' }).click();
  await expect(page).toHaveURL(/mod=ogrenme/);
  await expect(page.locator('.test-mode-choice')).toContainText('Öğrenme modu açık');
  await page.locator('[data-choice]').first().click();
  await expect(page.locator('#learningFeedback')).toContainText('Çözüm:');
});

test('main destinations remain usable from mobile and desktop navigation', async ({ page }) => {
  await page.setViewportSize({ width:375, height:667 });
  await page.goto('/');
  await page.locator('#mobileMenuBtn').click();
  const menu = page.locator('#mobileMenu');
  for (const label of ['Test Çöz', 'Öğrenme Atölyesi', 'Çalışma Kâğıtları', 'Gelişimim']) {
    await expect(menu.getByRole('link', { name:label, exact:true })).toBeVisible();
  }
  await page.keyboard.press('Escape');
  await expect(page.locator('#mobileMenuBtn')).toHaveAttribute('aria-expanded','false');
  await page.setViewportSize({ width:1440, height:900 });
  await page.goto('/tests/4-sinif-matematik-kesirler-zor-test-1.html');
  for (const label of ['Test Çöz', 'Öğrenme Atölyesi', 'Çalışma Kâğıtları', 'Gelişimim']) {
    await expect(page.locator('.main-nav').getByRole('link', { name:label, exact:true })).toBeVisible();
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBeTruthy();
});
