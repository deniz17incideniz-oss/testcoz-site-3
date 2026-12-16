import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

for (const width of [375, 390, 1280]) test(`visual vocabulary practice at ${width}px`, async ({page}) => {
  await page.setViewportSize({ width, height: 844 });
  await page.goto('/ogren/index.html');
  await page.locator('[data-tool=english]').focus();
  await page.keyboard.press('Enter');
  await expect(page.locator('.summary')).toContainText('red');
  await page.locator('#card').fill('3');
  await page.locator('#card').dispatchEvent('change');
  await expect(page.locator('.summary')).toContainText('apple');
  await page.locator('#practice-mode').click();
  for (const [answer, turkish] of [['red','kırmızı'],['blue','mavi'],['apple','elma'],['book','kitap'],['pencil','kalem'],['green','yeşil'],['yellow','sarı'],['three','üç'],['cat','kedi'],['fish','balık']]) {
    await expect(page.locator('.visual svg')).toHaveAttribute('aria-label',turkish);
    await page.locator('#answer').fill(answer.toUpperCase());
    await page.locator('#check').click();
    await expect(page.locator('#feedback')).toContainText('doğru');
    await page.locator('#next').click();
  }
  await page.locator('#reset-tool').click();
  await expect(page.locator('#answer')).toHaveValue('');
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa']).analyze()).violations).toEqual([]);
});
