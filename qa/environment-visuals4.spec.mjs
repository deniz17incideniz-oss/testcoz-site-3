import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ["sorting", "L kutusunda Atık Pil", "L", "diğer atıklara karışmadan"]],
    [2, ["tap", "L’de musluk kapalı", "L, çünkü kullanılmayan su akmıyor.", "kullanılmayan su boşa akmaz"]],
    [4, ["habitat", "B yolu sazlığın dışından", "B; sazlığın dışında kalır.", "yuvalardan uzak durmak"]],
  ]),
  orta: new Map([
    [0, ["refill", "aynı matara yeniden dolduruluyor", "Her gün yeni bir ambalaj kullanmadan aynı matarayı doldurur.", "oluşmasını önlemektir"]],
    [3, ["soil", "B’den akan su koyu", "Bitki örtüsü suyla taşınan toprak miktarını azaltabilir.", "A’dan akan suda daha az toprak"]],
    [6, ["litter", "çarşamba 10 parça", "Gün sonunda, 6 parça", "16 − 10 = 6"]],
  ]),
  zor: new Map([
    [3, ["visitors", "40 ziyaretçi, 8 parça", "B’de; 20 ziyaretçi başına 4 parça, A’da 6 parça.", "8 ÷ 2 = 4"]],
    [7, ["campaign", "Hatırlatma afişi yalnız A’ya asılmış", "İki bahçede de 8 parça azalma olduğu için azalış yalnız afişe bağlanamaz.", "başka etkenlerin de"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`people and environment ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-fen-bilimleri-insan-ve-cevre-${level}-test-1`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-environment-${image}.svg`);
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-environment-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable environment worksheet loads the three diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=fen-bilimleri&konu=insan-ve-cevre&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-environment-"]');
  await expect(diagrams).toHaveCount(3);
  await expect(diagrams.first()).toHaveAttribute('alt', /L kutusunda Atık Pil/);
  await expect(diagrams.last()).toHaveAttribute('alt', /B yolu sazlığın dışından/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
