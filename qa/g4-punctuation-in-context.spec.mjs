import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const rows = [
  ["kolay", 1, "poster-question", "2. satır", "2. satırın sonundaki soru işareti"],
  ["kolay", 3, "shopping-list", "Virgül (,)", "ilk iki ürünü ayırır"],
  ["kolay", 5, "name-message", "Kesme işareti (’)", "“Elif’e”"],
  ["kolay", 8, "date-notice", "17.05.2027", "06.04.2027"],
  ["orta", 1, "invite-cards", "B kartı; “misin” yanıt istiyor ve soru işareti eksik.", "C kartı yeri bildirir"],
  ["orta", 3, "trip-record", "Kesme işareti ve nokta", "“Ankara’ya” biçiminde"],
  ["orta", 5, "comma-roles", "1. satırda seslenişi, 2. satırda listedeki sözcükleri ayırır.", "defter ve cetvel"],
  ["orta", 7, "unfinished-chat", "Asya’nın sözüne üç nokta, Efe’nin sorusuna soru işareti", "sözün yarım kaldığını"],
  ["zor", 1, "same-words", "A notunda; virgül seslenilen kişiyi ayırır.", "tırnak içindeki “Zeynep”"],
  ["zor", 3, "ordinal-quantity", "A’da rakamdan sonra nokta var; B’de rakamın yanında “adet” yazıyor.", "“dördüncü” diye okunur"],
  ["zor", 5, "address-vs-subject", "A’da virgül kullanılır; B’de işaret kullanılmaz.", "onun adı cümlenin öznesi"],
  ["zor", 7, "exact-quote", "Bora “Hangi oyunu seçelim?” diye sordu.", "kapanış tırnağından önce"],
  ["zor", 9, "pause-or-stop", "Üç nokta, nokta", "adres bilgisi tamamlanmıştır"],
];

for (const level of ['kolay', 'orta', 'zor']) {
  const model = tests.find(t => t.slug === `4-sinif-turkce-noktalama-isaretleri-${level}-test-1`);
  const expected = new Map(rows.filter(([l]) => l === level).map(([,n,asset,key,evidence]) => [n, {asset,key,evidence}]));
  test(`punctuation in context ${level}: varied clues and feedback at 320px`, async ({ page }) => {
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
        expect(q.image).toBe(`images/tests/g4-punct-${row.asset}.svg`);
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
          await pic.screenshot({ path: `${process.env.TESTCOZ_REVIEW_SHOTS}/punct-${level}-${n}.png` });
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src', `images/tests/g4-punct-${row.asset}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  });
}


test('Punctuation worksheets include all visual evidence with full alternative text', async ({page}) => {
  for (const level of ['kolay','orta','zor']) {
    await page.goto('/calisma-kagidi.html?sinif=4&ders=turkce&konu=noktalama-isaretleri&zorluk=' + level + '&test=1');
    await expect(page.locator('#printButton')).toBeEnabled();
    const pics = page.locator('#questions img[src*="g4-punct-"]');
    await expect(pics).toHaveCount(level === "zor" ? 5 : 4);
    const model = tests.find(t => t.slug === '4-sinif-turkce-noktalama-isaretleri-' + level + '-test-1');
    const illustrated = model.questions.filter(q => q.image);
    for (const [i,pic] of (await pics.all()).entries()) {
      await pic.scrollIntoViewIfNeeded();
      await expect(pic).toHaveAttribute('alt', illustrated[i].imageAlt);
      await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  }
});
