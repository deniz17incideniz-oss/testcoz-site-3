import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ["marks", "tam ortasındaki kısa çizgide", "350 mL", "300 + 50 = 350 mL"]],
    [2, ["cups", "Her birinde 250 mL", "1 L", "4 × 250 = 1.000 mL"]],
    [4, ["space", "Su düzeyi 600 mL", "300 mL", "900 − 600 = 300 mL"]],
  ]),
  orta: new Map([
    [0, ["compare", "B kabının etiketi 950 mL", "250 mL", "1.200 − 950 = 250 mL"]],
    [3, ["transfer", "aktarım sonrası 450 mL", "350 mL", "800 − 450 = 350 mL"]],
    [6, ["width", "okunan miktar 600 mL", "L’de, 200 mL", "600 − 400 = 200 mL"]],
  ]),
  zor: new Map([
    [3, ["overflow", "kapasitesi 1 L, içinde 350 mL", "600 mL", "1.250 − 650 = 600 mL"]],
    [7, ["packs", "750 mL ve 500 mL’liktir", "3 şişe: bir 750 mL ve iki 500 mL", "750 + 500 + 500 = 1.750 mL"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`liquid measurement ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-matematik-sivi-olcme-${level}-test-1`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-liquid-${image}.svg`);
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-liquid-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable liquid worksheet loads the three diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=matematik&konu=sivi-olcme&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-liquid-"]');
  await expect(diagrams).toHaveCount(3);
  await expect(diagrams.first()).toHaveAttribute('alt', /tam ortasındaki kısa çizgide/);
  await expect(diagrams.last()).toHaveAttribute('alt', /Su düzeyi 600 mL/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
