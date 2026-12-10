import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ["dial", "İbre 600 g", "600 g", "400 ile 800 arasındaki"]],
    [2, ["balance", "500 g ve 200 g", "700 g", "500 + 200 = 700 g"]],
    [4, ["unit", "M paketinde 950 g", "K", "950’den hem de 750’den"]],
  ]),
  orta: new Map([
    [0, ["bowl", "meyveyle birlikte 860 g", "600 g", "860 − 260 = 600 g"]],
    [3, ["same", "750 g ve boş bir yer", "500 g", "1.250 − 750 = 500 g"]],
    [6, ["stock", "öğleden sonra 2 kg 750 g", "2.850 g", "7.000 − 4.150 = 2.850 g"]],
  ]),
  zor: new Map([
    [3, ["truck", "A 380 kg", "A", "C de sığar ama daha hafiftir"]],
    [7, ["mix", "her birine 180 g", "3 torba, 80 g", "80 g artar"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`mass measurement ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-matematik-tartma-${level}-test-1`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-mass-${image}.svg`);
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-mass-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable mass worksheet loads the three diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=matematik&konu=tartma&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-mass-"]');
  await expect(diagrams).toHaveCount(3);
  await expect(diagrams.first()).toHaveAttribute('alt', /İbre 600 g/);
  await expect(diagrams.last()).toHaveAttribute('alt', /M paketinde 950 g/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
