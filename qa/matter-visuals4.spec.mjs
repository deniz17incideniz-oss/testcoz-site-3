import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ["states", "L kabında su", "Katı, sıvı, gaz", "K’deki buz küpleri"]],
    [1, ["scale-balance", "20 g ve 10 g", "30 g", "iki tarafın toplam kütlesi"]],
    [2, ["pour", "daha alçak", "Kabın içinde aldığı şekil", "alçak seviyeye kadar"]],
    [3, ["drop-test", "B’de damla yüzeyde", "Yalnız A", "Su A’nın içine geçmiştir"]],
    [4, ["surface", "bilyesi suyun dibinde", "A yüzer, B batar.", "yalnızca deneyde"]],
    [6, ["grain-tray", "kumun tek tek taneleri", "Kendi biçimini koruduğu için katıdır.", "tek bir tanenin sıvı olduğu"]],
  ]),
  orta: new Map([
    [0, ["elastic", "B 8 cm", "Yalnız A", "eski biçimine"]],
    [1, ["mass-volume-cards", "hacim 35 mL", "Kütleleri eşittir, K daha çok yer kaplar.", "35 mL, 20 mL’den büyük"]],
    [3, ["air", "kabarcıklar çıkıyor", "Bardaktaki hava yer kaplar.", "bir miktar hava"]],
    [4, ["fair-absorption", "su miktarı farklı", "C planı", "yalnız malzeme türü değişiyor"]],
    [6, ["melt-freeze", "buz bulunan M", "Erime, donma", "yeterince ısı verdiğinde"]],
    [7, ["scratch-pairs", "L, K’nin yüzeyinde çizik bırakmadı", "K, L’den daha serttir.", "çizilmeye L’den daha dayanıklı"]],
  ]),
  zor: new Map([
    [0, ["floating-shapes", "kenarları yukarı kıvrılmış", "Cismin şekli suda yüzüp batma sonucunu etkileyebilir.", "daha fazla suyun yerini"]],
    [2, ["evaporation-cards", "A’da 32 mL", "Geniş kaptan 8 mL, dar kaptan 3 mL su buharlaşmıştır.", "37 = 3 mL"]],
    [3, ["displace", "80 mL", "80 − 50 = 30 mL", "80 mL’ye"]],
    [5, ["funnel-criteria", "M: Büküldü, su geçirmedi", "M", "İki koşulu yalnız M"]],
    [7, ["absorb", "B 5 mL", "B, 15 mL", "A: 8 mL, B: 15 mL"]],
    [8, ["mass-repeats", "boş tabak birlikte 57 g", "57 g ölçümüne tabak da dahildir.", "aynı koşullarda tabaksız"]],
  ]),
  'zor-test-2': new Map([
    [3, ["jar-net-zor-test-2", "boş kavanoz 280 g", "800 g", "1.080 − 280 = 800 g"]],
    [5, ["two-stones-zor-test-2", "önce 55 mL, sonra 75 mL", "K taşı, 15 mL", "65 − 30 = 35 mL"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
    const slugEnd = level === "zor-test-2" ? level : level + "-test-1";
  test(`matter science ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-fen-bilimleri-maddenin-ozellikleri-${slugEnd}`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-matter-${image}.svg`);
        await expect(pic).toHaveAttribute('alt',new RegExp(alt,'i'));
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-matter-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('printable matter science worksheets show every diagram and matching alternative', async ({page}) => {
  for (const [level, rows] of Object.entries(revisions)) {
    await page.goto('/calisma-kagidi.html?sinif=4&ders=fen-bilimleri&konu=maddenin-ozellikleri&zorluk='+(level === 'zor-test-2' ? 'zor&test=2' : level+'&test=1'));
    await expect(page.locator('#printButton')).toBeEnabled();
    const diagrams = page.locator('#questions img[src*="g4-matter-"]');
    await expect(diagrams).toHaveCount(rows.size);
    for (const [i,[image,alt]] of [...rows.values()].entries()) {
      const diagram = diagrams.nth(i);
      expect(new URL(await diagram.getAttribute('src'), page.url()).pathname).toBe('/images/tests/g4-matter-'+image+'.svg');
      await expect(diagram).toHaveAttribute('alt',new RegExp(alt,'i'));
      await diagram.scrollIntoViewIfNeeded();
      await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  }
});
