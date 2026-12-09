import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const model = tests.find(t => t.slug === '3-sinif-turkce-dogayi-taniyoruz-zor-test-2');
const revised = new Map([
  [1,['Yağmur dindi','Ünlem ve nokta','“Yaşasın!” sevinç bildiren']],
  [3,['kesme işareti yanlış','Pikniğe Deniz’ler de geldi.','çoğul eki -ler kesmeyle ayrılmaz']],
  [4,['“kelebek” sözcüğü','kele- / bek','ke-le-bek']],
  [7,['De/da','Biz de bahçedeki kuşları saydık.','“bahçede” yer bildirir']],
  [8,['belirli bir gözlem tarihi','Kuş gözlemi 12 Nisan günü yapılacak. Bahçe her mayıs ayında açılır.','“Her mayıs” belirli bir tarih olmadığından']],
]);

test('third-grade nature Turkish practice shows the corrected punctuation and spelling at 320 pixels', async ({page}) => {
  await page.route('https://**/*', r => r.abort());
  await page.setViewportSize({width:320,height:800});
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
  for(const [i,q] of model.questions.entries()) {
    expect(q.id).toBe('T2-G3-TÜRK-DOĞAYI-' + String(i+1).padStart(2,'0'));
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
