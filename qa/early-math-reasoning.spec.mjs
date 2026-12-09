import { test, expect } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

for (const [slug, stems, keys, reasons] of [
  ['1-sinif-matematik-toplama-ve-cikarma-zor-test-2',
    {0:'Bora bir kutuya',2:'Oyun başında',4:'Bir rafta 9 kitap',9:'10’a tamamlayarak'},
    {0:'15',2:'13',4:'5',9:'8’e 2 ekler, sonra 5 ekler.'},
    ['12 + 3 = 15','17 − 4 = 13','9 + 5 = 14','10 + 5 = 15']],
  ['2-sinif-matematik-islemlerden-cebirsel-dusunmeye-zor-test-2',
    {3:'Bir panoda 4 sıra',9:'Dört tabakta beşer'},
    {3:'7',9:'4'},
    ['20 − 13 = 7','5 × 4 = 20']],
]) {
  test(`${slug} displays revised questions and explanations on mobile`, async ({ page }) => {
    const model = tests.find((t) => t.slug === slug);
    await page.route('https://**/*', (route) => route.abort());
    await page.setViewportSize({width:320,height:780});
    await page.goto('/' + model.pageUrl);
    await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
    const area = page.locator('#questionArea');
    for (let i=0;i<model.questions.length;i++) {
      if (!stems[i]) { await page.locator('#skipQuestion').click(); continue; }
      const q = model.questions[i];
      expect(q.choices[q.correctAnswer]).toBe(keys[i]);
      await expect(area).toContainText(stems[i]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
      await page.locator(`[data-choice="${(q.correctAnswer+1)%q.choices.length}"]`).click();
      await page.locator('#nextQuestion').click();
    }
    for(const [i,stem] of Object.values(stems).entries()) {
      const row=page.locator('.wrong-item').filter({hasText:stem});
      await expect(row).toContainText(reasons[i]);
    }
  });
}
