import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const slug = '4-sinif-turkce-soz-varligi-kolay-test-1';
const model = tests.find(t => t.slug === slug);
const expected = [
  ['hikâyeyi dün okudum', 'Öykü', 'Hikâye ve öykü eş anlamlıdır'],
  ['yarış pazar sabahı', 'Bitmek', 'ilk anını, bitmek ise sonunu'],
  ['bu yaz köyde', 'Yılın sıcak mevsimi', 'bir mevsimin adıdır'],
  ['fırından taze ekmek', 'Yeni pişmiş', 'henüz bayatlamamış'],
  ['kitabın kapağı yırtıldı', 'Defter yerine getirdiğim romanın kapağı maviydi.', 'kitabın dış bölümüdür'],
  ['geometri terimidir', 'Yalnız ikinci cümlede', 'geometrik bir şeklin kenarlarından'],
  ['ağzı kulaklarına vardı', 'Çok sevinmiştir.', 'çok sevinmek anlamına gelir'],
  ['sözlükte “muz”dan önce', 'Limon', 'l, m’den önce gelir'],
  ['yağmur kesilince', 'Durmak', 'artık yağmaz'],
  ['dallarına kuşların konduğu', 'Geniş yapraklı bir ağaç', 'çınarın bir ağaç olduğunu'],
];
test('easy vocabulary exercises use context and worked explanations at 320 pixels', async ({ page }) => {
  await page.route('https://**/*', r => r.abort());
  await page.setViewportSize({width:320,height:800});
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
  for (const [i,q] of model.questions.entries()) {
    expect(q.id).toBe(`${slug}-soru-${i+1}`);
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
