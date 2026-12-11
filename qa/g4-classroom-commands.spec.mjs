import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { tests } from '../scripts/load-bank.mjs';

const rows = [
  ["kolay", 2, "hand", "Raise your hand.", "Görselde öğrenci oturmaya devam ediyor ama bir elini yukarı kaldırıyor"],
  ["kolay", 3, "window", "Close the window, please.", "Önce açık olan nesneyi bul: bu pencere, yani ‘window’"],
  ["kolay", 4, "door", "May I come in?", "Öğrenci sınıfın dışında ve içeri girmek istiyor"],
  ["kolay", 5, "board", "Clean the board, please.", "El silgiye uzanıyor ve tahtada silinecek yazı var"],
  ["kolay", 7, "queue", "Line up at the door.", "Öğrenciler masada oturmuyor veya tahtaya koşmuyor"],
  ["orta", 4, "order", "Write her name.", "‘Next’ bir sonraki adımı sorar"],
  ["orta", 5, "signs", "Don’t talk. / Raise your hand.", "‘From left to right’ soldan sağa bak demektir"],
  ["orta", 8, "borrow", "Can I borrow your eraser?", "Deniz’in kalemi var, eksik nesne silgi"],
];

for (const level of ['kolay', 'orta']) {
  const model = tests.find(t => t.slug === `4-sinif-ingilizce-classroom-rules-${level}-test-1`);
  const expected = new Map(rows.filter(([l]) => l === level).map(([,n,asset,key,evidence]) => [n, {asset,key,evidence}]));
  test(`classroom commands ${level}: varied clues and feedback at 320px`, async ({ page }) => {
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
        expect(q.image).toBe(`images/tests/g4-classroom-${row.asset}.svg`);
        const svg = readFileSync(new URL('../' + q.image, import.meta.url), 'utf8');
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
          await pic.screenshot({ path: `${process.env.TESTCOZ_REVIEW_SHOTS}/classroom-${level}-${n}.png` });
        }
      }
      await page.locator(`[data-choice="${row ? (q.correctAnswer + 1) % 4 : q.correctAnswer}"]`).click();
      await page.locator('#nextQuestion').click();
    }
    const feedback = page.locator('.wrong-item');
    await expect(feedback).toHaveCount(expected.size);
    for (const [i,[,row]] of [...expected].entries()) {
      await expect(feedback.nth(i).locator('.val-correct')).toHaveText(row.key);
      await expect(feedback.nth(i)).toContainText(row.evidence);
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src', `images/tests/g4-classroom-${row.asset}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  });
}

test('classroom commands are available on the printable worksheet', async ({ page }) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=ingilizce&konu=classroom-rules&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-classroom-"]');
  await expect(diagrams).toHaveCount(5);
  await expect(diagrams.first()).toHaveAttribute('alt', /bir elini başının üstüne/);
  await expect(diagrams.last()).toHaveAttribute('alt', /arka arkaya/);
  for (const pic of await diagrams.all()) {
    await pic.scrollIntoViewIfNeeded();
    await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
