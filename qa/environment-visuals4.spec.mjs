import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ["sorting", "L kutusunda Atık Pil", "L", "diğer atıklara karışmadan"]],
    [1, ["leaking-tap", "kapalı konumda olduğu hâlde damlıyor", "A", "Süren sızıntı A’da"]],
    [2, ["tap", "L’de musluk kapalı", "L, çünkü kullanılmayan su akmıyor.", "kullanılmayan su boşa akmaz"]],
    [4, ["habitat", "B yolu sazlığın dışından", "B; sazlığın dışında kalır.", "yuvalardan uzak durmak"]],
    [5, ["tidy-playground", "iki boş ambalaj kutuda", "B", "her iki ambalaj da kutunun içinde"]],
    [7, ["sign-route", "taş yolu izliyor", "B", "bitkili alanın dışındaki yolu"]],
  ]),
  orta: new Map([
    [0, ["refill", "aynı matara yeniden dolduruluyor", "Her gün yeni bir ambalaj kullanmadan aynı matarayı doldurur.", "oluşmasını önlemektir"]],
    [1, ["paper-counts", "açılan 25 yeni yaprak", "İkinci hafta 15 yaprak daha az yeni kâğıt açılmıştır.", "40 − 25 = 15"]],
    [3, ["soil", "B’den akan su koyu", "Bitki örtüsü suyla taşınan toprak miktarını azaltabilir.", "A’dan akan suda daha az toprak"]],
    [4, ["fair-litter-count", "Aynı bahçe bölümü, aynı saatte", "A", "bölüm, saat ve sayım süresi aynı"]],
    [6, ["litter", "çarşamba 10 parça", "Gün sonunda, 6 parça", "16 − 10 = 6"]],
    [7, ["habitat-observation-cards", "Görünüşleri farklı üç böcek grubu", "O gün gözlenen böcekler K’de görünüş bakımından daha çeşitliydi.", "Toplam birey sayısını"]],
  ]),
  zor: new Map([
    [0, ["water-baseline", "musluktan 11 L", "Toplam su aynı; musluktan alınan su 7 L azaldı.", "18 − 11 = 7 L"]],
    [2, ["runoff-compare", "B’den toplanan çamurlu su 40 mL", "Örtüsüz tepsiden daha fazla çamurlu su toplandı.", "katı toprağın kütlesi ayrı ölçüm"]],
    [3, ["visitors", "40 ziyaretçi, 8 parça", "B’de; 20 ziyaretçi başına 4 parça, A’da 6 parça.", "8 ÷ 2 = 4"]],
    [5, ["habitat-multi-criteria", "C: Mevcut yol üzerinde", "C", "iki koşulu birlikte sağlıyor"]],
    [7, ["campaign", "Hatırlatma afişi yalnız A’ya asılmış", "İki bahçede de 8 parça azalma olduğu için azalış yalnız afişe bağlanamaz.", "başka etkenlerin de"]],
    [8, ["packaging-breakdown", "Sonraki gezi: 10 şişe", "Toplam 10 parça azaldı; şişeler azalırken kâğıt ambalaj arttı.", "Şişeler 24’ten 10’a"]],
  ]),
  'zor-test-2': new Map([
    [0, ["bin-signs-zor-test-2", "L kutusu: Temiz metal", "L kutusuna", "etiketini okumak gerekir"]],
    [8, ["trip-vehicles-zor-test-2", "24 öğrenci, 1 okul otobüsü", "B, çünkü aynı öğrenci grubu için daha az araç yola çıkar.", "yakıt, uzaklık ve araç türü"]],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  const slugEnd = level === "zor-test-2" ? level : level + "-test-1";
  test(`people and environment ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-fen-bilimleri-insan-ve-cevre-${slugEnd}`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-environment-${image}.svg`);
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-environment-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('printable environment worksheets show all diagrams with matching alternatives', async ({page}) => {
  for (const [level, rows] of Object.entries(revisions)) {
    await page.goto('/calisma-kagidi.html?sinif=4&ders=fen-bilimleri&konu=insan-ve-cevre&zorluk='+(level === 'zor-test-2' ? 'zor&test=2' : level+'&test=1'));
    await expect(page.locator('#printButton')).toBeEnabled();
    const diagrams = page.locator('#questions img[src*="g4-environment-"]');
    await expect(diagrams).toHaveCount(rows.size);
    for (const [i,[image,alt]] of [...rows.values()].entries()) {
      const diagram = diagrams.nth(i);
      expect(new URL(await diagram.getAttribute('src'), page.url()).pathname).toBe('/images/tests/g4-environment-'+image+'.svg');
      await expect(diagram).toHaveAttribute('alt',new RegExp(alt,'i'));
      await diagram.scrollIntoViewIfNeeded();
      await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  }
});
