import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const model = tests.find(t => t.slug === '4-sinif-turkce-cumle-bilgisi-zor-test-2');
const revised = new Map([
  [2,['yağmurda ıslanmasın','Çizimlerin yağmurdan korunması','neyin amaçlandığını']],
  [3,['benzetme','Dün akşam okuduğum kitap çok sürükleyiciydi.','kitap başka bir şeye benzetilmemiştir']],
  [4,['masada çalışacak yer','Kitapların rafa yerleştirilmesine','bir koşul bildirir']],
  [6,['salondaki kutuları','Nereye taşıdı?','nereye taşındığı söylenmez']],
  [7,['Yüklemi sona getirmeden','Tamamladı Melis, sergiye götürmek için yaptığı resmi.','sergiye götürme amacı değişmemiştir']],
  [8,['karşılaşılan engel','Sergiye yetişmek istedim ama otobüsü kaçırdım.','önündeki engeli']],
  [9,['yapılan işi değiştirmez','Dışarıdan gürültü geldiği için pencereyi kapattım.','üşümek yerine farklı bir neden']],
]);
test('hard sentence practice has unambiguous answers and explanations at 320 pixels', async ({ page }) => {
  await page.route('https://**/*', r => r.abort());
  await page.setViewportSize({width:320,height:800});
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
  for (const [i,q] of model.questions.entries()) {
    const row = revised.get(i);
    expect(q.id).toBe('T2-G4-TÜRK-CÜMLEB-' + String(i+1).padStart(2,'0'));
    if (row) {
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
  for (const [i,[,answer,evidence]] of [...revised.values()].entries()) {
    await expect(feedback.nth(i).locator('.val-correct')).toHaveText(answer);
    await expect(feedback.nth(i)).toContainText(evidence);
  }
});
