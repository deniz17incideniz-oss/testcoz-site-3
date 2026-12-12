import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ['count', 'altı taralı birim kare', '18 birimkare', '6 + 6 + 6 = 18']],
    [1, ['compare', 'üç sıra', 'İkisinin alanı eşittir.', '3 × 4 = 12']],
    [2, ['unit-square-choice', 'K kenarı 1 cm olan kare', 'K', 'L’nin alanı 2 cm²’dir']],
    [3, ['tiles', 'soldaki üç kare', '15 birimkare', '20 − 5 = 15']],
    [5, ['same-tiles-rearranged', 'aynı 16 parça', 'Alan aynı kalır.', '2 × 8 = 16']],
    [7, ['finish-painted-area', 'En az 11 birimkare', '4', '11 − 7 = 4']],
  ]),
  orta: new Map([
    [0, ['l-shape', 'üst iki sıra', '21 birimkare', '12 + 9 = 21']],
    [1, ['area-card-swap', 'A 2 satır, 9 sütun', 'A, 4 birim daha fazla.', '22 − 18 = 4']],
    [2, ['tile-scale', '2 cm', '32 cm²', '2 × 2 = 4']],
    [4, ['missing-width', '42 m²', '6 m', '42 ÷ 7 = 6']],
    [6, ['cut-and-align', 'iki satır ve iki sütundan', '10 cm²; 2 cm × 5 cm', '6 + 4 = 10 cm²']],
    [8, ['open-center-area', '2 satır ve 3 sütunluk alan', '24 birimkare', '30 − 6 = 24']],
  ]),
  zor: new Map([
    [4, ['double-stair-step', '2, 4, 6 ve 8 birim kare', '40', '2 × 20 = 40']],
    [5, ['photo-display-grid', '9 satır ve 7 sütun', '30', '6 × 5 = 30']],
    [6, ['overlap', 'yatay kenarı 2 cm', '42 cm²', '48 − 6 = 42']],
    [7, ['side-extension-plan', '4 m’lik kenarın tamamı', '44', '36 + 8 = 44']],
    [8, ['paint', 'üst üç sırası noktalı', '9 birimkare', '3 × 3 = 9']],
  ]),
  'zor-test-2': new Map([
    [4, ['corner-offcut-labels-zor-test-2', '12 cm eninde ve 10 cm', '24', '96 ÷ 4 = 24']],
    [7, ['single-tile-frame-zor-test-2', '6 × 6 birim kare', '16', '4 × 4 kare']],
    [8, ['area-scale-factor-zor-test-2', 'yatay kenarı 16 birim', '4', '96 ÷ 24 = 4']],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`area measurement ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-matematik-alan-olcme-${level === 'zor-test-2' ? level : level + '-test-1'}`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-area-${image}.svg`);
        await expect(pic).toHaveAttribute('alt',new RegExp(alt,'i'));
        await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
        if (image === 'area-card-swap') {
          const audit = await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
          expect(audit.violations.map(v => v.id)).toEqual([]);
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-area-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('printable area worksheets show every diagram with its text alternative', async ({page}) => {
  for (const [level, rows] of Object.entries(revisions)) {
    await page.goto('/calisma-kagidi.html?sinif=4&ders=matematik&konu=alan-olcme&zorluk='+(level === 'zor-test-2' ? 'zor&test=2' : level+'&test=1'));
    await expect(page.locator('#printButton')).toBeEnabled();
    const diagrams = page.locator('#questions img[src*="g4-area-"]');
    await expect(diagrams).toHaveCount(rows.size);
    for (const [i,[image,alt]] of [...rows.values()].entries()) {
      const diagram = diagrams.nth(i);
      expect(new URL(await diagram.getAttribute('src'), page.url()).pathname).toBe('/images/tests/g4-area-'+image+'.svg');
      await expect(diagram).toHaveAttribute('alt',new RegExp(alt,'i'));
      await diagram.scrollIntoViewIfNeeded();
      await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  }
});
