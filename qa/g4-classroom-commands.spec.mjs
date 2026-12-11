import { expect, test } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { tests } from '../scripts/load-bank.mjs';

const rows = [
  ["kolay", 1, "open-pages", "Look at page eleven, please.", "11 numaralı sayfayı"],
  ["kolay", 2, "hand", "Raise your hand.", "Görselde öğrenci oturmaya devam ediyor ama bir elini yukarı kaldırıyor"],
  ["kolay", 3, "window", "Close the window, please.", "Önce açık olan nesneyi bul: bu pencere, yani ‘window’"],
  ["kolay", 4, "door", "May I come in?", "Öğrenci sınıfın dışında ve içeri girmek istiyor"],
  ["kolay", 5, "board", "Clean the board, please.", "El silgiye uzanıyor ve tahtada silinecek yazı var"],
  ["kolay", 7, "queue", "Line up at the door.", "Öğrenciler masada oturmuyor veya tahtaya koşmuyor"],
  ["kolay", 8, "put-away", "In box A.", "kalemler A kutusunda"],
  ["orta", 1, "classroom-corners", "Put the book back.", "sanat köşesine ait"],
  ["orta", 3, "allowed-items", "A pencil and a ruler.", "‘Ask first’ bölümünde"],
  ["orta", 4, "order", "Write her name.", "‘Next’ bir sonraki adımı sorar"],
  ["orta", 5, "signs", "Don’t talk. / Raise your hand.", "‘From left to right’ soldan sağa bak demektir"],
  ["orta", 8, "borrow", "Can I borrow your eraser?", "Deniz’in kalemi var, eksik nesne silgi"],
  ["orta", 9, "pass-the-paper", "Desk A.", "pencereye bitişik sıra A"],
  ["zor", 1, "two-tasks", "Ece needs to clean the board. Bora needs to close the window.", "her öğrencinin boş kutusuna"],
  ["zor", 3, "work-modes", "Work by yourself and stay quiet.", "Ok ‘Quiet work’ kartını gösteriyor"],
  ["zor", 5, "desk-places", "Desk C.", "İki koşulu da C masası"],
  ["zor", 7, "board-pages", "Open the book at page 15 and write the words in the notebook.", "Defteri kapalı tutma kuralı A grubundadır"],
  ["zor", 9, "hands-and-turns", "Listen first, raise your hand, then wait for your turn.", "Öğretmenin işareti üçüncü karede"],
];

for (const level of ['kolay', 'orta', 'zor']) {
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
  await expect(diagrams).toHaveCount(7);
  await expect(diagrams.first()).toHaveAttribute('alt', /sağ sayfasında 11/);
  await expect(diagrams.nth(1)).toHaveAttribute('alt', /bir elini başının üstüne/);
  await expect(diagrams.nth(5)).toHaveAttribute('alt', /arka arkaya/);
  await expect(diagrams.last()).toHaveAttribute('alt', /A’da üç kalem/);
  for (const pic of await diagrams.all()) {
    await pic.scrollIntoViewIfNeeded();
    await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});

test('hard classroom worksheet preserves the visual clues and complete alternative text', async ({ page }) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=ingilizce&konu=classroom-rules&zorluk=zor&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-classroom-"]');
  await expect(diagrams).toHaveCount(5);
  await expect(diagrams.first()).toHaveAttribute('alt', /Clean the board henüz yapılmadı/);
  await expect(diagrams.last()).toHaveAttribute('alt', /Öğretmen Arda’ya konuşma sırasını veriyor/);
  for (const pic of await diagrams.all()) {
    await pic.scrollIntoViewIfNeeded();
    await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});

test('Classroom Rules Hard Test 2 distinguishes which objects and actions are requested', async ({ page }) => {
  await page.route('https://**/*', route => route.abort());
  await page.setViewportSize({ width: 320, height: 800 });
  const model = tests.find(t => t.slug === '4-sinif-ingilizce-classroom-rules-zor-test-2');
  const revised = new Map([
    [1, ["Turn the lights on and leave the blinds closed.", "jaluziler kapalıdır"]],
    [6, ["Keep the drawing and return the paintbrush to the shelf.", "fırça rafa döner"]],
    [7, ["Close the door only.", "Değişmesi gereken yalnızca kapıdır"]],
    [8, ["shelf", "‘New word’ kutusunun altında"]],
  ]);
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link', { name: 'Teste Başla', exact: true }).click();
  for (const [i,q] of model.questions.entries()) {
    const row = revised.get(i);
    if (row) expect(q.choices[q.correctAnswer]).toBe(row[0]);
    if (i === 8) {
      const pic = page.locator('#questionArea img.question-image');
      await expect(pic).toBeVisible();
      await expect(pic).toHaveAttribute('alt', /Date kutusunda 12 May, New word kutusunda shelf/);
      await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
      if (process.env.TESTCOZ_REVIEW_SHOTS) {
        await pic.screenshot({ path: process.env.TESTCOZ_REVIEW_SHOTS + '/classroom-hard2-board.png' });
      }
    }
    await page.locator('[data-choice="' + (row ? (q.correctAnswer + 1) % 4 : q.correctAnswer) + '"]').click();
    await page.locator('#nextQuestion').click();
  }
  const feedback = page.locator('.wrong-item');
  await expect(feedback).toHaveCount(revised.size);
  for (const [i,[key,evidence]] of [...revised.values()].entries()) {
    await expect(feedback.nth(i).locator('.val-correct')).toHaveText(key);
    await expect(feedback.nth(i)).toContainText(evidence);
  }
});
