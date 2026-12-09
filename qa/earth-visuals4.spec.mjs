import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ['day-night', 'A bu yarıda', 'Gündüz, gece', 'Güneş’e bakan A']],
    [2, ['crust', 'en dıştaki ince katmanı', 'A', 'Dünya’nın en dıştaki katmanıdır']],
    [4, ['weathering', 'birkaç kayaç parçası', 'Kayaç daha küçük parçalara ayrılmış.', 'Çatlaklar zamanla büyüyebilir']],
  ]),
  orta: new Map([
    [0, ['shadows', 'gölge daha kısa', 'Güneş gökyüzünde daha yüksekte göründü.', 'daha dik bir açıyla']],
    [3, ['orbit', 'karşılıklı noktalarıdır', '6 ay', '3 + 3 = 6']],
    [6, ['fossil-model', 'biçiminde bir iz', 'Bir canlının kendisi olmasa da geride bıraktığı iz bulunabilir.', 'biçiminin izi kalmıştır']],
  ]),
  zor: new Map([
    [3, ['tilt', 'kuzey ucu Güneş’e doğru', 'A’da; kuzey ucu Güneş’e doğru eğiktir.', 'ışınlarını daha dik alır']],
    [7, ['rock-test', 'B kabında 7 parça', 'Hareket ettirilen kapta daha çok parçalanma gözlenmiştir.', 'B’de 7 olmuştur']],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  test(`earth science ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-fen-bilimleri-yer-kabugu-ve-dunyanin-hareketleri-${level}-test-1`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-earth-${image}.svg`);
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-earth-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('the printable earth science worksheet loads the three diagrams and their text alternatives', async ({page}) => {
  await page.goto('/calisma-kagidi.html?sinif=4&ders=fen-bilimleri&konu=yer-kabugu-ve-dunyanin-hareketleri&zorluk=kolay&test=1');
  await expect(page.locator('#printButton')).toBeEnabled();
  const diagrams = page.locator('#questions img[src*="g4-earth-"]');
  await expect(diagrams).toHaveCount(3);
  await expect(diagrams.first()).toHaveAttribute('alt', /A bu yarıda/);
  await expect(diagrams.last()).toHaveAttribute('alt', /birkaç kayaç parçası/);
  for (const diagram of await diagrams.all()) {
    await diagram.scrollIntoViewIfNeeded();
    await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
  }
});
