import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ['square-grid', 'üç sıra', '14 birim', '4 + 3 + 4 + 3 = 14']],
    [2, ['triangle', 'iki eğik kenarı', '16 cm', '5 + 5 + 6 = 16']],
    [3, ['two-frames-rope', 'K adlı kare çerçevenin', 'D, 2 cm', '22 − 20 = 2']],
    [4, ['compare', 'dört birim kare', 'A’nın çevresi 2 birim daha uzundur.', '16 − 14 = 2']],
    [6, ['missing-opposite-labels', 'üst kenarında 9 cm', '13', '9 + 4 = 13']],
    [8, ['short-long-rods', 'kısa çubuk 1 cm', '14', '8 + 6 = 14']],
  ]),
  orta: new Map([
    [0, ['missing-turns', 'kenar etiketsiz', '28 m', '8 + 3 + 3 + 3 + 5 + 6 = 28']],
    [2, ['two-sides-gate', '2 m’lik kesikli giriş', '4', '12 ÷ 3 = 4']],
    [3, ['plus', 'ortak kenarlar ince', '24 cm', '4 × 3 × 2 = 24']],
    [5, ['missing-side', 'çevre 34 cm yazıyor', '6 cm', '12 ÷ 2 = 6']],
    [6, ['two-tiles-shared-edge', '2 birim uzunluğundaki dikey kenar', '14', '18 − 2 − 2 = 14']],
    [8, ['inward-notch-outline', '8, 3, 3, 2, 2, 2, 3, 3', '26', '2 + 3 + 3 = 26']],
  ]),
  zor: new Map([
    [0, ['route-split-long-edge', '9 m, 9 m ve 3 m', '60', '2 × (21 + 9) = 60']],
    [3, ['offset-shared-border', 'kesikli ortak çizgi 4 cm', '8', '2 × 4 = 8']],
    [4, ['gate', '3 m genişliğinde', '74 m', '2 × 37 = 74']],
    [7, ['two-route-loops', 'B rotası 12 m’ye 11 m', '8', '2 × 4 = 8']],
    [8, ['corner-cut', 'küçük kare işaretli', 'Değişmez.', 'çevre yine 40 cm']],
  ]),
  'zor-test-2': new Map([
    [1, ['expand-all-square-sides-zor-test-2', 'çevre 96 cm', '108', '4 × 27 = 108']],
    [3, ['two-openings-square-zor-test-2', 'sağ kenarda 5 m', '131', '140 − 9 = 131']],
    [5, ['double-triangle-wrap-zor-test-2', 'alt kenarı 19 cm', '104', '2 × 52 = 104']],
    [9, ['three-stacked-plates-zor-test-2', 'iki yatay ortak kenar', '56', '96 − 2 × (10 + 10) = 56']],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`perimeter measurement ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-matematik-cevre-olcme-${level === 'zor-test-2' ? level : level + '-test-1'}`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-perimeter-${image}.svg`);
        await expect(pic).toHaveAttribute('alt',new RegExp(alt,'i'));
        await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
        if (image === 'two-sides-gate') {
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-perimeter-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('printable perimeter worksheets display the diagrams and their alternatives', async ({page}) => {
  for (const [level, rows] of Object.entries(revisions)) {
    await page.goto('/calisma-kagidi.html?sinif=4&ders=matematik&konu=cevre-olcme&zorluk='+(level === 'zor-test-2' ? 'zor&test=2' : level+'&test=1'));
    await expect(page.locator('#printButton')).toBeEnabled();
    const diagrams = page.locator('#questions img[src*="g4-perimeter-"]');
    await expect(diagrams).toHaveCount(rows.size);
    for (const [i,[image,alt]] of [...rows.values()].entries()) {
      const diagram = diagrams.nth(i);
      expect(new URL(await diagram.getAttribute('src'), page.url()).pathname).toBe('/images/tests/g4-perimeter-'+image+'.svg');
      await expect(diagram).toHaveAttribute('alt',new RegExp(alt,'i'));
      await diagram.scrollIntoViewIfNeeded();
      await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  }
});
