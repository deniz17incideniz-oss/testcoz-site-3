import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const model = tests.find(t => t.slug === '4-sinif-matematik-kesirler-zor-test-2');
const revised = new Map([
  [0,['eş uzunluktaki kurdelenin','3/10’u kullanılan kurdeleden','payda büyüdükçe parçalar küçülür']],
  [1,['23/6 kartına','3 tam 5/6','23 − 18 = 5']],
  [2,['K’den L’ye doğru','3/4','oradan L’ye iki aralık']],
  [3,['19 eş kâğıt parçası','1 tam kaplama ve 1 parça','19 − 12 = 7']],
  [4,['3 tam 2/5 metredir','7/5','5/5 + 2/5 = 7/5']],
  [5,['1 tamdan büyük','12/7','1 tam 7/7']],
  [6,['12 eş bölmeli bir pano','4/12','payda değişmez']],
  [7,['en küçük bileşik kesir','2/9','10/9 − 8/9 = 2/9']],
  [8,['yeşilden 2 boncuk daha','Yeşil kutudan 2 fazla.','18 ÷ 3 = 6']],
  [9,['üç turda kazandığı parçalar','1 parça','12 − 11 = 1']],
]);
test('all hard fraction exercises offer worked feedback on a narrow screen', async ({ page }) => {
  await page.route('https://**/*', r => r.abort());
  await page.setViewportSize({width:320,height:800});
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
  for (const [i,q] of model.questions.entries()) {
    const row = revised.get(i);
    expect(q.id).toBe('T2-G4-MATE-ÇIKARM-' + String(i+1).padStart(2,'0'));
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
