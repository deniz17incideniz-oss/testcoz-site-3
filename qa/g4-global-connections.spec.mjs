import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const rows = [
  ["kolay", 1, "school-meet", "İki okul farklı ülkelerden katılıyor.", "biri Türkiye’de, diğeri Portekiz’de"],
  ["kolay", 3, "bag-route", "Çanta", "okun başladığı ülkeyi"],
  ["kolay", 5, "exhibition", "Sesli selamlar", "farklı dillerde selamlaşma kayıtları"],
  ["kolay", 7, "aid-list", "Mavi Grup", "Su Mavi Grup’un satırında"],
  ["orta", 1, "fabric-routes", "Türkiye’den Mısır’a iplik, Mısır’dan Türkiye’ye kumaş", "İkinci ok ters yöndedir"],
  ["orta", 3, "games-compare", "İkisinde de sıra beklenir.", "Sıra beklemek ikisinde de yazar"],
  ["orta", 5, "guest-plans", "B Grubu", "B iki dilli, C tek dilli"],
  ["orta", 7, "aid-gaps", "4 kutu su", "10 − 6 = 4"],
  ["zor", 1, "exchange-plans", "A planı", "roller ikinci turda değişiyor"],
  ["zor", 3, "detour", "Liman → Tepe → Göl", "Liman’dan Tepe’ye, sonra Tepe’den Göl’e"],
  ["zor", 5, "return-log", "Boyalar Romanya’ya", "gidiş yolu tersine döner"],
  ["zor", 7, "needs-balance", "Battaniye", "battaniye 9 − 3 = 6"],
  ["zor", 9, "contact-modes", "1 ve 2", "iki okul farklı yerlerden bağlanıyor"],
];

for (const level of ['kolay', 'orta', 'zor']) {
  const model = tests.find(t => t.slug === `4-sinif-sosyal-bilgiler-kuresel-baglantilar-${level}-test-1`);
  const expected = new Map(rows.filter(([l]) => l === level).map(([,n,asset,key,evidence]) => [n, {asset,key,evidence}]));
  test(`global connections ${level}: varied clues and feedback at 320px`, async ({ page }) => {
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
        expect(q.image).toBe(`images/tests/g4-global-${row.asset}.svg`);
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
          await pic.screenshot({ path: `${process.env.TESTCOZ_REVIEW_SHOTS}/global-${level}-${n}.png` });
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src', `images/tests/g4-global-${row.asset}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  });
}


test('Global Connections worksheets include all visual evidence with full alternative text', async ({page}) => {
  for (const level of ['kolay','orta','zor']) {
    await page.goto('/calisma-kagidi.html?sinif=4&ders=sosyal-bilgiler&konu=kuresel-baglantilar&zorluk=' + level + '&test=1');
    await expect(page.locator('#printButton')).toBeEnabled();
    const pics = page.locator('#questions img[src*="g4-global-"]');
    await expect(pics).toHaveCount(level === "zor" ? 5 : 4);
    const model = tests.find(t => t.slug === '4-sinif-sosyal-bilgiler-kuresel-baglantilar-' + level + '-test-1');
    const illustrated = model.questions.filter(q => q.image);
    for (const [i,pic] of (await pics.all()).entries()) {
      await pic.scrollIntoViewIfNeeded();
      await expect(pic).toHaveAttribute('alt', illustrated[i].imageAlt);
      await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  }
});

test('Global Connections Hard Test 2 explains evidence and rejects sweeping generalizations', async ({page}) => {
  await page.route('https://**/*', route => route.abort());
  await page.setViewportSize({width: 320, height: 800});
  const model = tests.find(t => t.slug === '4-sinif-sosyal-bilgiler-kuresel-baglantilar-zor-test-2');
  const expected = new Map([
    [3, ['Diller arasında benzerlikler olsa da sözcüklerin anlamı her zaman aynı değildir.', 'Tek bir örnek']],
    [4, ['Konuk ağırlamak ortak, ikram edilen yiyecek farklıdır.', 'kartlardaki iki aileyle sınırlıdır']],
    [7, ['Türkiye’deki satıcı, ürünü başka ülkedeki alıcıya sattığı için.', 'taşıma ücretini kimin ödediği']],
    [8, ['İhtiyaç listesini paylaşarak her grubun kendi ürününü göndermesi.', 'diğer ihtiyacı karşılamaz']],
    [9, ['A kartındaki yapı', 'Yalnızca A iki koşula birden uyuyor']],
  ]);
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link', {name: 'Teste Başla', exact: true}).click();
  for (const [i,q] of model.questions.entries()) {
    const row = expected.get(i + 1);
    if (row) expect(q.choices[q.correctAnswer]).toBe(row[0]);
    if (q.image?.includes('g4-global-')) {
      const pic = page.locator('#questionArea img.question-image');
      await expect(pic).toBeVisible();
      await expect(pic).toHaveAttribute('alt', q.imageAlt);
      await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
      if (process.env.TESTCOZ_REVIEW_SHOTS) {
        await pic.screenshot({path: process.env.TESTCOZ_REVIEW_SHOTS + '/global-zor2-' + (i+1) + '.png'});
      }
    }
    await page.locator('[data-choice="' + (row ? (q.correctAnswer+1)%4 : q.correctAnswer) + '"]').click();
    await page.locator('#nextQuestion').click();
  }
  const feedback = page.locator('.wrong-item');
  await expect(feedback).toHaveCount(expected.size);
  for (const [i,[key,reason]] of [...expected.values()].entries()) {
    await expect(feedback.nth(i).locator('.val-correct')).toHaveText(key);
    await expect(feedback.nth(i)).toContainText(reason);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  await page.goto('/calisma-kagidi.html?sinif=4&ders=sosyal-bilgiler&konu=kuresel-baglantilar&zorluk=zor&test=2');
  await expect(page.locator('#printButton')).toBeEnabled();
  await expect(page.locator('#questions img[src*="g4-global-"]')).toHaveCount(2);
});
