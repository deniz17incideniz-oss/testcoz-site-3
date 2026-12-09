import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const model = tests.find(t => t.slug === '4-sinif-turkce-okuma-anlama-zor-test-2');
const revised = new Map([
  [2,['Bu karşılaştırmayı','II - IV - I - III','bu kutulara gönderme yapar']],
  [3,['sıcak teklif','İçten ve destekleyici','içten ve destekleyici tavrı']],
  [4,['sıkışan kumaşı','Bir sorunda küçük bir ayrıntıyı fark etmek çözümü kolaylaştırabilir.','araya sıkışan kumaşa']],
  [6,['yolu uzatmak pahasına','Çamurdan uzak kalmak için daha uzun bir yoldan gitmeyi kabul etmesini','daha uzun yoldan gitmeyi kabul']],
  [7,['öğretmen masasına bırakacağım','Kitabın ıslanmasını ve Mina’yla karşılaşamamasını','bugün seni göremezsem']],
  [8,['Yeni duyuru','Cuma günü saat 14.00’te kütüphaneye en fazla iki kitapla gelmelidir.','yalnızca yeri değiştiriyor']],
]);
test('Hard reading passages are readable at 320px and six hard reading answers have evidence', async ({ page }) => {
  await page.route('https://**/*', r => r.abort());
  await page.setViewportSize({width:320,height:800});
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
  for (const [i,q] of model.questions.entries()) {
    const row = revised.get(i);
    expect(q.id).toBe('T2-G4-TÜRK-OKUMAA-' + String(i+1).padStart(2,'0'));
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
