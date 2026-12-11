import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { tests } from '../scripts/load-bank.mjs';

const rows = [
  ["kolay", 2, "Kare.", "İlk üç şekil daire, üçgen, kare olarak sıralanmış", "Süsleme şeridindeki sıra"],
  ["kolay", 5, "Büyüteci.", "Cetvel uzunluğu ölçer, teleskop uzak cisimlere bakmak için kullanılır", "Atölyedeki gözlem araçları"],
  ["kolay", 8, "Hoparlör simgeli oku düğmesini.", "Metni büyütmek yazıyı daha görünür yapar, yazdırmak kâğıda aktarır", "Tabletin okuma araçları"],
  ["kolay", 10, "Küpün, kendisine gelen ışığın bir kısmını engellemesi.", "İkinci çizimde lamba açık ve küp ışıkla perde arasına konmuş", "Işık, küp ve perde"],
  ["orta", 5, "Aracı, rampanın yüksekliğini ve bırakma noktasını.", "Karşılaştırılan özellik alt yüzey, bu yüzden keçe ile karton farklı kalmalı", "Yüzeyleri karşılaştırma"],
  ["orta", 8, "B; başlık büyük, anahtarda renk dışında şekil de var.", "B’nin büyük başlığı uzaktan daha kolay okunur", "İki sergi etiketi"],
  ["zor", 5, "C’yi seçip sunumda sanatçının adını yazmalı.", "A kendi çektiği fotoğraf olduğu için ilk koşula uymaz", "Sunuma görsel seçimi"],
  ["zor", 10, "A daha çok su tuttu; C’yi de 4 damlayla denemeli.", "A ve B aynı miktarda suyla denendi", "Bezlerin su tutma denemesi"],
];

for (const level of ['kolay', 'orta', 'zor']) {
  const model = tests.find(t => t.slug === `3-sinif-hayat-bilgisi-bilim-teknoloji-ve-sanat-${level}-test-1`);
  const expected = new Map(rows.filter(([l]) => l === level).map(([,n,key,evidence,title]) => [n, {key,evidence,title}]));
  test(`workshop evidence ${level}: varied clues and feedback at 320px`, async ({ page }) => {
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
          await pic.screenshot({ path: `${process.env.TESTCOZ_REVIEW_SHOTS}/workshop-${level}-${n}.png` });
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

test('workshop evidence is available on the printable worksheet', async ({ page }) => {
  await page.goto('/calisma-kagidi.html?sinif=3&ders=hayat-bilgisi&konu=bilim-teknoloji-ve-sanat&zorluk=zor&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  for (const n of [5, 10]) {
    const pic = page.locator(`#questions img[src$="bilim-teknoloji-ve-sanat-zor-test-1-soru-${n}.svg"]`);
    await expect(pic).toHaveCount(1);
    await expect(pic).toHaveAttribute('alt', n === 5 ? /Üç görsel|üç görsel/ : /Üç bez örneği/);
    await pic.scrollIntoViewIfNeeded();
    await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
