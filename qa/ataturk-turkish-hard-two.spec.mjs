import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const model = tests.find(t => t.slug === '3-sinif-turkce-ataturk-ve-kahramanlarimiz-zor-test-2');
const revised = new Map([
  [0,['okuma köşesi','Öğrencilerin Atatürk’ün hayatını merak etmesi','“Sorularını duyunca”']],
  [1,['iki kitabı karşılaştırdık','İkinci kitaptan daha çok fotoğraf içerir.','ikinci kitabın özelliğidir']],
  [2,['hangi cümlesi hayal ürünüdür','Fotoğraf çerçevesi konuşup Selin’e hikâye anlattı.','Bir çerçeve konuşamaz']],
  [3,['Zaman şeridine','Meclisin açılması → Cumhuriyetin ilanı','1920, 1923’ten önce gelir']],
  [4,['pazartesi sabahı','Kitabı neden okudu?','niçin okuduğu söylenmez']],
  [5,['yaptıkları işin ortak yanı','İkisi de bir tarihi defterine kaydetmiştir.','bir tarihi not etmek']],
  [6,['dizeleri unutursam','Kaygı','unutma olasılığı']],
  [7,['metnin ana düşüncesi','Yardımlaşınca herkes ortak bir işe katkı verebilir.','birlikte sergiye katkıda bulunurlar']],
  [8,['duygusunu abartarak','Heyecandan kalbim göğsümden fırlayacaktı.','heyecanın büyüklüğünü']],
  [9,['en solda hangi yazı','Atatürk’ün Çocukluğu','Orta ve sağ yerler bellidir']],
]);

test('third-grade Atatürk Turkish practice shows theme-aligned reading and worked feedback at 320 pixels', async ({page}) => {
  await page.route('https://**/*', r => r.abort());
  await page.setViewportSize({width:320,height:800});
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
  for(const [i,q] of model.questions.entries()) {
    expect(q.id).toBe('T2-G3-TÜRK-ATATÜR-' + String(i+1).padStart(2,'0'));
    const row = revised.get(i);
    if(row) {
      expect(q.choices[q.correctAnswer]).toBe(row[1]);
      expect(new Set(q.choices).size).toBe(3);
      await expect(page.locator('#questionArea')).toContainText(row[0],{ignoreCase:true});
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
    }
    await page.locator(`[data-choice="${row?(q.correctAnswer+1)%3:q.correctAnswer}"]`).click();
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
