import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ['pull', 'İp arabaya bağlı', 'Çekme kuvveti', 'Gergin ip']],
    [1, ['push-block', 'A işareti kutunun solunda', 'B işaretine', 'B kutunun sağında']],
    [2, ['clay', 'yassı bir parça', 'Şekil değiştirme', 'Bastırılınca yassılaştı']],
    [4, ['stop', 'ikisinde de aynı yerde', 'Durdurmuştur.', 'üçüncü anda yeri aynı']],
    [5, ['spaced-ball', 'sonra satırında araları daha geniş', 'Top, aynı sürede daha çok yol aldığı için sürati artmış.', 'Eşit sürede daha uzun yol almak']],
    [7, ['object-trials', 'Tahta çubuk: Yerinde kaldı', 'Çelik ataş', 'yalnızca ataş hareket etmiş']],
  ]),
  orta: new Map([
    [0, ['surfaces', 'tahta zeminde 80 cm', 'Halıda araba daha kısa yolda durmuştur.', 'Halıda 30 cm']],
    [2, ['side-deflect', 'sağa ve yukarıya doğru eğimli', 'Topun hareket yönü değişmiştir.', 'kesin bir sürat değişimi söylenemez']],
    [3, ['restore', 'hamur yassı', 'Yalnız sünger', 'Hamur yassı kalır']],
    [4, ['ramp-plan', 'Başlangıç farklı · Zemin aynı', 'A planı', 'C ise iki şeyi birden değiştiriyor']],
    [6, ['through-glass', 'dik duran cam', 'Mıknatıs temas etmeden çekme kuvveti uygulayabilir.', 'temas etmeden gerçekleşebildiğini']],
    [8, ['clay-control', 'El çekildiğinde yassı kaldı', 'Yalnız A', 'kalıcı değişim yalnız A’da']],
  ]),
  zor: new Map([
    [0, ['opposite-arrows', 'İki ok eşit uzunlukta', 'Kutu durur; iki itme birbirini dengeler.', 'yataydaki etkileri']],
    [2, ['movement-outcomes', 'Yukarıya gidiyor · Sürat belirsiz', 'A’da hareket yönü aynı kalmış, B’de değişmiştir.', 'son yön yukarı']],
    [3, ['direction', 'İki okun uzunluğu', 'Yalnız hareket yönü', 'topun sürati aynıdır']],
    [5, ['stop-record', '2. ölçüm: 40 cm', 'Sünger bu denemede arabayı durdurmuştur.', 'konum artmaya devam ediyor']],
    [7, ['magnet-distance', '8 cm ve ataş kıpırdamadı', 'Bu düzenekte ataş 2 cm’de hareket etti, 8 cm’de etmedi.', 'hiç çekim uygulamadığını kanıtlamaz']],
    [8, ['two-effects', 'Yassılaştı · Yerinden kaydı', 'C kartı', 'iki değişim bir arada görülüyor']],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`force effects ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-fen-bilimleri-kuvvetin-etkileri-${level}-test-1`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-force-${image}.svg`);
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-force-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('printable force effects worksheets include diagrams with the exact visual clues', async ({page}) => {
  for (const [level, rows] of Object.entries(revisions)) {
    await page.goto('/calisma-kagidi.html?sinif=4&ders=fen-bilimleri&konu=kuvvetin-etkileri&zorluk=' + level + '&test=1');
    await expect(page.locator('#printButton')).toBeEnabled();
    const diagrams = page.locator('#questions img[src*="g4-force-"]');
    await expect(diagrams).toHaveCount(rows.size);
    for (const [i,[image,alt]] of [...rows.values()].entries()) {
      const diagram = diagrams.nth(i);
      await diagram.scrollIntoViewIfNeeded();
      expect(new URL(await diagram.getAttribute('src'), page.url()).pathname).toBe('/images/tests/g4-force-' + image + '.svg');
      await expect(diagram).toHaveAttribute('alt', new RegExp(alt,'i'));
      await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  }
});

test('force effects Hard Test 2 distinguishes net force, observed motion and contact', async ({page}) => {
  const model = tests.find(t => t.slug === '4-sinif-fen-bilimleri-kuvvetin-etkileri-zor-test-2');
  const revised = new Map([
    [0, ['Sağa doğru hızlanır.', '3 birim, sola doğru etki 1 birimdir', 'net-effects-zor-test-2']],
    [5, ['Keçe', 'keçede 19 cm', 'sliding-block-zor-test-2']],
    [7, ['Ataşa temassız, silgiye temasla kuvvet uygulanmıştır.', 'kuvvetin uygulanması için gerekli temas koşulu']],
  ]);
  await page.route('https://**/*', r => r.abort());
  await page.setViewportSize({width:320,height:800});
  await page.goto('/' + model.pageUrl);
  await page.getByRole('link',{name:'Teste Başla',exact:true}).click();
  for (const [i,q] of model.questions.entries()) {
    const row = revised.get(i);
    if (row) {
      expect(q.choices[q.correctAnswer]).toBe(row[0]);
      if (row[2]) {
        const pic = page.locator('#questionArea img.question-image');
        await expect(pic).toHaveAttribute('src', 'images/tests/g4-force-' + row[2] + '.svg');
        await expect(pic).toHaveAttribute('alt', q.imageAlt);
        await expect.poll(() => pic.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
        if (process.env.TESTCOZ_REVIEW_SHOTS) {
          await pic.evaluate(el => el.scrollIntoView({block:'center',behavior:'instant'}));
          await pic.screenshot({path: process.env.TESTCOZ_REVIEW_SHOTS + '/' + row[2] + '.png'});
        }
      }
    }
    await page.locator(`[data-choice="${row ? (q.correctAnswer+1)%4 : q.correctAnswer}"]`).click();
    await page.locator('#nextQuestion').click();
  }
  const feedback = page.locator('.wrong-item');
  await expect(feedback).toHaveCount(revised.size);
  for (const [i,[key,evidence]] of [...revised.values()].entries()) {
    await expect(feedback.nth(i)).toContainText(key);
    await expect(feedback.nth(i)).toContainText(evidence);
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
  await page.goto('/calisma-kagidi.html?sinif=4&ders=fen-bilimleri&konu=kuvvetin-etkileri&zorluk=zor&test=2');
  await expect(page.locator('#printButton')).toBeEnabled();
  const pics = page.locator('#questions img[src*="g4-force-"]');
  await expect(pics).toHaveCount(2);
  await expect(pics.first()).toHaveAttribute('alt', /3 birim.*1 birim/);
  await expect(pics.last()).toHaveAttribute('alt', /Keçe: 19 cm/);
});
