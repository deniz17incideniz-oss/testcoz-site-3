import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const slug = '4-sinif-turkce-cumle-bilgisi-orta-test-1';
const model = tests.find(t => t.slug === slug);
const expected = [
  ['köpek, kapının önünde','bekledi','sözcüğü yüklemdir'],
  ['kardeşimle izledik','Dün akşam kardeşimle yeni oyunu izledik.','sona gelince cümle kurallı olur'],
  ["iki olayın zaman sırasını", "Ders başlamadan önce", "“Ne zaman?”"],
  ['Fırtına çıkınca','Yol buz tuttuğu için servis geç geldi.','servisin geç gelmesinin nedenidir'],
  ['çiçeklerin kurumaması','Amacıdır.','neyi sağlamak istediğini'],
  ["kapısına yakınlığı bakımından", "A sırası, okul kapısına B sırasından daha yakındır.", "2, B ile kapı arasında 8 adım"],
  ["kişi, yer ve zaman", "Mina bugün okul bahçesinde ip atlamadı.", "“atladı” yerine “atlamadı”"],
  ['kişisel beğeniye','Sergide altı resim vardır.','Resimler sayılıp'],
  ['Kedimiz sabah','Kedimiz neden uyudu?','neden uyuduğuna dair bir bilgi yoktur'],
  ['hava güzel olursa','Hava güzel olursa parkta uçurtma uçuracağız.','havanın güzel olması koşuluna'],
];
test('medium sentence exercises give examples and worked explanations at 320 pixels', async ({ page }) => {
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
