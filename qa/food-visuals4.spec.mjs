import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ["plate", "üç dilim ekmek", "A, çünkü üç farklı yiyecek var.", "Parça sayısı ile yiyecek çeşidi"]],
    [2, ["water", "95, B’de 4", "A örneği", "su miktarı sıfır değildir"]],
    [4, ["date", "Son tüketim tarihi: 12 Mayıs", "12 Mayıs", "satırın başlığını"]],
  ]),
  orta: new Map([
    [0, ["protein", "örnek A 8 g", "A: 8 g protein", "8 > 5 > 3"]],
    [3, ["menu", "M’de sade yoğurt, bulgur ve elma", "M", "N’de süt ürünü yoktur"]],
    [6, ["parts", "protein 6 g, yağ 4 g", "Karbonhidrat, protein ve yağın her biri için sıfırdan büyük bir miktar yazıyor.", "Bir içeriğin miktarının küçük olması"]],
  ]),
  zor: new Map([
    [3, ["serving", "50 g porsiyonda 4 g", "A; 100 g’da 8 g, B’de 6 g protein vardır.", "4 + 4 = 8"]],
    [7, ["drying", "80 g su ve 20 g", "Su 60 g azaldı, diğer kısım aynı kaldı.", "80 − 20 = 60"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`food and nutrients ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-fen-bilimleri-besinlerimiz-${level}-test-1`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-food-${image}.svg`);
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-food-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable food worksheet loads the three diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=fen-bilimleri&konu=besinlerimiz&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-food-"]');
  await expect(diagrams).toHaveCount(3);
  await expect(diagrams.first()).toHaveAttribute('alt', /üç dilim ekmek/);
  await expect(diagrams.last()).toHaveAttribute('alt', /Son tüketim tarihi: 12 Mayıs/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
