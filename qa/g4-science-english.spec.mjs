import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const rows = [
  ["kolay", 1, "pour", "Pour water into cup B.", "Su A’dan çıkıyor"],
  ["kolay", 3, "tool", "C", "Cetvelin altında C"],
  ["kolay", 5, "fold", "Fold the paper.", "ortadaki çizgi boyunca"],
  ["kolay", 8, "count", "Four.", "Orada dört taş var"],
  ["orta", 2, "leaf", "Leaf A.", "B yaprağı uzun"],
  ["orta", 4, "steps", "Observe the leaf, draw it, then write its colour.", "Üçüncüde renk yazılıyor"],
  ["orta", 6, "measure", "5 cm", "Aradaki uzaklık 5 cm"],
  ["orta", 8, "compare", "Card B only.", "B’de 4 üçgen ve 2 daire"],
  ["zor", 1, "checklist", "Draw the smaller leaf.", "Kâğıt hâlâ boş"],
  ["zor", 3, "shelves", "Box B.", "İki araç yalnız B"],
  ["zor", 4, "dry-wet", "Only paper A became wet.", "nasıl ıslandığını söylemez"],
  ["zor", 6, "offset", "Strip B is 1 cm longer than strip A.", "7 − 2 = 5 cm"],
  ["zor", 8, "three-notes", "Ela’s drawing.", "İki koşulu da Ela"],
  ["zor", 9, "same-rule", "Card B.", "B’de 3’ten 5’e"],
];

for (const level of ['kolay', 'orta', 'zor']) {
  const model = tests.find(t => t.slug === `4-sinif-ingilizce-fun-with-science-${level}-test-1`);
  const expected = new Map(rows.filter(([l]) => l === level).map(([,n,asset,key,evidence]) => [n, {asset,key,evidence}]));
  test(`fun-with-science clues ${level}: varied clues and feedback at 320px`, async ({ page }) => {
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
        expect(q.image).toBe(`images/tests/g4-science-english-${row.asset}.svg`);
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
          await pic.screenshot({ path: `${process.env.TESTCOZ_REVIEW_SHOTS}/fun-with-science-${level}-${n}.png` });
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src', `images/tests/g4-science-english-${row.asset}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  });
}

test('fun-with-science clues are available on the printable worksheet', async ({ page }) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=ingilizce&konu=fun-with-science&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-science-english-"]');
  await expect(diagrams).toHaveCount(4);
  await expect(diagrams.first()).toHaveAttribute('alt', /A’nın ağzından çıkan su/);
  await expect(diagrams.last()).toHaveAttribute('alt', /B kabında dört taş/);
  for (const pic of await diagrams.all()) {
    await pic.scrollIntoViewIfNeeded();
    await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});

test('Fun with Science Hard Test 2 uses both signs and gives a complete alternative description', async ({ page }) => {
  await page.route('https://**/*', route => route.abort());
  await page.setViewportSize({ width: 320, height: 800 });
  const model = tests.find(t => t.slug === '4-sinif-ingilizce-fun-with-science-zor-test-2');
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link', { name: 'Teste Başla', exact: true }).click();
  for (const [i,q] of model.questions.entries()) {
    if (i === 1) {
      expect(q.choices[q.correctAnswer]).toBe('C and D.');
      const pic = page.locator('#questionArea img.question-image');
      await expect(pic).toBeVisible();
      await expect(pic).toHaveAttribute('alt', /C’nin içinde fotoğraf makinesi, D’nin içinde cep telefonu/);
      await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
      if (process.env.TESTCOZ_REVIEW_SHOTS) await pic.screenshot({ path: `${process.env.TESTCOZ_REVIEW_SHOTS}/fun-with-science-zor-2-test2.png` });
    }
    await page.locator(`[data-choice="${i === 1 ? 0 : q.correctAnswer}"]`).click();
    await page.locator('#nextQuestion').click();
  }
  const feedback = page.locator('.wrong-item');
  await expect(feedback).toHaveCount(1);
  await expect(feedback.locator('.val-correct')).toHaveText('C and D.');
  await expect(feedback).toContainText('iki yönergeyi birlikte karşılayan');
});
