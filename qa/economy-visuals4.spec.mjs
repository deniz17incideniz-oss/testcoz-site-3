import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ["chain", "Domatesin yolculuğu", "2. aşama: dağıtım", "buna dağıtım denir"]],
    [2, ["needs", "Yarınki ders için boş bir defter gerekiyor; Duru’nun boya kalemi var. Defter 45 TL", "Deftere", "Boyası zaten var"]],
    [4, ["receipt", "Örnek fişte bir defter ve iki silgi yazıyor. Alışveriş çantasında bir defter ve bir silgi var.", "Fişte iki silgi, çantada bir silgi var.", "ürün adının yanı sıra adedine"]],
  ]),
  orta: new Map([
    [0, ["notebook", "Geri dönüştürülmüş kâğıttan defterin yolu", "Dağıtım; hazır defterler okula ulaşmaz.", "aksayan ilk iş taşımadır"]],
    [3, ["offer", "Üç paket kartı", "Yalnız C paketi", "iki koşulu da karşılar"]],
    [6, ["leftover", "Piknik kaydı", "B planı; içilen sayı aynı, artan daha az.", "B’de daha az ayran boşa gitmiş"]],
  ]),
  zor: new Map([
    [3, ["route", "Dağıtım çizelgesi", "C; açık ve 08.45’te varır.", "saat 08.50 olur"]],
    [7, ["reuse", "İki haftalık kantin tablosu", "Daha çok içecek verilmesine rağmen tek kullanımlık bardak sayısı azalmıştır.", "yalnızca kupadan kaynaklandığını kanıtlamaz"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`economy ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-sosyal-bilgiler-uretim-dagitim-ve-tuketim-${level}-test-1`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-economy-${image}.svg`);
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-economy-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable economy worksheet loads the three diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=sosyal-bilgiler&konu=uretim-dagitim-ve-tuketim&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-economy-"]');
  await expect(diagrams).toHaveCount(3);
  await expect(diagrams.first()).toHaveAttribute('alt', /Domatesin yolculuğu/);
  await expect(diagrams.last()).toHaveAttribute('alt', /Alışveriş çantasında/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
