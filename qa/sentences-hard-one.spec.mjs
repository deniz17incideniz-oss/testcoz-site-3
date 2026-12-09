import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const slug = '4-sinif-turkce-cumle-bilgisi-zor-test-1';
const model = tests.find(t => t.slug === slug);
const expected = [
  ['Fotoğrafı çerçevelemek','Daha çok tohum ekebilmek için bahçedeki taşları topladık.','daha çok tohum ekmek ise amaçtır'],
  ['Bazı öğrencilerin geziye','Sınıftaki öğrencilerin bir bölümü geziye katıldı, bir bölümü katılmadı.','iki grubunu açıkça ayırır'],
  ['Zeynep notaları okudu','okudu ve çaldı','iki işi ayrı ayrı bildirir'],
  ['Sadece II. ve III. cümle','Fidanlık bugün kapalı olduğu için yarın tekrar uğrayacağız.','yeniden gitme kararının nedenidir'],
  ['başvuru formunu','Formu en geç cuma günü gönderirsen yarışmaya katılma hakkın olur.','formun belirtilen tarihe dek'],
  ['yalnızca matematik defterini','Dün matematik defterini eve yalnızca Nisa götürdü.','işi yapan başka kimse olmadığı'],
  ['Elif onu panoya astı','Elif, Enes’in çizimini panoya astı.','çizime gönderme yapar'],
  ['Merdiveni dikkatlice çıktı','Can, öğle arasında merdiveni dikkatlice çıktı.','bunu ne zaman yaptığını'],
  ['Bu çorba fazla tuzlu','Bora tadı değerlendiriyor, görevli kullanılan miktarı bildiriyor.','ölçülebilen bir miktardır'],
  ['Dün kütüphanede Selin’e','Dün kütüphanede kitabı kime verdim?','yüklem “verdim” sonda durur'],
];
test('hard sentence exercises offer reasoning and worked explanations at 320 pixels', async ({ page }) => {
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
