import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ['equal-edges', 'üçü de 4 cm', 'Küp', 'Altı eş kare yüzlü']],
    [3, ['triangular-end', 'mavi bir üçgendir', 'Üçgen prizma', 'İki üçgen yüz']],
  ]),
  orta: new Map([
    [1, ['prism-net', 'üç dikdörtgen', 'Üçgen prizma', 'Bu beş yüz']],
    [8, ['square-ends', '7 cm', 'Kare prizma', '3 cm’ye 7 cm']],
  ]),
  zor: new Map([
    [1, ['joined-cubes', 'tamamen yapışıktır', '10', '12 − 2 = 10']],
    [6, ['wire-prism', 'gizli olanı kesikli', '45 cm', '24 + 21 = 45']],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`geometry ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-matematik-geometrik-cisimler-${level}-test-1`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-solid-${image}.svg`);
        await expect(pic).toHaveAttribute('alt',new RegExp(alt));
        await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
        const box = await pic.boundingBox();
        expect(box.width).toBeGreaterThan(230);
        expect(box.x + box.width).toBeLessThanOrEqual(321);
        if (process.env.TESTCOZ_REVIEW_SHOTS) {
          await pic.evaluate(el => el.scrollIntoView({block:'center'}));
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-solid-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable geometry worksheet loads both diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=matematik&konu=geometrik-cisimler&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img');
  await expect(diagrams).toHaveCount(2);
  await expect(diagrams.first()).toHaveAttribute('alt', /üçü de 4 cm/);
  await expect(diagrams.last()).toHaveAttribute('alt', /mavi bir üçgendir/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
