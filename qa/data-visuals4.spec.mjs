import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [1, ['clubs', 'Müzik 10', 'Müzik', '10’a ulaşır']],
    [2, ['shelter-shift-table', 'cumartesi 6, pazar 6', '6', '6 hayvan']],
    [3, ['pictogram', 'bir daire 2 öğrenciyi', '4 öğrenci', '2 × 2 = 4']],
    [5, ['threshold', '4-B 20 kg', '4-B ve 4-C', '20 kg’ı da kapsar']],
    [6, ['poster-tally', 'beşlik grup ve iki tek çizgi', '7 öğrenci', '5 + 2 = 7']],
    [9, ['music-visit-dots', 'salı satırı 5 nokta', '2 öğrenci', '5 − 3 = 2']],
  ]),
  orta: new Map([
    [0, ['seeds', 'tam ortasına', '8 tohum', '14 − 6 = 8']],
    [2, ['two-times', 'Seramik 6 ve 9', '4 öğrenci', '24 − 20 = 4']],
    [3, ['studio-missing-count', 'Seramik 7, soru işareti, 19', '12 öğrenci', '19 − 7 = 12']],
    [5, ['bottles', 'dörder artıyor', '12, 20, 8', '5 × 4 = 20']],
    [6, ['toy-two-pictogram-keys', 'her kare 3 oyuncak', 'B masası 2 fazla.', '14 − 12 = 2']],
    [8, ['library-goal-bars', 'Hedef çizgisi 12', 'Salı ve perşembe', '12 ile çizgiye tam ulaşır']],
  ]),
  zor: new Map([
    [0, ['activity-missing-category', 'Kukla satırında soru işareti', '6', '24 − 18 = 6']],
    [2, ['daily-gap-bars', 'Salı Bahçe 28 L', 'Pazartesinin farkı 4 L daha büyüktür.', '12 − 8 = 4']],
    [3, ['bakery', '6 eş kareden', '270 adet', '180 ÷ 6 = 30']],
    [7, ['shops', 'Mart 500 ve 550', 'Şubat ve Mart / A 50 ürün fazla', '1.330 − 1.280 = 50']],
  ]),
  'zor-test-2': new Map([
    [0, ['attendance-limit-zor-test-2', 'perşembe sınırı 28 kişi', '27 kişi gerekir, mümkün.', '90 − 63 = 27']],
    [2, ['table-chart-mismatch-zor-test-2', 'sarı 4’e, mavi 6’ya', 'Sarı, 2 kap yükseltilmeli.', '6 − 4 = 2']],
    [5, ['half-symbol-seedlings-zor-test-2', 'üç tam ve bir yarım kare', '10 bitki', '24 − 14 = 10']],
    [6, ['stock-original-total-zor-test-2', 'silgi 18 ve 15', 'Defter, 34', '24 + 10 = 34']],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`data reading ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-matematik-veri-${level === 'zor-test-2' ? level : level + '-test-1'}`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-data-${image}.svg`);
        await expect(pic).toHaveAttribute('alt',new RegExp(alt,'i'));
        await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
        if (image === 'studio-missing-count') {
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-data-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('printable data worksheets show the diagrams with their text alternatives', async ({page}) => {
  for (const [level, rows] of Object.entries(revisions)) {
    await page.goto('/calisma-kagidi.html?sinif=4&ders=matematik&konu=veri&zorluk='+(level === 'zor-test-2' ? 'zor&test=2' : level+'&test=1'));
    await expect(page.locator('#printButton')).toBeEnabled();
    const diagrams = page.locator('#questions img[src*="g4-data-"]');
    await expect(diagrams).toHaveCount(rows.size);
    for (const [i,[image,alt]] of [...rows.values()].entries()) {
      const diagram = diagrams.nth(i);
      expect(new URL(await diagram.getAttribute('src'), page.url()).pathname).toBe('/images/tests/g4-data-'+image+'.svg');
      await expect(diagram).toHaveAttribute('alt',new RegExp(alt,'i'));
      await diagram.scrollIntoViewIfNeeded();
      await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  }
});
