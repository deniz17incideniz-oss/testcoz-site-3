import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const slug = '4-sinif-turkce-cumle-bilgisi-kolay-test-1';
const model = tests.find(t => t.slug === slug);
const expected = [
  ['tamamlanmış bir cümledir','Rafın üstündeki mavi kutu yere düştü.','kutuya ne olduğunu bildirir'],
  ['her sabah köpeğini','gezdirir','yaptığı iş köpeğini gezdirmektir'],
  ['arka bahçesinde voleybol','Okulun arka bahçesinde','oyunun oynandığı yeri bildirir'],
  ['ablasına bir bardak su','Bora','suyun getirildiği kişidir'],
  ['bir bilgi istemektedir','Yeni kitabını ne zaman okuyacaksın?','bir zaman bilgisi isteniyor'],
  ['bir işin yapılmadığı','Seda bugün resim yapmadı.','resim yapma işinin gerçekleşmediğini'],
  ['arkadaşlarımla / dün','Dün arkadaşlarımla parkta oynadık.','bu sözcük cümlenin sonundadır'],
  ['Gözlüğünü bulamayınca','Gözlüğünü bulamaması','bir neden bildirir'],
  ['iki meyveyi büyüklüklerine','Bu elma, tabaktaki armuttan daha büyüktür.','elmanın büyüklüğü armudunkiyle karşılaştırılıyor'],
  ['Kalemimi kutuma koydum','Ece kalemimi kutuma koydu.','bu kez işi Ece yapar'],
];
test('easy sentence exercises give examples and worked explanations at 320 pixels', async ({ page }) => {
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
