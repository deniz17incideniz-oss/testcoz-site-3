import {test, expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.beforeEach(async ({page}) => {
  await page.route('https://**/*', r => r.abort());
  await page.setViewportSize({width:320,height:780});
  await page.goto('/ogren/index.html');
});

test('practice can be submitted from the keyboard and teaches the method', async ({page}) => {
  await page.locator('#practice-mode').click();
  const feedback = page.locator('#feedback');
  const answer = page.locator('#answer');
  await expect(page.locator('.practice-counter')).toHaveText('Alıştırma 1 / 5');
  await page.locator('#show-hint').click();
  await expect(feedback).toContainText('paydadır');
  await expect(feedback).not.toContainText('3/4');
  await answer.fill('3/0');
  await answer.press('Enter');
  await expect(feedback).toContainText('Bir daha');
  await answer.fill('6 / 8');
  await answer.press('Enter');
  await expect(feedback).toContainText('Cevabın doğru!');
  await expect(feedback).toContainText('Modeldeki kesir 3/4');
  await page.locator('#next').click();
  await expect(page.locator('.practice-counter')).toHaveText('Alıştırma 2 / 5');
  await expect(answer).toBeFocused();
  await expect(feedback).toHaveText('');
  await page.locator('#show-solution').click();
  await expect(feedback).toContainText('Çözüm:');
  await expect(feedback).toContainText('2/5');
  await expect(feedback).not.toContainText('doğru!');
  expect((await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze()).violations).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('area and data practice vary between related skills without changing the quiz bank', async ({page}) => {
  await page.locator('[data-tool=area]').click();
  await page.locator('#practice-mode').click();
  await expect(page.locator('#practice-prompt')).toContainText('alanı');
  for (let i=0;i<3;i++) await page.locator('#next').click();
  await expect(page.locator('#practice-prompt')).toContainText('çevresi');
  await page.locator('#show-hint').click();
  await expect(page.locator('#feedback')).toContainText('dış kenarları');
  await page.locator('#answer').fill('12');
  await page.locator('#check').click();
  await expect(page.locator('#feedback')).toContainText('Bir daha');
  await page.locator('#answer').fill('16');
  await page.locator('#check').click();
  await expect(page.locator('#feedback')).toContainText('6, 2, 6, 2');
  await page.locator('[data-tool=chart]').click();
  for (let i=0;i<3;i++) await page.locator('#next').click();
  await expect(page.locator('#practice-prompt')).toContainText('erik sayısından kaç fazladır');
  await page.locator('#show-solution').click();
  await expect(page.locator('#feedback')).toContainText('8 − 3 = 5');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(320);
});

test('the number-line text alternative gives the same clue without the answer', async ({page}) => {
  await page.locator('[data-tool=numberline]').click();
  await page.locator('#practice-mode').click();
  await page.locator('#next').click();
  const pic = page.getByRole('img', {name:/sayı doğrusu/i});
  await expect(pic).toHaveAttribute('aria-label', /10 ile 20.*7 eş aralık sonra/);
  expect(await pic.getAttribute('aria-label')).not.toContain('17');
  await page.locator('#answer').fill('17');
  await page.locator('#answer').press('Enter');
  await expect(page.locator('#feedback')).toContainText('10 + 7 = 17');
});

test('all workshop models provide a worked solution without requiring an account', async ({page}) => {
  for (const [tool, clue] of Object.entries({
    fraction:'payda', clock:'03:30', multiply:'3 × 4 = 12', numberline:'0 + 4 = 4',
    place:'200 + 40 + 3 = 243', geometry:'3 düz kenarı', area:'4 × 3 = 12',
    chart:'3 + 5 + 2 = 10', circuit:'Anahtar açıkken', syllable:'elma',
  })) {
    await page.locator(`[data-tool=${tool}]`).click();
    await page.locator('#practice-mode').click();
    await page.locator('#show-solution').click();
    await expect(page.locator('#practice-form').getByRole('status')).toContainText(clue);
  }
  expect(await page.evaluate(() => ({local:localStorage.length, session:sessionStorage.length}))).toEqual({local:0,session:0});
});
