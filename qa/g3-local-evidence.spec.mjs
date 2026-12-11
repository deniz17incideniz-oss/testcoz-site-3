import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { tests } from '../scripts/load-bank.mjs';

const rows = [
  ["kolay", 2, "Kütüphaneyi.", "Önce okulun yanındaki işareti bul: bu bir kitap", "İlçe krokisinde işaretler"],
  ["kolay", 5, "İpin dışından bakıp gördüklerini çizmek.", "Levha, çeşmenin ipin dışından incelenmesini istiyor", "Tarihî çeşmenin çevresi"],
  ["kolay", 8, "Dümdüz gitmeli.", "Levhadaki üç yerin okları farklı", "Meydandaki yön levhası"],
  ["kolay", 10, "Taş çeşme.", "İlk çizimde taş çeşmeyi bul", "Meydanın dünü ve bugünü"],
  ["orta", 5, "Ziyaretçi noktasındaki yaya krokisi.", "Ailenin ihtiyacı okunacak kitap veya sergi bilgisi değil, sokakların yerini ve dönüşleri görmek", "İlçeyi tanıma panosu"],
  ["orta", 8, "Önce batıya, sonra kuzeye.", "Kuzey oku yukarıyı gösterdiği için sol taraf batıdır", "Yönlerle ilçe krokisi"],
  ["zor", 5, "B yolunu; açık ve C yolundan daha kısa olduğu için.", "A yolu kısa görünse de kapalı olduğu için önce onu ele", "Çeşmeye giden üç yol"],
  ["zor", 10, "Bugünkü çizim ile açılış duyurusu.", "İki bilgi gerekiyor: bugünkü yer ve açılış tarihi", "Meydanı tanıtan üç belge"],
];

for (const level of ['kolay', 'orta', 'zor']) {
  const model = tests.find(t => t.slug === `3-sinif-hayat-bilgisi-yasadigim-yer-ve-ulkem-${level}-test-1`);
  const expected = new Map(rows.filter(([l]) => l === level).map(([,n,key,evidence,title]) => [n, {key,evidence,title}]));
  test(`local landmarks evidence ${level}: varied clues and feedback at 320px`, async ({ page }) => {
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

test('local landmarks evidence is available on the printable worksheet', async ({ page }) => {
  await page.goto('/calisma-kagidi.html?sinif=3&ders=hayat-bilgisi&konu=yasadigim-yer-ve-ulkem&zorluk=zor&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  for (const n of [5, 10]) {
    const pic = page.locator(`#questions img[src$="yasadigim-yer-ve-ulkem-zor-test-1-soru-${n}.svg"]`);
    await expect(pic).toHaveCount(1);
    await expect(pic).toHaveAttribute('alt', n === 5 ? /A yolu 4 dakika/ : /Eski meydan fotoğrafı/);
    await pic.scrollIntoViewIfNeeded();
    await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
