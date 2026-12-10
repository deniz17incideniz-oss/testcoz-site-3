import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [2, ["summer", "Takvimde haziran, temmuz ve ağustos işaretli", "Bir mevsim", "haziran, temmuz ve ağustostur"]],
    [4, ["cover", "A’da kapalı bir kitap var", "A’da okun gösterdiği parça", "kitabın dış yüzünü gösterir"]],
    [5, ["base", "A’da bir sınıf zemini ve üstünde su birikintisi var", "Yalnız B’de", "geometrik şeklin kenarını"]],
  ]),
  orta: new Map([
    [3, ["warm", "A çiziminde fincandan buhar çıkıyor", "İçten ve samimi bir davranışı", "selam ve davet"]],
    [6, ["key", "A’da metal bir anahtar ve kilit var", "B’deki doğru seçeneklerin listesi", "doğru seçenek harfleriyle"]],
    [9, ["shore", "Krokide kesik noktalı yol, toprakta başlıyor", "Kara ile suyun birleştiği yer", "kara ile suyun buluştuğu kenarda"]],
  ]),
  zor: new Map([
    [0, ["open", "I’de bir kutunun kapağı yukarı kaldırılmış", "Kapalı olanı kaldırmak; bir konuyu konuşmaya başlamak", "neyin açıldığı"]],
    [6, ["trail", "Krokide geniş ana yol kapanmış", "Yürüyenlerin patikada peş peşe ilerlemesi", "yolun genişliğiyle ilgili"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`vocab ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-turkce-soz-varligi-${level}-test-1`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-vocab-${image}.svg`);
        expect(q.imageAlt).toContain(alt);
        await expect(pic).toHaveAttribute('alt', q.imageAlt);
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-vocab-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable vocab worksheet loads the three diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=turkce&konu=soz-varligi&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-vocab-"]');
  await expect(diagrams).toHaveCount(3);
  await expect(diagrams.first()).toHaveAttribute('alt', /haziran, temmuz ve ağustos/);
  await expect(diagrams.last()).toHaveAttribute('alt', /6 cm/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
