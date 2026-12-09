import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ['desk', 'defterin üzerine', 'B’yi; ışık doğrudan deftere yöneltilmiş.', 'ihtiyaç duyulan yere']],
    [2, ['speaker', 'C hoparlörüne', 'Sistemden gelen sesi salona yayar.', 'Mikrofon konuşmayı alır']],
    [4, ['empty-room', 'A’da lamba açık', 'B’deki gibi lambayı kapalı tutmak', 'gereksiz elektrik tüketimini önler']],
  ]),
  orta: new Map([
    [0, ['street', 'B lambasının üstünde', 'B, çünkü kapağı ışığı yola yönlendirir.', 'ışığın yukarı yayılmasını engeller']],
    [3, ['door', 'açıkken ses ölçerin', 'Kapı kapatılınca ölçere daha az ses ulaştı.', '4’ten 2’ye düşmüştür']],
    [6, ['power', 'B’nin 9 W', 'B, çünkü aynı süre boyunca daha düşük güç kullanır.', 'aynı enerji tüketimi demek değildir']],
  ]),
  zor: new Map([
    [3, ['sky', '5 yıldız sayılmış', 'Gökyüzüne giden yapay ışığı azaltmak yıldızların görülmesini kolaylaştırabilir.', '2 yerine 5 yıldız']],
    [7, ['noise', 'teneffüste 8 ve 3', 'Teneffüste 5 birim', '8 − 3 = 5']],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`light and sound ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-fen-bilimleri-aydinlatma-ve-ses-teknolojileri-${level}-test-1`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-light-sound-${image}.svg`);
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-light-sound-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable light and sound worksheet loads the three diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=fen-bilimleri&konu=aydinlatma-ve-ses-teknolojileri&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-light-sound-"]');
  await expect(diagrams).toHaveCount(3);
  await expect(diagrams.first()).toHaveAttribute('alt', /defterin üzerine/);
  await expect(diagrams.last()).toHaveAttribute('alt', /A’da lamba açık/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
