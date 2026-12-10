import { expect, test } from '@playwright/test';
import assert from 'node:assert/strict';
import { tests } from '../scripts/load-bank.mjs';

const slug = '4-sinif-turkce-soz-varligi-zor-test-1';
const model = tests.find(t => t.slug === slug);
const expected = [
  ["Elif kapağı açtı", "Kapalı olanı kaldırmak; bir konuyu konuşmaya başlamak", "neyin açıldığı"],
  ['Arızanın kaynağını', 'Arızanın nedenini', 'arızanın neden oluştuğunu'],
  ['fiziksel bir genişliği', 'Ekip, geniş salona yan yana üç masa yerleştirdi.', 'ölçülebilen bir boyuttur'],
  ['çehre', 'Güneşte kaldığı için yüzü kızarmıştı.', 'Çizgileri sayan “yüz” sayıdır'],
  ['Türkçe dersine', 'Öğretmen, “gözlük” sözcüğünün kökünü sordu.', '“göz”dür'],
  ['üçüncü sıradadır', 'böğürtlen', 'bozkır, böcek, böğürtlen, börülce'],
  ["patika”nın burada dar", "Yürüyenlerin patikada peş peşe ilerlemesi", "yolun genişliğiyle ilgili"],
  ['sorumluluğu üstlenmesini', 'Elini taşın altına koymak', 'zor bir işin sorumluluğunu almak'],
  ['hangi atasözü', 'Damlaya damlaya göl olur.', 'küçük miktarların zamanla birikerek büyümesini'],
  ['ikinci cümledekiyle aynı', 'Yönergeler açık olunca herkes görevi anladı.', 'Ece’nin dili ve yönergeler kolayca anlaşılır'],
];
test('Turkish alphabet determines the ordering answer', () => {
  const collation = new Intl.Collator('tr');
  const alphabetical = model.questions[5];
  assert.equal([...alphabetical.choices].sort(collation.compare)[2], alphabetical.choices[alphabetical.correctAnswer]);
});

test('hard vocabulary exercises use context and worked explanations at 320 pixels', async ({ page }) => {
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
