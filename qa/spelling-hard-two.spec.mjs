import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const slug = '4-sinif-turkce-yazim-kurallari-zor-test-2';
const model = tests.find(t => t.slug === slug);
const expected = [
  ['sergi salonu', 'Sergi salonunda iki resim vardı. Seda da sergiyi gezdi.', 'yer bildiren ek bitişiktir'],
  ['haritayı taşıdık', 'sınıftaki / duydum ki', 'iki yargıyı bağlar'],
  ['Kalemlerini topladınmı', 'Kalemlerini topladın mı? Defterini de çantana koydun mu?', 'önceki sözcükten ayrı yazılır'],
  ['olağan toplanma ayı', 'Tören 29 Ekim günü. Kulüp her mayıs ayında toplanır.', 'belirli bir tarih değildir'],
  ['Büyük harfler', 'Dayım Bursa’dan bize Türkçe bir kitap gönderdi.', 'Şehir ve dil adları büyük harfle başlar'],
  ['pastel boya', 'birkaç ve hiçbir', 'tek sözcük olarak bitişik yazılır'],
  ['herşey yolundaydı', 'her şey / birazdan', 'ek aldığında da “birazdan”'],
  ['Defteri getirecek misiniz?', 'Soru eki önceki sözcükten ayrı, kişi eki soru ekine bitişik yazılır.', 'kişi eki mi’ye bitişir'],
  ['takım sayısının yazıyla', 'Takım 24 puanla on iki takım arasında birinci oldu.', '“on iki”'],
  ['O sabah bende evdeydim.', 'İlk de “ben de” sözüne katılma anlamı katar; ikincisi “evde” sözcüğünde yer bildirir.', 'nerede olduğumu bildirir'],
];

test('hard spelling exercises distinguish written forms and explain the rules at 320 pixels', async ({ page }) => {
  await page.route('https://**/*', r => r.abort());
  await page.setViewportSize({width:320,height:800});
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
  for (const [i,q] of model.questions.entries()) {
    expect(q.id).toBe('T2-G4-TÜRK-YAZIMK-' + String(i+1).padStart(2,'0'));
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
