import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const slug = '4-sinif-matematik-cevre-olcme-zor-test-1';
const model = tests.find(t => t.slug === slug);
const expected = [
  ['kısa kenarının iki katından','60','2 × (21 + 9) = 60'],
  ['en büyük ve en küçük çevreleri','50','74 − 24 = 50'],
  ['üç kenarına ikişer sıra','90','3 × 2 × 15 = 90'],
  ['birer kenarları tamamen','14','2 × 7 = 14'],
  ['iki sırada da ip çekilmiyor','74 m','2 × 37 = 74'],
  ['Uzun kenarından 3 cm','44','50 − 2 × 3 = 44'],
  ['üçgen çerçevenin kenarları','11','44 ÷ 4 = 11'],
  ['ikinci bahçenin etrafında','8','2 × 4 = 8'],
  ['küçük kare kesilip çıkarılıyor','Değişmez.','iki yeni kenar oluşur'],
  ['çevre 48 cm’yi geçmeyecektir','9','18 ÷ 2 = 9'],
];
test('the hard perimeter test exercises ten worked questions at 320 pixels', async ({ page }) => {
  await page.route('https://**/*', r => r.abort());
  await page.setViewportSize({width:320,height:800});
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
  for (const [i,q] of model.questions.entries()) {
    expect(q.id).toBe(`${slug}-soru-${i+1}`);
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
