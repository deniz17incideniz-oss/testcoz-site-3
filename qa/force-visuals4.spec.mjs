import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ['pull', 'İp arabaya bağlı', 'Çekme kuvveti', 'Gergin ip']],
    [2, ['clay', 'yassı bir parça', 'Şekil değiştirme', 'Bastırılınca yassılaştı']],
    [4, ['stop', 'ikisinde de aynı yerde', 'Durdurmuştur.', 'üçüncü anda yeri aynı']],
  ]),
  orta: new Map([
    [0, ['surfaces', 'tahta zeminde 80 cm', 'Halıda araba daha kısa yolda durmuştur.', 'Halıda 30 cm']],
    [3, ['restore', 'hamur yassı', 'Yalnız sünger', 'Hamur yassı kalır']],
    [6, ['through-glass', 'dik duran cam', 'Mıknatıs temas etmeden çekme kuvveti uygulayabilir.', 'temas etmeden gerçekleşebildiğini']],
  ]),
  zor: new Map([
    [3, ['direction', 'İki okun uzunluğu', 'Yalnız hareket yönü', 'topun sürati aynıdır']],
    [7, ['magnet-distance', '8 cm ve ataş kıpırdamadı', 'Bu düzenekte ataş 2 cm’de hareket etti, 8 cm’de etmedi.', 'hiç çekim uygulamadığını kanıtlamaz']],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`force effects ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-fen-bilimleri-kuvvetin-etkileri-${level}-test-1`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-force-${image}.svg`);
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-force-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable force effects worksheet loads the three diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=fen-bilimleri&konu=kuvvetin-etkileri&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-force-"]');
  await expect(diagrams).toHaveCount(3);
  await expect(diagrams.first()).toHaveAttribute('alt', /İp arabaya bağlı/);
  await expect(diagrams.last()).toHaveAttribute('alt', /ikisinde de aynı yerde/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
