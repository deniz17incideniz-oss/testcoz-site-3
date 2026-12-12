import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ['read-strip', 'sekiz eş parça', '3/8', '8 paydaya yazılır']],
    [1, ['beads', 'üç boncuk var', '6 boncuk', '2 × 3 = 6']],
    [2, ['water-scale-fourths', '150 mL çizgisine', '1/4', 'dört eş aralık']],
    [3, ['equal-parts', 'dört farklı bölüm', 'A', 'bunlar eş değil']],
    [5, ['unit-line', 'üçüncü işarette', '3/5', 'çizgileri değil aralıkları']],
    [6, ['classroom-plant-grid', 'alt sırada sağdaki karede', '4/8', '2 × 4 = 8']],
    [8, ['two-points-fraction-gap', 'L, 0’dan sonraki beşinci işarette', '3/8', '5 − 2 = 3']],
  ]),
  orta: new Map([
    [0, ['compare-strips', 'aynı uzunlukta', 'A’nın taralı kısmı daha uzundur.', '3/4, 3/6’dan büyük']],
    [1, ['equal-shares-different-wholes', 'B tepsisinin dört eş bölümünün her birinde 5', 'Her ikisinde de 1/4 seçildi, ama B’nin bütünü daha büyük.', 'aynı boncuk sayısını vermez']],
    [2, ['find-whole', '12 pul', '20 pul', '12 ÷ 3 = 4']],
    [4, ['marked-fraction-measure', 'K’nin altında 8 cm', '20 cm', '8 ÷ 2 = 4']],
    [5, ['mixed-strips', 'soldan üç bölümü', '1 tam 3/5', 'Alt şeritte 5 eş parça']],
    [8, ['two-paths-same-part', 'L yolu altı eş aralıktan', 'İki uzaklık eşit: L’deki iki küçük aralık K’deki bir büyük aralık kadar.', 'L’nin iki küçük parçası']],
  ]),
  zor: new Map([
    [2, ['beyond-two', '2’den sonraki üçüncü işaret', '13/5', '10 aralık']],
    [3, ['panel-paint-target', 'sonraki üçü T', '2 bölme', '9 − 7 = 2 bölme']],
    [6, ['painted-same-amount', 'B kutusunda sekiz eş kare', 'A kutusunun', '3/6']],
    [8, ['difference-builds-whole', '10 eş kutudan oluşur', '50', '15 ÷ 3 = 5']],
  ]),
  'zor-test-2': new Map([
    [2, ['cross-whole-fraction-line-zor-test-2', 'L, 2’den sonraki ikinci işarette', '3/4', 'Üç aralığın her biri']],
    [6, ['board-fraction-transfer-zor-test-2', 'beş tanesinde M', '4/12', 'payda değişmez']],
    [9, ['game-parts-two-wholes-zor-test-2', '3. tur 4 parça', '1 parça', '12 − 11 = 1']],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`fractions ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-matematik-kesirler-${level === "zor-test-2" ? level : level+"-test-1"}`);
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
        if (image === 'equal-shares-different-wholes') {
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-fraction-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('printable fraction worksheets show every diagram with its text alternative', async ({page}) => {
  for (const [level, rows] of Object.entries(revisions)) {
    await page.goto('/calisma-kagidi.html?sinif=4&ders=matematik&konu=kesirler&zorluk='+(level === 'zor-test-2' ? 'zor&test=2' : level+'&test=1'));
    await expect(page.locator('#printButton')).toBeEnabled();
    const diagrams = page.locator('#questions img[src*="g4-fraction-"]');
    await expect(diagrams).toHaveCount(rows.size);
    for (const [i,[image,alt]] of [...rows.values()].entries()) {
      const diagram = diagrams.nth(i);
      expect(new URL(await diagram.getAttribute('src'), page.url()).pathname).toBe('/images/tests/g4-fraction-'+image+'.svg');
      await expect(diagram).toHaveAttribute('alt',new RegExp(alt));
      await diagram.scrollIntoViewIfNeeded();
      await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  }
});
