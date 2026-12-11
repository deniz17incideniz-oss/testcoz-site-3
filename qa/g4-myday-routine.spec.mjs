import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const rows = [
  ["kolay", 2, "half-past-five", "It’s half past five.", "son geçtiği saat 5"],
  ["kolay", 6, "bedtime-step", "She brushes her teeth.", "İlk karede Mia’nın elinde diş fırçası"],
  ["kolay", 8, "school-bus-board", "07:40", "07.25 şehir otobüsüne"],
  ["orta", 3, "quarter-to-four", "Clock B.", "akrep 4’e yaklaşır"],
  ["orta", 6, "two-reading-days", "She reads at half past four on Monday and at five on Wednesday.", "iki zamanı da doğru günle"],
  ["orta", 9, "before-after-class", "She reads before class and has a snack after class.", "ara öğün 09.45’te"],
  ["zor", 1, "lunch-window", "Deniz.", "Tam 13.00, 13.00’ten önce değildir"],
  ["zor", 5, "practice-and-homework", "Thursday only.", "Yalnız perşembe uyar"],
  ["zor", 6, "before-the-bus", "She packs her bag.", "07.25’te"],
  ["zor", 9, "two-school-clocks", "Ege goes to school at half past seven, before Ada.", "7.30, 8.00’den önce"],
];

for (const level of ['kolay', 'orta', 'zor']) {
  const model = tests.find(t => t.slug === `4-sinif-ingilizce-my-day-${level}-test-1`);
  const expected = new Map(rows.filter(([l]) => l === level).map(([,n,asset,key,evidence]) => [n, {asset,key,evidence}]));
  test(`my-day clues ${level}: varied clues and feedback at 320px`, async ({ page }) => {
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
        expect(q.image).toBe(`images/tests/g4-myday-${row.asset}.svg`);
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
          await pic.screenshot({ path: `${process.env.TESTCOZ_REVIEW_SHOTS}/my-day-${level}-${n}.png` });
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src', `images/tests/g4-myday-${row.asset}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  });
}

test('my-day clues are available on the printable worksheet', async ({ page }) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=ingilizce&konu=my-day&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-myday-"]');
  await expect(diagrams).toHaveCount(6);
  await expect(diagrams.first()).toHaveAttribute('alt', /uzun kol 3’ü gösteriyor/);
  await expect(diagrams.last()).toHaveAttribute('alt', /School bus satırında 07.40/);
  for (const pic of await diagrams.all()) {
    await pic.scrollIntoViewIfNeeded();
    await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});

test('My Day Hard Test 2 ties time and routine answers to the given evidence', async ({ page }) => {
  await page.route('https://**/*', route => route.abort());
  await page.setViewportSize({ width: 320, height: 800 });
  const model = tests.find(t => t.slug === '4-sinif-ingilizce-my-day-zor-test-2');
  const revised = new Map([
    [0, ["It’s quarter to eight. School hasn’t started.", "clock-before-school", "akrep 7 ile 8 arasında", "Okul 8.00’de başladığı"]],
    [2, ["Efe washes his face before school.", null, null, "Efe’nin verdiği sıraya"]],
    [7, ["Ada has breakfast in the morning and reads in the evening.", "morning-evening-plan", "Morning: Have breakfast", "kahvaltıyı sabaha"]],
    [9, ["8:30 p.m.", null, null, "8’i 30 dakika"]],
  ]);
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link', { name: 'Teste Başla', exact: true }).click();
  for (const [i,q] of model.questions.entries()) {
    const row = revised.get(i);
    if (row) {
      const [key, asset, alt] = row;
      expect(q.choices[q.correctAnswer]).toBe(key);
      if (asset) {
        expect(q.image).toBe('images/tests/g4-myday-zor-test-2-' + asset + '.svg');
        const pic = page.locator('#questionArea img.question-image');
        await expect(pic).toBeVisible();
        expect(await pic.getAttribute('alt')).toContain(alt);
        await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
        if (process.env.TESTCOZ_REVIEW_SHOTS) {
          await pic.screenshot({ path: process.env.TESTCOZ_REVIEW_SHOTS + '/my-day-hard2-' + (i+1) + '.png' });
        }
      }
    }
    await page.locator('[data-choice="' + (row ? (q.correctAnswer + 1) % 4 : q.correctAnswer) + '"]').click();
    await page.locator('#nextQuestion').click();
  }
  const feedback = page.locator('.wrong-item');
  await expect(feedback).toHaveCount(revised.size);
  for (const [i,[key,,,reason]] of [...revised.values()].entries()) {
    await expect(feedback.nth(i).locator('.val-correct')).toHaveText(key);
    await expect(feedback.nth(i)).toContainText(reason);
  }
});
