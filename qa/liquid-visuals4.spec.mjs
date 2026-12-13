import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ["marks", "tam ortasındaki kısa çizgide", "350 mL", "300 + 50 = 350 mL"]],
    [2, ["cups", "Her birinde 250 mL", "1 L", "4 × 250 = 1.000 mL"]],
    [3, ["capacity-not-content", "kapasitesi 1 L 200 mL", "1.200 mL", "700 mL ise şu an"]],
    [4, ["space", "Su düzeyi 600 mL", "300 mL", "900 − 600 = 300 mL"]],
    [6, ["count-back-on-jug", "üçüncü çizgi olan L", "700 mL", "900 − 2 × 100 = 700 mL"]],
    [8, ["choose-marked-cup", "150, 250, 350 mL", "B", "350 mL çizgisi var"]],
  ]),
  orta: new Map([
    [0, ["compare", "B kabının etiketi 950 mL", "250 mL", "1.200 − 950 = 250 mL"]],
    [2, ["pour-to-target-fraction", "tabandan üç eş aralık yukarıdaki çizgi", "6", "1.500 ÷ 250 = 6"]],
    [3, ["transfer", "aktarım sonrası 450 mL", "350 mL", "800 − 450 = 350 mL"]],
    [4, ["pour-acceptable-range", "Başlangıç miktarı 430 mL", "B", "alt sınır kabul edilir"]],
    [6, ["width", "okunan miktar 600 mL", "L’de, 200 mL", "600 − 400 = 200 mL"]],
    [7, ["two-watering-schedules", "A ekibi 650 mL ve 700 mL", "A, 50 mL", "1.400 − 1.350 = 50 mL"]],
  ]),
  zor: new Map([
    [3, ["overflow", "kapasitesi 1 L, içinde 350 mL", "600 mL", "1.250 − 650 = 600 mL"]],
    [4, ["scoop-size-and-count", "215 mL’lik ölçü kabı 4 kez", "A, 110 mL", "860 − 750 = 110 mL"]],
    [6, ["same-volume-different-fractions", "dörtte üçü dolu", "İki kaptaki su miktarı eşittir.", "600 mL var"]],
    [7, ["packs", "750 mL ve 500 mL’liktir", "3 şişe: bir 750 mL ve iki 500 mL", "750 + 500 + 500 = 1.750 mL"]],
    [8, ["two-initial-readings", "başlangıç 1.420 mL", "Yalnız ikinci ölçüm", "1.470 − 260 + 420 = 1.630 mL"]],
  ]),
  'zor-test-2': new Map([
    [0, ["timed-pours-zor-test-2", "09.40", "350 mL", "beş dolum yapılır"]],
    [2, ["usable-fill-line-zor-test-2", "Güvenli üst çizgi 2 L 500 mL", "1.050 mL", "2.500 − 1.450 = 1.050 mL"]],
    [4, ["same-jugs-part-fractions-zor-test-2", "alttaki üçü suyla dolu", "1.750 mL", "750 + 1.000 = 1.750 mL"]],
    [6, ["equal-time-taps-zor-test-2", "2 dakikada 280 mL", "B, 20 mL", "140 − 120 = 20 mL"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`liquid measurement ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-matematik-sivi-olcme-${level === 'zor-test-2' ? level : level + '-test-1'}`);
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
        if (['pour-to-target-fraction','usable-fill-line-zor-test-2'].includes(image)) {
          const audit = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
          expect(audit.violations).toEqual([]);
        }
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

for (const level of Object.keys(revisions)) {
  test(`the printable ${level} liquid worksheet loads every diagram and its text alternative`, async ({page}) => {
    await page.goto('/calisma-kagidi.html?sinif=4&ders=matematik&konu=sivi-olcme&zorluk=' + (level === 'zor-test-2' ? 'zor&test=2' : level + '&test=1'));
    await expect(page.locator('#printButton')).toBeEnabled();
    const diagrams = page.locator('#questions img[src*="g4-liquid-"]');
    const rows = [...revisions[level].values()];
    await expect(diagrams).toHaveCount(rows.length);
    for (const [i,[image,alt]] of rows.entries()) {
      const diagram = diagrams.nth(i);
      await expect(diagram).toHaveAttribute('src', new URL('/images/tests/g4-liquid-' + image + '.svg',page.url()).href);
      await expect(diagram).toHaveAttribute('alt',new RegExp(alt,'i'));
      await diagram.scrollIntoViewIfNeeded();
      await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  });
}

test('hard-test example shows the timeline and its separate worked solution', async ({page}) => {
  await page.goto('/tests/4-sinif-matematik-sivi-olcme-zor-test-2.html');
  const sample = page.locator('details.sample-question');
  await sample.locator(':scope > summary').click();
  const diagram = sample.locator('img');
  await expect(diagram).toBeVisible();
  await expect(diagram).toHaveAttribute('alt', /09.40/);
  await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  await sample.getByText('Çözümü gör', {exact:true}).click();
  await expect(sample.getByText(/Dört zaman aralığı vardır ama beş dolum yapılır/)).toBeVisible();
});
