import { test, expect } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';
import replacements from '../data/imports/zor-test2-city-english.json' with { type: 'json' };

test('City English questions and solutions from the third-grade lesson on mobile', async ({ page }) => {
  const model = tests.find(item => item.slug === '3-sinif-ingilizce-life-in-the-city-and-the-world-zor-test-2');
  await page.setViewportSize({ width: 320, height: 850 });
  await page.route('https://**/*', route => route.abort());
  await page.goto('/ders/3-sinif-ingilizce.html');
  await page.locator('a[href="../' + model.pageUrl + '"]').first().click();
  await page.locator('.sample-question > summary').click();
  await expect(page.locator('.sample-question')).toContainText(model.questions[0].question);
  await page.getByRole('link', { name: 'Teste Başla' }).click();
  for (const q of model.questions) {
    await expect(page.locator('#questionArea')).toContainText(q.question);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    const choice = replacements[q.id] ? (q.correctAnswer + 1) % q.choices.length : q.correctAnswer;
    await page.locator(`[data-choice="${choice}"]`).click();
    await page.locator('#nextQuestion').click();
  }
  for (const q of Object.values(replacements)) {
    const review = page.locator('.wrong-item').filter({ hasText: q.question });
    await expect(review).toContainText(q.choices[q.correctAnswer]);
    await expect(review).toContainText(q.explanation);
  }
});
