import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const model = tests.find(t => t.slug === '4-sinif-matematik-zaman-olcme-zor-test-2');
const revised = new Map([
  [0,['feribot 00.25’te','Bir önceki gün 22.35’te','önceki gün 22.35']],
  [1,['27 Şubat 2025','9 Mart 2025','10 − 2 = 8']],
  [2,['1 dakika 38 saniyelik','5 dakika 13 saniye','45 + 38 + 50 = 133']],
  [5,['Atölye 10.30’da bitti','50 dakika','100 − 35 − 15 = 50']],
  [6,['her 25 dakikada bir','18 dakika','10.07’den 10.25’e']],
  [7,['tadilat 15 Eylül 2022','15 Şubat 2025','15 Eylül 2024']],
  [8,['uzun kolu 7’nin üzerinde','10.15','7 × 5 = 35']],
]);
test('seven distinct hard time exercises offer worked feedback on a narrow screen', async ({ page }) => {
  await page.route('https://**/*', r => r.abort());
  await page.setViewportSize({width:320,height:800});
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
  for (const [i,q] of model.questions.entries()) {
    const row = revised.get(i);
    expect(q.id).toBe('T2-G4-MATE-BÖLME-' + String(i+1).padStart(2,'0'));
    if (row) {
      expect(q.choices[q.correctAnswer]).toBe(row[1]);
      expect(new Set(q.choices).size).toBe(4);
      await expect(page.locator('#questionArea')).toContainText(row[0]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    }
    await page.locator(`[data-choice="${row?(q.correctAnswer+1)%4:q.correctAnswer}"]`).click();
    await page.locator('#nextQuestion').click();
  }
  const feedback = page.locator('.wrong-item');
  await expect(feedback).toHaveCount(revised.size);
  for (const [i,[,answer,evidence]] of [...revised.values()].entries()) {
    await expect(feedback.nth(i)).toContainText(answer);
    await expect(feedback.nth(i)).toContainText(evidence);
  }
});
