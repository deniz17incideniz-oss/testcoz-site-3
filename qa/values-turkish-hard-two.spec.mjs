import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const model = tests.find(t => t.slug === '3-sinif-turkce-degerlerimizle-yasiyoruz-zor-test-2');
const revised = new Map([
  [0,['karşıt anlamlısı','Cimri','paylaşmaya isteklidir']],
  [1,['başka bir anlamda','Köyün yakınındaki çay taşınca köprü kapandı.','küçük bir akarsuyun adıdır']],
  [2,['içini ısıtan','Sözler arkadaşını duygulandırıp ona iyi gelmiştir.','mecaz anlamda']],
  [3,['sözlük sırasına','Paylaşma → Sabır → Saygı','üçüncü harf olan b']],
  [4,['büyük yararı','Fayda','Yarar ve fayda eş anlamlıdır']],
  [5,['kusura bakma','Yaptığı hata için özür dilemek','hatası için özür diler']],
  [6,['en güçlü ipucu','Arkadaşının fikrini dinleyip anladığını göstermesi','arkadaşına söz hakkı tanıdığını']],
  [7,['armağan','Hediye','“Armağan” ve “hediye” eş anlamlıdır']],
  [8,['“kitaplar” sözcüğündeki','Birden fazla kitap bırakıldığını','tam sayıyı, sahibini ya da zamanı belirtmez']],
  [9,['dürüst davrandığını','Sahibini bulup kalemi geri vermesi','kalemin sahibini arayıp geri vermiştir']],
]);

test('third-grade values Turkish practice shows contextual vocabulary and worked feedback at 320 pixels', async ({page}) => {
  await page.route('https://**/*', r => r.abort());
  await page.setViewportSize({width:320,height:800});
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
  for(const [i,q] of model.questions.entries()) {
    expect(q.id).toBe('T2-G3-TÜRK-DEĞERL-' + String(i+1).padStart(2,'0'));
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
