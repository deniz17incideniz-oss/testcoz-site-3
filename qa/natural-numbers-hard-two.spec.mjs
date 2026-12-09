import { test, expect } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const slug = '4-sinif-matematik-dogal-sayilar-zor-test-2';
const answers = ['54.000','275.499','480.059','88.450','527.436','300.170','4.040','5','5'];
const stems = ['306.430 ve 360.403','275.000’den büyüktür','altı kartın','Bir sayaç 87.650’den','52A.4B6','Bir hedef panosunun','404.040 sayısındaki','59.999’u gösteriyor','386.035 < 386.0□5'];
const reasons = ['60.000 − 6.000 = 54.000','275.001 ile 275.499','Küçükten büyüğe','88.150 + 250 = 88.400','10 − 4 = 6','En küçük uzaklık 170','400.000, 4.000 ve 40','Beş basamağın','4 ve 5 uygundur'];

test('Hard natural numbers Test 2 offers separate practice and worked solutions on mobile', async ({ page }) => {
  const model = tests.find(t => t.slug === slug);
  expect(model.questions.slice(0,9).map(q=>q.choices[q.correctAnswer])).toEqual(answers);
  await page.route('https://**/*', r => r.abort());
  await page.setViewportSize({width:320,height:810});
  await page.goto('/' + model.pageUrl);
  await page.locator('.sample-question > summary').click();
  await expect(page.locator('.sample-question')).toContainText(stems[0]);
  await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
  for (const [i, q] of model.questions.entries()) {
    if (i === 9) {
      await page.locator(`[data-choice="${q.correctAnswer}"]`).click();
    } else {
      await expect(page.locator('#questionArea')).toContainText(stems[i]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
      await page.locator(`[data-choice="${(q.correctAnswer+1)%q.choices.length}"]`).click();
    }
    await page.locator('#nextQuestion').click();
  }
  const rows=page.locator('.wrong-item');
  await expect(rows).toHaveCount(9);
  for(const [i,reason] of reasons.entries()) {
    await expect(rows.nth(i)).toContainText(reason,{ignoreCase:true});
    await expect(rows.nth(i)).toContainText(answers[i]);
  }
});
