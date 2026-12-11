import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const rows = [
  ["kolay", 1, "fly", "Nova can fly.", "iki çatı arasından"],
  ["kolay", 3, "catch", "Piko can catch a ball.", "topu elleriyle yakalıyor"],
  ["kolay", 5, "jump", "Rumi can jump over a box.", "kutunun öbür yanına"],
  ["kolay", 8, "own-tools", "Luma has got a ruler.", "çizgili uzun nesne"],
  ["orta", 2, "abilities", "They can jump.", "iki karakter için de ‘Yes’"],
  ["orta", 4, "tasks", "Rumi, because Rumi can swim.", "göleti geçme görevi yüzme gerektiriyor"],
  ["orta", 6, "match-tools", "Piko has got a camera and can take photos.", "A çantası Piko’nun"],
  ["orta", 8, "crossing", "Luma", "yüzebilmek ve çanta taşıyabilmek"],
  ["zor", 1, "bridge-team", "Nova carries the box, then Piko opens the door.", "mavi anahtar ise Piko’da"],
  ["zor", 3, "one-missing", "Nova and Luma", "her birinde en az bir ‘Yes’"],
  ["zor", 4, "bike-not-skill", "Rumi", "Has got a bike: No"],
  ["zor", 6, "tool-swap", "Piko takes A and Nova takes B.", "gitar B çantasında"],
  ["zor", 8, "strip", "Rumi can climb, but can't lift this box.", "kutuyu kaldıramadığı"],
  ["zor", 9, "band", "Nova", "hem Sing hem Play the guitar"],
];

for (const level of ['kolay', 'orta', 'zor']) {
  const model = tests.find(t => t.slug === `4-sinif-ingilizce-cartoon-characters-${level}-test-1`);
  const expected = new Map(rows.filter(([l]) => l === level).map(([,n,asset,key,evidence]) => [n, {asset,key,evidence}]));
  test(`cartoon-characters clues ${level}: varied clues and feedback at 320px`, async ({ page }) => {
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
        expect(q.image).toBe(`images/tests/g4-cartoon-${row.asset}.svg`);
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
          await pic.screenshot({ path: `${process.env.TESTCOZ_REVIEW_SHOTS}/cartoon-characters-${level}-${n}.png` });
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src', `images/tests/g4-cartoon-${row.asset}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  });
}

test('cartoon-characters clues are available on the printable worksheet', async ({ page }) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=ingilizce&konu=cartoon-characters&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-cartoon-"]');
  await expect(diagrams).toHaveCount(4);
  await expect(diagrams.first()).toHaveAttribute('alt', /iki çatı arasındaki boşluğun/);
  await expect(diagrams.last()).toHaveAttribute('alt', /Luma.*cetvel.*Piko/);
  for (const pic of await diagrams.all()) {
    await pic.scrollIntoViewIfNeeded();
    await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});

test('Cartoon Characters Hard Test 2 checks the new illustrated clues and the meaning task', async ({ page }) => {
  const model = tests.find(t => t.slug === '4-sinif-ingilizce-cartoon-characters-zor-test-2');
  const revised = new Map([
    [0, ["Nova’s card", /Nova.*Can fly: Yes.*Luma/]],
    [6, ["The rabbit can jump but cannot fly.", null]],
    [8, ["Nilo can swim and carry a shell.", /Nilo.*deniz kabuğu/]],
  ]);
  await page.route('https://**/*', route => route.abort());
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link', { name: 'Teste Başla', exact: true }).click();
  for (const [i,q] of model.questions.entries()) {
    const expected = revised.get(i);
    if (expected) {
      expect(q.choices[q.correctAnswer]).toBe(expected[0]);
      if (expected[1]) {
        const pic = page.locator('#questionArea img.question-image');
        await expect(pic).toBeVisible();
        await expect(pic).toHaveAttribute('alt', expected[1]);
        await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth === 440)).toBe(true);
        if (process.env.TESTCOZ_REVIEW_SHOTS) {
          await pic.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
          await pic.screenshot({ path: `${process.env.TESTCOZ_REVIEW_SHOTS}/cartoon-characters-zor2-${i+1}.png` });
        }
      }
    }
    await page.locator(`[data-choice="${expected ? (q.correctAnswer + 1) % 4 : q.correctAnswer}"]`).click();
    await page.locator('#nextQuestion').click();
  }
  const errors = page.locator('.wrong-item');
  await expect(errors).toHaveCount(3);
  for (const [i,[,expected]] of [...revised].entries()) {
    await expect(errors.nth(i).locator('.val-correct')).toHaveText(expected[0]);
  }
});

test('Cartoon Characters hard worksheets show illustrations with text alternatives', async ({ page }) => {
  for (const [number, prefix, count] of [[1, 'g4-cartoon-', 6], [2, '4-sinif-ingilizce-cartoon-characters-zor-test-2-soru-', 2]]) {
    await page.goto(`/calisma-kagidi.html?sinif=4&ders=ingilizce&konu=cartoon-characters&zorluk=zor&test=${number}`);
    await expect(page.locator('#printButton')).toBeEnabled();
    const pics = page.locator(`#questions img[src*="${prefix}"]`);
    await expect(pics).toHaveCount(count);
    for (const pic of await pics.all()) {
      await pic.scrollIntoViewIfNeeded();
      await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0 && el.alt.length > 40)).toBe(true);
    }
  }
});
