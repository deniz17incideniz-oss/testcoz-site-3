import { expect, test } from '@playwright/test';
import { tests } from '../scripts/load-bank.mjs';

const revisions = {
  kolay: new Map([
    [0, ['desk', 'defterin üzerine', 'B’yi; ışık doğrudan deftere yöneltilmiş.', 'ihtiyaç duyulan yere']],
    [1, ['reflector', 'geri dönen ışık çizgileri', 'Fenerden gelen ışığı geri yansıttığı için', 'gelen ışığın bir kısmını']],
    [2, ['speaker', 'C hoparlörüne', 'Sistemden gelen sesi salona yayar.', 'Mikrofon konuşmayı alır']],
    [4, ['empty-room', 'A’da lamba açık', 'B’deki gibi lambayı kapalı tutmak', 'gereksiz elektrik tüketimini önler']],
    [5, ['audio-tools', 'A ses kaydedici', 'A: Ses kaydedici', 'konuşmayı kaydeder']],
    [7, ['shadow-direction', 'yuvarlak koyu bölge', 'Top, lambadan perdenin o bölümüne giden ışığı engellemiştir.', 'doğrudan ışık ulaşmıyor']],
  ]),
  orta: new Map([
    [0, ['street', 'B lambasının üstünde', 'B, çünkü kapağı ışığı yola yönlendirir.', 'ışığın yukarı yayılmasını engeller']],
    [1, ['reading-plans', 'B: Sayfa aydınlık', 'B', 'iki koşulu yalnız B karşılar']],
    [3, ['door', 'açıkken ses ölçerin', 'Kapı kapatılınca ölçere daha az ses ulaştı.', '4’ten 2’ye düşmüştür']],
    [4, ['sound-plan', 'uzaklık farklı, oda aynı', 'A', 'yalnız ölçerin uzaklığı değişiyor']],
    [6, ['power', 'B’nin 9 W', 'B, çünkü aynı süre boyunca daha düşük güç kullanır.', 'aynı enerji tüketimi demek değildir']],
    [7, ['after-school', '16.00–17.00: Koridor boş', '16.00–17.00', 'koridor boş']],
  ]),
  zor: new Map([
    [0, ['path-light-plans', 'C: Yol loş', 'B', 'İki koşulu yalnız B sağlıyor']],
    [2, ['sound-repeat-data', 'paneli var: 5, 5, 6', 'Panelli durumda üç okuma da panelsiz durumdakilerden düşük.', 'en küçüğü 7']],
    [3, ['sky', '5 yıldız sayılmış', 'Gökyüzüne giden yapay ışığı azaltmak yıldızların görülmesini kolaylaştırabilir.', '2 yerine 5 yıldız']],
    [5, ['lamp-energy-table', 'R lambası 12 W', 'İkisi de aynı miktarda enerji tüketir.', '12 × 2 = 24']],
    [7, ['noise', 'teneffüste 8 ve 3', 'Teneffüste 5 birim', '8 − 3 = 5']],
    [8, ['music-playback-tests', 'yine ses duyulmadı', 'Sorun hoparlörden dinletme aşamasında aranmalıdır.', 'İki ayrı kayıt hoparlörle denenince']],
  ]),
  'zor-test-2': new Map([
    [1, ['museum-lights-zor-test-2', 'B elektrikli ampul', 'B, çünkü elektrikle ışık verir ve açık alevi yoktur.', 'B’de ışık elektrikle oluşur']],
    [8, ['echo-times-zor-test-2', 'A cisminden 2 birim', 'B, çünkü sesin gidip dönmesi daha uzun sürdü.', 'A’nınki 2 birimde']],
  ]),
};

for (const [level, rows] of Object.entries(revisions)) {
  const slugEnd = level === "zor-test-2" ? level : level + "-test-1";
  test(`light and sound ${level}: diagrams and their worked answers fit at 320px`, async ({page}) => {
    const model = tests.find(t => t.slug === `4-sinif-fen-bilimleri-aydinlatma-ve-ses-teknolojileri-${slugEnd}`);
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
        await expect(pic).toHaveAttribute('src', `images/tests/g4-light-sound-${image}.svg`);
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
      await expect(feedback.nth(i).locator('img.question-image')).toHaveAttribute('src',`images/tests/g4-light-sound-${image}.svg`);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1)).toBe(true);
  });
}

test('printable light and sound worksheets show all diagrams with matching alternatives', async ({page}) => {
  for (const [level, rows] of Object.entries(revisions)) {
    await page.goto('/calisma-kagidi.html?sinif=4&ders=fen-bilimleri&konu=aydinlatma-ve-ses-teknolojileri&zorluk='+(level === 'zor-test-2' ? 'zor&test=2' : level+'&test=1'));
    await expect(page.locator('#printButton')).toBeEnabled();
    const diagrams = page.locator('#questions img[src*="g4-light-sound-"]');
    await expect(diagrams).toHaveCount(rows.size);
    for (const [i,[image,alt]] of [...rows.values()].entries()) {
      const diagram = diagrams.nth(i);
      expect(new URL(await diagram.getAttribute('src'), page.url()).pathname).toBe('/images/tests/g4-light-sound-'+image+'.svg');
      await expect(diagram).toHaveAttribute('alt',new RegExp(alt,'i'));
      await diagram.scrollIntoViewIfNeeded();
      await expect.poll(() => diagram.evaluate(el => el.complete && el.naturalWidth > 0)).toBe(true);
    }
  }
});
