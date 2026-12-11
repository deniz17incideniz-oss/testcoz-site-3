import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { tests } from '../scripts/load-bank.mjs';

const rows = [
  ["kolay", 2, "Sağdaki metal bölmesine.", "Önce eşyanın malzemesine bak: içecek kutusu metal", "Atıkları ayrı toplama"],
  ["kolay", 5, "B yolunu; filizlerin çevresinden geçiyor.", "İki yolun da banka ulaştığı görülüyor", "Bahçede iki yürüyüş yolu"],
  ["kolay", 8, "Pencerenin yanındaki aydınlık sırayı.", "Lambanın ışığı arka sırayı aydınlatıyor, ama soru lambayı kullanmadan okunabilecek yeri soruyor", "Sınıfta doğal ışık"],
  ["kolay", 10, "İlk seferde yiyebileceği kadar almayı.", "İlk çizimde gereğinden fazla alındığında tabakta yemek kalıyor", "Yemekhanede iki seçim"],
  ["orta", 5, "Gözlenen yerde toprak sabah kuru, yağmurdan sonra ıslaktı.", "Sabah satırında kuru toprak, öğle satırında yağmur, çıkışta ıslak toprak var", "Bir günlük bahçe gözlemi"],
  ["orta", 8, "Yoldakileri toplamak, çalının altındakileri bırakmak.", "Yolun üstündeki birikinti geçişi kapatıyor; orası temizlenebilir", "Temizlik alanını seç"],
  ["zor", 5, "B; toprak nemlendi ve daha az su kullanıldı.", "A’nın kullandığı su daha çok ama saksı toprağı kuru kalmış", "İki sulama denemesi"],
  ["zor", 10, "Hayır; iki günde de her iki öğrenciye bir bardak düşüyor.", "İlk gün 20 öğrenciye 10 bardak, yani 2 öğrenciye 1 bardak düşüyor", "Bardak sayımı"],
];

for (const level of ['kolay', 'orta', 'zor']) {
  const model = tests.find(t => t.slug === `3-sinif-hayat-bilgisi-doga-ve-cevre-${level}-test-1`);
  const expected = new Map(rows.filter(([l]) => l === level).map(([,n,key,evidence,title]) => [n, {key,evidence,title}]));
  test(`environment evidence ${level}: varied clues and feedback at 320px`, async ({ page }) => {
    await page.route('https://**/*', route => route.abort());
    await page.setViewportSize({ width: 320, height: 800 });
    await page.goto('/' + model.pageUrl);
    await page.getByRole('link', { name: 'Teste Başla', exact: true }).click();
    for (const [i,q] of model.questions.entries()) {
      const n = i + 1;
      const row = expected.get(n);
      if (row) {
        expect(q.choices[q.correctAnswer]).toBe(row.key);
        expect(q.imageAlt.length).toBeGreaterThan(40);
        expect(q.image).toBe(`images/tests/${model.slug}-soru-${n}.svg`);
        const svg = readFileSync(new URL('../' + q.image, import.meta.url), 'utf8');
        expect(svg).toContain(row.title);
        expect(svg).not.toContain(row.key);
        const pic = page.locator('#questionArea img.question-image');
        await expect(pic).toBeVisible();
        await expect(pic).toHaveAttribute('src', q.image);
        await expect(pic).toHaveAttribute('alt', q.imageAlt);
        await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
        const bb = await pic.boundingBox();
        expect(bb.width).toBeGreaterThan(230);
        expect(bb.x).toBeGreaterThanOrEqual(0);
        expect(bb.x + bb.width).toBeLessThanOrEqual(321);
        if (process.env.TESTCOZ_REVIEW_SHOTS) {
          await pic.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
          await pic.screenshot({ path: `${process.env.TESTCOZ_REVIEW_SHOTS}/environment-${level}-${n}.png` });
        }
      }
      await page.locator(`[data-choice="${row ? (q.correctAnswer + 1) % 4 : q.correctAnswer}"]`).click();
      await page.locator('#nextQuestion').click();
    }
    const feedback = page.locator('.wrong-item');
    await expect(feedback).toHaveCount(expected.size);
    for (const [i,[n,row]] of [...expected].entries()) {
      await expect(feedback.nth(i).locator('.val-correct')).toHaveText(row.key);
      await expect(feedback.nth(i)).toContainText(row.evidence);
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src', `images/tests/${model.slug}-soru-${n}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  });
}

test('environment evidence is available on the printable worksheet', async ({ page }) => {
  await page.goto('/calisma-kagidi.html?sinif=3&ders=hayat-bilgisi&konu=doga-ve-cevre&zorluk=zor&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  for (const n of [5, 10]) {
    const pic = page.locator(`#questions img[src$="doga-ve-cevre-zor-test-1-soru-${n}.svg"]`);
    await expect(pic).toHaveCount(1);
    await expect(pic).toHaveAttribute('alt', n === 5 ? /İki sulama planı/ : /Atık sayım tablosunda/);
    await pic.scrollIntoViewIfNeeded();
    await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
