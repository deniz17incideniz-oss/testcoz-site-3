import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ['direction', 'market solunda', "Market ve kütüphane", "Kuzey yukarıyı gösteriyor"]],
    [2, ['legend', 'artı sağlık ocağını', "B harfi ve artı", "İşaretler bölümündeki artı sağlık ocağını gösterir"]],
    [4, ['natural', 'kıvrımlı bir dere', 'Dere', 'beşerî unsurlardır']],
  ]),
  orta: new Map([
    [0, ['rotated', 'sayfanın sağına', 'Eczane', 'doğu krokide aşağıya']],
    [3, ['walk', 'son köşeden sola', 'Doğu, kuzey, batı', 'kuzeye dönülür']],
    [6, ['classroom', 'pencere kuzey duvarının', 'B', 'doğusunda yalnız B']],
  ]),
  zor: new Map([
    [3, ['routes', 'kesikli B yolunun', 'A yolu 2 birim', '10 − 8 = 2']],
    [7, ['elevation', 'C kahverengi', 'A, B, C', 'tam yüksekliğini vermez']],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`map reading ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-sosyal-bilgiler-insanlar-yerler-ve-cevreler-${level}-test-1`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-map-${image}.svg`);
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-map-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable map reading worksheet loads the three diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=sosyal-bilgiler&konu=insanlar-yerler-ve-cevreler&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-map-"]');
  await expect(diagrams).toHaveCount(3);
  await expect(diagrams.first()).toHaveAttribute('alt', /market solunda/);
  await expect(diagrams.last()).toHaveAttribute('alt', /kıvrımlı bir dere/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
