import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ["array", "Her sırada eşit aralıklarla 6", "4 × 6 = 24", "6 + 6 + 6 + 6"]],
    [2, ["jumps", "dört eş sıçrama", "4 × 7 = 28", "Başlangıç noktası bir sıçrama değildir"]],
    [4, ["groups", "dışında 4 kalem", "40", "36 + 4 = 40"]],
  ]),
  orta: new Map([
    [0, ["split", "sağ bölümde 4 sütun", "6 × 20 + 6 × 4 = 144", "120 + 24 = 144"]],
    [3, ["chairs", "sağ bölümde 5 koltuk", "91", "56 + 35 = 91"]],
    [6, ["compare", "B planında günlük 16 kutu", "B’de, 4 kutu", "112 − 108 = 4"]],
  ]),
  zor: new Map([
    [3, ["partial", "sol alt boş, sağ alt 12", "60 ve 312", "200 + 40 + 60 + 12 = 312"]],
    [7, ["nested", "B paletinde her sırada 6 kutu", "B’de, 60 kalem", "540 − 480 = 60"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`multiplication ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-matematik-carpma-${level}-test-1`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-multiplication-${image}.svg`);
        await expect(pic).toHaveAttribute('alt',new RegExp(alt,'i'));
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-multiplication-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable multiplication worksheet loads the three diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=matematik&konu=carpma&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-multiplication-"]');
  await expect(diagrams).toHaveCount(3);
  await expect(diagrams.first()).toHaveAttribute('alt', /Her sırada eşit aralıklarla 6/);
  await expect(diagrams.last()).toHaveAttribute('alt', /dışında 4 kalem/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
