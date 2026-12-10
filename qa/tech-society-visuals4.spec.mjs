import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ["tools", "Dört araç çizilmiş", "A • Büyüteç", "küçük yazıyı daha büyük gösterir"]],
    [2, ["request", "Örnek oyun mesajında tanımadığın bir oyuncu, ödül için ev adresini ve telefon numaranı istiyor", "Bilgi vermeden güvenilir bir yetişkine göstermeli.", "Ödül vaadi bilgileri paylaşmayı güvenli yapmaz"]],
    [4, ["caption", "A ekranında konuşan bir kişi var; konuşma yazı olarak gösterilmiyor", "B’deki altyazı", "konuşmayı ekranda yazıya dönüştürüyor"]],
  ]),
  orta: new Map([
    [0, ["notice", "Örnek okul duyuruları", "12 Mayıs, salon; okulun daha yeni duyurusu.", "Hem tarihi hem yeri aynı duyurudan al"]],
    [3, ["trial", "A aracı sabit tekerlekli, B aracı dönen tekerlekli", "B; aynı koşullarda daha az deneme gerekti.", "Araçların ne kadar yük taşıyabildiği ölçülmedi"]],
    [6, ["reuse", "Okul panosunda A seçeneğinde çalışan tabletin ekranı onarılıyor ve aynı tablet yeniden kullanılıyor", "A; aynı tablet onarılıp kullanılmaya devam eder.", "eldeki ürünü daha uzun süre kullanmak"]],
  ]),
  zor: new Map([
    [3, ["devices", "Kütüphane cihazları", "Yalnız C", "A ve C uygun"]],
    [7, ["balance", "Örnek teslim çizelgesi", "Perşembe günü daha çok öğrenci zamanında teslim etti; tek nedeni tablodan bilinemez.", "artışı yalnız uygulamaya bağlayamayız"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`tech-society ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-sosyal-bilgiler-bilim-teknoloji-ve-toplum-${level}-test-1`);
    await page.route('https://**/*', r => r.abort());
    await page.setViewportSize({width:320,height:800});
    await page.goto('/' + model.pageUrl);
    await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
    for (const [i,q] of model.questions.entries()) {
      const row = rows.get(i);
      if (row) {
        const [image, alt, key] = row;
        const pic = page.locator('#questionArea img.question-image');
        expect(q.choices[q.correctAnswer]).toBe(key);
        await expect(pic).toBeVisible();
        await expect(pic).toHaveAttribute('src', `images/tests/g4-tech-society-${image}.svg`);
        expect(q.imageAlt).toContain(alt);
        await expect(pic).toHaveAttribute('alt', q.imageAlt);
        await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
        const box = await pic.boundingBox();
        expect(box.width).toBeGreaterThan(230);
        expect(box.x + box.width).toBeLessThanOrEqual(321);
        if (process.env.TESTCOZ_REVIEW_SHOTS) {
          await pic.evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}));
          await pic.screenshot({path:`${process.env.TESTCOZ_REVIEW_SHOTS}/${image}.png`});
        }
      }
      await page.locator(`[data-choice="${row ? (q.correctAnswer+1)%4 : q.correctAnswer}"]`).click();
      await page.locator('#nextQuestion').click();
    }
    const feedback = page.locator('.wrong-item');
    await expect(feedback).toHaveCount(rows.size);
    for (const [i,[image,,key,evidence]] of [...rows.values()].entries()) {
      await expect(feedback.nth(i).locator('.val-correct')).toHaveText(key);
      await expect(feedback.nth(i)).toContainText(evidence,{ignoreCase:true});
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-tech-society-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable tech-society worksheet loads the three diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=sosyal-bilgiler&konu=bilim-teknoloji-ve-toplum&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-tech-society-"]');
  await expect(diagrams).toHaveCount(3);
  await expect(diagrams.first()).toHaveAttribute('alt', /A büyüteç/);
  await expect(diagrams.last()).toHaveAttribute('alt', /altyazı bulunuyor/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
