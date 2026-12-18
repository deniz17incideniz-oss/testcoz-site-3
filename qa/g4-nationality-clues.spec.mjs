import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const rows = [
  ["kolay", 2, "badge", "I'm from Italy.", "‘Country’ ülke satırıdır"],
  ["kolay",3,"pair","I am Japanese.","Milliyeti anlatmak için Japan satırındaki Japanese sözcüğünü kullanırız"],
  ["kolay", 5, "chat", "I'm from Germany.", "Soru Leo'nun ülkesini istiyor"],
  ["kolay", 7, "club", "Ana is from Spain.", "Panoda Ana ile Spain eşleşmiş"],
  ["orta", 2, "two", "They are from Italy.", "‘they is’ kullanılmaz"],
  ["orta", 4, "swap", "I'm from France.", "ülke ‘France’, milliyet ‘French’"],
  ["orta", 6, "match", "May and Aya", "farklı yaşta olmak"],
  ["orta", 8, "missing", "Where are you from?", "isim sorusu bu cevaba uymaz"],
  ["zor", 1, "visitor-pairs", "Ana and Mei", "‘Lives in’ sütununa bak"],
  ["zor", 3, "pair-intro", "We're from Italy. We're Italian.", "İkisi birlikte konuştuğu için"],
  ["zor", 4, "interview-check", "Where are you from? / What nationality are you?", "Soruların sırasını değiştirince"],
  ["zor", 6, "join-clubs", "Hugo and Noah", "yanında France yazıyor"],
  ["zor", 8, "only-known", "Alba lives in Spain.", "‘From’ satırı boş"],
  ["zor", 9, "editor", "Leo is from Germany.", "‘From’dan sonra Germany"],
];

for (const level of ['kolay', 'orta', 'zor']) {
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

test('Nationality Hard Test 2 replaces the off-topic direction picture', async ({ page }) => {
  const model = tests.find(t => t.slug === '4-sinif-ingilizce-nationality-zor-test-2');
  const q = model.questions[6];
  expect(q.choices[q.correctAnswer]).toBe('Rita is from France and Ivo is from Italy.');
  await page.route('https://**/*', route => route.abort());
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link', { name: 'Teste Başla', exact: true }).click();
  for (const [i, item] of model.questions.entries()) {
    if (i === 6) {
      const pic = page.locator('#questionArea img.question-image');
      await expect(pic).toBeVisible();
      await expect(pic).toHaveAttribute('alt', /Rita.*France.*Ivo.*Italy/);
      await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth === 440)).toBe(true);
      if (process.env.TESTCOZ_REVIEW_SHOTS) {
        await pic.evaluate(el => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
        await pic.screenshot({ path: `${process.env.TESTCOZ_REVIEW_SHOTS}/nationality-zor2-7.png` });
      }
    }
    await page.locator(`[data-choice="${i === 6 ? (item.correctAnswer + 1) % 4 : item.correctAnswer}"]`).click();
    await page.locator('#nextQuestion').click();
  }
  await expect(page.locator('.wrong-item')).toHaveCount(1);
  await expect(page.locator('.wrong-item .val-correct')).toHaveText(q.choices[q.correctAnswer]);
  await expect(page.locator('.wrong-item')).toContainText('Ülkeler karışmamalı.');
});

test('both Nationality hard worksheets use the right illustrated questions', async ({ page }) => {
  for (const [number, selector, count] of [[1, 'g4-nationality-', 6], [2, '4-sinif-ingilizce-nationality-zor-test-2-soru-7.svg', 1]]) {
    await page.goto(`/calisma-kagidi.html?sinif=4&ders=ingilizce&konu=nationality&zorluk=zor&test=${number}`);
    await expect(page.locator('#printButton')).toBeEnabled();
    const diagrams = page.locator(`#questions img[src*="${selector}"]`);
    await expect(diagrams).toHaveCount(count);
    for (const pic of await diagrams.all()) {
      await pic.scrollIntoViewIfNeeded();
      await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0 && el.alt.length > 40)).toBe(true);
    }
  }
});
