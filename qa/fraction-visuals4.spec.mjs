import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ['read-strip', 'sekiz eş parça', '3/8', '8 paydaya yazılır']],
    [1, ['beads', 'üç boncuk var', '6 boncuk', '2 × 3 = 6']],
    [3, ['equal-parts', 'dört farklı bölüm', 'A', 'bunlar eş değil']],
    [5, ['unit-line', 'üçüncü işarette', '3/5', 'çizgileri değil aralıkları']],
  ]),
  orta: new Map([
    [0, ['compare-strips', 'aynı uzunlukta', 'A’nın taralı kısmı daha uzundur.', '3/4, 3/6’dan büyük']],
    [2, ['find-whole', '12 pul', '20 pul', '12 ÷ 3 = 4']],
    [5, ['mixed-strips', 'soldan üç bölümü', '1 tam 3/5', 'Alt şeritte 5 eş parça']],
  ]),
  zor: new Map([
    [2, ['beyond-two', '2’den sonraki üçüncü işaret', '13/5', '10 aralık']],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`fractions ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-matematik-kesirler-${level}-test-1`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-fraction-${image}.svg`);
        await expect(pic).toHaveAttribute('alt',new RegExp(alt));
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-fraction-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable fractions worksheet loads the four diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=matematik&konu=kesirler&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img');
  await expect(diagrams).toHaveCount(4);
  await expect(diagrams.first()).toHaveAttribute('alt', /sekiz eş parça/);
  await expect(diagrams.last()).toHaveAttribute('alt', /üçüncü işarette/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
