import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { tests } from '../scripts/load-bank.mjs';

const rows = [
  ["kolay", 2, "Arda bitirene kadar bekleyip söz kartı kendisine gelince konuşması.", "Söz kartı Arda’da olduğu için konuşma sırası onda", "Mahalle buluşmasında söz sırası"],
  ["kolay", 5, "Perşembe günü.", "Deniz’in getireceği eşya temiz oyuncak veya atık kâğıt değil, sağlam bir öykü kitabı", "Mahalle paylaşım panosu"],
  ["kolay", 8, "Atkıyı bahçedeki görevliye vermeli.", "Atkının sahibi ortada değil", "Ortak bahçede bulunan atkı"],
  ["kolay", 10, "Komşularla Birlikte Saksıyı Yeşerttik", "İlk çizimde saksı boş", "Ortak bahçede üç an"],
  ["orta", 5, "14.30’da bahçeye gitmek.", "İpek’in görevi ayırma, etiketleme ya da dağıtım değil", "Yardımlaşma masasında görevler"],
  ["orta", 8, "Önce bir yapıyı kurup parçalarını kutuya döndürmek, sonra diğerini kurmak.", "İki yapı aynı anda kurulursa 5 + 5 = 10 parça gerekir, kutuda 8 parça var", "Ortak yapı kutusu"],
  ["zor", 5, "Salon, çünkü hem kapalı hem de 10 kişi için yeterli.", "Önce açık olan bahçeyi ele; yağmur nedeniyle kapalı yer gerekiyor", "Kitap takası için yer seçimi"],
  ["zor", 10, "A, B ve C.", "Üç eşit paket için 3 defter ve 3 kalem gerekir", "Paylaşım masasında üç torba"],
];

for (const level of ['kolay', 'orta', 'zor']) {
  const model = tests.find(t => t.slug === `3-sinif-hayat-bilgisi-ailem-ve-toplum-${level}-test-1`);
  const expected = new Map(rows.filter(([l]) => l === level).map(([,n,key,evidence,title]) => [n, {key,evidence,title}]));
  test(`family and community evidence ${level}: varied clues and feedback at 320px`, async ({ page }) => {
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
          await pic.screenshot({ path: `${process.env.TESTCOZ_REVIEW_SHOTS}/${level}-${n}.png` });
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

test('family and community evidence is available on the printable worksheet', async ({ page }) => {
  await page.goto('/calisma-kagidi.html?sinif=3&ders=hayat-bilgisi&konu=ailem-ve-toplum&zorluk=zor&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  for (const n of [5, 10]) {
    const pic = page.locator(`#questions img[src$="ailem-ve-toplum-zor-test-1-soru-${n}.svg"]`);
    await expect(pic).toHaveCount(1);
    await expect(pic).toHaveAttribute('alt', n === 5 ? /Etkinlik yerleri/ : /Paylaşım masasında/);
    await pic.scrollIntoViewIfNeeded();
    await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
