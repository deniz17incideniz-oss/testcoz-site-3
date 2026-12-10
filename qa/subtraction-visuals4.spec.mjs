import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ["bars", "İki karşılaştırma çubuğu aynı yerden başlıyor", "160", "180 − 20 = 160"]],
    [2, ["jumps", "Sayı doğrusu 640’tan sola doğru iki sıçrama gösteriyor", "510", "540 − 30 = 510"]],
    [4, ["shelf", "Oyun dolabında başlangıçta 420 kutu var", "270", "320 − 50 = 270"]],
  ]),
  orta: new Map([
    [0, ["zero", "Basamak tablosunda Binler, Yüzler, Onlar, Birler sırasıyla üst satırda 2, 0, 0, 4 ve alt satırda boş, 5, 8, 6 yazılı", "9", "10 − 1 = 9"]],
    [3, ["change", "Ödeme fişinde fiyat 385 TL ve verilen para 500 TL", "115 TL", "15 + 100 = 115"]],
    [6, ["difference", "Başlangıç kartında 725 − 398, yeni kartta 727 − 400 yazıyor", "Fark aynı kalır.", "727 − 400 = 327"]],
  ]),
  zor: new Map([
    [5, ["visitors", "Ziyaretçi tablosunda A sergisi cumartesi 1", "B sergisini 70 kişi", "2.295 − 2.225 = 70"]],
    [8, ["mistake", "Sütunlarda 4", "Onlara verdiği 1 yüzlüğü yüzlerden düşmeyi", "12 − 8 = 4"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`subtraction ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-matematik-cikarma-${level}-test-1`);
    await page.route('https://**/*', r => r.abort());
    await page.setViewportSize({width:320,height:800});
    await page.goto('/' + model.pageUrl);
    await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
    for (const [i,q] of model.questions.entries()) {
      const row = rows.get(i);
      if (row) {
        const [image, alt, key] = row;
        const pic = page.locator('#questionArea img.question-image');
        expect(q.choices[q.correctAnswer]).toBe(key);
        await expect(pic).toBeVisible();
        await expect(pic).toHaveAttribute('src', `images/tests/g4-subtraction-${image}.svg`);
        expect(q.imageAlt).toContain(alt);
        await expect(pic).toHaveAttribute('alt', q.imageAlt);
        await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
        const box = await pic.boundingBox();
        expect(box.width).toBeGreaterThan(230);
        expect(box.x + box.width).toBeLessThanOrEqual(321);
        if (process.env.TESTCOZ_REVIEW_SHOTS) {
          await pic.evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}));
          await pic.screenshot({path:`${process.env.TESTCOZ_REVIEW_SHOTS}/${image}.png`});
        }
      }
      await page.locator(`[data-choice="${row ? (q.correctAnswer+1)%4 : q.correctAnswer}"]`).click();
      await page.locator('#nextQuestion').click();
    }
    const feedback = page.locator('.wrong-item');
    await expect(feedback).toHaveCount(rows.size);
    for (const [i,[image,,key,evidence]] of [...rows.values()].entries()) {
      await expect(feedback.nth(i).locator('.val-correct')).toHaveText(key);
      await expect(feedback.nth(i)).toContainText(evidence,{ignoreCase:true});
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-subtraction-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable subtraction worksheet loads the three diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=matematik&konu=cikarma&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-subtraction-"]');
  await expect(diagrams).toHaveCount(3);
  await expect(diagrams.first()).toHaveAttribute('alt', /A 680, B 520/);
  await expect(diagrams.last()).toHaveAttribute('alt', /420 kutu/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
