import { test, expect } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const slug = '4-sinif-matematik-dogal-sayilar-orta-test-1';
const answers = ['7.000','302.054','203.480 < 230.408 < 230.480 < 234.080','158.000','610.042','8','103.569','25.900','86.742','39.680 < 42.105, çünkü on binler basamağında 3 < 4.'];
const models = ['407.062','300.000 + 2.000','küçükten büyüğe','en yakın binliğe','Altı yüz on bin','47.625','birer kez','örüntüsünde','yer değiştiriyor','Bir fuarda'];

test('Grade four natural numbers medium exercises distinct skills and shows worked feedback on mobile', async ({ page }) => {
  const model = tests.find(t => t.slug === slug);
  expect(model.questions.map(q => q.id)).toEqual(answers.map((_, i) => `${slug}-soru-${i+1}`));
  expect(model.questions.map(q => q.choices[q.correctAnswer])).toEqual(answers);
  await page.route('https://**/*', r => r.abort());
  await page.setViewportSize({width:320,height:800});
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
  for (const [i, q] of model.questions.entries()) {
    await expect(page.locator('#questionArea')).toContainText(models[i]);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    await page.locator(`[data-choice="${(q.correctAnswer+1)%q.choices.length}"]`).click();
    await page.locator('#nextQuestion').click();
  }
  const reviews=page.locator('.wrong-item');
  await expect(reviews).toHaveCount(10);
  for (const [i,q] of model.questions.entries()) {
    await expect(reviews.nth(i)).toContainText(q.explanation);
    await expect(reviews.nth(i)).toContainText(answers[i]);
  }
});
