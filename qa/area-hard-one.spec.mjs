import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const slug = '4-sinif-matematik-alan-olcme-zor-test-1';
const model = tests.find(t => t.slug === slug);
const expected = [
  ['iki aynı merdiven parçası','40','2 × 20 = 40'],
  ['çarpıyla işaretlenen bölmeler','30','6 × 5 = 30'],
  ['İki kâğıdın masada birlikte kapladığı','42 cm²','48 − 6 = 42'],
  ['bahçenin kısa kenarının tamamına','44','36 + 8 = 44'],
  ['Çizgili ve noktalı bölümler','9 birimkare','3 × 3 = 9'],
  ['3’ü kırık ve kullanılamıyor','3','48 − 37 = 11'],
];
test('the six revised hard area questions provide worked solutions on mobile', async ({ page }) => {
  await page.route('https://**/*', r => r.abort());
  await page.setViewportSize({width:320,height:800});
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
  for (const [i,q] of model.questions.entries()) {
    expect(q.id).toBe(`${slug}-soru-${i+1}`);
    const revised = expected[i-4];
    if (revised) {
      expect(new Set(q.choices).size).toBe(4);
      expect(q.choices[q.correctAnswer]).toBe(revised[1]);
      await expect(page.locator('#questionArea')).toContainText(revised[0],{ignoreCase:true});
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    }
    await page.locator(`[data-choice="${revised?(q.correctAnswer+1)%4:q.correctAnswer}"]`).click();
    await page.locator('#nextQuestion').click();
  }
  const feedback = page.locator('.wrong-item');
  await expect(feedback).toHaveCount(expected.length);
  for (const [i,[,answer,evidence]] of expected.entries()) {
    await expect(feedback.nth(i).locator('.val-correct')).toHaveText(answer);
    await expect(feedback.nth(i)).toContainText(evidence);
  }
});
