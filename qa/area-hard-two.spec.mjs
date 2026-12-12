import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const model = tests.find(t => t.slug === '4-sinif-matematik-alan-olcme-zor-test-2');
const expected = [
  ['havuzun kaplamadığı alan','40','48 − 8 = 40'],
  ['kısa kenar 2 m artırılırsa','18 metrekare','9 × 2 = 18'],
  ['kaç beyaz kare','22','48 − 26 = 22'],
  ['alanı bununla eşit','12','48 ÷ 4 = 12'],
  ['alanları eşit dört etikete','24','96 ÷ 4 = 24'],
  ['örtüşmeyen iki dikdörtgen','41','21 + 20 = 41'],
  ['oyun odasında','Dikdörtgen alan 2 metrekare daha büyüktür.','27 − 25 = 2'],
  ['kesikli çizginin dışındaki','16','4 × 4 kare'],
  ['B’nin alanı A’nın alanının','4','96 ÷ 24 = 4'],
  ['toplam 64 kâğıt','1 sıra, 2 kâğıt','64 − 59 = 5'],
];
test('ten hard area problems are usable with worked feedback at 320 pixels', async ({ page }) => {
  await page.route('https://**/*', r => r.abort());
  await page.setViewportSize({width:320,height:800});
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
  for (const [i,q] of model.questions.entries()) {
    expect(q.id).toBe('T2-G4-MATE-GEOMET-' + String(i+1).padStart(2,'0'));
    expect(q.choices[q.correctAnswer]).toBe(expected[i][1]);
    expect(new Set(q.choices).size).toBe(4);
    await expect(page.locator('#questionArea')).toContainText(expected[i][0],{ignoreCase:true});
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    await page.locator(`[data-choice="${(q.correctAnswer+1)%4}"]`).click();
    await page.locator('#nextQuestion').click();
  }
  const feedback = page.locator('.wrong-item');
  await expect(feedback).toHaveCount(expected.length);
  for (const [i,[,answer,evidence]] of expected.entries()) {
    await expect(feedback.nth(i).locator('.val-correct')).toHaveText(answer);
    await expect(feedback.nth(i)).toContainText(evidence);
  }
});
