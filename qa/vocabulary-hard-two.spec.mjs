import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const model = tests.find(t => t.slug === '4-sinif-turkce-soz-varligi-zor-test-2');
const revised = new Map([
  [0,['kırıcı ve incitici','Öfkelenince arkadaşına ağır sözler söyledi.','bir tartıyla ölçülemez']],
  [1,['fen bilimlerine ait bir terim','Mikroskopla soğan zarındaki hücreleri gördük.','canlının yapı birimleridir']],
  [2,['eş sesli olan','Kara mürekkeple çizilen çizgiler sayfada hemen belli oldu.','Yazılışları aynı, anlamları birbirinden farklıdır.']],
  [4,['hangi deyim anlatır','Ağzında bakla ıslanmamak','sır saklayamamak']],
  [6,['mecaz kullanmadan','Soğuk sonbahar rüzgârı yüzüme vurdu.','“Soğuk nefes” burada sonbahar rüzgârını anlatır.']],
  [7,['biriyle görüşmeye son vermek','Tartışmadan sonra eski arkadaşıyla görüşmeyi kesti.','iki kişinin görüşmesidir']],
  [9,['sözlük sırasına','Kitap','kedi, kıta, kitap, kutu']],
]);

test('hard vocabulary practice shows its contextual answers and reasoning at 320 pixels', async ({page}) => {
  await page.route('https://**/*', r => r.abort());
  await page.setViewportSize({width:320,height:800});
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
  for(const [i,q] of model.questions.entries()) {
    expect(q.id).toBe('T2-G4-TÜRK-SÖZVAR-' + String(i+1).padStart(2,'0'));
    const row = revised.get(i);
    if(row) {
      expect(q.choices[q.correctAnswer]).toBe(row[1]);
      expect(new Set(q.choices).size).toBe(4);
      await expect(page.locator('#questionArea')).toContainText(row[0],{ignoreCase:true});
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    }
    await page.locator(`[data-choice="${row?(q.correctAnswer+1)%4:q.correctAnswer}"]`).click();
    await page.locator('#nextQuestion').click();
  }

  const feedback = page.locator('.wrong-item');
  await expect(feedback).toHaveCount(revised.size);
  for(const [i,[,answer,evidence]] of [...revised.values()].entries()) {
    await expect(feedback.nth(i).locator('.val-correct')).toHaveText(answer);
    await expect(feedback.nth(i)).toContainText(evidence);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
});
