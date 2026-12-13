import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ["dial", "İbre 600 g", "600 g", "400 ile 800 arasındaki"]],
    [2, ["balance", "500 g ve 200 g", "700 g", "500 + 200 = 700 g"]],
    [3, ["quarter-kilo-packs", "250 g yazılmış", "4", "dört paket 1.000 g eder"]],
    [4, ["unit", "M paketinde 950 g", "K", "950’den hem de 750’den"]],
    [6, ["receipt-match", "Tartım fişi: 1.260 g", "C", "kalan 260 gramı"]],
    [8, ["scale-six-intervals", "yedi eş aralıklı çizginin", "450 g", "300 + 3 × 50 = 450 g"]],
  ]),
  orta: new Map([
    [0, ["bowl", "meyveyle birlikte 860 g", "600 g", "860 − 260 = 600 g"]],
    [2, ["package-interval", "B 850 g, C 1 kg", "B ve C", "İkisi de sınırda ve kabul edilir"]],
    [3, ["same", "750 g ve boş bir yer", "500 g", "1.250 − 750 = 500 g"]],
    [4, ["parcel-transfer", "A’dan B’ye", "A kutusu 20 g daha ağır.", "İki kutunun toplamı değişmez"]],
    [6, ["stock", "öğleden sonra 2 kg 750 g", "2.850 g", "7.000 − 4.150 = 2.850 g"]],
    [7, ["weighing-log", "250 g çıkarıldı", "50 g", "2.000 − 1.950 = 50 g"]],
  ]),
  zor: new Map([
    [3, ["truck", "A 380 kg", "A", "C de sığar ama daha hafiftir"]],
    [4, ["batch-plan", "660 g olan 3 paket", "B, 40 g fazla", "2.040 − 2.000 = 40 g"]],
    [6, ["balance-transfer", "1 kg 240 g", "130 g", "İki kutu da 1.110 g"]],
    [7, ["mix", "her birine 180 g", "3 torba, 80 g", "80 g artar"]],
    [8, ["two-shelf-limits", "Üst raf sınırı 2 kg", "C", "alt 1.500 g olduğundan"]],
  ]),
  'zor-test-2': new Map([
    [1, ["vehicle-record-zor-test-2", "Başlangıç 1.240 kg", "45 kg", "165 − 120 = 45 kg"]],
    [2, ["two-box-targets-zor-test-2", "K 420 g", "K ve M", "470 + 730 = 1.200 g"]],
    [4, ["matched-weighings-zor-test-2", "2 küp ve 2 silindir", "360 g", "260 + 100 = 360 g"]],
    [7, ["sort-middle-packs-zor-test-2", "L 1.020 g", "2 kg 120 g", "1.020 + 1.100 = 2.120 g"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`mass measurement ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-matematik-tartma-${level === 'zor-test-2' ? level : level + '-test-1'}`);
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
        if (['parcel-transfer','matched-weighings-zor-test-2'].includes(image)) {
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-mass-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

for (const level of Object.keys(revisions)) {
  test(`the printable ${level} mass worksheet loads all diagrams and their text alternatives`, async ({page}) => {
    await page.goto('/calisma-kagidi.html?sinif=4&ders=matematik&konu=tartma&zorluk=' + (level === 'zor-test-2' ? 'zor&test=2' : level + '&test=1'));
    await expect(page.locator('#printButton')).toBeEnabled();
    const diagrams = page.locator('#questions img[src*="g4-mass-"]');
    const rows = [...revisions[level].values()];
    await expect(diagrams).toHaveCount(rows.length);
    for (const [i, [image, alt]] of rows.entries()) {
      const diagram = diagrams.nth(i);
      await expect(diagram).toHaveAttribute('src', new URL('/images/tests/g4-mass-' + image + '.svg', page.url()).href);
      await expect(diagram).toHaveAttribute('alt', new RegExp(alt, 'i'));
      await diagram.scrollIntoViewIfNeeded();
      await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  });
}
