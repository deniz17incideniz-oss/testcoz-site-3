import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const rows = [
  ["kolay", 2, "badge", "I'm from Italy.", "‘Country’ ülke satırıdır"],
  ["kolay", 3, "pair", "Japanese", "aynı satırdaki ‘Nationality’ sütununa"],
  ["kolay", 5, "chat", "I'm from Germany.", "Soru Leo'nun ülkesini istiyor"],
  ["kolay", 7, "club", "Ana", "aynı satırdaki ada bak"],
  ["orta", 2, "two", "They are from Italy.", "‘they is’ kullanılmaz"],
  ["orta", 4, "swap", "I'm from France.", "ülke ‘France’, milliyet ‘French’"],
  ["orta", 6, "match", "May and Aya", "farklı yaşta olmak"],
  ["orta", 8, "missing", "Where are you from?", "isim sorusu bu cevaba uymaz"],
];

for (const level of ['kolay', 'orta']) {
  const model = tests.find(t => t.slug === `4-sinif-ingilizce-nationality-${level}-test-1`);
  const expected = new Map(rows.filter(([l]) => l === level).map(([,n,asset,key,evidence]) => [n, {asset,key,evidence}]));
  test(`nationality clues ${level}: varied clues and feedback at 320px`, async ({ page }) => {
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
        expect(q.image).toBe(`images/tests/g4-nationality-${row.asset}.svg`);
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
          await pic.screenshot({ path: `${process.env.TESTCOZ_REVIEW_SHOTS}/nationality-${level}-${n}.png` });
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src', `images/tests/g4-nationality-${row.asset}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  });
}

test('nationality clues are available on the printable worksheet', async ({ page }) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=ingilizce&konu=nationality&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-nationality-"]');
  await expect(diagrams).toHaveCount(4);
  await expect(diagrams.first()).toHaveAttribute('alt', /Country: Italy/);
  await expect(diagrams.last()).toHaveAttribute('alt', /Lena.*Germany/);
  for (const pic of await diagrams.all()) {
    await pic.scrollIntoViewIfNeeded();
    await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
