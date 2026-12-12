import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const model = tests.find(t => t.slug === '4-sinif-matematik-zaman-olcme-zor-test-2');
const revised = new Map([
  [0,['kapısına 17.42’de','Y, 6 dakika','17.50’de varılır']],
  [1,['27 Şubat 2025','9 Mart 2025','10 − 2 = 8']],
  [2,['yalnız ilk 50 saniyesi','4 dakika 30 saniye','40 + 50 = 90 saniye']],
  [3,['Üç istasyonun ayrı birimlerle','35 saniye','125 ve en küçük 90']],
  [4,['28 Kasım’da','7 gün','3 + 4 = 7 gün']],
  [5,['A ve B atölyelerinde','80 dakika','35 + 45 = 80 dakika']],
  [6,['her 18 dakikada bir','17 dakika','08.42 ile 08.59 arasında']],
  [7,['12 Ekim 2024’te','12 Mayıs 2026','19 ayı 12 ay ve 7 ay olarak ayır']],
  [8,['her tam saatte 2 dakika','11.04','3 × 2 = 6 dakika']],
  [9,['ilk 1 saat ücretsizdir','70','başlayan 2 saat']],
]);
test('all hard time exercises offer worked feedback on a narrow screen', async ({ page }) => {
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
