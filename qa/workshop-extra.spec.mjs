import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('five new workshop activities explore, check answers and reset on a narrow screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.goto('/ogren/index.html');
  const tools = [['geometry','3'], ['area','12'], ['chart','10'], ['circuit','yanmaz'], ['syllable','elma']];
  for (const [tool, answer] of tools) {
    await page.locator(`[data-tool="${tool}"]`).click();
    await page.locator('#explore-mode').click();
    await expect(page.locator('.summary')).toBeVisible();
    await page.locator('#practice-mode').click();
    await page.locator('#answer').fill(answer);
    await page.locator('#check').click();
    await expect(page.locator('#feedback')).toContainText('doğru');
    await page.locator('#reset-tool').click();
    await expect(page.locator('#answer')).toHaveValue('');
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
});

test('new tools support keyboard activation and accessibility checks', async ({ page }) => {
  await page.goto('/ogren/index.html');
  for (const tool of ['geometry','area','chart','circuit','syllable']) {
    await page.locator(`[data-tool="${tool}"]`).focus();
    await page.keyboard.press('Enter');
    await page.locator('#explore-mode').click();
    const scan = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21a','wcag21aa']).analyze();
    expect(scan.violations).toEqual([]);
  }
});

test('changing the models updates calculations and circuit state', async ({ page }) => {
  await page.goto('/ogren/index.html');
  await page.locator('[data-tool=area]').click();
  await page.locator('#width').fill('6'); await page.locator('#width').dispatchEvent('change');
  await expect(page.locator('.summary')).toContainText('18 birim kare');
  await expect(page.locator('.summary')).toContainText('18 birim');
  await page.locator('[data-tool=chart]').click();
  await page.locator('#apple').fill('7'); await page.locator('#apple').dispatchEvent('change');
  await expect(page.locator('.summary')).toContainText('Toplam 14');
  await page.locator('[data-tool=circuit]').click();
  await page.locator('#closed').fill('1'); await page.locator('#closed').dispatchEvent('change');
  await expect(page.locator('.summary')).toContainText('ampul yanar');
  await expect(page.locator('.visual svg')).toHaveAttribute('aria-label', 'Sanal devre, anahtar kapalı');
});
