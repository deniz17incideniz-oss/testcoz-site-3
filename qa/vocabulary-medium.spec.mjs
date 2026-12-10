import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const slug = '4-sinif-turkce-soz-varligi-orta-test-1';
const model = tests.find(t => t.slug === slug);
const expected = [
  ['sınıf kitaplığı', 'Tavsiye', 'yapılması uygun görülen bir şeyi'],
  ['hepimiz tedirgindik', 'Sabahki sunumda hepimiz rahattık.', 'kaygı veya huzursuzluk'],
  ['avludaki iki gül', 'Bu komik fotoğrafa istediğin kadar gül.', 'yani gülmeyi bildirir'],
  ["B’de “sıcak”", "İçten ve samimi bir davranışı", "selam ve davet"],
  ['hatırı sayılır miktarda', 'Oldukça çok', 'azımsanmayacak kadar çok'],
  ['gün sayıyordu', 'Yeni okulunun açılmasını sabırsızlıkla beklediğini', 'takvim hesabı yapmak değil'],
  ["cevap anahtarını", "B’deki doğru seçeneklerin listesi", "doğru seçenek harfleriyle"],
  ['bisiklet tamir etmiş', 'Akıl akıldan üstündür.', 'başkasının deneyiminden ve bilgisinden'],
  ['Çamura basınca iz kaldı', 'Masada bardağın yuvarlak izi vardı.', 'gözle görülen işaretlerdir'],
  ["Elif kıyıya indi", "Kara ile suyun birleştiği yer", "kara ile suyun buluştuğu kenarda"],
];
test('medium vocabulary exercises use context and worked explanations at 320 pixels', async ({ page }) => {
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
