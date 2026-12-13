import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ["ruler", "sağ ucu 7 cm", "7 cm", "yedi birim aralığı"]],
    [2, ["shift", "2 cm, sağ ucu 8 cm", "6 cm", "8 − 2 = 6 cm"]],
    [3, ['one-meter-marker', '90 cm, K, 110 cm', '1 m', '90 + 10 = 100 cm']],
    [4, ["meter", "1 m ve 35 cm", "135 cm", "100 + 35 = 135 cm"]],
    [6, ['bench-uncovered-gap', 'kutu 58 cm', '42 cm', '100 − 58 = 42']],
    [9, ['marker-gap-count', 'her boşluk 5 cm', '20 cm', '4 × 5 = 20 cm']],
  ]),
  orta: new Map([
    [0, ["mm", "L şeridinin uzunluğu 125 mm", "K, 15 mm", "140 − 125 = 15 mm"]],
    [2, ['strip-minimum-extra', 'C 1.090 mm', 'C', '109 − 107 = 2']],
    [3, ["route", "400 m ve 750 m", "Meydan üzerinden, 50 m", "1.200 − 1.150 = 50 m"]],
    [4, ['display-gap-between', 'sağdaki pano 95 cm', '35 cm', '220 − 185 = 35']],
    [6, ["table", "B 1.080 mm", "B", "100 + 8 = 108 cm"]],
    [7, ['plan-scale-intervals', 'iki aralık 100 m', '250 m', '5 × 50 = 250']],
  ]),
  zor: new Map([
    [2, ['two-plan-scales', 'her aralık 90 m', 'A, 30 m', '450 − 420 = 30']],
    [3, ["overlap", "Ortak bölüm 25 cm", "190 cm", "215 − 25 = 190 cm"]],
    [4, ['trim-both-ends', 'soldan 8 cm ve sağdan 5 cm', '5 cm', '90 − 85 = 5']],
    [7, ["steps", "B şeridi 51 ile 79", "52 mm", "24 + 28 = 52 mm"]],
    [8, ['shelf-two-obstructions', 'ikinci destek 8 cm', '143 cm', '158 − 15 = 143']],
  ]),
  'zor-test-2': new Map([
    [1, ['detour-distance-zor-test-2', 'doğrudan A–C yolu 2 km 850 m', '375 m', '3.225 − 2.850 = 375']],
    [4, ['compare-after-addition-zor-test-2', 'L çubuğunun etiketinde 12 cm', '10 mm', '145 − 135 = 10']],
    [7, ['route-note-vs-segment-zor-test-2', 'A’dan 700 m sonra', '2 km 100 m', '750 + 1.200 + 150 = 2.100']],
    [9, ['two-equal-shelf-gaps-zor-test-2', 'eş genişlikte iki ayraç boşluğu', '6 cm', '12 ÷ 2 = 6']],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`length measurement ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-matematik-uzunluk-olcme-${level === 'zor-test-2' ? level : level + '-test-1'}`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-length-${image}.svg`);
        await expect(pic).toHaveAttribute('alt',new RegExp(alt,'i'));
        await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
        if (image === 'plan-scale-intervals') {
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-length-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('printable length worksheets show every diagram and equivalent alt text', async ({page}) => {
  for (const [level, rows] of Object.entries(revisions)) {
    await page.goto('/calisma-kagidi.html?sinif=4&ders=matematik&konu=uzunluk-olcme&zorluk='+(level === 'zor-test-2' ? 'zor&test=2' : level+'&test=1'));
    await expect(page.locator('#printButton')).toBeEnabled();
    const diagrams = page.locator('#questions img[src*="g4-length-"]');
    await expect(diagrams).toHaveCount(rows.size);
    for (const [i,[image,alt]] of [...rows.values()].entries()) {
      const diagram = diagrams.nth(i);
      expect(new URL(await diagram.getAttribute('src'), page.url()).pathname).toBe('/images/tests/g4-length-'+image+'.svg');
      await expect(diagram).toHaveAttribute('alt',new RegExp(alt,'i'));
      await diagram.scrollIntoViewIfNeeded();
      await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  }
});
