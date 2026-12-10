import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ["place", "Basamak tablosunda on binler 4", "7.000", "7 × 1.000 = 7.000"]],
    [1, ["compose", "Sayı panosunda 4 on binlik", "43.062", "40.000 + 3.000 + 60 + 2 = 43.062"]],
    [3, ["compare", "Sergi sayaçlarında A 35.294", "B sergisi", "B’nin 4’ü A’nın 2’sinden büyük"]],
    [4, ["hundred", "Sayı doğrusunda 2.300 ile 2.400 uçlarda", "2.400", "üst yüzlük seçilir"]],
    [6, ["pattern", "Pano 1: 12.000", "12.500", "12.250 + 250 = 12.500"]],
    [8, ["cards", "Kartlarda 0", "20.147", "ilk kart en az 2 olmalı"]],
  ]),
  orta: new Map([
    [3, ["thousand", "A: 158.000", "158.000", "uzaklığı 476, üst binliğe uzaklığı 524"]],
  ]),
  zor: new Map([
    [9, ["counter", "Oklar sırasıyla +1 ve +100", "7.900", "7.000 + 900 = 7.900"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`natural ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-matematik-dogal-sayilar-${level}-test-1`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-natural-${image}.svg`);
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-natural-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable natural worksheet loads the six diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=matematik&konu=dogal-sayilar&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-natural-"]');
  await expect(diagrams).toHaveCount(6);
  await expect(diagrams.first()).toHaveAttribute('alt', /Soldaki 7 çerçeveli/);
  await expect(diagrams.last()).toHaveAttribute('alt', /beş boş kutu/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
