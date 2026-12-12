import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ['equal-edges', 'üçü de 4 cm', 'Küp', 'Altı eş kare yüzlü']],
    [1, ['corner-edge-face-marks', 'K noktası üç ayrıtın birleştiği yerde', 'K', 'burası bir köşedir']],
    [3, ['triangular-end', 'mavi bir üçgendir', 'Üçgen prizma', 'İki üçgen yüz']],
    [4, ['missing-prism-rod', 'C ile F arasında çubuk yok', 'C ile F', 'A–D ve B–E zaten takılı']],
    [8, ['prism-stamp-faces', 'B işaretli sağ yan yüzü 3 cm’ye 3 cm', 'B', 'B kare yüzdür']],
  ]),
  orta: new Map([
    [0, ['cube-net-opposite-faces', 'K, L, M, N kareleri yan yana', 'N', 'dört yüz L’nin yanlarına gelir']],
    [1, ['prism-net', 'üç dikdörtgen', 'Üçgen prizma', 'Bu beş yüz']],
    [3, ['rotation-same-block', '7 cm’lik yön dikey', '7 cm’lik ayrıtın yönü değişti, uzunluğu değişmedi.', 'Kutuyu çevirmek ölçüyü değiştirmez']],
    [7, ['cube-stack-front-view', 'sağda üç kare üst üste', '6', '2 + 1 + 3 = 6']],
    [8, ['square-ends', '7 cm', 'Kare prizma', '3 cm’ye 7 cm']],
  ]),
  zor: new Map([
    [0, ['cube-net-choose-sixth', 'A yeri ikinci karenin altında', 'A', 'öbür ucu kapatır']],
    [1, ['joined-cubes', 'tamamen yapışıktır', '10', '12 − 2 = 10']],
    [3, ['front-and-side-outline', 'Sağdan görünüş 3 cm', '6 cm ve 3 cm', '4 cm’lik yükseklik yoktur']],
    [5, ['same-top-different-heights', 'Y yapısının sol ve sağ sütunu ikişer', 'Y’de 1 küp daha fazla.', 'üstten görünüş yalnız']],
    [6, ['wire-prism', 'gizli olanı kesikli', '45 cm', '24 + 21 = 45']],
    [8, ['panels-fit-rectangular-prism', 'Ortak ayrıt 5 cm', 'K', '3 cm × 2 cm']],
  ]),
  'zor-test-2': new Map([
    [1, ['stack-height-map-zor-test-2', 'Alt sıra soldan sağa 3, 2, boş', '4 dolu yer, 8 küp', '2 + 1 + 3 + 2 = 8']],
    [3, ['side-panel-measure-zor-test-2', 'derinliği 3 cm, yüksekliği 5 cm', '3 cm × 5 cm', '5 cm’lik yüksekliktir']],
    [5, ['corner-join-cubes-zor-test-2', 'A–B ve A–C', '14', 'gizlenen tam bir yüz yoktur']],
    [7, ['cube-net-neighbors-zor-test-2', 'R karesi M’nin altında', 'K, M, P ve R', 'L, T’nin karşısına gelir']],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`geometry ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-matematik-geometrik-cisimler-${level === "zor-test-2" ? level : level+"-test-1"}`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-solid-${image}.svg`);
        await expect(pic).toHaveAttribute('alt',new RegExp(alt));
        await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
        if (image === 'cube-net-opposite-faces') {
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-solid-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('printable geometry worksheets show all diagrams with the right text alternatives', async ({page}) => {
  for (const [level, rows] of Object.entries(revisions)) {
    await page.goto('/calisma-kagidi.html?sinif=4&ders=matematik&konu=geometrik-cisimler&zorluk='+(level === 'zor-test-2' ? 'zor&test=2' : level+'&test=1'));
    await expect(page.locator('#printButton')).toBeEnabled();
    const diagrams = page.locator('#questions img[src*="g4-solid-"]');
    await expect(diagrams).toHaveCount(rows.size);
    for (const [i,[image,alt]] of [...rows.values()].entries()) {
      const diagram = diagrams.nth(i);
      expect(new URL(await diagram.getAttribute('src'), page.url()).pathname).toBe('/images/tests/g4-solid-'+image+'.svg');
      await expect(diagram).toHaveAttribute('alt',new RegExp(alt));
      await diagram.scrollIntoViewIfNeeded();
      await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  }
});
