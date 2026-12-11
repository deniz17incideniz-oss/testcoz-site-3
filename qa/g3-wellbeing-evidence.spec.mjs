import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { tests } from '../scripts/load-bank.mjs';

const rows = [
  ["kolay", 2, "Ortadaki Bora etiketli matarayı.", "Üç matara birbirine benzediği için biçime bakmak yeterli değil", "Üç benzer matara"],
  ["kolay", 5, "Yağmurluğunu.", "Saatlerin hepsinde aynı hava gösterilmiyor", "Bahçe gezisi için hava panosu"],
  ["kolay", 8, "B sandalyesini seçip A’yı olduğu yerde bırakmalı.", "Uyarı A sandalyesine ait ve kısa süre kullanım için de geçerli", "İki sınıf sandalyesi"],
  ["kolay", 10, "Çizime dönmeden önce kısa ara verir.", "İlk kutu zaten tamamlanmış", "Ekranlı çalışmada ara"],
  ["orta", 5, "B’yi seçmek; kuraldaki iki malzeme de var.", "Not iki malzeme istiyor: su ve sabun", "Lavabolardaki malzemeler"],
  ["orta", 8, "C’yi; konuşmaya izin var ve öğretmen görülüyor.", "A’da konuşmaya izin var ama öğretmen görünmüyor", "Teneffüste konuşma alanları"],
  ["zor", 5, "B; gereken bilgiler var, ev adresi yok.", "Not ilk ad ve çalışma konusu olmak üzere iki bilgi istiyor", "Herkese açık sergi afişi"],
  ["zor", 8, "Masada oturup kesmek, sonra makası kapatıp kutuya bırakmak.", "İlk kural kesmeye başlamadan önce masada oturmayı gerektiriyor", "Atölyede iki kullanım kuralı"],
];

for (const level of ['kolay', 'orta', 'zor']) {
  const model = tests.find(t => t.slug === `3-sinif-hayat-bilgisi-sagligim-ve-guvenligim-${level}-test-1`);
  const expected = new Map(rows.filter(([l]) => l === level).map(([,n,key,evidence,title]) => [n, {key,evidence,title}]));
  test(`wellbeing evidence ${level}: varied clues and feedback at 320px`, async ({ page }) => {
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
          await pic.screenshot({ path: `${process.env.TESTCOZ_REVIEW_SHOTS}/wellbeing-${level}-${n}.png` });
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

test('wellbeing evidence is available on the printable worksheet', async ({ page }) => {
  await page.goto('/calisma-kagidi.html?sinif=3&ders=hayat-bilgisi&konu=sagligim-ve-guvenligim&zorluk=zor&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  for (const n of [5, 8]) {
    const pic = page.locator(`#questions img[src$="sagligim-ve-guvenligim-zor-test-1-soru-${n}.svg"]`);
    await expect(pic).toHaveCount(1);
    await expect(pic).toHaveAttribute('alt', n === 5 ? /Herkese açık sergisi|herkese açık sergisi/ : /atölye notu/);
    await pic.scrollIntoViewIfNeeded();
    await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
