import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const rows = [
  ["kolay", 1, "bike", "Riding a bike", "pedallı iki tekerlekli"],
  ["kolay", 3, "kite", "I fly a kite.", "uçurtma havada"],
  ["kolay", 5, "liked", "I like playing chess.", "Tenis ise ‘Don’t like’"],
  ["kolay", 8, "music", "Listening to music", "Kulaklık bir müzik çalara bağlı"],
  ["orta", 2, "votes", "Ece and Can", "kitap simgeli sütunu bul"],
  ["orta", 4, "after-school", "Let's go to the art club.", "aynı saat var"],
  ["orta", 6, "comic-bench", "Reading comics", "cevabı ‘Ben de!’ demektir"],
  ["orta", 8, "profiles", "Riding a bike", "Bisiklet her iki kartta da var"],
  ["zor", 1, "club-schedule", "Chess on Monday", "uygun günlere bak"],
  ["zor", 3, "choice-grid", "Let's draw pictures.", "üç ‘Yes’ var"],
  ["zor", 5, "park-plan", "Let's fly a kite.", "yani kapalı"],
  ["zor", 6, "two-replies", "Efe likes cycling, but Lara likes skating.", "İki tercih farklı"],
  ["zor", 8, "hobby-tally", "Drawing and Cycling", "dört, resim ve bisiklet altışar oy"],
  ["zor", 9, "reply-cards", "Ada likes reading comics, but Kerem doesn't.", "Ada’nın çizim tercihi hakkında bilgi yok"],
];

for (const level of ['kolay', 'orta', 'zor']) {
  const model = tests.find(t => t.slug === `4-sinif-ingilizce-free-time-${level}-test-1`);
  const expected = new Map(rows.filter(([l]) => l === level).map(([,n,asset,key,evidence]) => [n, {asset,key,evidence}]));
  test(`free-time clues ${level}: varied clues and feedback at 320px`, async ({ page }) => {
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
        expect(q.image).toBe(`images/tests/g4-freetime-${row.asset}.svg`);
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
          await pic.screenshot({ path: `${process.env.TESTCOZ_REVIEW_SHOTS}/free-time-${level}-${n}.png` });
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src', `images/tests/g4-freetime-${row.asset}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  });
}

test('free-time clues are available on the printable worksheet', async ({ page }) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=ingilizce&konu=free-time&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-freetime-"]');
  await expect(diagrams).toHaveCount(4);
  await expect(diagrams.first()).toHaveAttribute('alt', /ayağı pedala uzanıyor/);
  await expect(diagrams.last()).toHaveAttribute('alt', /kulaklık takıyor/i);
  for (const pic of await diagrams.all()) {
    await pic.scrollIntoViewIfNeeded();
    await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});

test('Free Time Hard Test 2 requires comparing both hobby cards', async ({ page }) => {
  const model = tests.find(t => t.slug === '4-sinif-ingilizce-free-time-zor-test-2');
  const q = model.questions[1];
  expect(q.choices[q.correctAnswer]).toBe('Watching cartoons');
  await page.route('https://**/*', route => route.abort());
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link', { name: 'Teste Başla', exact: true }).click();
  for (const [i, item] of model.questions.entries()) {
    if (i === 1) {
      const pic = page.locator('#questionArea img.question-image');
      await expect(pic).toBeVisible();
      await expect(pic).toHaveAttribute('alt', /Nisa.*reading books.*Arda.*playing chess/);
      await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth === 440)).toBe(true);
      if (process.env.TESTCOZ_REVIEW_SHOTS) {
        await pic.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
        await pic.screenshot({ path: `${process.env.TESTCOZ_REVIEW_SHOTS}/free-time-zor2-2.png` });
      }
    }
    await page.locator(`[data-choice="${i === 1 ? (item.correctAnswer + 1) % 4 : item.correctAnswer}"]`).click();
    await page.locator('#nextQuestion').click();
  }
  await expect(page.locator('.wrong-item')).toHaveCount(1);
  await expect(page.locator('.wrong-item .val-correct')).toHaveText(q.choices[q.correctAnswer]);
  await expect(page.locator('.wrong-item')).toContainText('İki kartta ortak olan tek etkinlik');
});

test('both Free Time hard worksheets use the right illustrated questions', async ({ page }) => {
  for (const [number, selector, count] of [[1, 'g4-freetime-', 6], [2, '4-sinif-ingilizce-free-time-zor-test-2-soru-2.svg', 1]]) {
    await page.goto(`/calisma-kagidi.html?sinif=4&ders=ingilizce&konu=free-time&zorluk=zor&test=${number}`);
    await expect(page.locator('#printButton')).toBeEnabled();
    const diagrams = page.locator(`#questions img[src*="${selector}"]`);
    await expect(diagrams).toHaveCount(count);
    for (const pic of await diagrams.all()) {
      await pic.scrollIntoViewIfNeeded();
      await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0 && el.alt.length > 40)).toBe(true);
    }
  }
});
